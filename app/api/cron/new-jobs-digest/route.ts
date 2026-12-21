import { timingSafeEqual } from "node:crypto";
import { handle, ok, BadRequest, ConfigError } from "@/lib/server/respond";
import { AuthError } from "@/lib/server/auth";
import { runNewJobsDigest } from "@/lib/server/newJobsDigest";

/* The weekday new-jobs email. Called by the Vercel cron in vercel.json; the
   decision logic (weekdays, once a day, only when there are new jobs) lives in
   lib/server/newJobsDigest.ts, so calling this twice is harmless.

   Auth: Vercel sends `Authorization: Bearer <CRON_SECRET>` on cron requests
   when CRON_SECRET is set in the project's environment variables. Without it
   this route refuses to run, so nobody else can trigger a mail-out.

   Testing: add `?test=you@example.com` (same header) to send one copy to that
   address only. It skips the weekday check and doesn't count as the day's run.
     curl -H "Authorization: Bearer $CRON_SECRET" \
       "https://www.jobfolder.com/api/cron/new-jobs-digest?test=you@example.com" */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

function authorize(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret) {
    throw new ConfigError(
      "CRON_SECRET isn't set, so the new-jobs email can't run. Add it to the deployment's environment variables and redeploy.",
    );
  }
  const given = Buffer.from(req.headers.get("authorization") ?? "");
  const expected = Buffer.from(`Bearer ${secret}`);
  if (given.length !== expected.length || !timingSafeEqual(given, expected)) {
    throw new AuthError("Not authorized.", 401);
  }
}

export function GET(req: Request) {
  return handle(async () => {
    authorize(req);
    const testTo = new URL(req.url).searchParams.get("test")?.trim() || undefined;
    if (testTo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(testTo)) {
      throw new BadRequest("test must be an email address.");
    }
    const result = await runNewJobsDigest({ testTo });
    console.log("[new-jobs-digest]", JSON.stringify(result));
    return ok(result);
  });
}
