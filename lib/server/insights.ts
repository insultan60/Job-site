import "server-only";
import sanitizeHtml from "sanitize-html";
import { execute, query, queryOne } from "@/lib/db";
import { toDate } from "@/lib/dates";

/* Insights — recruiter field notes pushed in by the Metro PC Poster Tool.

   Contract (from the client's "Separate Insights feeds" package):
   - POST /api/insights/webhook, Authorization: Bearer <INSIGHTS_WEBHOOK_KEY>,
     Content-Type: application/json, Idempotency-Key header.
   - title, category, excerpt, slug and content are all required; the slug
     must start with "jobfolder-".
   - content is sanitised to <p> and <h2> only, with no attributes; the other
     fields are plain text (React escapes them on render).
   - test: true validates only — nothing is written.
   - Publishing is once per slug: identical content again returns the same
     receipt; changed content under an existing slug is a 409.
   - Receipt URL is https://www.jobfolder.com/insights/<slug>. The live site
     serves on www (the bare domain 308s there) and the sender refuses
     redirects, so this is fixed to the www host rather than read from
     NEXT_PUBLIC_SITE_URL, which defaults to the bare domain.

   Table: `articles` — scripts/db-migrate-articles.mjs and db/schema.sql. It
   is also created on first use below, so publishing works even if the
   migration has not been run. */

export const INSIGHTS_ORIGIN = "https://www.jobfolder.com";
export const INSIGHTS_PATH = "/insights";
export const SLUG_PREFIX = "jobfolder-";

export const LIMITS = {
  title: 200,
  excerpt: 500,
  category: 60,
  content: 200_000, // characters of HTML/text
  slug: 120,
} as const;

export type ArticleInput = {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string; // sanitised HTML
};

export type Article = ArticleInput & {
  publishedAt: string; // ISO date
  updatedAt: string; // ISO date
};

export type ValidationResult =
  | { ok: true; article: ArticleInput; test: boolean }
  | { ok: false; errors: string[] };

export function articleUrl(slug: string): string {
  return `${INSIGHTS_ORIGIN}${INSIGHTS_PATH}/${slug}`;
}

/** Paragraphs and second-level headings only, no attributes. Script and
    style contents are dropped entirely; any other tag is removed but its
    text kept. An <h1> in the body becomes <h2> (the page title is the h1). */
const SANITIZE_OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: ["p", "h2"],
  allowedAttributes: {},
  transformTags: { h1: "h2" },
};

const hasHtml = (s: string) => /<\/?[a-z][\s\S]*?>/i.test(s);

function escapeText(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/** Accepts HTML or plain text. Plain text: blank lines become paragraphs. */
export function cleanContent(raw: string): string {
  const html = hasHtml(raw)
    ? raw
    : raw
        .split(/\r?\n\s*\r?\n/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p) => `<p>${escapeText(p.replace(/\s*\r?\n\s*/g, " "))}</p>`)
        .join("\n");
  return sanitizeHtml(html, SANITIZE_OPTIONS).trim();
}

function plainText(html: string): string {
  const spaced = html.replace(/<\/?(p|h[1-6]|li|br|hr|div|blockquote|tr|td|th|figcaption)\b[^>]*>/gi, " ");
  return sanitizeHtml(spaced, { allowedTags: [], allowedAttributes: {} })
    .replace(/\s+/g, " ")
    .trim();
}

/** Rough reading time for the article header. */
export function readingMinutes(html: string): number {
  const words = plainText(html).split(" ").filter(Boolean).length;
  return Math.max(1, Math.round(words / 220));
}

/** Plain-text field: trimmed, whitespace collapsed, control characters removed. */
const text = (v: unknown) =>
  typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim() : "";

export function validateArticle(body: unknown): ValidationResult {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { ok: false, errors: ["Body must be a JSON object."] };
  }
  const b = body as Record<string, unknown>;
  const errors: string[] = [];

  const title = text(b.title);
  const category = text(b.category);
  const excerpt = text(b.excerpt);
  const slug = typeof b.slug === "string" ? b.slug.trim() : "";
  const rawContent = typeof b.content === "string" ? b.content.trim() : "";

  if (!title) errors.push("title is required.");
  else if (title.length > LIMITS.title) errors.push(`title must be at most ${LIMITS.title} characters.`);

  if (!category) errors.push("category is required.");
  else if (category.length > LIMITS.category) errors.push(`category must be at most ${LIMITS.category} characters.`);

  if (!excerpt) errors.push("excerpt is required.");
  else if (excerpt.length > LIMITS.excerpt) errors.push(`excerpt must be at most ${LIMITS.excerpt} characters.`);

  if (!slug) errors.push("slug is required.");
  else if (!/^[a-z0-9-]+$/.test(slug)) errors.push("slug may contain only lowercase letters, digits and hyphens.");
  else if (!slug.startsWith(SLUG_PREFIX) || slug.length === SLUG_PREFIX.length)
    errors.push(`slug must start with "${SLUG_PREFIX}".`);
  else if (slug.length > LIMITS.slug) errors.push(`slug must be at most ${LIMITS.slug} characters.`);

  if (!rawContent) errors.push("content is required.");
  else if (rawContent.length > LIMITS.content) errors.push(`content must be at most ${LIMITS.content} characters.`);

  if (b.test !== undefined && typeof b.test !== "boolean") errors.push("test must be true or false.");

  const content = rawContent ? cleanContent(rawContent) : "";
  if (rawContent && !plainText(content)) errors.push("content is empty after removing unsafe HTML.");

  if (errors.length) return { ok: false, errors };
  return { ok: true, test: b.test === true, article: { title, slug, category, excerpt, content } };
}

