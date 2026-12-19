import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import { insights } from "@/lib/insights";
import { SITE_URL } from "@/lib/site";
import { resolveSiteContext } from "@/lib/site-origin";
import { isSitemapRouteIncluded, sitemapPathForLocation, sitemapStaticPaths, sitemapXML, type SitemapEntry } from "@/lib/sitemap";
import { caseStudies } from "@/lib/work";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async ({ request }) => {
        // SITE_URL when set, otherwise the production address this request arrived on. Previews get no sitemap.
        const site = resolveSiteContext(new URL(request.url), request.headers.get("x-forwarded-host"), SITE_URL);
        if (!site.indexable || !site.origin) {
          return new Response("The sitemap is served on the public site address only.", {
            status: 404,
            headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex" },
          });
        }
        const router = await getRouterInstance();
        const entries: SitemapEntry[] = sitemapStaticPaths(router).map((path) => ({ path }));
        // Articles and case studies come from the same local collections the pages render.
        // No lastmod: the collections hold no page-specific modification dates.
        if (isSitemapRouteIncluded(router.routesById["/insights/$slug"])) {
          for (const insight of insights) {
            const location = router.buildLocation({ to: "/insights/$slug", params: { slug: insight.slug }, search: () => ({}), hash: "" });
            const path = sitemapPathForLocation(router, location, "/insights/$slug");
            if (path) entries.push({ path });
          }
        }
        if (isSitemapRouteIncluded(router.routesById["/work/$slug"])) {
          for (const project of caseStudies) {
            const location = router.buildLocation({ to: "/work/$slug", params: { slug: project.slug }, search: () => ({}), hash: "" });
            const path = sitemapPathForLocation(router, location, "/work/$slug");
            if (path) entries.push({ path });
          }
        }
        if (entries.length === 0) {
          return new Response(
            'No pages are included in this sitemap. Check route decisions and ancestor exclusions. Setting "exclude-subtree" on the root excludes the entire site.',
            { status: 404, headers: { "Cache-Control": "no-store" } },
          );
        }
        return new Response(sitemapXML(site.origin, entries), {
          headers: { "Content-Type": "application/xml; charset=utf-8", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
