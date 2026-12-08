import type { Job } from "./jobs";
import { SITE_NAME, SITE_URL, absoluteUrl } from "./seo";

/* schema.org JobPosting for a single role — the markup Google Jobs reads.

   /jobs/[id] renders this server-side. There is deliberately no validThrough:
   jobs carry no expiry date, Google asks for it to be omitted rather than
   guessed, and a closed role's page returns 404, which is how it leaves Google
   Jobs. */

/** Google needs one of these tokens, not our display labels. */
const EMPLOYMENT_TYPE_MAP: Record<string, string> = {
  "Full-time": "FULL_TIME",
  "Part-time": "PART_TIME",
  Contract: "CONTRACTOR",
  Temporary: "TEMPORARY",
  Internship: "INTERN",
};

/** MySQL ISO string | Firestore Timestamp | Date | millis → ISO string. */
function toIso(value: unknown): string | undefined {
  if (!value) return undefined;
  /* Repository reads return MySQL's created_at as a string. Preserve its date
     portion instead of parsing it in the server's local timezone; datePosted
     accepts an ISO calendar date and this avoids accidentally shifting it by a
     day. */
  if (typeof value === "string") {
    const match = value.trim().match(/^(\d{4}-\d{2}-\d{2})/);
    return match?.[1];
  }
  if (value instanceof Date) return value.toISOString();
  if (typeof value === "number") return new Date(value).toISOString();
  const ts = value as { toDate?: () => Date };
  return typeof ts.toDate === "function" ? ts.toDate().toISOString() : undefined;
}

/* "Austin, TX" / "Austin, Texas" → address parts. Anything we can't parse is
   left off rather than guessed, since a wrong region is worse than none. */
function toAddress(location: string) {
  const parts = location.split(",").map((p) => p.trim()).filter(Boolean);
  return {
    "@type": "PostalAddress",
    addressCountry: "US",
    ...(parts[0] ? { addressLocality: parts[0] } : {}),
    ...(parts[1] ? { addressRegion: parts[1] } : {}),
  };
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

/** Plain text → <p> per blank-line-separated block, <br> for single breaks. */
function toParagraphs(text: string): string {
  return text
    .trim()
    .split(/\r?\n\s*\r?\n/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => `<p>${escapeHtml(block).replace(/\r?\n/g, "<br>")}</p>`)
    .join("");
}

/* Combine the free-text fields into the description Google indexes. Google
   Jobs expects HTML here; plain text loses every line break and shows as one
   block. The fields are admin-entered plain text, so they're escaped first. */
function toDescription(job: Job): string {
  return [
    job.description && toParagraphs(job.description),
    job.responsibilities?.trim() &&
      `<h3>Responsibilities</h3>${toParagraphs(job.responsibilities)}`,
    job.requirements?.trim() &&
      `<h3>Requirements</h3>${toParagraphs(job.requirements)}`,
  ]
    .filter(Boolean)
    .join("");
}

/* Imported roles carry "Confidential Client" (scripts/topechelon-scrape.mjs).
   Google wants a real organization in hiringOrganization, and the agency is
   the accepted choice when the employer can't be named. */
function isConfidential(company: string): boolean {
  return !company.trim() || /^confidential/i.test(company.trim());
}

export function jobPostingSchema(job: Job) {
  const datePosted = toIso(job.createdAt);

  const salary =
    job.salaryMin || job.salaryMax
      ? {
          baseSalary: {
            "@type": "MonetaryAmount",
            currency: "USD",
            value: {
              "@type": "QuantitativeValue",
              unitText: "YEAR",
              ...(job.salaryMin ? { minValue: job.salaryMin } : {}),
              ...(job.salaryMax ? { maxValue: job.salaryMax } : {}),
            },
          },
        }
      : {};

  /* A remote role still needs applicantLocationRequirements; omitting it on a
     TELECOMMUTE posting is one of the most common validation failures. */
  const remote = job.remote
    ? {
        jobLocationType: "TELECOMMUTE",
        applicantLocationRequirements: {
          "@type": "Country",
          name: "USA",
        },
      }
    : {};

  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: job.title,
    description: toDescription(job),
    identifier: {
      "@type": "PropertyValue",
      name: SITE_NAME,
      value: job.id,
    },
    url: absoluteUrl(`/jobs/${job.id}`),
    ...(datePosted ? { datePosted } : {}),
    employmentType: EMPLOYMENT_TYPE_MAP[job.employmentType] ?? "OTHER",
    hiringOrganization: isConfidential(job.company)
      ? {
          "@type": "Organization",
          name: SITE_NAME,
          sameAs: SITE_URL,
          logo: absoluteUrl("/jobfolder-logo.png"),
        }
      : { "@type": "Organization", name: job.company },
    /* JobFolder is the agency posting on the client's behalf. Declaring that
       explicitly is what Google asks of staffing firms. */
    directApply: false,
    ...(job.location
      ? {
          jobLocation: {
            "@type": "Place",
            address: toAddress(job.location),
          },
        }
      : {}),
    ...remote,
    ...salary,
    industry: job.category,
  };
}
