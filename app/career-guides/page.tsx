import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { PageHero } from "@/components/PageHero";
import { photo } from "@/components/images";
import { careerGuides } from "@/lib/careerGuides";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: "Engineering Career Guides | JobFolder" },
  description: "Career guides for engineers exploring project engineering, engineering management, and infrastructure work in New York.",
  alternates: { canonical: "/career-guides" },
  openGraph: {
    title: "Engineering Career Guides | JobFolder",
    description: "Career guidance for engineers exploring project engineering, management, and infrastructure work.",
    url: "/career-guides",
  },
};

export default function CareerGuidesPage() {
  const listSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "JobFolder engineering career guides",
    itemListElement: careerGuides.map((guide, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: guide.title,
      url: absoluteUrl(`/career-guides/${guide.slug}`),
    })),
  };

  return (
    <>
      <JsonLd schema={listSchema} />
      <Navbar />
      <main className="flex-1">
        <PageHero
          eyebrow="Career resources"
          title="Engineering career guides for New York"
          lead="Clear, practical context for engineers exploring project delivery, engineering management, and public infrastructure work. These are career guides, not listings of current vacancies."
          photo={photo.engineerOnSite}
          actions={[
            { label: "Browse New York jobs", href: "/jobs/state/new-york" },
            { label: "Browse all jobs", href: "/jobs" },
          ]}
        />

        <section className="bg-white py-16 sm:py-20">
          <Container>
            <div className="mx-auto max-w-4xl">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-wider text-blue-brand">Choose a guide</p>
                <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Start with the work you want to do</h2>
              </div>
              <div className="mt-10 divide-y divide-gray-100 border-y border-gray-100">
              {careerGuides.map((guide) => (
                <Link
                  key={guide.slug}
                  href={`/career-guides/${guide.slug}`}
                  className="group grid gap-4 py-6 transition-colors sm:grid-cols-[auto_minmax(0,1fr)_auto] sm:items-center sm:gap-6"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-full bg-blue-brand-soft text-sm font-extrabold text-blue-brand">
                    {String(careerGuides.indexOf(guide) + 1).padStart(2, "0")}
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
