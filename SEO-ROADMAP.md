# JobFolder — SEO roadmap

What to build next for search, in priority order. Last updated 28 December 2026.

## Where things stand

- **State pages:** 32 of 51 improved and submitted in Search Console.
- **Remaining state pages (19):** Kentucky, Louisiana, Michigan, Mississippi, Montana, Nebraska, Nevada, New Hampshire, New Mexico, North Dakota, Ohio, Oregon, South Carolina, South Dakota, Utah, Vermont, Washington, West Virginia, Wyoming.
  - All 19 currently have 0 open jobs, so they show only a short "Local market" section (2 paragraphs).
  - Improve them the same way as the others: researched from official sources (state DOT, licensing board, port/toll authorities), then fact-checked. No claims about vacancies, salaries or demand.
  - "Current role focus" appears on its own once a state has open jobs.

## Next pages to build

### 1. Infrastructure jobs hub (do first)

- **Why:** "infrastructure jobs" was the top Search Console query on both the Colorado and Oklahoma pages, and no page targets it directly.
- **What:** one page, e.g. `/jobs/infrastructure`, listing live infrastructure roles (civil, transportation/DOT, bridges, water, CEI) and linking to the state pages.

### 2. Discipline + state pages (only where jobs exist)

- **Why:** high-intent searches like "civil engineering jobs in Texas" or "structural engineering jobs in New York".
- **What:** combine the existing category and state pages. A page exists only while that combination has live jobs, so nothing is empty.
- **Start with:** Texas, New York, Florida, Connecticut.

No new career guide or hiring guide pages are planned. Article-style content belongs on the Insights page instead.

## Improve existing pages (no new pages)

### Titles on pages that get impressions but no clicks (do first)

- State pages with no open jobs get impressions but 0 clicks (e.g. Oklahoma 30, Kansas 15).
- Their title, "Engineering Market and Infrastructure in [State]", doesn't match what people search: jobs.
- Reword titles and meta descriptions to match the queries, while staying honest that there are no open roles right now. Example: "[State] Engineering & Infrastructure Jobs: DOT, Bridges & Licensing".

### Internal links

- State pages ↔ city pages: link each state to its city pages (e.g. Texas → Houston, Dallas, Austin) and back.
- Insights articles → state and job pages: link whenever an article mentions a state or discipline.

### Busiest city pages

- The 50 city pages are mostly a template sentence.
- Check which get impressions in Search Console and add researched local content to those first, like the state pages.

## Outside the website

- **Backlinks:** links from engineering associations (ASCE chapters, state engineering societies), recruiter directories and industry partners.
- **Google Business Profile:** set one up for JobFolder if it doesn't exist.
- **LinkedIn:** share new state pages and Insights articles to bring traffic and get pages discovered faster.

## Technical fixes (quick wins)

- **Empty city pages:** all 50 city pages are in the sitemap even when a city has no jobs. Improve the busy ones, or leave empty ones out of the sitemap.
- **Job pages:** add `validThrough` to the JobPosting structured data (recommended by Google Jobs).
- **Page speed:** check key pages in PageSpeed Insights (pagespeed.web.dev), especially on mobile.
- **`SEO.md`:** out of date. It still says job data is in Firestore and that JobPosting markup is added client-side, and it doesn't cover the state, city or career-guide pages.

## How to pick what's next

Check Search Console for pages with impressions but few clicks, and build or improve around the queries those pages already get.
