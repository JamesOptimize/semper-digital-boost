import { createFileRoute, notFound } from "@tanstack/react-router";
import { ContentPageView } from "@/components/marketing/ContentPageView";
import { NotFoundPage } from "@/components/marketing/NotFoundPage";
import { PUBLIC_PAGE_HEADERS } from "@/lib/content-head";
import { getServicePage } from "@/content/services";
import { isVisible } from "@/content/pages";
import { contentPageHead } from "@/lib/content-head";

export const Route = createFileRoute("/services/$slug")({
  // Live service pages are added to the sitemap by the sitemap handler.
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const page = getServicePage(params.slug);
    if (!page || !isVisible(page)) throw notFound();
    return { slug: page.slug };
  },
  head: ({ params, loaderData }) => contentPageHead(loaderData ? getServicePage(params.slug) : undefined),
  headers: ({ loaderData }) => (loaderData ? PUBLIC_PAGE_HEADERS : {}),
  notFoundComponent: NotFoundPage,
  errorComponent: NotFoundPage,
  component: ServiceRoute,
});

function ServiceRoute() {
  const { slug } = Route.useParams();
  const page = getServicePage(slug);
  return page ? <ContentPageView page={page} /> : <NotFoundPage />;
}
