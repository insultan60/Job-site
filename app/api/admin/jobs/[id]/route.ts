import { handle, ok, jsonBody, BadRequest, NotFound } from "@/lib/server/respond";
import { getJob, updateJob, setJobStatus, deleteJob, logAdminAction } from "@/lib/server/repo";
import type { JobStatus } from "@/lib/jobs";
import { requireAdmin, requireAdminIdentity } from "@/lib/server/auth";
import { readJobWrite } from "../../jobWrite";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Admin: read any job, including drafts (the edit form needs this). */
export function GET(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  return handle(async () => {
    await requireAdmin(req);
    const { id } = await params;
    const job = await getJob(id);
    if (!job) throw new NotFound("Job not found.");
    return ok(job);
  });
}

export function PUT(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  return handle(async () => {
    await requireAdmin(req);
    const { id } = await params;
    const updated = await updateJob(id, await readJobWrite(await jsonBody(req)));
    if (!updated) throw new NotFound("Job not found.");
    return ok({ id });
  });
}

const VALID_STATUSES: JobStatus[] = ["draft", "open", "closed"];

/** Admin: quick status change (Draft / Open / Closed) right from the jobs list
    without having to step through the full edit wizard. */
export function PATCH(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  return handle(async () => {
    await requireAdmin(req);
    const { id } = await params;
    const body = await jsonBody(req);
    const status = body.status;
    if (typeof status !== "string" || !VALID_STATUSES.includes(status as JobStatus)) {
      throw new BadRequest("status must be draft, open, or closed.");
    }
    const updated = await setJobStatus(id, status as JobStatus);
    if (!updated) throw new NotFound("Job not found.");
    return ok({ id, status });
  });
}

/* Deleting a job cascades to its submissions (fk_subs_job ON DELETE CASCADE).
   That is intentional — orphaned submissions pointing at a removed role are
   worse than none — but it does mean this is not a reversible action. */
export function DELETE(
  req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  return handle(async () => {
    const actor = await requireAdminIdentity(req);
    const { id } = await params;
    // Fetched before deleting — the job's title/company have to be
    // snapshotted for the audit entry, since after this they're gone.
    const job = await getJob(id);
    if (!job) throw new NotFound("Job not found.");

    const deleted = await deleteJob(id);
    if (!deleted) throw new NotFound("Job not found.");

    await logAdminAction({
      action: "job_deleted",
      actorUid: actor.uid, actorName: actor.name, actorEmail: actor.email,
      targetUid: id, targetName: job.title, targetEmail: "",
      details: `${job.company} — this also removed every submission referred against it.`,
    });

    return ok({ id });
  });
}
