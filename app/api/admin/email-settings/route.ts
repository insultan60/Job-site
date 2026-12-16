import { handle, ok, jsonBody, BadRequest } from "@/lib/server/respond";
import { requireAdminIdentity } from "@/lib/server/auth";
import {
  getEmailNotificationSettings,
  setEmailNotificationSettings,
} from "@/lib/server/repo";
import {
  EMAIL_NOTIFICATION_KEYS,
  type EmailNotificationSettings,
} from "@/lib/emailSettings";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function adminNotifyEmail(): string {
  return process.env.CONTACT_NOTIFY_EMAIL ?? "hello@jobfolder.com";
}

/** Admin: read the current ON/OFF state of automatic email notifications. */
export function GET(req: Request) {
  return handle(async () => {
    await requireAdminIdentity(req);
    const settings = await getEmailNotificationSettings();
    return ok({ settings, adminNotifyEmail: adminNotifyEmail() });
  });
}

/** Admin: toggle one or more automatic email notifications on or off. */
export function PATCH(req: Request) {
  return handle(async () => {
    await requireAdminIdentity(req);
    const body = await jsonBody(req);

    const patch: Partial<EmailNotificationSettings> = {};
    for (const key of EMAIL_NOTIFICATION_KEYS) {
      if (body[key] !== undefined) {
        if (typeof body[key] !== "boolean") {
          throw new BadRequest(`${key} must be a boolean.`);
        }
        patch[key] = body[key];
      }
    }

    if (Object.keys(patch).length === 0) {
      throw new BadRequest("No valid email notification toggles provided.");
    }

    const settings = await setEmailNotificationSettings(patch);
    return ok({ settings, adminNotifyEmail: adminNotifyEmail() });
  });
}
