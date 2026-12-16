import { EMPTY_REVIEWS, type ReviewsPayload } from "./reviews";

export const REVIEWS_TTL_MS = 10 * 60 * 1000;
export const REVIEWS_TIMEOUT_MS = 250;

interface CacheOptions {
  /** Reads the reviews; resolves null when the read failed. */
  read: () => Promise<ReviewsPayload | null>;
  now?: () => number;
  ttlMs?: number;
  timeoutMs?: number;
}

/**
 * Keeps the last reviews result for ten minutes and never lets a slow database hold up a page:
 * a read that takes longer than the timeout falls back to the last known value, or to an empty
 * result on a cold start, flagged so the browser can refresh it. Holds one small value only.
 */
export function createReviewsCache({
  read,
  now = Date.now,
  ttlMs = REVIEWS_TTL_MS,
  timeoutMs = REVIEWS_TIMEOUT_MS,
}: CacheOptions) {
  let cached: { value: ReviewsPayload; at: number } | null = null;

  async function readAndStore(): Promise<ReviewsPayload | null> {
    const value = await read().catch(() => null);
    if (value) cached = { value, at: now() };
    return value;
  }

  return {
    /** Fast read for page rendering. */
    async get(): Promise<ReviewsPayload> {
      if (cached && now() - cached.at < ttlMs) return cached.value;
      let timer: ReturnType<typeof setTimeout> | undefined;
      const timedOut = new Promise<null>((resolve) => {
        timer = setTimeout(() => resolve(null), timeoutMs);
      });
      const fresh = await Promise.race([readAndStore(), timedOut]);
      if (timer) clearTimeout(timer);
      if (fresh) return fresh;
      return { ...(cached?.value ?? EMPTY_REVIEWS), fromFallback: true };
    },
    /** Waits for the database; used by the browser to replace a fallback result. */
    async refresh(): Promise<ReviewsPayload> {
      return (await readAndStore()) ?? cached?.value ?? EMPTY_REVIEWS;
    },
  };
}
