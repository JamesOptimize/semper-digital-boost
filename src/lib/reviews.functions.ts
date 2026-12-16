import { createServerFn } from "@tanstack/react-start";
import { reviewsCache } from "./reviews.server";
import type { ReviewsPayload } from "./reviews";

export { EMPTY_REVIEWS } from "./reviews";
export type { PublicReview, ReviewsPayload } from "./reviews";

/**
 * Reviews for page rendering. Never throws and never waits more than 250ms on the database:
 * a slow read returns the last known value (or none on a cold start) with fromFallback set.
 */
export const getGoogleReviews = createServerFn({ method: "GET" }).handler(
  async (): Promise<ReviewsPayload> => reviewsCache.get(),
);

/** Called from the browser to replace a fallback result once the database has answered. */
export const refreshGoogleReviews = createServerFn({ method: "GET" }).handler(
  async (): Promise<ReviewsPayload> => reviewsCache.refresh(),
);
