import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { SITE_NAME } from "@/lib/seo";
import {
  INSIGHTS_ORIGIN,
  INSIGHTS_PATH,
  articleUrl,
  getArticle,
  listArticles,
  readingMinutes,
} from "@/lib/server/insights";

/* One page per published article. The webhook revalidates this path when the
 * article is published or deleted, so the timer below is only a fallback.
 * dynamicParams stays on (unlike the job landing pages) so a new article is
 * reachable the moment it is published — the Poster Tool checks the page
 * straight after posting, and a redeploy per article is not an option. */
export const revalidate = 86400;
export const dynamicParams = true;

export async function generateStaticParams() {
  const articles = await listArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) return { title: "Article not found" };

  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: articleUrl(article.slug) },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      url: articleUrl(article.slug),
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
    },
    twitter: { card: "summary_large_image", title: article.title, description: article.excerpt },
  };
}

const dateFmt = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const url = articleUrl(article.slug);
  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: article.title,
      description: article.excerpt,
      datePublished: article.publishedAt,
      dateModified: article.updatedAt,
      articleSection: article.category,
      url,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      author: { "@type": "Organization", name: SITE_NAME },
      publisher: { "@id": `${INSIGHTS_ORIGIN}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${INSIGHTS_ORIGIN}/` },
        { "@type": "ListItem", position: 2, name: "Insights", item: `${INSIGHTS_ORIGIN}${INSIGHTS_PATH}` },
        { "@type": "ListItem", position: 3, name: article.title, item: url },
      ],
    },
  ];

  return (
    <>
      <JsonLd schema={schema} />
      <Navbar />
      <main className="flex-1">
        {/* Header — same soft brand panel as PageHero, without the photo:
            articles arrive as text only. */}
        <section className="bg-white pt-6 pb-4">
          <Container>
            <div className="relative overflow-hidden rounded-3xl bg-blue-brand-soft md:rounded-[40px]">
              <div className="pointer-events-none absolute inset-0 opacity-60" aria-hidden>
                <div className="absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-brand-light blur-3xl" />
                <div className="absolute -bottom-32 right-1/4 h-72 w-72 rounded-full bg-cream-deep blur-3xl" />
              </div>
              <div className="hero-rise relative mx-auto max-w-3xl px-8 py-12 sm:px-12 sm:py-16">
                <nav aria-label="Breadcrumb" className="text-xs font-bold uppercase tracking-wider">
                  <Link href={INSIGHTS_PATH} className="text-blue-brand hover:text-blue-brand-dark">
                    Insights
                  </Link>
                  <span className="px-2 text-gray-400">/</span>
                  <span className="text-muted">{article.category}</span>
                </nav>
                <h1 className="mt-4 text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
                  {article.title}
                </h1>
                <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{article.excerpt}</p>
                <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-muted">
                  <time dateTime={article.publishedAt}>{dateFmt.format(new Date(article.publishedAt))}</time>
                  <span aria-hidden>·</span>
                  <span>{readingMinutes(article.content)} min read</span>
                </p>
              </div>
            </div>
          </Container>
        </section>

        <section className="bg-white py-12 sm:py-16">
          <Container>
            {/* Sanitised on the way in by the webhook (lib/server/insights): <p> and <h2> only. */}
            <div className="article-copy mx-auto max-w-3xl" dangerouslySetInnerHTML={{ __html: article.content }} />

            <div className="mx-auto mt-14 max-w-3xl rounded-3xl border border-blue-brand-light bg-blue-brand-soft p-8 text-center sm:p-10">
              <p className="text-lg font-bold text-ink">Put it to work on a live role</p>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
                Pick an open engineering position, build your next screening call around it, and submit through JobFolder.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <Link
                  href="/jobs"
                  className="inline-flex items-center justify-center rounded-pill bg-blue-brand px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-brand-dark"
                >
                  Browse open roles
                </Link>
                <Link
                  href="/recruiters/apply"
                  className="inline-flex items-center justify-center rounded-pill border border-gray-200 bg-white px-7 py-3 text-sm font-semibold text-ink transition-colors hover:border-blue-brand hover:text-blue-brand"
                >
                  Join the network
                </Link>
              </div>
            </div>

            <div className="mx-auto mt-10 max-w-3xl border-t border-gray-100 pt-8">
              <Link href={INSIGHTS_PATH} className="text-sm font-bold text-blue-brand hover:text-blue-brand-dark">
                ← All insights
              </Link>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
