import { createFileRoute } from "@tanstack/react-router";
import { SITE_URL } from "@/lib/site";
import { resolveSiteContext, robotsTxt } from "@/lib/site-origin";

// Served by a route rather than public/robots.txt because the Sitemap line needs the absolute
// production address, which is only known per request until SITE_URL is set. Previews keep
// crawling allowed so their noindex is seen, and get no Sitemap line.
export const Route = createFileRoute("/robots.txt")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: ({ request }) => {
        const site = resolveSiteContext(new URL(request.url), request.headers.get("x-forwarded-host"), SITE_URL);
        const sitemap = site.indexable && site.origin ? `${site.origin}/sitemap.xml` : undefined;
        return new Response(robotsTxt(sitemap), {
          headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": site.indexable ? "public, max-age=3600" : "no-store" },
        });
      },
    },
  },
});
