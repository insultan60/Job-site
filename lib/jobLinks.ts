import type { Job } from "./jobs";
import { jobStates } from "./jobStates";
import { jobMarkets } from "./jobMarkets";
import { jobsInState, slugify } from "./jobTaxonomy";

export type RelatedLink = { href: string; label: string };

/* Catch-all buckets have no landing page (see NON_LANDING_CATEGORIES in
   jobTaxonomy), so they must not be linked to either. */
const NON_LANDING = new Set(["other", "uncategorised", "uncategorized"]);


/* Links from a single job page to the landing pages that describe its state,
   city and discipline. These pages pass ranking strength to one another, and
   a job page is the place people arrive from search. Only links to pages that
   exist are returned. */
export function relatedLinksForJob(job: Job): RelatedLink[] {
  const links: RelatedLink[] = [];

  const state = jobStates.find((s) => jobsInState([job], s.slug).length > 0);
  if (state) {
    links.push({ href: `/jobs/state/${state.slug}`, label: `More engineering jobs in ${state.name}` });

    const city = (job.location.split(",")[0] ?? "").trim();
    const market = jobMarkets.find(
      (m) => m.stateSlug === state.slug && m.city.toLowerCase() === city.toLowerCase(),
    );
    if (market) {
      links.push({ href: `/jobs/city/${market.slug}`, label: `Engineering jobs in ${market.city}` });
    }
  }

  const category = slugify(job.category || "");
  if (category && !NON_LANDING.has(category)) {
    links.push({ href: `/jobs/category/${category}`, label: `More ${job.category} jobs` });
  }

  links.push({ href: "/jobs", label: "Browse all open roles" });
  return links;
}
