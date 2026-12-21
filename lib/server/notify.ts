import "server-only";
import { ConfigError } from "./respond";
import { renderEmail, type EmailContent } from "./emailTemplate";

/* Outgoing email, via the same Brevo account already used for the Patrick
   Novick / Metro Associates mailer (BREVO_API_KEY reused — it's one account,
   not tied to a single sending domain).

   The layout lives in ./emailTemplate; everything here is just content plus
   the Brevo call, so the two emails below can't drift apart visually. */

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new ConfigError(
      `The server is missing ${name}, so notification emails can't be sent. Add it to the deployment's environment variables and redeploy.`,
    );
  }
  return value;
}

type SendInput = {
  to: { email: string; name?: string };
  subject: string;
  content: EmailContent;
  /** Overrides BREVO_REPLY_TO_EMAIL — the contact form points replies at the
      person who submitted it rather than at our own inbox. */
  replyTo?: { email: string; name?: string };
};

/* One place that talks to Brevo, so the sender identity, the text/plain part
   and the error handling are identical for every email we send. */
async function send({ to, subject, content, replyTo }: SendInput): Promise<void> {
  const apiKey = requireEnv("BREVO_API_KEY");
  const senderEmail = requireEnv("BREVO_SENDER_EMAIL");
  const senderName = process.env.BREVO_SENDER_NAME ?? "JobFolder";

  /* We send from a noreply@ address nobody reads. Anyone who hits "reply"
     would be writing into a void, so fall back to the monitored inbox.
     Unset = no replyTo, which is the old behaviour rather than a broken
     header pointing somewhere that bounces. */
  const fallbackReplyTo = process.env.BREVO_REPLY_TO_EMAIL;
  const resolvedReplyTo =
    replyTo ?? (fallbackReplyTo ? { email: fallbackReplyTo, name: senderName } : undefined);

  const { html, text } = renderEmail(content);

  const res = await fetch("https://api.brevo.com/v3/smtp/email", {
    method: "POST",
    headers: { "api-key": apiKey, "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      sender: { email: senderEmail, name: senderName },
      to: [to],
      ...(resolvedReplyTo ? { replyTo: resolvedReplyTo } : {}),
      subject,
      htmlContent: html,
      textContent: text,
    }),
    cache: "no-store",
  });

  if (!res.ok) {
    const body = await res.text().catch(() => "");
    throw new Error(`Brevo send failed: ${res.status} ${body}`);
  }
}

/* Contact-form → our inbox. Best-effort: the caller
   (app/api/messages/route.ts) catches and logs a failure rather than letting
   a Brevo outage break the contact form, since the message itself is already
   safely written to the `messages` table before this runs. */
export async function notifyNewMessage(input: {
  name: string;
  email: string;
  subject: string;
  message: string;
}): Promise<void> {
  await send({
    to: { email: process.env.CONTACT_NOTIFY_EMAIL ?? "hello@jobfolder.com" },
    subject: `New contact form message: ${input.subject || "(no subject)"}`,
    // Reply goes to the submitter, so hitting "reply" in the inbox answers
    // them directly instead of landing back on our own sending address.
    replyTo: { email: input.email, name: input.name || input.email },
    content: {
      preheader: `${input.name || "Someone"}: ${input.subject || "(no subject)"}`,
      paragraphs: ["Someone submitted the contact form on jobfolder.com."],
      fields: [
        { label: "Name", value: input.name || "(not given)" },
        { label: "Email", value: input.email },
        { label: "Subject", value: input.subject || "(no subject)" },
      ],
      // Their message last, so it reads as the body rather than as metadata.
      quote: input.message,
      footerNote: "Reply to this email to answer them directly.",
    },
  });
}

/** Admin-triggered: nudge a recruiter to finish their profile. Sent TO the
    recruiter (not our inbox) — the opposite direction from notifyNewMessage. */
export async function notifyProfileReminder(input: {
  name: string;
  email: string;
  missingLabels: string[];
  profileUrl: string;
}): Promise<void> {
  await send({
    to: { email: input.email, name: input.name || input.email },
    subject: "Finish setting up your JobFolder profile",
    content: {
      preheader: `${input.missingLabels.length} thing${input.missingLabels.length === 1 ? "" : "s"} left on your recruiter profile.`,
      greeting: `Hi ${input.name || "there"},`,
      paragraphs: [
        "Your JobFolder recruiter profile is missing a few details that help our team (and our clients) know who they're working with:",
      ],
      bullets: input.missingLabels,
      button: { label: "Finish your profile", url: input.profileUrl },
      footerNote:
        "You're receiving this because you have a recruiter account on JobFolder.",
    },
  });
}

/** Someone contacted a recruiter through their microsite. Goes TO the
    recruiter — they own the relationship, so the lead should reach them
    directly rather than sitting in our console waiting to be forwarded.
    Reply-to is the enquirer, so hitting "reply" answers them. */
