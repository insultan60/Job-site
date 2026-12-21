import { apiFetch } from "./api";

export type EmailNotificationKey =
  | "recruiterSignupComplete"
  | "candidateSubmission"
  | "contactMessage"
  | "recruiterApproved"
  | "newJobsDigest";

export type EmailNotificationSettings = Record<EmailNotificationKey, boolean>;

/** Every automatic email alert defaults to ON so early-stage activity isn't
    missed; admins can turn individual tasks off anytime from the console. */
export const DEFAULT_EMAIL_NOTIFICATION_SETTINGS: EmailNotificationSettings = {
  recruiterSignupComplete: true,
  candidateSubmission: true,
  contactMessage: true,
  recruiterApproved: true,
  newJobsDigest: true,
};

export const EMAIL_NOTIFICATION_KEYS = Object.keys(
  DEFAULT_EMAIL_NOTIFICATION_SETTINGS,
) as EmailNotificationKey[];

export type EmailNotificationItem = {
  key: EmailNotificationKey;
  title: string;
  description: string;
  recipient: "Admin inbox" | "Recruiter";
};

export const EMAIL_NOTIFICATION_ITEMS: EmailNotificationItem[] = [
  {
    key: "recruiterSignupComplete",
    title: "New 100% recruiter signup",
    description:
      "Send an alert when a new recruiter completes 100% of their profile (including their verification video) and is ready to review.",
    recipient: "Admin inbox",
  },
  {
    key: "candidateSubmission",
    title: "New candidate submitted",
    description:
      "Send an alert whenever a recruiter submits a candidate for an open role.",
    recipient: "Admin inbox",
  },
  {
    key: "contactMessage",
    title: "New contact form inquiry",
    description:
      "Send an alert when a non-spam message comes in through the public contact form.",
    recipient: "Admin inbox",
  },
  {
    key: "recruiterApproved",
    title: "Recruiter approval email",
    description:
      "Automatically email a recruiter when an admin approves their account, inviting them to browse open jobs.",
    recipient: "Recruiter",
  },
  {
    key: "newJobsDigest",
    title: "Daily new jobs email",
    description:
      "Once each weekday morning (Mon–Fri, 8am US Eastern), email every approved recruiter a list of the jobs added since the last one. Nothing is sent on days with no new jobs.",
    recipient: "Recruiter",
  },
];

export type EmailSettingsResponse = {
  settings: EmailNotificationSettings;
  adminNotifyEmail: string;
};

export function getEmailNotificationSettings(): Promise<EmailSettingsResponse> {
  return apiFetch<EmailSettingsResponse>("/api/admin/email-settings", {
    auth: true,
  });
}

export function updateEmailNotificationSettings(
  patch: Partial<EmailNotificationSettings>,
): Promise<EmailSettingsResponse> {
  return apiFetch<EmailSettingsResponse>("/api/admin/email-settings", {
    method: "PATCH",
    body: patch,
    auth: true,
  });
}
