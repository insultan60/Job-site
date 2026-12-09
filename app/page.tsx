import Link from "next/link";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { OpenPositions } from "@/components/OpenPositions";
import { RecruiterFeeSection } from "@/components/RecruiterFeeSection";
import { SocialProof } from "@/components/SocialProof";
import { HowItWorks } from "@/components/HowItWorks";
import { Reasons } from "@/components/Reasons";
import { JoinOnDemand } from "@/components/JoinOnDemand";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui";
import { jobStates } from "@/lib/jobStates";
import { jobsInState } from "@/lib/jobTaxonomy";
import { listOpenJobs } from "@/lib/server/repo";

/* Links the homepage to the state pages that have open roles, busiest first.
   If the job lookup fails the block is simply left out. */
async function activeStates() {
  try {
    const jobs = await listOpenJobs();
    return jobStates
      .map((s) => ({ ...s, count: jobsInState(jobs, s.slug).length }))
      .filter((s) => s.count > 0)
      .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
      .slice(0, 12);
  } catch {
    return [];
  }
}

export default async function Home() {
  const states = await activeStates();

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-white">
        <Hero />

        <Reveal>
          <OpenPositions />
        </Reveal>

        {states.length > 0 && (
          <section className="bg-cream/50 pb-20 lg:pb-28">
            <Container>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="eyebrow uppercase tracking-wide">Find roles near you</p>
                  <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                    Engineering jobs by state
                  </h2>
                </div>
                <Link href="/jobs/state" className="text-sm font-semibold text-primary hover:underline">
                  All states →
                </Link>
              </div>

              <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
                {states.map((s) => (
                  <Link
                    key={s.slug}
                    href={`/jobs/state/${s.slug}`}
                    className="group flex flex-col rounded-2xl border border-line bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/25 hover:shadow-[0_20px_50px_-30px_rgba(23,19,15,0.35)]"
                  >
                    <h3 className="text-lg font-bold text-ink group-hover:text-primary">{s.name}</h3>
                    <p className="mt-1.5 text-sm text-muted">
                      {s.count} open {s.count === 1 ? "role" : "roles"}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-ink group-hover:text-primary">
                      View roles
                      <svg width="13" height="13" viewBox="0 0 20 20" fill="none" aria-hidden>
                        <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                  </Link>
                ))}
              </div>
            </Container>
          </section>
        )}

        <Reveal>
          <RecruiterFeeSection />
        </Reveal>

        <Reveal>
          <SocialProof />
        </Reveal>

        <Reveal>
          <HowItWorks />
        </Reveal>

        <Reveal>
          <Reasons />
        </Reveal>

        <Reveal>
          <JoinOnDemand />
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