export async function notifySiteLead(input: {
  recruiterName: string;
  recruiterEmail: string;
  lead: { name: string; email: string; phone: string; message: string };
}): Promise<void> {
  const { lead } = input;
  const who = lead.name || lead.email;

  await send({
    to: { email: input.recruiterEmail, name: input.recruiterName || input.recruiterEmail },
    subject: `New enquiry from your JobFolder site: ${who}`,
    replyTo: { email: lead.email, name: lead.name || lead.email },
    content: {
      preheader: `${who} got in touch through your recruiter site.`,
      greeting: `Hi ${input.recruiterName || "there"},`,
      paragraphs: ["Someone used the contact form on your JobFolder recruiter site."],
      fields: [
        { label: "Name", value: lead.name || "(not given)" },
        { label: "Email", value: lead.email },
        ...(lead.phone ? [{ label: "Phone", value: lead.phone }] : []),
      ],
      quote: lead.message,
      footerNote: "Reply to this email to answer them directly. This enquiry is also saved on your JobFolder dashboard.",
    },
  });
}

/** An admin's answer to a contact-form enquiry, sent to whoever wrote in.
    Reply-to is our monitored inbox (the shared default), so a further reply
    comes back to the team rather than to the individual admin. */
export async function notifyEnquiryReply(input: {
  toName: string;
  toEmail: string;
  subject: string;
  body: string;
  fromName: string;
  /* Per-thread address, so their reply comes back into the thread instead of
     dying in a shared mailbox. Undefined when no inbound domain is
     configured, which falls back to the old shared reply-to — the email still
     sends, it just can't be threaded. */
  replyToAddress?: string;
}): Promise<void> {
  await send({
    to: { email: input.toEmail, name: input.toName || input.toEmail },
    subject: `Re: ${input.subject || "your enquiry"}`,
    ...(input.replyToAddress
      ? { replyTo: { email: input.replyToAddress, name: "JobFolder" } }
      : {}),
    content: {
      preheader: `${input.fromName || "JobFolder"} replied to your enquiry.`,
      greeting: `Hi ${input.toName || "there"},`,
      paragraphs: [`Thanks for getting in touch with JobFolder — ${input.fromName || "our team"} has replied:`],
      quote: input.body,
      footerNote: "You're receiving this because you contacted JobFolder through our website. Reply to this email to continue the conversation.",
    },
  });
}

/** A one-off message an admin wrote to a recruiter from the console. The
    body is theirs, not a fixed template — only the letterhead is ours.
    Reply-to falls back to the shared inbox, so an answer reaches the team
    rather than the individual admin who happened to send it. */
export async function notifyAdminMessage(input: {
  toName: string;
  toEmail: string;
  subject: string;
  body: string;
  button?: { label: string; url: string };
}): Promise<void> {
  /* Split on blank lines so the admin's paragraphs survive as paragraphs.
     Passing the whole thing as one string would collapse it into a wall of
     text in the rendered email. */
  const blocks = input.body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  /* A block whose every line has a "|" is a table: the first line is the
     header row, the rest are rows, e.g. "Search type | Fee per hire". */
  const paragraphs = blocks.map((block) => {
    const lines = block.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    if (lines.length < 2 || !lines.every((l) => l.includes("|"))) return block;
    const [head, ...rows] = lines.map((l) => l.split("|").map((c) => c.trim()));
    return { head, rows };
  });
  const firstText = paragraphs.find((p): p is string => typeof p === "string");

  await send({
    to: { email: input.toEmail, name: input.toName || input.toEmail },
    subject: input.subject,
    content: {
      preheader: firstText?.slice(0, 120) ?? input.subject,
      paragraphs,
      ...(input.button ? { button: input.button } : {}),
      footerNote: "You're receiving this because you have a recruiter account on JobFolder.",
    },
  });
}

/** Recruiter reached 100% profile completion → admin inbox. Best-effort: the
    caller (PUT /api/me) catches and logs failures so a Brevo outage never
    breaks saving the recruiter's profile. */
export async function notifyRecruiterProfileComplete(input: {
  name: string;
  email: string;
  company: string;
  headline: string;
  location: string;
  phone: string;
  consoleUrl: string;
}): Promise<void> {
  const who = input.name || input.email;

  await send({
    to: { email: process.env.CONTACT_NOTIFY_EMAIL ?? "hello@jobfolder.com" },
    subject: `New 100% recruiter signup: ${who}`,
    replyTo: { email: input.email, name: who },
    content: {
      preheader: `${who} completed 100% of their JobFolder recruiter profile and is ready for review.`,
      paragraphs: [
        `${who} has completed 100% of their JobFolder recruiter profile (including their verification video) and is ready to be reviewed in the admin console.`,
      ],
      fields: [
        { label: "Name", value: input.name || "(not given)" },
        { label: "Email", value: input.email },
        { label: "Company", value: input.company || "(not given)" },
        { label: "Role", value: input.headline || "(not given)" },
        { label: "Location", value: input.location || "(not given)" },
        { label: "Phone", value: input.phone || "(not given)" },
      ],
      button: { label: "Review in admin console", url: input.consoleUrl },
      footerNote: "Reply to this email to contact the recruiter directly.",
    },
  });
}

