import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { photo } from "@/components/images";
import { INSIGHTS_ORIGIN, INSIGHTS_PATH, listArticles, readingMinutes } from "@/lib/server/insights";

/* Insights — recruiter field notes published by the Metro PC Poster Tool
 * through /api/insights/webhook. The webhook calls revalidatePath on every
 * publish, so this page refreshes on demand; the long revalidate is only a
 * fallback. */
export const revalidate = 86400;

const TITLE = "Recruiter Insights | JobFolder";
const DESCRIPTION =
  "Field notes for recruiters on sourcing, screening, referrals and engineering recruiting, from the JobFolder network.";

export async function generateMetadata(): Promise<Metadata> {
  const articles = await listArticles();
  return {
    title: { absolute: TITLE },
    description: DESCRIPTION,
    alternates: { canonical: `${INSIGHTS_ORIGIN}${INSIGHTS_PATH}` },
    openGraph: { title: TITLE, description: DESCRIPTION, url: `${INSIGHTS_ORIGIN}${INSIGHTS_PATH}` },
    // An empty listing is a thin page; keep it out of the index until the
    // first article is published.
    ...(articles.length === 0 ? { robots: { index: false, follow: true } } : {}),
  };
}

const dateFmt = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export default async function InsightsPage() {
  const articles = await listArticles();

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "Blog",
      name: "JobFolder Insights",
      description: DESCRIPTION,
      url: `${INSIGHTS_ORIGIN}${INSIGHTS_PATH}`,
      publisher: { "@id": `${INSIGHTS_ORIGIN}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${INSIGHTS_ORIGIN}/` },
        { "@type": "ListItem", position: 2, name: "Insights", item: `${INSIGHTS_ORIGIN}${INSIGHTS_PATH}` },
      ],
    },
  ];

  return (
    <>
      <JsonLd schema={schema} />
      <Navbar />
      <main className="flex-1">
        <PageHero
          eyebrow="Insights"
          title="Field notes for engineering recruiters"
          lead="Practical notes on sourcing, screening and referring engineers: the questions to ask, what to listen for, and how to write a submission a hiring manager will act on."
          photo={photo.interviewHandshake}
          actions={[
            { label: "Browse open roles", href: "/jobs" },
            { label: "Join the network", href: "/recruiters/apply" },
          ]}
        />

        <section className="bg-white py-16 sm:py-20">
          <Container>
            <div className="mx-auto max-w-4xl">
              {articles.length > 0 ? (
                <>
                  <div className="max-w-2xl">
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-brand">Latest notes</p>
                    <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                      Read, then take it into your next screening call
                    </h2>
                  </div>
                  <div className="mt-10 divide-y divide-gray-100 border-y border-gray-100">
                    {articles.map((a) => (
                      <Link
                        key={a.slug}
                        href={`${INSIGHTS_PATH}/${a.slug}`}
                        className="group grid gap-3 py-7 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-8"
                      >
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-blue-brand">
                            {a.category}
                            <span className="px-2 text-gray-300">/</span>
                            <time dateTime={a.publishedAt} className="font-semibold normal-case tracking-normal text-muted">
                              {dateFmt.format(new Date(a.publishedAt))}
                            </time>
                          </p>
                          <h3 className="mt-2 text-lg font-bold text-ink transition-colors group-hover:text-blue-brand sm:text-xl">
                            {a.title}
                          </h3>
                          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">{a.excerpt}</p>
                        </div>
                        <span className="text-sm font-bold text-blue-brand">{readingMinutes(a.content)} min read</span>
                      </Link>
                    ))}
                  </div>
                </>
              ) : (
                <div className="mx-auto max-w-3xl rounded-3xl border border-blue-brand-light bg-blue-brand-soft p-8 text-center sm:p-10">
                  <p className="text-lg font-bold text-ink">The first field notes are on the way</p>
                  <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
                    In the meantime, see the engineering roles recruiters in the network are working right now.
                  </p>
                  <Link
                    href="/jobs"
                    className="mt-6 inline-flex items-center justify-center rounded-pill bg-blue-brand px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-brand-dark"
                  >
                    Browse open roles
                  </Link>
                </div>
              )}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
