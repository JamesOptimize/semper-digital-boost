import { allApproved, PREVIEW_PENDING } from "./registry";

export type SectionKind = "paragraphs" | "list" | "faq";

export interface PageSection {
  heading: string;
  kind: SectionKind;
  /** Claim id of a lead-in sentence shown above a list. */
  lead?: string;
  /** Claim ids. For "faq" they come in question, answer pairs. */
  claims: string[];
  /** Claim id of a closing sentence shown below a list. */
  close?: string;
  /** Required sections must be approved before the page can go live. FAQs are optional. */
  optional?: boolean;
}

export interface ContentPage {
  kind: "service" | "condition";
  slug: string;
  path: string;
  /** Short label for menus. */
  navLabel: string;
  eyebrow: string;
  h1: string;
  title: string;
  /** Claim id of the search result description. */
  meta: string;
  /** Date the page's wording last changed (YYYY-MM-DD). Feeds the sitemap; set by hand. */
  updated: string;
  intro: string[];
  sections: PageSection[];
  /** Paths of related pages (services link to conditions and the other way round). */
  related: string[];
  schemaType: "MedicalTherapy" | "MedicalCondition";
  /** Condition pages only: date Dr. Scrimo reviewed the page, or null until he has. */
  reviewedOn?: string | null;
}

export function requiredClaims(page: ContentPage): string[] {
  return [
    page.meta,
    ...page.intro,
    ...page.sections
      .filter((s) => !s.optional)
      .flatMap((s) => [...(s.lead ? [s.lead] : []), ...s.claims, ...(s.close ? [s.close] : [])]),
  ];
}

/** Pure rule: a page is live when every required claim is approved (and, for conditions, reviewed). */
export function pageLiveWith(page: ContentPage, approved: (ids: readonly string[]) => boolean): boolean {
  if (page.kind === "condition" && !page.reviewedOn) return false;
  return approved(requiredClaims(page));
}

/** Live = indexable, in the sitemap and in menus. Needs every required claim approved. */
export function isLive(page: ContentPage): boolean {
  return pageLiveWith(page, allApproved);
}

/** Visible = reachable at its address. Not-live pages are reachable only in the editor preview. */
export function isVisible(page: ContentPage): boolean {
  return isLive(page) || PREVIEW_PENDING;
}

/**
 * Date each fixed page's wording last changed (YYYY-MM-DD). Feeds <lastmod> in the sitemap.
 * Update a date only when that page's visible content really changes; never use build time.
 */
export const PAGE_UPDATED: Record<string, string> = {
  "/": "2026-12-16",
  "/about": "2026-12-16",
  "/services": "2026-12-16",
  "/blog": "2026-12-16",
  "/contact": "2026-12-16",
};
