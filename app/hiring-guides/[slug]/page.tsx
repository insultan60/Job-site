import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { photo } from "@/components/images";
import { guides, getGuide } from "@/lib/hiringGuides";
import { absoluteUrl, SITE_NAME } from "@/lib/seo";

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return { title: "Hiring Guides" };

  const url = `/hiring-guides/${guide.slug}`;
  return {
    title: guide.title,
    description: guide.summary,
    keywords: guide.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: guide.title,
      description: guide.summary,
      url,
    },
    twitter: {
      card: "summary_large_image",
      title: guide.title,
      description: guide.summary,
    },
  };
}

const arrowIcon = (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

export default async function HiringGuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  const others = guides.filter((g) => g.slug !== guide.slug).slice(0, 3);

  /* No datePublished/dateModified: we have no editorial dates to assert, and a
     fabricated one is worse than an absent one. Add them when the guides get
     real publication dates. */
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.summary,
    url: absoluteUrl(`/hiring-guides/${guide.slug}`),
    author: { "@type": "Organization", name: SITE_NAME },
    publisher: { "@id": absoluteUrl("/#organization") },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": absoluteUrl(`/hiring-guides/${guide.slug}`),
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      {
        "@type": "ListItem",
        position: 2,
        name: "Hiring guides",
        item: absoluteUrl("/hiring-guides"),
      },
      {
        "@type": "ListItem",
        position: 3,
        name: guide.title,
        item: absoluteUrl(`/hiring-guides/${guide.slug}`),
      },
    ],
  };

  return (
    <>
      <JsonLd schema={[articleSchema, breadcrumbSchema]} />
      <Navbar />
      <main className="flex-1 bg-white">
        {/* Hero — same visual language as the state landing pages. */}
        <section className="relative overflow-hidden bg-blue-brand-dark">
          <div className="absolute inset-0">
            <Image
              src={photo.engineersSiteReview.src}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-brand-dark via-blue-brand-dark/90 to-blue-brand-dark/60" />
            <div
              aria-hidden
              className="absolute inset-0 opacity-15"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />
          </div>

          <Container className="relative py-16 sm:py-20 lg:py-24">
            <nav className="text-xs font-semibold text-blue-100" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-white">Home</Link>
              <span className="mx-1.5 opacity-50">/</span>
              <Link href="/hiring-guides" className="hover:text-white">Hiring guides</Link>
            </nav>

            <div className="mt-7 flex flex-wrap items-center gap-2">
              <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-100">
                Hiring guide
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-blue-100">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                {guide.readingTime}
              </span>
            </div>

            <h1 className="mt-5 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              {guide.title}
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-blue-100 sm:text-xl">
              {guide.intro}
            </p>
          </Container>
        </section>

        {/* Body */}
        <section className="py-14 sm:py-20">
          <Container>
            <div className="grid gap-12 lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-16">
              {/* Sidebar */}
              <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
                {/* On-page contents — helps readers and gives crawlers the
                    section headings as internal anchors. */}
                <nav aria-label="On this page" className="rounded-2xl border border-line bg-white p-5 shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted">On this page</p>
                  <ol className="mt-4 space-y-1">
                    {guide.sections.map((s, i) => (
                      <li key={s.heading}>
                        <a
                          href={`#${slugify(s.heading)}`}
                          className="group flex items-start gap-3 rounded-xl px-2 py-2 text-sm font-semibold text-muted transition-colors hover:bg-blue-brand-soft hover:text-blue-brand"
                        >
                          <span className="mt-0.5 text-xs font-black text-blue-brand">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span className="leading-snug">{s.heading}</span>
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>

                <div className="hidden rounded-2xl bg-blue-brand p-5 text-white lg:block">
                  <p className="text-sm font-bold">Hiring right now?</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-blue-100">
                    Specialist recruiters work every role, and every candidate is screened.
                  </p>
                  <Link
                    href="/contact"
                    className="mt-4 inline-flex items-center gap-1.5 rounded-pill bg-amber-400 px-4 py-2 text-xs font-bold text-blue-brand-dark transition-colors hover:bg-amber-300"
                  >
                    Talk to us
                    {arrowIcon}
                  </Link>
                </div>
              </aside>

              {/* Article */}
              <article className="max-w-3xl">
                <div className="space-y-14">
                  {guide.sections.map((s, i) => (
                    <div key={s.heading} id={slugify(s.heading)} className="scroll-mt-24">
                      <div className="flex items-center gap-4">
                        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-blue-brand-soft text-sm font-black text-blue-brand">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                          {s.heading}
                        </h2>
                      </div>

                      <div className="mt-5 space-y-4">
                        {s.body.map((p) => (
                          <p key={p.slice(0, 40)} className="text-[17px] leading-8 text-muted">
                            {p}
                          </p>
                        ))}
                      </div>

                      {s.bullets && (
                        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                          {s.bullets.map((b) => (
                            <li
                              key={b}
                              className="flex gap-3 rounded-2xl border border-line bg-cream/40 p-4"
                            >
                              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-blue-brand text-white">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                                  <path d="M5 12l5 5L20 7" />
                                </svg>
                              </span>
                              <span className="text-sm font-medium leading-relaxed text-ink">{b}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {i < guide.sections.length - 1 && (
                        <div className="mt-14 h-px bg-line" aria-hidden />
                      )}
                    </div>
                  ))}
                </div>
              </article>
            </div>
          </Container>
        </section>

        {/* CTA card */}
        <section className="bg-white pb-16 sm:pb-20">
          <Container>
            <div className="relative overflow-hidden rounded-3xl bg-blue-brand-dark px-8 py-12 sm:px-12 sm:py-14">
              <div
                aria-hidden
                className="absolute inset-0 opacity-15"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                  backgroundSize: "48px 48px",
                }}
              />
              <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-xl">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-300">For hiring teams</p>
                  <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    Hiring for a role like this?
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-blue-100">
                    We put a network of specialist recruiters on the brief and screen
                    every candidate before you see them. You pay only on the hire.
                  </p>
                </div>
                <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                  <Link
                    href="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-pill bg-amber-400 px-6 py-3 text-sm font-bold text-blue-brand-dark transition-colors hover:bg-amber-300"
                  >
                    Talk to us about hiring
                    {arrowIcon}
                  </Link>
                  <Link
                    href="/jobs"
                    className="inline-flex items-center justify-center rounded-pill border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    Browse open roles
                  </Link>
                </div>
              </div>
            </div>
          </Container>
        </section>

        {/* Related guides */}
        {others.length > 0 && (
          <section className="bg-cream/50 py-16 sm:py-20">
            <Container>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="eyebrow uppercase tracking-wide">Keep reading</p>
                  <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink">
                    More hiring guides
                  </h2>
                </div>
                <Link href="/hiring-guides" className="text-sm font-semibold text-primary hover:underline">
                  All guides →
                </Link>
              </div>
              <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {others.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/hiring-guides/${g.slug}`}
                    className="group flex flex-col rounded-2xl border border-line bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-[0_20px_50px_-30px_rgba(23,19,15,0.35)]"
                  >
                    <span className="text-xs font-bold uppercase tracking-wider text-blue-brand">
                      {g.readingTime}
                    </span>
                    <h3 className="mt-3 text-lg font-bold leading-snug text-ink group-hover:text-primary">
                      {g.title}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                      {g.summary}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-ink group-hover:text-primary">
                      Read guide
                      {arrowIcon}
                    </span>
                  </Link>
                ))}
              </div>
            </Container>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}

/** Heading → anchor id, for the on-page contents links. */
function slugify(heading: string) {
  return heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
