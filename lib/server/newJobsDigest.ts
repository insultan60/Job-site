import "server-only";
import {
  claimNewJobsDigest,
  isEmailNotificationEnabled,
  listOpenJobsCreatedSince,
  listUsers,
  restoreNewJobsDigest,
  setSetting,
} from "./repo";
import { notifyNewJobsDigest } from "./notify";
import { audienceById } from "@/lib/audiences";
import { formatFee } from "@/lib/feeTiers";
import { SITE_URL } from "@/lib/seo";
import type { Job } from "@/lib/jobs";

/* The weekday "new jobs added, please review" email to approved recruiters.
 *
 * Client request: at most one email every 24 hours, Monday to Friday, to every
 * approved recruiter, listing the jobs added since the previous one.
 *
 * Triggered by the Vercel cron in vercel.json (GET /api/cron/new-jobs-digest,
 * 13:00 UTC Mon–Fri — 8am US Eastern in winter, 9am in summer). Everything
 * that decides whether to send lives here, not in the schedule, so a retry or
 * a second call on the same day is harmless:
 *
 * - Weekday check in US Eastern time, not UTC.
 * - One claim per Eastern calendar day (claimNewJobsDigest), atomic in SQL.
 * - "New" means created since the previous run, so Monday's email picks up
 *   anything added over the weekend and nothing is ever listed twice.
 * - No new jobs → nothing is sent.
 * - Admins can switch it off under Email alerts in the console.
 */

const TIME_ZONE = "America/New_York";
/** First run ever: treat the last day as "new" rather than the whole board. */
const FIRST_RUN_LOOKBACK_MS = 24 * 60 * 60 * 1000;
/** Jobs listed in the email; the rest are summarised as "…and N more". */
const MAX_LISTED = 10;
/* Same pacing as the admin broadcast: Brevo is comfortable with it, and it
   keeps a few hundred recipients well inside the route's maxDuration. */
const CONCURRENCY = 4;
const DEADLINE_MS = 50_000;

export type NewJobsDigestResult =
  | { status: "skipped"; reason: string }
  | {
      status: "sent" | "test";
      jobs: number;
      recipients: number;
      emailed: number;
      failed: string[];
      unsent: number;
    };

/** Calendar date and weekday in US Eastern time, e.g. ["2026-12-21", "Mon"]. */
function easternDay(now: Date): { day: string; weekday: string } {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
  }).formatToParts(now);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return { day: `${get("year")}-${get("month")}-${get("day")}`, weekday: get("weekday") };
}

function jobLine(job: Job): string {
  const fee = formatFee(job.feeTier);
  const where = job.remote ? "Remote" : job.location;
  return [job.title, where, fee && `Recruiter Fee ${fee}`].filter(Boolean).join(" — ");
}

/**
 * @param testTo When set, sends the email only to this address and touches no
 *   state: no weekday check, no claim. For checking how it looks.
 */
export async function runNewJobsDigest(
  { now = new Date(), testTo }: { now?: Date; testTo?: string } = {},
): Promise<NewJobsDigestResult> {
  const startedAt = Date.now();
  const { day, weekday } = easternDay(now);

  let previous: Awaited<ReturnType<typeof claimNewJobsDigest>> = null;
  if (!testTo) {
    if (!(await isEmailNotificationEnabled("newJobsDigest"))) {
      return { status: "skipped", reason: "Turned off under Email alerts in the console." };
    }
    if (weekday === "Sat" || weekday === "Sun") {
      return { status: "skipped", reason: `It's ${weekday} in US Eastern time; weekdays only.` };
    }
    previous = await claimNewJobsDigest(day, now.getTime(), FIRST_RUN_LOOKBACK_MS);
    if (!previous) {
      return { status: "skipped", reason: `Already ran for ${day}.` };
    }
  }

  const since = new Date(previous ? previous.lastRunMs : now.getTime() - FIRST_RUN_LOOKBACK_MS);
  const jobs = await listOpenJobsCreatedSince(since);
  if (jobs.length === 0) {
    return { status: "skipped", reason: `No new jobs since ${since.toISOString()}.` };
  }

  const verified = audienceById("verified");
  const recipients = testTo
    ? [{ name: "", email: testTo }]
    : (await listUsers())
        .filter((u) => verified?.matches(u) && u.email)
        .map((u) => ({ name: u.name, email: u.email }));

  const lines = jobs.slice(0, MAX_LISTED).map(jobLine);
  const moreCount = Math.max(0, jobs.length - MAX_LISTED);
  let emailed = 0;
  const failed: string[] = [];
  let cursor = 0;

  async function worker() {
    while (cursor < recipients.length) {
      if (Date.now() - startedAt > DEADLINE_MS) return;
      const person = recipients[cursor++];
      try {
        await notifyNewJobsDigest({
          name: person.name,
          email: person.email,
          jobCount: jobs.length,
          lines,
          moreCount,
          jobsUrl: `${SITE_URL}/jobs`,
        });
        emailed++;
      } catch (err) {
        console.error("[new-jobs-digest] email failed for", person.email, err);
        failed.push(person.email);
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(CONCURRENCY, recipients.length) }, worker));
  const unsent = recipients.length - cursor;

  /* Nobody got it (Brevo down, misconfigured key): give the day back, so the
     same jobs go out on the next run instead of silently vanishing. */
  if (previous && recipients.length > 0 && emailed === 0) {
    await restoreNewJobsDigest(previous);
  }

  const result: NewJobsDigestResult = {
    status: testTo ? "test" : "sent",
    jobs: jobs.length,
    recipients: recipients.length,
    emailed,
    failed,
    unsent,
  };
  if (!testTo) {
    // Kept for anyone checking what the last run did.
    await setSetting("newJobsDigestLastResult", { ...result, day, at: now.toISOString() })
      .catch((err) => console.error("[new-jobs-digest] couldn't record result", err));
  }
  return result;
}
