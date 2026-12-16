import { SITE } from "@/lib/site";
import { findClaim, allApproved, PREVIEW_PENDING } from "@/content/registry";
import { isLive, type ContentPage, type PageSection } from "@/content/pages";

export const ORIGIN = "https://www.semper-chiropractic.com";
const OG_IMAGE = `${ORIGIN}/og-cover.jpg`;

export function showClaims(ids: readonly string[]): boolean {
  return allApproved(ids) || PREVIEW_PENDING;
}

/** Question/answer pairs of a FAQ section that may be shown right now. */
export function visibleFaqs(section: PageSection): { q: string; a: string; pending: boolean }[] {
  const out: { q: string; a: string; pending: boolean }[] = [];
  for (let i = 0; i + 1 < section.claims.length; i += 2) {
    const pair = [section.claims[i]!, section.claims[i + 1]!];
    if (!showClaims(pair)) continue;
    out.push({ q: findClaim(pair[0]!).text, a: findClaim(pair[1]!).text, pending: !allApproved(pair) });
  }
  return out;
}

export function breadcrumbLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: `${ORIGIN}${t.path === "/" ? "/" : t.path}`,
    })),
  };
}

interface HeadInput {
  title: string;
  description: string;
  path: string;
  indexable: boolean;
  ogType?: "website" | "article";
  scripts?: object[];
}

/** Standard head for a content page: title, description, share tags, canonical, structured data. */
export function pageHead({ title, description, path, indexable, ogType = "website", scripts = [] }: HeadInput) {
  const url = `${ORIGIN}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: ogType },
      { property: "og:url", content: url },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: `${SITE.name}, Roswell, GA` },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: OG_IMAGE },
      ...(indexable ? [] : [{ name: "robots", content: "noindex" }]),
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: scripts.map((s) => ({ type: "application/ld+json", children: JSON.stringify(s) })),
  };
}

/**
 * Lets the hosting edge keep a public page for 10 minutes and serve a stale copy while it
 * refreshes. Only for pages that are the same for every visitor; never for /api routes.
 * Off in the editor preview so edits always show at once.
 */
export const PUBLIC_PAGE_HEADERS: Record<string, string> = import.meta.env.DEV
  ? {}
  : { "Cache-Control": "public, max-age=0, s-maxage=600, stale-while-revalidate=86400" };

export const NOT_FOUND_HEAD = {
  meta: [
    { title: `Page not found | ${SITE.name}` },
    { name: "robots", content: "noindex" },
  ],
};

export function contentPageHead(page: ContentPage | undefined) {
  if (!page) return NOT_FOUND_HEAD;
  const description = findClaim(page.meta).text;
  const parent = page.kind === "service" ? { name: "Services", path: "/services" } : null;
  const trail = [{ name: "Home", path: "/" }, ...(parent ? [parent] : []), { name: page.navLabel, path: page.path }];
  const scripts: object[] = [breadcrumbLd(trail)];

  if (page.schemaType === "MedicalTherapy") {
    scripts.push({
      "@context": "https://schema.org",
      "@type": "MedicalTherapy",
      name: page.navLabel,
      description,
      url: `${ORIGIN}${page.path}`,
      provider: { "@id": `${ORIGIN}/#clinic` },
    });
  } else {
    scripts.push({
      "@context": "https://schema.org",
      "@type": "MedicalWebPage",
      url: `${ORIGIN}${page.path}`,
      name: page.h1,
      description,
      about: { "@type": "MedicalCondition", name: page.navLabel },
      ...(page.reviewedOn
        ? { lastReviewed: page.reviewedOn, reviewedBy: { "@id": `${ORIGIN}/#dr-scrimo` } }
        : {}),
    });
  }

  const faqs = page.sections.filter((s) => s.kind === "faq").flatMap(visibleFaqs);
  if (faqs.length > 0) {
    scripts.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    });
  }

  return pageHead({ title: page.title, description, path: page.path, indexable: isLive(page), scripts });
}
