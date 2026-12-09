import { cache } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Container } from "@/components/ui";
import { JsonLd } from "@/components/JsonLd";
import { JobDetailView } from "@/components/JobDetailView";
import { jobPostingSchema } from "@/lib/jobSchema";
import { getOpenJob } from "@/lib/server/repo";
import { relatedLinksForJob } from "@/lib/jobLinks";

/* Server component on purpose — this is the one page on the site Google Jobs
   actually cares about. Fetching during SSR (rather than the old client
   useEffect) is what makes the <title>/description below and the JobPosting
   JSON-LD reliably eligible for Google Jobs, not just ordinary search. See
   SEO.md's "JobPosting caveat". */
export const revalidate = 300;

/* generateMetadata and the page body both need the job; React's cache()
   dedupes identical calls within one render pass so that's one DB query per
   request, not two. */
const loadJob = cache((id: string) => getOpenJob(id));

function metaDescription(text: string): string {
  const clean = text.trim().replace(/\s+/g, " ");
  return clean.length > 160 ? `${clean.slice(0, 157)}…` : clean;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const job = await loadJob(id);
  /* notFound() here, not a placeholder title: metadata resolves before the
     response starts, so this is what turns a closed or unknown role into a
     real 404. Left to the page body, the 200 status had already been sent,
     and Google saw a soft 404 that kept filled roles in Google Jobs. */
  if (!job) notFound();

  const url = `/jobs/${job.id}`;
  const description = metaDescription(
    job.description || `${job.title} at ${job.company || "a JobFolder client"}.`,
  );

  /* Location, not company.
   *
   * Every imported role now carries the same "Confidential Client", so the
   * company added twenty characters of nothing and left genuinely different
   * roles sharing one title — two "Bridge Practice Leader at Confidential
   * Client" pages competing with each other in the index. The location is
   * what distinguishes them, and "<role> <city>" is what people actually
   * search. Falls back to the bare title when a role has no location. */
  return {
    title: `${job.title}${job.location ? ` — ${job.location}` : ""}`,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", title: job.title, description, url },
  };
}

export default async function JobDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const job = await loadJob(id);
  if (!job) notFound();

  return (
    <>
      {/* Google Jobs eligibility — rendered server-side now, not injected
          after hydration. */}
      <JsonLd schema={jobPostingSchema(job)} />
      <Navbar />
      <main className="flex-1 bg-white">
        <Container className="py-12 lg:py-16">
          <Link
            href="/jobs"
            className="text-sm font-semibold text-muted hover:text-ink"
          >
            ← All jobs
          </Link>

          <JobDetailView job={job} />

          <nav aria-label="Related jobs" className="mt-12 border-t border-line pt-8">
            <p className="text-xs font-bold uppercase tracking-wider text-muted">Keep looking</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {relatedLinksForJob(job).map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex rounded-pill border border-line px-3.5 py-1.5 text-sm font-semibold text-ink transition-colors hover:border-primary hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </Container>
      </main>
      <Footer />
    </>
  );
}
