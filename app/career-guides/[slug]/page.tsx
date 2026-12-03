import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { photo } from "@/components/images";
import { careerGuides, getCareerGuide } from "@/lib/careerGuides";
import { absoluteUrl, SITE_NAME } from "@/lib/seo";

export function generateStaticParams() {
  return careerGuides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const guide = getCareerGuide(slug);
  if (!guide) return { title: "Engineering Career Guides" };

  const url = `/career-guides/${guide.slug}`;
  return {
    title: guide.title,
    description: guide.summary,
    keywords: guide.keywords,
    alternates: { canonical: url },
    openGraph: { type: "article", title: guide.title, description: guide.summary, url },
    twitter: { card: "summary_large_image", title: guide.title, description: guide.summary },
  };
}

export default async function CareerGuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const guide = getCareerGuide(slug);
  if (!guide) notFound();

  const others = careerGuides.filter((item) => item.slug !== guide.slug);
  const heroPhoto = guide.slug === "infrastructure-engineering-careers-new-york"
    ? photo.highwayInterchange
    : guide.slug === "engineering-manager-careers-new-york"
    ? photo.engineersSiteReview
    : photo.engineerOnSite;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.summary,
    url: absoluteUrl(`/career-guides/${guide.slug}`),
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: { "@id": absoluteUrl("/#organization") },
    mainEntityOfPage: { "@type": "WebPage", "@id": absoluteUrl(`/career-guides/${guide.slug}`) },
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Career guides", item: absoluteUrl("/career-guides") },
      { "@type": "ListItem", position: 3, name: guide.title, item: absoluteUrl(`/career-guides/${guide.slug}`) },
    ],
  };

  return (
    <>
      <JsonLd schema={[articleSchema, breadcrumbSchema]} />
      <Navbar />
      <main className="flex-1">
        <PageHero
          eyebrow={guide.readingTime}
          title={guide.title}
          lead={guide.intro}
          photo={heroPhoto}
          actions={[
            { label: "Browse New York jobs", href: "/jobs/state/new-york" },
            { label: "All career guides", href: "/career-guides" },
          ]}
        />

        <section className="bg-white py-16 sm:py-20">
          <Container>
            <div className="mx-auto grid max-w-5xl gap-12 lg:grid-cols-[12rem_minmax(0,1fr)]">
              <nav aria-label="On this page" className="h-fit border-l-2 border-blue-brand-light pl-4 lg:sticky lg:top-28">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-brand">In this guide</p>
                <ul className="mt-4 space-y-3">
                  {guide.sections.map((section) => (
                    <li key={section.heading}>
                      <a href={`#${slugify(section.heading)}`} className="text-sm font-semibold text-muted transition-colors hover:text-blue-brand">{section.heading}</a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div>
                {guide.sections.map((section) => (
                  <article key={section.heading} id={slugify(section.heading)} className="scroll-mt-24 border-b border-gray-100 py-8 first:pt-0 last:border-b-0 last:pb-0">
                    <h2 className="text-xl font-bold text-ink sm:text-2xl">{section.heading}</h2>
                    {section.body.map((paragraph) => <p key={paragraph.slice(0, 40)} className="mt-4 leading-relaxed text-muted">{paragraph}</p>)}
                    {section.bullets && (
                      <ul className="mt-5 space-y-2.5">
                        {section.bullets.map((bullet) => (
                          <li key={bullet} className="flex gap-3 text-muted"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-brand" /><span className="leading-relaxed">{bullet}</span></li>
                        ))}
                      </ul>
                    )}
                  </article>
                ))}
              </div>
            </div>
            <div className="mx-auto mt-12 max-w-3xl rounded-3xl border border-blue-brand-light bg-blue-brand-soft p-8 text-center sm:p-10">
              <p className="text-lg font-bold text-ink">Ready to explore open roles?</p>
              <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">Browse current engineering positions by state, discipline, and location.</p>
              <Link href="/jobs/state/new-york" className="mt-6 inline-flex items-center justify-center rounded-pill bg-blue-brand px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-brand-dark">Browse New York jobs</Link>
            </div>
          </Container>
        </section>

        <section className="bg-white py-16">
          <Container>
            <div className="mx-auto max-w-4xl">
            <h2 className="text-sm font-bold uppercase tracking-wider text-blue-brand">Related career guides</h2>
            <div className="mt-5 divide-y divide-gray-100 border-y border-gray-100">
              {others.map((item) => (
                <Link key={item.slug} href={`/career-guides/${item.slug}`} className="group flex items-center justify-between gap-4 py-5">
                  <div>
                    <h3 className="text-lg font-bold text-ink transition-colors group-hover:text-blue-brand">{item.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted">{item.summary}</p>
                  </div>
                  <span className="shrink-0 text-sm font-bold text-blue-brand">{item.readingTime}</span>
                </Link>
              ))}
            </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}

function slugify(heading: string) {
  return heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}
