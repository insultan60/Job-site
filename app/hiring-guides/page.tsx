import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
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

/* Same layout as the career guides index (app/career-guides/page.tsx). */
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

  return (
    <>
      <JsonLd schema={listSchema} />
      <Navbar />
      <main className="flex-1">
        <PageHero
          eyebrow="Hiring resources"
          title="Hiring guides for engineering and DOT teams"
          lead="Straightforward guidance on the things that decide whether an engineering search fills or stalls — licensure, discipline fit, prequalification, inspection certifications, and the fee models behind external recruitment."
          photo={photo.highwayInterchange}
          actions={[
            { label: "Talk to us about hiring", href: "/contact" },
            { label: "Browse open roles", href: "/jobs" },
          ]}
        />

        <section className="bg-white py-16 sm:py-20">
          <Container>
            <div className="mx-auto max-w-4xl">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-brand">Choose a guide</p>
                <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Start with the hiring challenge you have</h2>
              </div>
              <div className="mt-10 divide-y divide-gray-100 border-y border-gray-100">
                {guides.map((guide, i) => (
                  <Link
                    key={guide.slug}
                    href={`/hiring-guides/${guide.slug}`}
                    className="group grid gap-4 py-6 transition-colors sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:gap-6"
                  >
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-blue-brand-soft text-sm font-extrabold text-blue-brand">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-ink transition-colors group-hover:text-blue-brand">{guide.title}</h3>
                      <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">{guide.summary}</p>
                    </div>
                    <span className="text-sm font-bold text-blue-brand">{guide.readingTime}</span>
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