/** Same article (after cleaning) as one already stored? */
export function sameArticle(a: ArticleInput, b: ArticleInput): boolean {
  return a.title === b.title && a.category === b.category && a.excerpt === b.excerpt && a.content === b.content;
}

// ---------------------------------------------------------------------------
// Storage — MySQL `articles` table
// ---------------------------------------------------------------------------

/* Keep in step with scripts/db-migrate-articles.mjs and db/schema.sql. */
let ensured: Promise<unknown> | null = null;
function ensureTable() {
  ensured ??= execute(`
    CREATE TABLE IF NOT EXISTS articles (
      id         BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
      slug       VARCHAR(120) NOT NULL,
      title      VARCHAR(255) NOT NULL,
      category   VARCHAR(100) NOT NULL,
      excerpt    TEXT NOT NULL,
      content    MEDIUMTEXT NOT NULL,
      created_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
      updated_at DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3) ON UPDATE CURRENT_TIMESTAMP(3),
      PRIMARY KEY (id),
      UNIQUE KEY uq_articles_slug (slug),
      KEY idx_articles_created (created_at)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci
  `).catch((err) => {
    ensured = null; // retry on the next call
    throw err;
  });
  return ensured;
}

type ArticleRow = {
  title: string;
  slug: string;
  category: string;
  excerpt: string;
  content: string;
  created_at: string;
  updated_at: string;
};

const COLUMNS = "title, slug, category, excerpt, content, created_at, updated_at";

/* The pool reads DATETIME as "2026-07-30 21:42:00.000" (UTC, no marker);
   lib/dates normalises it. */
const iso = (value: string) => (toDate(value) ?? new Date(0)).toISOString();

function toArticle(r: ArticleRow): Article {
  return {
    title: r.title,
    slug: r.slug,
    category: r.category,
    excerpt: r.excerpt,
    content: r.content,
    publishedAt: iso(r.created_at),
    updatedAt: iso(r.updated_at),
  };
}

/** All published articles, newest first. Never throws: a database outage
    renders an empty listing rather than failing the page, build or sitemap. */
export async function listArticles(): Promise<Article[]> {
  try {
    await ensureTable();
    const rows = await query<ArticleRow>(`SELECT ${COLUMNS} FROM articles ORDER BY created_at DESC, id DESC`);
    return rows.map(toArticle);
  } catch (err) {
    console.error("[insights] listArticles failed:", err);
    return [];
  }
}

/** One article by slug, or null. Throws on a database error so the webhook
    never mistakes an outage for "slug is free". */
export async function findArticle(slug: string): Promise<Article | null> {
  await ensureTable();
  const row = await queryOne<ArticleRow>(`SELECT ${COLUMNS} FROM articles WHERE slug = ? LIMIT 1`, [slug]);
  return row ? toArticle(row) : null;
}

/** For pages: one article by slug, or null (including on a database error). */
export async function getArticle(slug: string): Promise<Article | null> {
  try {
    return await findArticle(slug);
  } catch (err) {
    console.error("[insights] getArticle failed:", err);
    return null;
  }
}

/** Publish once. "conflict" means the slug already holds different content. */
export async function publishArticle(
  article: ArticleInput,
): Promise<"published" | "already-published" | "conflict"> {
  await ensureTable();
  /* INSERT IGNORE would also swallow strict-mode data errors, so the
     duplicate-key case is caught explicitly instead: two simultaneous
     identical requests are safe — one inserts, the other compares. */
  try {
    await execute(
      `INSERT INTO articles (title, slug, category, excerpt, content) VALUES (?, ?, ?, ?, ?)`,
      [article.title, article.slug, article.category, article.excerpt, article.content],
    );
    return "published";
  } catch (err) {
    if ((err as { code?: string }).code !== "ER_DUP_ENTRY") throw err;
  }
  const existing = await findArticle(article.slug);
  return existing && sameArticle(existing, article) ? "already-published" : "conflict";
}

/** Returns whether an article with this slug existed. */
export async function deleteArticle(slug: string): Promise<boolean> {
  await ensureTable();
  const result = await execute(`DELETE FROM articles WHERE slug = ?`, [slug]);
  return result.affectedRows > 0;
}
