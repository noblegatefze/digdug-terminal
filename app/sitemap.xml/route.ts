import { sitemapOrigin } from "../crawl-origin";

export function GET(request: Request) {
  const origin = sitemapOrigin(request);
  if (origin === "https://old.digdug.do") {
    return Response.redirect("https://www.digdug.do/sitemap.xml", 308);
  }
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${origin}/</loc></url>\n</urlset>\n`;
  return new Response(xml, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
