import { after } from "next/server";
import { handle, ok } from "@/lib/server/respond";
import { listOpenJobs } from "@/lib/server/repo";
import { maybeRunTopEchelonAutoSync } from "@/lib/server/topechelon";

/* mysql2 needs the Node runtime — it cannot run on edge. Every route in this
   API declares it explicitly rather than relying on the default. */
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
// Gives the background Top Echelon auto-sync (via `after()`) room to finish
// after the job list response has already been sent to the visitor.
export const maxDuration = 60;

/** Public: the job board. Only `open` roles, newest first. */
export function GET() {
  return handle(async () => {
    after(() => maybeRunTopEchelonAutoSync());
    return ok(await listOpenJobs());
  });
}
