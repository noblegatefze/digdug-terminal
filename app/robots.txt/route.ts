import { sitemapOrigin } from "../crawl-origin";

export function GET(request: Request) {
  const origin = sitemapOrigin(request);
  const sitemap = origin === "https://old.digdug.do" ? "" : `Sitemap: ${origin}/sitemap.xml\n`;
  return new Response(`User-agent: *\nAllow: /\n${sitemap}`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
