import { createFileRoute } from "@tanstack/react-router";
import { getRouterInstance } from "@tanstack/react-start";
import {
  isSitemapRouteIncluded,
  sitemapPathForLocation,
  sitemapStaticPaths,
  sitemapXML,
  type SitemapEntry,
} from "@/lib/sitemap";
import { PAGE_UPDATED, isLive } from "@/content/pages";
import { SERVICE_PAGES } from "@/content/services";
import { CONDITION_PAGES } from "@/content/conditions";
import { LOCATION_PAGES, locationIsLive } from "@/content/locations";
import { POSTS } from "@/content/posts";

const BASE_URL = "https://www.semper-chiropractic.com";

export const Route = createFileRoute("/sitemap.xml")({
  staticData: { sitemap: false },
  server: {
    handlers: {
      GET: async () => {
        const router = await getRouterInstance();
        // Fixed pages: <lastmod> comes from each page's content date, never from build time.
        const entries: SitemapEntry[] = sitemapStaticPaths(router).map((path) => {
          const lastmod = PAGE_UPDATED[path === "/" ? "/" : path.replace(/\/$/, "")];
          return lastmod ? { path, lastmod } : { path };
        });

        const add = (path: string | undefined, lastmod: string) => {
          if (path) entries.push({ path, lastmod });
        };

        // Content pages go in only once they are live (every required statement approved).
        const serviceRoute = "/services/$slug";
        if (isSitemapRouteIncluded(router.routesById[serviceRoute])) {
          for (const page of SERVICE_PAGES.filter(isLive)) {
            const location = router.buildLocation({ to: serviceRoute, params: { slug: page.slug }, search: () => ({}), hash: "" });
            add(sitemapPathForLocation(router, location, serviceRoute), page.updated);
          }
        }
        const conditionRoute = "/conditions/$slug";
        if (isSitemapRouteIncluded(router.routesById[conditionRoute])) {
          for (const page of CONDITION_PAGES.filter(isLive)) {
            const location = router.buildLocation({ to: conditionRoute, params: { slug: page.slug }, search: () => ({}), hash: "" });
            add(sitemapPathForLocation(router, location, conditionRoute), page.updated);
          }
        }
        const postRoute = "/blog/$slug";
        if (isSitemapRouteIncluded(router.routesById[postRoute])) {
          for (const post of POSTS.filter((p) => p.body.length > 0)) {
            const location = router.buildLocation({ to: postRoute, params: { slug: post.slug }, search: () => ({}), hash: "" });
            add(sitemapPathForLocation(router, location, postRoute), post.updated);
          }
        }
        // Location pages are fixed addresses that join the sitemap once the practice's details are in.
        for (const page of LOCATION_PAGES.filter(locationIsLive)) {
          entries.push({ path: page.path, lastmod: page.updated });
        }

        if (entries.length === 0) {
          return new Response(
            'No pages are included in this sitemap. Check route decisions and ancestor exclusions. Setting "exclude-subtree" on the root excludes the entire site.',
            { status: 404, headers: { "Cache-Control": "no-store" } },
          );
        }
        return new Response(sitemapXML(BASE_URL, entries), {
          headers: { "Content-Type": "application/xml", "Cache-Control": "public, max-age=3600" },
        });
      },
    },
  },
});
