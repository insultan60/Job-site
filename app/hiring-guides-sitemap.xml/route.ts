import { guides } from "@/lib/hiringGuides";
import { SITE_URL } from "@/lib/seo";

export const revalidate = 3600;

/* Hiring guides get their own sitemap (like state-sitemap.xml) so their
   indexing can be tracked separately in Search Console. They are deliberately
   not repeated in the main sitemap.xml. The /hiring-guides index page itself
   stays in the main sitemap. */
export function GET() {
  const lastModified = new Date().toISOString();
  const urls = guides
    .map(
      (guide) => `  <url>\n    <loc>${SITE_URL}/hiring-guides/${guide.slug}</loc>\n    <lastmod>${lastModified}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>`,
    )
    .join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
