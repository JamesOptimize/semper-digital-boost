import { createClient } from "@supabase/supabase-js";
import process from "node:process";
import type { ReviewsPayload } from "./reviews";
import { createReviewsCache } from "./reviews-cache";

/** Public, unauthenticated read of the stored Google reviews. Resolves null when the read fails. */
async function readStoredReviews(): Promise<ReviewsPayload | null> {
  const url = process.env["SUPABASE_URL"];
  const key = process.env["SUPABASE_PUBLISHABLE_KEY"];
  if (!url || !key) return null;

  try {
    const supabase = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const [reviewsResult, statsResult] = await Promise.all([
      supabase
        .from("google_reviews")
        .select("id, author_name, author_photo_url, rating, text, relative_time, review_url, published_at")
        .eq("is_hidden", false)
        .order("published_at", { ascending: false })
        .limit(12),
      supabase
        .from("google_place_stats")
        .select("rating, user_rating_count, last_synced_at")
        .limit(1)
        .maybeSingle(),
    ]);

    if (reviewsResult.error) {
      console.error("Failed to read google_reviews", reviewsResult.error);
      return null;
    }

    const stats = statsResult.data as
      | { rating: number | null; user_rating_count: number | null; last_synced_at: string | null }
      | null;

    const rows = (reviewsResult.data ?? []) as Array<{
      id: string;
      author_name: string;
      author_photo_url: string | null;
      rating: number;
      text: string | null;
      relative_time: string | null;
      review_url: string | null;
      published_at: string | null;
    }>;

    return {
      rating: stats?.rating ?? null,
      reviewCount: stats?.user_rating_count ?? null,
      lastSyncedAt: stats?.last_synced_at ?? null,
      reviews: rows
        .filter((row) => (row.text ?? "").trim().length > 0)
        .map((row) => ({
          id: row.id,
          authorName: row.author_name,
          authorPhotoUrl: row.author_photo_url,
          rating: row.rating,
          text: row.text,
          relativeTime: row.relative_time,
          reviewUrl: row.review_url,
          publishedAt: row.published_at,
        })),
    };
  } catch (error) {
    console.error("readStoredReviews failed", error);
    return null;
  }
}

// One small value per server instance, replaced every ten minutes; never grows.
export const reviewsCache = createReviewsCache({ read: readStoredReviews });
