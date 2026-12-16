import { createFileRoute, notFound } from "@tanstack/react-router";
import { ContentPageView } from "@/components/marketing/ContentPageView";
import { NotFoundPage } from "@/components/marketing/NotFoundPage";
import { PUBLIC_PAGE_HEADERS } from "@/lib/content-head";
import { getConditionPage } from "@/content/conditions";
import { isVisible } from "@/content/pages";
import { contentPageHead } from "@/lib/content-head";

export const Route = createFileRoute("/conditions/$slug")({
  // Live condition pages are added to the sitemap by the sitemap handler.
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const page = getConditionPage(params.slug);
    if (!page || !isVisible(page)) throw notFound();
    return { slug: page.slug };
  },
  head: ({ params, loaderData }) => contentPageHead(loaderData ? getConditionPage(params.slug) : undefined),
  headers: ({ loaderData }) => (loaderData ? PUBLIC_PAGE_HEADERS : {}),
  notFoundComponent: NotFoundPage,
  errorComponent: NotFoundPage,
  component: ConditionRoute,
});

function ConditionRoute() {
  const { slug } = Route.useParams();
  const page = getConditionPage(slug);
  return page ? <ContentPageView page={page} /> : <NotFoundPage />;
}
