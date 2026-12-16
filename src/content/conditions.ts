import type { ContentPage } from "./pages";
import { isVisible } from "./pages";

const FIRST_VISIT = {
  heading: "How a first visit works",
  kind: "paragraphs" as const,
  claims: ["faq-first-visit-a", "journey-plan"],
};

function conditionPage(slug: string, name: string, related: string[], counts: { what: number; causes: number; approach: number; redFlags: number }): ContentPage {
  const ids = (part: string, n: number) => Array.from({ length: n }, (_, i) => `cond-${slug}-${part}-${i + 1}`);
  return {
    kind: "condition",
    slug,
    path: `/conditions/${slug}`,
    navLabel: name,
    eyebrow: "Conditions",
    h1: `${name} Care in Roswell, GA`,
    title: `${name} Care in Roswell, GA | Semper Chiropractic`,
    meta: `cond-${slug}-meta`,
    updated: "2026-12-16",
    intro: ids("what", counts.what),
    sections: [
      { heading: "Common causes", kind: "list", lead: `cond-${slug}-causes-lead`, claims: ids("causes", counts.causes) },
      { heading: "How chiropractic care approaches it", kind: "paragraphs", claims: ids("approach", counts.approach) },
      {
        heading: "When to see a medical doctor instead",
        kind: "list",
        lead: `cond-${slug}-redflags-lead`,
        claims: ids("redflags", counts.redFlags),
        close: `cond-${slug}-redflags-close`,
      },
      FIRST_VISIT,
    ],
    related,
    schemaType: "MedicalCondition",
    // Set to the review date (YYYY-MM-DD) once Dr. Scrimo has reviewed the page.
    reviewedOn: null,
  };
}

export const CONDITION_PAGES: ContentPage[] = [
  conditionPage("back-pain", "Back Pain", ["/services/family-chiropractic", "/services/sports-chiropractic"], { what: 2, causes: 6, approach: 3, redFlags: 5 }),
  conditionPage("neck-pain", "Neck Pain", ["/services/family-chiropractic", "/services/veteran-chiropractic"], { what: 2, causes: 6, approach: 3, redFlags: 5 }),
  conditionPage("sciatica", "Sciatica", ["/services/sports-chiropractic", "/services/prenatal-chiropractic"], { what: 2, causes: 5, approach: 3, redFlags: 5 }),
  conditionPage("headaches", "Headache", ["/services/family-chiropractic", "/services/pediatric-chiropractic"], { what: 2, causes: 5, approach: 3, redFlags: 6 }),
];

export function getConditionPage(slug: string): ContentPage | undefined {
  return CONDITION_PAGES.find((p) => p.slug === slug);
}

export function visibleConditionPages(): ContentPage[] {
  return CONDITION_PAGES.filter(isVisible);
}
