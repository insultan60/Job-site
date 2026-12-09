import { jobStates } from "@/lib/jobStates";
import { SITE_URL } from "@/lib/seo";
import { getStateGuide } from "@/lib/stateGuides";
import { jobsInState } from "@/lib/jobTaxonomy";
import { listOpenJobs } from "@/lib/server/repo";

export const revalidate = 3600;

/* Only states that have open roles or a market guide. A state with neither is
   noindexed on its own page, so listing it here would send Google mixed
   signals. If the job lookup fails, fall back to every state rather than
   publishing an empty sitemap. */
export async function GET() {
  const lastModified = new Date().toISOString();

  let jobs: Awaited<ReturnType<typeof listOpenJobs>> | null = null;
  try {
    jobs = await listOpenJobs();
  } catch {
    jobs = null;
  }

  const indexable = jobStates.filter(
    (state) =>
      jobs === null ||
      jobsInState(jobs, state.slug).length > 0 ||
      Boolean(getStateGuide(state.slug)),
  );

  const urls = indexable
    .map(
      (state) => `  <url>\n    <loc>${SITE_URL}/jobs/state/${state.slug}</loc>\n    <lastmod>${lastModified}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.7</priority>\n  </url>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
