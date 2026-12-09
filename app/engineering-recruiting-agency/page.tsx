import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { SITE_DESCRIPTION, SITE_NAME, absoluteUrl } from "@/lib/seo";
import { howSteps } from "@/lib/howItWorks";
import { jobStates } from "@/lib/jobStates";
import { categoryFacets, jobsInState } from "@/lib/jobTaxonomy";
import { listOpenJobs } from "@/lib/server/repo";

/* Employer-facing page for the head term "engineering recruiting agency".
   Written for companies that hire, not for job seekers (those land on /jobs).
   Everything factual here comes from the site's own copy and live job data,
   so it stays accurate as roles open and close. */
export const revalidate = 3600;

const TITLE = "Engineering Recruiting Agency for Civil, DOT and Infrastructure Hiring";
const DESCRIPTION = `${SITE_NAME} is an engineering recruiting agency for civil, transportation and DOT hiring. Specialist recruiters work each role, and every candidate is screened before a shortlist reaches you.`;
const PATH = "/engineering-recruiting-agency";

/* Parked for now: kept out of search and the sitemap until it's wanted. */
export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  robots: { index: false, follow: false },
  alternates: { canonical: PATH },
  openGraph: { title: TITLE, description: DESCRIPTION, url: PATH },
};

async function loadData() {
  try {
    const jobs = await listOpenJobs();
    return {
      categories: categoryFacets(jobs).slice(0, 8),
      states: jobStates
        .map((s) => ({ ...s, count: jobsInState(jobs, s.slug).length }))
        .filter((s) => s.count > 0)
        .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
        .slice(0, 12),
    };
  } catch {
    return { categories: [], states: [] };
  }
}

export default async function EngineeringRecruitingAgencyPage() {
  const { categories, states } = await loadData();

  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: TITLE,
    description: DESCRIPTION,
    url: absoluteUrl(PATH),
    about: { "@type": "Thing", name: "Engineering recruitment" },
  };

  return (
    <>
      <JsonLd schema={schema} />
      <Navbar />
      <main className="flex-1 bg-white">
        <section className="border-b border-line bg-white py-12 sm:py-16">
          <Container>
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">For hiring companies</p>
              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                Engineering recruiting agency for civil, DOT and infrastructure hiring
              </h1>
              <p className="mt-5 text-base leading-relaxed text-muted">{SITE_DESCRIPTION}</p>
              <Link
                href="/contact"
                className="mt-7 inline-flex rounded-pill bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark"
              >
                Talk to a recruiter
              </Link>
            </div>
          </Container>
        </section>

        {categories.length > 0 && (
          <section className="border-b border-line py-12 sm:py-14">
            <Container>
              <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Disciplines we recruit for</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
                Current open roles by discipline. Each count updates as roles are added or filled.
              </p>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {categories.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/jobs/category/${c.slug}`}
                      className="block rounded-2xl border border-line p-5 transition-colors hover:border-primary"
                    >
                      <p className="text-sm font-bold text-ink">{c.name}</p>
                      <p className="mt-1 text-xs text-muted">
                        {c.count} open {c.count === 1 ? "role" : "roles"}
                      </p>
                    </Link>
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        )}

        {states.length > 0 && (
          <section className="border-b border-line py-12 sm:py-14">
            <Container>
              <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">States with open roles</h2>
              <ul className="mt-6 flex flex-wrap gap-2">
                {states.map((s) => (
                  <li key={s.slug}>
                    <Link
                      href={`/jobs/state/${s.slug}`}
                      className="inline-flex rounded-pill border border-line px-3.5 py-1.5 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
                    >
                      {s.name}
                      <span className="ml-1.5 text-xs font-medium text-muted">{s.count}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </Container>
          </section>
        )}

        <section className="py-12 sm:py-14">
          <Container>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">How our recruiting works</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {howSteps.map((step) => (
                <Link
                  key={step.slug}
                  href={`/how-it-works/${step.slug}`}
                  className="rounded-2xl border border-line p-6 transition-colors hover:border-primary"
                >
                  <h3 className="text-base font-bold text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{step.summary}</p>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      </main>
      <Footer />
    </>
  );
}
