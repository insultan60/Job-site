import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { photo } from "@/components/images";
import { guides } from "@/lib/hiringGuides";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Hiring Guides — How to Hire Civil & DOT Engineers",
  description:
    "Practical guides to hiring engineering talent: PE licensure and when you actually need it, DOT prequalification and funding cycles, CEI inspection staffing, contingency vs retained search, and writing a job spec that fills.",
  keywords: [
    "how to hire civil engineers",
    "engineering hiring guide",
    "hiring engineers for DOT projects",
    "CEI inspection staffing",
    "contingency vs retained search",
    "engineering job description",
  ],
  alternates: { canonical: "/hiring-guides" },
  openGraph: {
    title: "Hiring Guides — How to Hire Civil & DOT Engineers",
    description:
      "Practical guides to hiring engineering talent — licensure, DOT programmes, inspection staffing and search models.",
    url: "/hiring-guides",
  },
};

const gridPattern = {
  backgroundImage:
    "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
  backgroundSize: "48px 48px",
};

const arrowIcon = (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-hover:translate-x-1" aria-hidden>
    <path d="M5 12h14M12 5l7 7-7 7" />
  </svg>
);

export default function HiringGuidesPage() {
  const listSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "JobFolder hiring guides",
    itemListElement: guides.map((g, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: g.title,
      url: absoluteUrl(`/hiring-guides/${g.slug}`),
    })),
  };

  /* The newest guide (last in the list) is featured; the rest form the grid. */
  const featured = guides[guides.length - 1];
  const rest = guides.slice(0, -1);

  return (
    <>
      <JsonLd schema={listSchema} />
      <Navbar />
      <main className="flex-1 bg-white">
        {/* Hero */}
        <section className="relative overflow-hidden bg-blue-brand-dark">
          <div className="absolute inset-0">
            <Image
              src={photo.highwayInterchange.src}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-brand-dark via-blue-brand-dark/90 to-blue-brand-dark/55" />
            <div aria-hidden className="absolute inset-0 opacity-15" style={gridPattern} />
          </div>

          <Container className="relative py-16 sm:py-20 lg:py-24">
            <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-100">
              Resources · {guides.length} guides
            </span>
            <h1 className="mt-5 max-w-3xl text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
              Hiring guides for engineering and DOT teams
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-blue-100">
              Straightforward guidance on the things that decide whether an
              engineering search fills or stalls — licensure, discipline fit,
              prequalification, inspection certifications, and the fee models
              behind external recruitment.
            </p>
          </Container>
        </section>

        {/* Featured guide */}
        {featured && (
          <section className="pt-14 sm:pt-20">
            <Container>
              <p className="eyebrow uppercase tracking-wide">Latest guide</p>
              <Link
                href={`/hiring-guides/${featured.slug}`}
                className="group mt-5 grid overflow-hidden rounded-3xl border border-line bg-white transition-all duration-200 hover:border-primary/25 hover:shadow-[0_30px_60px_-35px_rgba(23,19,15,0.4)] md:grid-cols-[1.1fr_1fr]"
              >
                <div className="relative min-h-56 md:min-h-full">
                  <Image
                    src={photo.engineerOnSite.src}
                    alt={photo.engineerOnSite.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex flex-col p-8 sm:p-10">
                  <span className="text-xs font-bold uppercase tracking-wider text-blue-brand">
                    {featured.readingTime}
                  </span>
                  <h2 className="mt-3 text-2xl font-extrabold leading-snug tracking-tight text-ink group-hover:text-primary sm:text-3xl">
                    {featured.title}
                  </h2>
                  <p className="mt-4 flex-1 text-base leading-relaxed text-muted">
                    {featured.summary}
                  </p>
                  <span className="mt-8 inline-flex items-center gap-1.5 text-sm font-bold text-blue-brand">
                    Read the guide
                    {arrowIcon}
                  </span>
                </div>
              </Link>
            </Container>
          </section>
        )}

        {/* All other guides */}
        {rest.length > 0 && (
          <section className="py-14 sm:py-20">
            <Container>
              <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                All hiring guides
              </h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {rest.map((g, i) => (
                  <Link
                    key={g.slug}
                    href={`/hiring-guides/${g.slug}`}
                    className="group flex flex-col rounded-2xl border border-line bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-[0_20px_50px_-30px_rgba(23,19,15,0.35)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-brand-soft text-sm font-black text-blue-brand">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="text-xs font-bold uppercase tracking-wider text-muted">
                        {g.readingTime}
                      </span>
                    </div>
                    <h3 className="mt-5 text-lg font-bold leading-snug text-ink group-hover:text-primary">
                      {g.title}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                      {g.summary}
                    </p>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-blue-brand">
                      Read the guide
                      {arrowIcon}
                    </span>
                  </Link>
                ))}
              </div>
            </Container>
          </section>
        )}

        {/* CTA card */}
        <section className="bg-white pb-16 sm:pb-20">
          <Container>
            <div className="relative overflow-hidden rounded-3xl bg-blue-brand-dark px-8 py-12 sm:px-12 sm:py-14">
              <div aria-hidden className="absolute inset-0 opacity-15" style={gridPattern} />
              <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-xl">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-300">For hiring teams</p>
                  <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    Rather have someone run the search?
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-blue-100">
                    Tell us the discipline, the licensure and the location.
                    We&apos;ll put the network on it and screen everything before it
                    reaches you.
                  </p>
                </div>
                <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                  <Link
                    href="/contact"
                    className="group inline-flex items-center justify-center gap-2 rounded-pill bg-amber-400 px-6 py-3 text-sm font-bold text-blue-brand-dark transition-colors hover:bg-amber-300"
                  >
                    Talk to us about hiring
                    {arrowIcon}
                  </Link>
                  <Link
                    href="/how-it-works"
                    className="inline-flex items-center justify-center rounded-pill border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
                  >
                    See how it works
                  </Link>
                </div>
              </div>
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
