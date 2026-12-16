import type { ContentPage, PageSection } from "./pages";
import { isLive, isVisible } from "./pages";

const FAQ_FIRST = ["faq-first-visit-q", "faq-first-visit-a"];
const FAQ_INS = ["faq-insurance-q", "faq-insurance-a"];
const FAQ_SAFE = ["faq-safe-q", "faq-safe-a"];
const FAQ_RESULTS = ["faq-results-q", "faq-results-a"];

const faq = (...pairs: string[][]): PageSection => ({
  heading: "Common questions",
  kind: "faq",
  claims: pairs.flat(),
  optional: true,
});

/** Section ids on /services that each service page grew out of; used for hub links. */
export type HubId = "family" | "sports" | "veteran";

export interface ServicePage extends ContentPage {
  kind: "service";
  hubId?: HubId;
}

export const SERVICE_PAGES: ServicePage[] = [
  {
    kind: "service",
    slug: "family-chiropractic",
    path: "/services/family-chiropractic",
    hubId: "family",
    navLabel: "Family Chiropractic",
    eyebrow: "Family Chiropractic",
    h1: "Family Chiropractic in Roswell, GA",
    title: "Family Chiropractic in Roswell, GA | Semper Chiropractic",
    meta: "svc-page-family-meta",
    updated: "2026-12-16",
    intro: ["svc-page-family-intro", "svc-family-copy"],
    sections: [
      {
        heading: "Who it helps",
        kind: "list",
        claims: ["svc-family-treats-1", "svc-family-treats-2", "svc-family-treats-3", "svc-family-treats-6"],
      },
      {
        heading: "What a visit includes",
        kind: "list",
        claims: ["svc-family-includes-1", "journey-exam", "svc-family-includes-3", "journey-plan"],
      },
      { heading: "Dr. Scrimo's training", kind: "paragraphs", claims: ["story-home-2", "standard-one-doctor"] },
      faq(FAQ_FIRST, FAQ_INS, FAQ_SAFE, FAQ_RESULTS),
    ],
    related: ["/conditions/back-pain", "/conditions/neck-pain"],
    schemaType: "MedicalTherapy",
  },
  {
    kind: "service",
    slug: "sports-chiropractic",
    path: "/services/sports-chiropractic",
    hubId: "sports",
    navLabel: "Sports Chiropractic",
    eyebrow: "Sports Injury & Performance",
    h1: "Sports Chiropractic in Roswell, GA",
    title: "Sports Chiropractic in Roswell, GA | Semper Chiropractic",
    meta: "svc-page-sports-meta",
    updated: "2026-12-16",
    intro: ["svc-page-sports-intro", "svc-sports-copy"],
    sections: [
      {
        heading: "Who it helps",
        kind: "list",
        claims: ["svc-sports-treats-1", "svc-sports-treats-2", "svc-sports-treats-3", "svc-sports-treats-4"],
      },
      {
        heading: "What a visit includes",
        kind: "list",
        claims: ["svc-sports-includes-1", "svc-sports-includes-2", "svc-sports-includes-3"],
      },
      { heading: "Dr. Scrimo's training", kind: "paragraphs", claims: ["timeline-ccsp"] },
      faq(FAQ_FIRST, FAQ_INS, FAQ_RESULTS),
    ],
    related: ["/conditions/back-pain", "/conditions/sciatica"],
    schemaType: "MedicalTherapy",
  },
  {
    kind: "service",
    slug: "prenatal-chiropractic",
    path: "/services/prenatal-chiropractic",
    navLabel: "Prenatal Chiropractic",
    eyebrow: "Prenatal Chiropractic",
    h1: "Prenatal Chiropractic in Roswell, GA",
    title: "Prenatal Chiropractic in Roswell, GA | Semper Chiropractic",
    meta: "svc-page-prenatal-meta",
    updated: "2026-12-16",
    intro: ["svc-page-prenatal-intro"],
    sections: [
      {
        heading: "Who it helps",
        kind: "list",
        claims: ["svc-family-treats-1"],
        close: "svc-page-prenatal-coordination",
      },
      {
        heading: "What a visit includes",
        kind: "list",
        claims: ["svc-family-includes-1", "svc-family-includes-2", "standard-exam-first"],
      },
      { heading: "Dr. Scrimo's training", kind: "paragraphs", claims: ["story-about-2"] },
      faq(FAQ_FIRST, FAQ_INS, FAQ_SAFE),
    ],
    related: ["/conditions/back-pain", "/conditions/sciatica"],
    schemaType: "MedicalTherapy",
  },
  {
    kind: "service",
    slug: "pediatric-chiropractic",
    path: "/services/pediatric-chiropractic",
    navLabel: "Pediatric Chiropractic",
    eyebrow: "Pediatric Chiropractic",
    h1: "Pediatric Chiropractic in Roswell, GA",
    title: "Pediatric Chiropractic in Roswell, GA | Semper Chiropractic",
    meta: "svc-page-pediatric-meta",
    updated: "2026-12-16",
    intro: ["svc-page-pediatric-intro"],
    sections: [
      {
        heading: "Who it helps",
        kind: "list",
        claims: ["svc-family-treats-2", "svc-family-treats-3", "svc-family-treats-4", "svc-family-treats-5"],
        close: "svc-page-pediatric-coordination",
      },
      {
        heading: "What a visit includes",
        kind: "list",
        claims: ["svc-family-includes-1", "standard-exam-first", "standard-technique"],
      },
      { heading: "Dr. Scrimo's training", kind: "paragraphs", claims: ["standard-one-doctor"] },
      faq(FAQ_FIRST, FAQ_INS, FAQ_SAFE),
    ],
    related: ["/conditions/headaches", "/conditions/neck-pain"],
    schemaType: "MedicalTherapy",
  },
  {
    kind: "service",
    slug: "veteran-chiropractic",
    path: "/services/veteran-chiropractic",
    hubId: "veteran",
    navLabel: "Veteran Chiropractic",
    eyebrow: "Veteran & Active Lifestyle",
    h1: "Veteran Chiropractic in Roswell, GA",
    title: "Veteran Chiropractic in Roswell, GA | Semper Chiropractic",
    meta: "svc-page-veteran-meta",
    updated: "2026-12-16",
    intro: ["svc-page-veteran-intro", "svc-veteran-copy"],
    sections: [
      {
        heading: "Who it helps",
        kind: "list",
        claims: ["svc-veteran-treats-1", "svc-veteran-treats-2", "svc-veteran-treats-3", "svc-veteran-treats-4"],
      },
      {
        heading: "What a visit includes",
        kind: "list",
        claims: ["svc-veteran-includes-2", "svc-veteran-includes-3", "journey-exam"],
      },
      { heading: "Dr. Scrimo's training", kind: "paragraphs", claims: ["timeline-usmc", "svc-veteran-includes-1"] },
      faq(FAQ_FIRST, FAQ_INS, FAQ_RESULTS),
    ],
    related: ["/conditions/back-pain", "/conditions/neck-pain"],
    schemaType: "MedicalTherapy",
  },
];

export function getServicePage(slug: string): ServicePage | undefined {
  return SERVICE_PAGES.find((p) => p.slug === slug);
}

/** Service pages that may appear in menus and links right now. */
export function visibleServicePages(): ServicePage[] {
  return SERVICE_PAGES.filter(isVisible);
}

/** Where a homepage or hub card for a /services section should point. */
export function serviceHref(hubId: HubId): { to: string; hash?: string } {
  const page = SERVICE_PAGES.find((p) => p.hubId === hubId);
  return page && isLive(page) ? { to: page.path } : { to: "/services", hash: hubId };
}
