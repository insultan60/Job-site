// Insights publishing webhook for the Metro PC Poster Tool (publish.mjs).
//
//   POST /api/insights/webhook
//     Authorization: Bearer <INSIGHTS_WEBHOOK_KEY>
//     Content-Type: application/json
//     Idempotency-Key: <slug>-test | <slug>-live   (accepted; idempotency is
//                                                  enforced per slug below)
//
//   test: true  -> validate only, write nothing   -> 200 {"success":true,"test":true,...}
//   otherwise   -> publish once                    -> 200 {"success":true,"url":...}
//                  identical repeat                -> 200, same receipt
//                  different content, same slug    -> 409
//
//   DELETE /api/insights/webhook?slug=…  (same key) removes an article, for
//   manual corrections only — the sender never calls it.
//
// No session needed (JobFolder has no proxy/middleware): the key is checked
// here, before the body is read. See lib/server/insights.ts for the rest.

import { createHash, timingSafeEqual } from "node:crypto";
import { revalidatePath } from "next/cache";
import {
  INSIGHTS_PATH,
  articleUrl,
  deleteArticle,
  findArticle,
  publishArticle,
  sameArticle,
  validateArticle,
} from "@/lib/server/insights";

const MAX_BODY_BYTES = 512 * 1024;

type ErrorCode =
  | "unauthorized"
  | "not-configured"
  | "invalid-request"
  | "unsupported-media-type"
  | "validation-failed"
  | "payload-too-large"
  | "conflict"
  | "not-found"
  | "server-error";

const NO_STORE = { "Cache-Control": "no-store" };

function fail(status: number, error: ErrorCode, details?: string[]) {
  return Response.json({ success: false, error, ...(details ? { details } : {}) }, { status, headers: NO_STORE });
}

function ok(body: Record<string, unknown>) {
  return Response.json({ success: true, ...body }, { status: 200, headers: NO_STORE });
}

// Compare hashes so the comparison is constant-time regardless of length.
function keysMatch(given: string, expected: string): boolean {
  const a = createHash("sha256").update(given).digest();
  const b = createHash("sha256").update(expected).digest();
  return timingSafeEqual(a, b);
}

/** Returns an error response, or null when the request is authorised. */
function checkAuth(request: Request): Response | null {
  const expected = (process.env.INSIGHTS_WEBHOOK_KEY ?? "").trim();
  if (!expected) return fail(503, "not-configured");

  const header = request.headers.get("authorization") ?? "";
  const match = /^Bearer\s+(.+)$/i.exec(header.trim());
  if (!match || !keysMatch(match[1].trim(), expected)) return fail(401, "unauthorized");
  return null;
}

function refreshPages(slug: string) {
  revalidatePath(INSIGHTS_PATH);
  revalidatePath(`${INSIGHTS_PATH}/${slug}`);
  revalidatePath("/sitemap.xml");
}

export async function POST(request: Request) {
  // Unauthorised calls are rejected before the body is touched.
  const authError = checkAuth(request);
  if (authError) return authError;

  const type = request.headers.get("content-type") ?? "";
  if (!/^application\/json\b/i.test(type.trim())) {
    return fail(415, "unsupported-media-type", ["Content-Type must be application/json."]);
  }

  const declared = Number(request.headers.get("content-length") ?? 0);
  if (declared > MAX_BODY_BYTES) return fail(413, "payload-too-large");

  let body: unknown;
  try {
    const raw = await request.text();
    if (raw.length > MAX_BODY_BYTES) return fail(413, "payload-too-large");
    body = JSON.parse(raw);
  } catch {
    return fail(400, "invalid-request", ["Body must be valid JSON."]);
  }

  const result = validateArticle(body);
  if (!result.ok) return fail(422, "validation-failed", result.errors);

  const { article, test } = result;
  const url = articleUrl(article.slug);

  try {
    if (test) {
      // Read-only: report now the conflict a live publish would hit.
      const existing = await findArticle(article.slug);
      if (existing && !sameArticle(existing, article)) {
        return fail(409, "conflict", ["A different article is already published under this slug."]);
      }
      return ok({
        test: true,
        message: "Test passed. Nothing was published.",
        url,
        slug: article.slug,
        already_published: Boolean(existing),
      });
    }

    const outcome = await publishArticle(article);
    if (outcome === "conflict") {
      return fail(409, "conflict", ["A different article is already published under this slug."]);
    }
    if (outcome === "published") refreshPages(article.slug);
    return ok({ status: outcome, url, slug: article.slug });
  } catch (err) {
    console.error("[insights webhook] failed", err);
    return fail(500, "server-error");
  }
}

export async function DELETE(request: Request) {
  const authError = checkAuth(request);
  if (authError) return authError;

  const slug = (new URL(request.url).searchParams.get("slug") ?? "").trim();
  if (!/^[a-z0-9-]+$/.test(slug)) return fail(400, "invalid-request", ["slug query parameter is required."]);

  try {
    const existed = await deleteArticle(slug);
    if (!existed) return fail(404, "not-found");
    refreshPages(slug);
    return ok({ status: "deleted", slug });
  } catch (err) {
    console.error("[insights webhook] delete failed", err);
    return fail(500, "server-error");
  }
}
