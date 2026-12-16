import { createFileRoute, notFound } from "@tanstack/react-router";
import { LocationPageView, locationHead } from "@/components/marketing/LocationPageView";
import { NotFoundPage } from "@/components/marketing/NotFoundPage";
import { PUBLIC_PAGE_HEADERS } from "@/lib/content-head";
import { getLocationPage, locationIsVisible } from "@/content/locations";

const SLUG = "alpharetta";

export const Route = createFileRoute("/chiropractor-alpharetta-ga")({
  // Added to the sitemap by the sitemap handler once the practice's details are in.
  staticData: { sitemap: false },
  loader: () => {
    const page = getLocationPage(SLUG);
    if (!page || !locationIsVisible(page)) throw notFound();
    return { slug: page.slug };
  },
  head: ({ loaderData }) => locationHead(loaderData ? getLocationPage(SLUG) : undefined),
  headers: ({ loaderData }) => (loaderData ? PUBLIC_PAGE_HEADERS : {}),
  notFoundComponent: NotFoundPage,
  errorComponent: NotFoundPage,
  component: LocationRoute,
});

function LocationRoute() {
  const page = getLocationPage(SLUG);
  return page ? <LocationPageView page={page} /> : <NotFoundPage />;
}
