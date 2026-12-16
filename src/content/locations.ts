import { PREVIEW_PENDING } from "./registry";

/**
 * Facts only the practice can supply. A location page stays off the live site until
 * every field is filled in: nothing here may be estimated or invented.
 */
export interface LocationFacts {
  /** Typical drive time and the route patients take to 859 Mimosa Blvd. */
  route: string;
  /** Landmarks near the route or the office that patients from this town recognise. */
  landmarks: string[];
  /** Where to park at the office. */
  parking: string;
  /** Service page paths that patients from this town most often use. */
  servicesUsed: string[];
  /** One or two sentences specific to this town; must not repeat the other location page. */
  intro: string;
}

export interface LocationPage {
  slug: string;
  path: "/chiropractor-alpharetta-ga" | "/chiropractor-milton-ga";
  town: string;
  h1: string;
  title: string;
  description: string;
  /** Date the page's wording last changed (YYYY-MM-DD). */
  updated: string;
  facts: LocationFacts | null;
}

export const LOCATION_FACTS_NEEDED = [
  "Typical drive time and the usual route to 859 Mimosa Blvd",
  "Two or three nearby landmarks patients from this town will recognise",
  "Where patients park at the office",
  "Which services patients from this town use most",
  "One or two sentences about caring for patients from this town",
];

export const LOCATION_PAGES: LocationPage[] = [
  {
    slug: "alpharetta",
    path: "/chiropractor-alpharetta-ga",
    town: "Alpharetta",
    h1: "Chiropractor near Alpharetta, GA",
    title: "Chiropractor near Alpharetta, GA | Semper Chiropractic",
    description: "Semper Chiropractic in Roswell serves patients from Alpharetta, GA. Directions, parking, hours and booking.",
    updated: "2026-12-16",
    facts: null,
  },
  {
    slug: "milton",
    path: "/chiropractor-milton-ga",
    town: "Milton",
    h1: "Chiropractor near Milton, GA",
    title: "Chiropractor near Milton, GA | Semper Chiropractic",
    description: "Semper Chiropractic in Roswell serves patients from Milton, GA. Directions, parking, hours and booking.",
    updated: "2026-12-16",
    facts: null,
  },
];

export function getLocationPage(slug: string): LocationPage | undefined {
  return LOCATION_PAGES.find((p) => p.slug === slug);
}

export function locationIsLive(page: LocationPage): boolean {
  return page.facts !== null;
}

export function locationIsVisible(page: LocationPage): boolean {
  return locationIsLive(page) || PREVIEW_PENDING;
}

export function visibleLocationPages(): LocationPage[] {
  return LOCATION_PAGES.filter(locationIsVisible);
}
