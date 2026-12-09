import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { cache } from "react";
import { listOpenJobs } from "@/lib/server/repo";
import { categoryFacets, jobsInState, stateOf, titleFromSlug } from "@/lib/jobTaxonomy";
import { LandingJobList, FacetLinks } from "@/components/jobs/LandingJobList";
import { SITE_NAME, absoluteUrl } from "@/lib/seo";
import { getJobState, jobStates } from "@/lib/jobStates";
import { getStateGuide } from "@/lib/stateGuides";
import { jobMarkets } from "@/lib/jobMarkets";
import { careerGuides } from "@/lib/careerGuides";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui";
import { photo } from "@/components/images";

export const revalidate = 3600;
export const dynamicParams = false;

const loadJobs = cache(() => listOpenJobs());

/* States whose Search Console queries are "engineering jobs in <state>": their
   titles name the live cities, and their market guide is shown alongside the
   roles rather than only when the state has none. */
const JOBS_QUERY_STATES = ["new-york", "maine", "california", "washington-dc"];

/* States whose guide is shown alongside live roles. Florida is here because
   its queries are about infrastructure and FDOT context. */
const GUIDE_WITH_ROLES_STATES = [...JOBS_QUERY_STATES, "florida"];

/* "Engineering Jobs in <state> | <city>, <city>, <city>", dropping cities from
   the end until it fits the ~60 characters Google shows. The first city is
   always kept. */
function cityTitle(state: string, cities: string[]): string {
  const base = `Engineering Jobs in ${state}`;
  for (let count = Math.min(3, cities.length); count > 1; count--) {
    const title = `${base} | ${cities.slice(0, count).join(", ")}`;
    if (title.length <= 60) return title;
  }
  return cities.length > 0 ? `${base} | ${cities[0]}` : base;
}