/** Recruiter submitted a candidate → admin inbox. Best-effort: the caller
    (POST /api/submissions) catches and logs failures so a Brevo outage never
    breaks creating the submission. */
export async function notifyNewSubmission(input: {
  jobTitle: string;
  company: string;
  recruiterName: string;
  recruiterEmail: string;
  candidateName: string;
  candidateEmail: string;
  candidatePhone: string;
  workAuthorization: string;
  notes: string;
  consoleUrl: string;
}): Promise<void> {
  const recruiter = input.recruiterName || input.recruiterEmail;

  await send({
    to: { email: process.env.CONTACT_NOTIFY_EMAIL ?? "hello@jobfolder.com" },
    subject: `New candidate submitted: ${input.candidateName} for ${input.jobTitle}`,
    ...(input.recruiterEmail
      ? { replyTo: { email: input.recruiterEmail, name: recruiter } }
      : {}),
    content: {
      preheader: `${recruiter} submitted ${input.candidateName} for ${input.jobTitle}.`,
      paragraphs: [
        `${recruiter} just submitted a candidate for ${input.jobTitle}${input.company ? ` (${input.company})` : ""}.`,
      ],
      fields: [
        { label: "Role", value: input.jobTitle },
        ...(input.company ? [{ label: "Company", value: input.company }] : []),
        {
          label: "Submitted by",
          value: input.recruiterEmail
            ? `${recruiter} (${input.recruiterEmail})`
            : recruiter,
        },
        { label: "Candidate", value: input.candidateName },
        { label: "Candidate email", value: input.candidateEmail },
        ...(input.candidatePhone ? [{ label: "Candidate phone", value: input.candidatePhone }] : []),
        { label: "US work authorization", value: input.workAuthorization },
      ],
      ...(input.notes.trim() ? { quote: input.notes.trim() } : {}),
      button: { label: "Review submission", url: input.consoleUrl },
      footerNote: "Reply to this email to contact the submitting recruiter directly.",
    },
  });
}

/** Admin approved/verified a recruiter → recruiter's inbox. Best-effort: the
    caller (PATCH /api/admin/recruiters/[uid]) catches and logs failures so a
    Brevo outage never blocks approving the account. */
export async function notifyRecruiterApproved(input: {
  name: string;
  email: string;
  jobsUrl: string;
}): Promise<void> {
  await send({
    to: { email: input.email, name: input.name || input.email },
    subject: "Your JobFolder recruiter account is approved",
    content: {
      preheader: "You're approved to start submitting candidates — browse our open roles.",
      greeting: `Hi ${input.name || "there"},`,
      paragraphs: [
        "Great news — your JobFolder recruiter account has been reviewed and approved by our team.",
        "You now have full access to submit candidates for our open roles. Please take a look at our newest jobs and start referring candidates whenever you have a strong match.",
      ],
      button: { label: "Browse open jobs", url: input.jobsUrl },
      footerNote:
        "You're receiving this because your recruiter account on JobFolder was approved.",
    },
  });
}

/** The weekday new-jobs email → one approved recruiter. `lines` are already
    formatted ("Title — Location — Recruiter Fee $3500.00 USD"); the caller
    (lib/server/newJobsDigest.ts) builds them once for every recipient. */
export async function notifyNewJobsDigest(input: {
  name: string;
  email: string;
  jobCount: number;
  lines: string[];
  moreCount: number;
  jobsUrl: string;
}): Promise<void> {
  const jobs = `${input.jobCount} new job${input.jobCount === 1 ? "" : "s"}`;
  await send({
    to: { email: input.email, name: input.name || input.email },
    subject: `${jobs} added on JobFolder — please review`,
    content: {
      preheader: `${jobs} posted since our last update. Every role shows its recruiter fee.`,
      greeting: `Hi ${input.name || "there"},`,
      paragraphs: [
        `${jobs} ${input.jobCount === 1 ? "has" : "have"} been added to JobFolder since our last update. Please review and submit any strong candidates you have.`,
      ],
      bullets: input.moreCount > 0
        ? [...input.lines, `…and ${input.moreCount} more on the job board`]
        : input.lines,
      button: { label: "Review new jobs", url: input.jobsUrl },
      footerNote:
        "You're receiving this weekday update because you're an approved JobFolder recruiter. It's only sent on days when new jobs are added.",
    },
  });
}
