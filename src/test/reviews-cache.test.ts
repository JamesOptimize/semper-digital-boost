import { describe, expect, it } from "vitest";
import { createReviewsCache } from "@/lib/reviews-cache";
import { EMPTY_REVIEWS, type ReviewsPayload } from "@/lib/reviews";

const sample: ReviewsPayload = {
  rating: 5,
  reviewCount: 42,
  lastSyncedAt: "2026-12-15T09:10:00Z",
  reviews: [],
};
const after = <T,>(ms: number, value: T) => new Promise<T>((resolve) => setTimeout(() => resolve(value), ms));

describe("reviews cache", () => {
  it("returns an empty fallback on a cold start when the database takes longer than 250ms", async () => {
    const cache = createReviewsCache({ read: () => after(400, sample), timeoutMs: 250 });
    const started = Date.now();
    const result = await cache.get();
    expect(Date.now() - started).toBeLessThan(380);
    expect(result).toEqual({ ...EMPTY_REVIEWS, fromFallback: true });
  });

  it("keeps a fresh result for 10 minutes without asking the database again", async () => {
    let reads = 0;
    let clock = 0;
    const cache = createReviewsCache({
      read: async () => {
        reads += 1;
        return sample;
      },
      now: () => clock,
    });
    expect(await cache.get()).toEqual(sample);
    clock = 9 * 60 * 1000;
    expect(await cache.get()).toEqual(sample);
    expect(reads).toBe(1);
    clock = 10 * 60 * 1000 + 1;
    await cache.get();
    expect(reads).toBe(2);
  });

  it("falls back to the last known value when a later read is slow or fails", async () => {
    let clock = 0;
    let mode: "ok" | "slow" | "fail" = "ok";
    const cache = createReviewsCache({
      read: () => (mode === "ok" ? Promise.resolve(sample) : mode === "slow" ? after(200, sample) : Promise.resolve(null)),
      now: () => clock,
      timeoutMs: 50,
    });
    await cache.get();
    clock = 11 * 60 * 1000;
    mode = "slow";
    expect(await cache.get()).toEqual({ ...sample, fromFallback: true });
    mode = "fail";
    clock = 30 * 60 * 1000;
    expect(await cache.get()).toEqual({ ...sample, fromFallback: true });
  });

  it("refresh waits for the database and replaces the fallback", async () => {
    const cache = createReviewsCache({ read: () => after(120, sample), timeoutMs: 20 });
    expect((await cache.get()).fromFallback).toBe(true);
    expect(await cache.refresh()).toEqual(sample);
    expect(await cache.get()).toEqual(sample);
  });
});
