import { createFileRoute, notFound } from "@tanstack/react-router";
import { NotFoundPage } from "@/components/marketing/NotFoundPage";
import { NOT_FOUND_HEAD } from "@/lib/content-head";

/** Catch-all: any address that matches no page answers 404 with its own title and noindex. */
export const Route = createFileRoute("/$")({
  staticData: { sitemap: false },
  head: () => NOT_FOUND_HEAD,
  loader: () => {
    throw notFound();
  },
  notFoundComponent: NotFoundPage,
  component: NotFoundPage,
});