export function generateStaticParams() {
  return jobStates.map((state) => ({ slug: state.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const jobs = await loadJobs().catch(() => []);
  const matching = jobsInState(jobs, slug);
  const state = getJobState(slug);
  const name = state?.name || (matching[0] && stateOf(matching[0].location)) || titleFromSlug(slug);
  const guide = getStateGuide(slug);
  const isMarketInformationPage = Boolean(guide) && matching.length === 0;
  const isJobsQueryState = JOBS_QUERY_STATES.includes(slug);
  const isCityTitleWithRoles = isJobsQueryState && matching.length > 0;
  /* Use the current job records rather than a fixed city list, so this stays
     truthful when roles are added, filled, or moved. */
  const roleCities = isCityTitleWithRoles
    ? [...matching.reduce((counts, job) => {
        const city = job.location.split(",")[0]?.trim();
        if (city) counts.set(city, (counts.get(city) ?? 0) + 1);
        return counts;
      }, new Map<string, number>())]
        /* Busiest cities first, so the title leads with where most roles are. */
        .sort((a, b) => b[1] - a[1])
        .map(([city]) => city === "New York" ? "New York City" : city)
    : [];
  const roleTitles = isCityTitleWithRoles
    ? matching.slice(0, 2).map((job) => job.title)
    : [];
  const titleCities = roleCities.map((city) => city === "New York City" ? "NYC" : city);
  const title = isMarketInformationPage
    ? isJobsQueryState
      /* Searchers on these states use "jobs" queries, so keep the term in the
         title even while no role is open. */
      ? `Engineering Jobs in ${name}: Market and Infrastructure Guide`
      : `Engineering Market and Infrastructure in ${name}`
    : isCityTitleWithRoles
    ? cityTitle(name, titleCities)
    : matching.length > 0
    ? `Engineering Jobs in ${name} - ${matching.length} Open Role${matching.length === 1 ? "" : "s"}`
    : `Engineering Jobs and Infrastructure Resources in ${name}`;
  const description = isMarketInformationPage
    ? `An overview of ${name}'s transportation systems, infrastructure programs and engineering work on ${SITE_NAME}.`
    : isCityTitleWithRoles
    ? `Browse ${matching.length} open engineering job${matching.length === 1 ? "" : "s"} in ${roleCities.slice(0, 3).join(", ")}${slug === "new-york" ? "" : `, ${name}`}. Current opportunities include ${roleTitles.join(" and ")}.`
    : matching.length > 0
    ? `${matching.length} open engineering, DOT and infrastructure role${matching.length === 1 ? "" : "s"} in ${name} on ${SITE_NAME}.`
    : `Engineering job listings and official infrastructure resources for ${name} on ${SITE_NAME}.`;

  /* A state with no open roles and no market guide has nothing useful on it.
     Keep it out of search until it gets roles or a guide; it comes back
     automatically, with no redeploy, once either exists. */
  const isThinState = matching.length === 0 && !guide;

  return {
    title,
    description,
    alternates: { canonical: absoluteUrl(`/jobs/state/${slug}`) },
    openGraph: { title, description, url: absoluteUrl(`/jobs/state/${slug}`) },
    ...(isThinState ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function StateJobsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const jobs = await loadJobs().catch(() => []);
  const matching = jobsInState(jobs, slug);
  const state = getJobState(slug);
  const name = state?.name || (matching[0] && stateOf(matching[0].location)) || titleFromSlug(slug);
  const guide = getStateGuide(slug);
  const isMarketInformationPage = Boolean(guide) && matching.length === 0;
  /* New York is already gaining relevant search visibility. Its researched
     market guide gives visitors useful local context alongside the current
     roles, without claiming that an unavailable role is open. Florida's guide
     is also shown because its Search Console queries are about infrastructure
     and FDOT context, while its roles remain the primary page content. */
  const showMarketGuide = Boolean(guide) && (matching.length === 0 || GUIDE_WITH_ROLES_STATES.includes(slug));
  const categories = categoryFacets(matching);
  const showRoleFocus = GUIDE_WITH_ROLES_STATES.includes(slug) && matching.length > 0;
  const stateLocations = showRoleFocus
    ? [...matching.reduce((counts, job) => {
        const city = job.location.split(",")[0]?.trim();
        if (city) counts.set(city, (counts.get(city) ?? 0) + 1);
        return counts;
      }, new Map<string, number>())]
        .map(([city, count]) => ({
          city,
          label: city === "New York" ? "New York City" : city,
          count,
          market: jobMarkets.find((market) => market.stateSlug === slug && market.city === city),
        }))
        .sort((a, b) => b.count - a.count || a.label.localeCompare(b.label))
    : [];
  const stateFacets = jobStates.map((item) => ({
    name: item.name,
    slug: item.slug,
    count: jobsInState(jobs, item.slug).length,
  }));
  const pageSchema = isMarketInformationPage ? {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Engineering Market and Infrastructure in ${name}`,
    description: `An overview of ${name}'s transportation systems, infrastructure programs and engineering work.`,
    url: absoluteUrl(`/jobs/state/${slug}`),
  } : {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: `Engineering Jobs in ${name}`,
    url: absoluteUrl(`/jobs/state/${slug}`),
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: matching.length,
      itemListElement: matching.map((job, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: absoluteUrl(`/jobs/${encodeURIComponent(job.id)}`),
        name: job.title,
      })),
    },
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
      { "@type": "ListItem", position: 2, name: "Jobs", item: absoluteUrl("/jobs") },
      { "@type": "ListItem", position: 3, name: "Jobs by state", item: absoluteUrl("/jobs/state") },
      { "@type": "ListItem", position: 4, name, item: absoluteUrl(`/jobs/state/${slug}`) },
    ],
  };

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-white">
        <section className="relative overflow-hidden bg-blue-brand-dark">
          <div className="absolute inset-0">
            <Image
              src={photo.heroInterview.src}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-blue-brand-dark/80 via-blue-brand-dark/65 to-blue-brand-dark/85" />
            <div
              aria-hidden
              className="absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
                backgroundSize: "48px 48px",
              }}
            />
          </div>
          <Container className="relative grid gap-8 py-12 sm:py-16 lg:h-[400px] lg:grid-cols-[1fr_auto] lg:items-center lg:py-20">
            <div className="max-w-2xl">
              <nav className="text-xs font-semibold text-blue-100" aria-label="Breadcrumb">
                <Link href="/jobs" className="hover:text-white">All jobs</Link>
                <span className="mx-1.5 opacity-50">/</span>
                <Link href="/jobs/state" className="hover:text-white">States</Link>
                <span className="mx-1.5 opacity-50">/</span>
                <span className="text-white">{name}</span>
              </nav>
              <span className="mt-7 inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-blue-100">
                {isMarketInformationPage ? "Engineering market guide" : `${matching.length} open ${matching.length === 1 ? "role" : "roles"}`}
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                {isMarketInformationPage ? `Engineering work in ${name}` : `Engineering jobs in ${name}`}
              </h1>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-blue-100">
                {isMarketInformationPage
                  ? "An overview of transportation systems, infrastructure programs and engineering work across the state."
                  : `Current positions listed on JobFolder for ${name}.`}
              </p>
            </div>
            <div className="w-full rounded-2xl border border-white/15 bg-white/10 p-6 text-center backdrop-blur-sm lg:w-72">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-100">
                {isMarketInformationPage ? `${name} infrastructure` : "Available now"}
              </p>
              {isMarketInformationPage ? (
                <p className="mt-3 text-lg font-extrabold leading-snug text-white">Transportation and engineering systems</p>
              ) : (
                <>
                  <p className="mt-1 text-4xl font-extrabold tracking-tight text-white">{matching.length}</p>
                  <p className="mt-1 text-sm text-blue-100">open {matching.length === 1 ? "position" : "positions"}</p>
                </>
              )}
              <div className="mt-5 border-t border-white/15 pt-5">
                <Link
                  href="/jobs"
                  className="inline-flex w-full justify-center rounded-pill bg-amber-400 px-4 py-2.5 text-sm font-bold text-blue-brand-dark transition-colors hover:bg-amber-300"
                >
                  Browse all jobs
                </Link>
              </div>
            </div>
          </Container>
        </section>

        <section className="bg-white py-10 sm:py-14">
          <Container>
            {!isMarketInformationPage && (
              <div className="grid gap-8 lg:grid-cols-[15rem_minmax(0,1fr)]">
              <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
                <div className="rounded-2xl border border-line bg-white p-5 shadow-sm">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted">Browse jobs</p>
                  <div className="mt-4 space-y-2">
                    <Link href="/jobs" className="block text-sm font-semibold text-ink hover:text-primary">
                      All open roles
                    </Link>
                    <Link href="/jobs/state" className="block text-sm font-semibold text-primary">
                      Jobs by state
                    </Link>
                  </div>
                </div>

                {categories.length > 0 && (
                  <div className="rounded-2xl border border-line bg-white p-5 shadow-sm">
                    <p className="text-xs font-bold uppercase tracking-wider text-muted">Categories in {name}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {categories.map((category) => (
                        <Link
                          key={category.slug}
                          href={`/jobs/category/${category.slug}`}
                          className="rounded-pill border border-line px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
                        >
                          {category.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </aside>

              <div className="rounded-2xl border border-line bg-white p-5 shadow-sm sm:p-7">
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-primary">Current openings</p>
                    <h2 className="mt-1 text-xl font-extrabold tracking-tight text-ink">
                      {matching.length} job{matching.length === 1 ? "" : "s"} found
                    </h2>
                  </div>
                  <Link href="/jobs" className="text-sm font-semibold text-primary hover:text-primary-dark">
                    View all jobs
                  </Link>
                </div>

                {matching.length > 0 ? (
                  <LandingJobList jobs={matching} />
                ) : (
                  <div className="mt-5 rounded-2xl border border-dashed border-line p-10 text-center">
                    <h2 className="font-bold text-ink">No open roles in {name} right now</h2>
                    <p className="mt-2 text-sm text-muted">Browse all current roles to continue your search.</p>
                    <Link
                      href="/jobs"
                      className="mt-5 inline-flex rounded-pill bg-primary px-5 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark"
                    >
                      Browse all jobs
                    </Link>
                  </div>
                )}
              </div>
              </div>
            )}

          </Container>
        </section>

        {showRoleFocus && (
        <section className="border-b border-line bg-white py-12 sm:py-16">
            <Container>
              <div className="max-w-4xl">
                <p className="text-xs font-bold uppercase tracking-wider text-primary">Current role focus</p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                  {name} engineering opportunities by discipline
                </h2>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
                  The areas below are calculated from the current live {name} roles and update as jobs are added or filled.
                </p>
                <div className="mt-7 grid border-y border-line sm:grid-cols-2 lg:grid-cols-4">
                  {categories.map((category) => (
                    <Link key={category.slug} href={`/jobs/category/${category.slug}`} className="border-b border-line px-4 py-5 transition-colors hover:bg-slate-50 hover:text-primary sm:border-r lg:last:border-r-0">
                      <p className="text-2xl font-extrabold tracking-tight text-primary">{category.count}</p>
                      <p className="mt-1 text-sm font-bold text-ink">{category.name}</p>
                      <p className="mt-1 text-xs text-muted">open {category.count === 1 ? "role" : "roles"}</p>
                    </Link>
                  ))}
                </div>
                {stateLocations.length > 0 && (
                  <div className="mt-8">
                    <h3 className="text-sm font-bold text-ink">Current {name} locations</h3>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {stateLocations.map((location) => location.market ? (
                        <Link key={location.city} href={`/jobs/city/${location.market.slug}`} className="rounded-pill border border-line bg-white px-3.5 py-1.5 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary">
                          {location.label}<span className="ml-1.5 text-xs font-medium text-muted">{location.count}</span>
                        </Link>
                      ) : (
                        <span key={location.city} className="rounded-pill border border-line bg-white px-3.5 py-1.5 text-sm font-semibold text-ink">
                          {location.label}<span className="ml-1.5 text-xs font-medium text-muted">{location.count}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </Container>
          </section>
        )}

        {showMarketGuide && guide && (
          <section className="border-b border-line bg-white py-12 sm:py-16">
            <Container>
              <div className="max-w-4xl">
                <p className="text-xs font-bold uppercase tracking-wider text-primary">Local market</p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Engineering work in <span className="text-primary">{name}</span></h2>
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">{guide.summary}</p>
                <div className="mt-7 divide-y divide-line border-y border-line">
                  {guide.sections.map((section) => (
                    <article key={section.title} className="grid gap-2 py-5 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-6">
                      <h3 className="border-l-2 border-primary pl-3 text-sm font-bold text-ink">{section.title}</h3>
                      <p className="text-sm leading-relaxed text-muted">{section.body}</p>
                    </article>
                  ))}
                </div>
              </div>
            </Container>
          </section>
        )}

        {slug === "new-york" && (
          <section className="bg-white pt-12 pb-5 sm:pt-16 sm:pb-7">
            <Container>
              <div className="max-w-4xl">
                <p className="text-xs font-bold uppercase tracking-wider text-primary">Career resources</p>
                <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">Explore New York engineering careers</h2>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">Practical career guides for the engineering work and project settings represented across New York.</p>
                <div className="mt-7 divide-y divide-gray-100 border-y border-gray-100">
                  {careerGuides.map((careerGuide) => (
                    <Link key={careerGuide.slug} href={`/career-guides/${careerGuide.slug}`} className="group flex items-center justify-between gap-4 py-5">
                      <div>
                        <h3 className="text-base font-bold text-ink transition-colors group-hover:text-primary">{careerGuide.title}</h3>
                        <p className="mt-1 text-sm text-muted">{careerGuide.summary}</p>
                      </div>
                      <span className="shrink-0 text-sm font-bold text-primary">{careerGuide.readingTime}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </Container>
          </section>
        )}

        <section className={slug === "new-york" ? "bg-white pb-10 pt-5 sm:pb-14 sm:pt-7" : "bg-white py-10 sm:py-14"}>
          <Container>
            <FacetLinks title="Explore other states" basePath="/jobs/state" facets={stateFacets} activeSlug={slug} className="mt-0 pt-0" />
          </Container>
        </section>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify([pageSchema, breadcrumbSchema]).replace(/</g, "\\u003c") }}
      />
    </>
  );
}
