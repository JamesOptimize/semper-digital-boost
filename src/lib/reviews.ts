/** Client-safe types and defaults for the stored Google reviews. */
export type PublicReview = {
  id: string;
  authorName: string;
  authorPhotoUrl: string | null;
  rating: number;
  text: string | null;
  relativeTime: string | null;
  reviewUrl: string | null;
  publishedAt: string | null;
};

export type ReviewsPayload = {
  rating: number | null;
  reviewCount: number | null;
  lastSyncedAt: string | null;
  reviews: PublicReview[];
  /**
   * True when the database did not answer in time and this is the last known value
   * (or nothing, on a cold start). The page then refreshes the reviews in the browser.
   */
  fromFallback?: boolean;
};

export const EMPTY_REVIEWS: ReviewsPayload = {
  rating: null,
  reviewCount: null,
  lastSyncedAt: null,
  reviews: [],
};
