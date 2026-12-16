# Lighthouse 100 and local ranking pages

Goal: Lighthouse mobile 100 for Accessibility, Best Practices and SEO on every page, 95–100 Performance on repeated runs, and the page structure needed to rank locally. Visible design stays as it is. This version follows your two briefs and the numbered list you sent; where they conflict with an earlier answer or with what hosting allows, the section "Conflicts and limits" says what I chose.

## Build order

Claims file first, because every new page depends on it. Then accessibility and SEO fixes, performance, new pages, verification.

## 1. Claims file

1. Create `src/content/claims.ts` as the single source of every medical, insurance and outcome statement. Fields: id, text, where it is used, status, approvedBy, approvedOn. Every existing statement moves in verbatim, all marked pending.
2. It includes at least: the insurance list (BCBS, Aetna, Cigna, United Healthcare, Medicare, Self Pay), "safe for kids and pregnancy", "notice change within the first 1–3 visits", "about 60 minutes", technique names (Webster), every credential, the condition lists and "what's included" lists on Services, and the same statements inside the hidden business data.
3. Existing pages read these statements from the file and keep showing them while pending. A console warning in the preview only lists pending claims.
4. A test fails when a page contains health or insurance wording that does not come from the file.
5. `docs/claims-for-dr-scrimo.md`: a plain checklist of every claim with Approve / Change / Remove boxes. New wording drafted for new pages is listed in a separate "proposed" section.

## 2. Accessibility and SEO fixes

1. Credential tiles: each tile is a `<div>` holding exactly one `<dt>` and one `<dd>`, emblem inside the `<dd>`, same look. The About and footer lists already follow this shape in the code; I re-check them in the browser and fix if the check disagrees.
2. Logo links in header and footer: remove the label so the name comes from the visible lettering.
3. Service cards: "Learn More" becomes "Family care", "Sports care", "Veteran care" with the arrow; the hidden label is removed.
4. Sticky phone bar: its three buttons are already 48, 48 and 44px with an 8px gap in the code. I confirm that in the browser, make sure nothing fixed overlaps it, and make the page's bottom space match the bar so the last content scrolls clear, with the space removed when the bar is dismissed.
5. 404 page: title "Page not found | Semper Chiropractic", noindex, one H1 "Page not found", links to Home, Services and Book. Status stays 404.
6. Sitemap: `/sitemap.xml` generated from the route list and content files, replacing the static file; `robots.txt` keeps pointing to it. Each page carries an "updated" date in its content, set when its wording really changes. Starting values come from each page's last content change in the project history, never from build time.
7. Clinic hidden data: add `medicalSpecialty: "Chiropractic"`, `isAcceptingNewPatients: true`, a `ReserveAction` targeting the Jane booking address; `hasMap` is already present and stays, as does `openingHoursSpecification`. No AggregateRating or Review markup.

## 3. Performance (no visual change)

1. Reviews read: keep the last result for 10 minutes per server instance and cap the lookup at 250ms, falling back to the last result or to none on first load.
2. Send `Cache-Control: public, max-age=0, s-maxage=600, stale-while-revalidate=86400` on public pages only. Measure server response with 5 requests before and after and report both.
3. If the edge does not honour it, build the public pages to static HTML at publish time. Home then carries reviews as of the last publish and refreshes them in the browser.
4. Styles: remove unused interface components to shrink the file, then inline it whole if it is under 20 KB compressed (about 18 KB today); otherwise inline the first-screen styles and load the rest without blocking. Keep whichever measures faster.
5. Fonts: all seven files stay. Preload only the H1 font; every face keeps `swap` with matched fallback metrics; confirm each file is Latin-only and subset any that is not.
6. Scripts: load the timeline, map, gallery and other below-the-fold sections on demand with fixed-size placeholders, while keeping their text in the page HTML for search engines. Replace the animation library with a small scroll fade. Remove unused component imports. Report first-load script size before and after.
7. Hero photo: keep high priority and no lazy loading; set `sizes` to the real rendered width; add a 640w AVIF if phones would otherwise pick too large a file.

## 4. New pages (one shared template)

A page goes live (indexable, in the sitemap and menus) only when the claims it needs are approved. Until then it is built and visible in the preview with pending sections marked, and kept out of search and menus on the live site.

1. Service pages: `/services/family-chiropractic`, `/services/sports-chiropractic`, `/services/prenatal-chiropractic`, `/services/pediatric-chiropractic`, `/services/veteran-chiropractic`. H1 "service in Roswell, GA", who it helps, what a visit includes, relevant credential, 3–5 FAQs, Book and tap-to-call, two related conditions, breadcrumbs. `/services` stays as the hub and its `#family`, `#sports`, `#veteran` links keep working.
2. Condition pages: `/conditions/back-pain`, `/neck-pain`, `/sciatica`, `/headaches`. Plain-words explanation, common causes, conservative description of care, required "when to see a medical doctor" red flags, first visit, CTA, 500–800 words. "Medically reviewed by Dr. Thomas Scrimo, DC, CCSP" with the date appears only once he has reviewed that page.
3. Location pages: `/chiropractor-alpharetta-ga` and `/chiropractor-milton-ga`, each with its own route, landmarks, parking, services used, map and hours. No shared paragraphs.
4. Blog: article template at `/blog/[slug]` with author, published and updated dates and Article data. The three entries have no real content, so they leave the list; `/blog` stays indexable with a short note and links to services.
5. Navigation: Services dropdown and footer "Conditions" and "Areas we serve" list only pages that are live.
6. Report table: URL, title, H1, words, schema types, claims used and their status.

## 5. Verification

1. Lighthouse mobile on `/`, `/about`, `/services`, `/blog`, `/contact`: Accessibility and SEO per page, fixing until each is 100.
2. Lighthouse mobile three times on Home: median of each category and of FCP, LCP, TBT, CLS and server response.
3. Browser checks at phone size in both themes; tests for the claims rule, the reviews fallback and page publication gating.
4. Live scores change only after you publish; I report preview numbers and what to re-run live.

## Conflicts and limits

- Fonts: the performance brief asks to drop Satoshi weights; you answered "keep all seven" a minute earlier. I follow the answer. Dropping 900 later is a small change.
- New pages while all claims are pending: your brief says to leave pending sections out. With every claim pending, the new pages would be nearly empty, so they stay hidden on the live site until Dr. Scrimo returns the checklist. Nothing about them is published without that.
- Location pages need facts I cannot invent: parking, nearby landmarks, and which services patients from each town use. They wait for those from the practice.
- "Re-publish when reviews sync": the daily sync cannot publish the site by itself. The browser refresh of reviews covers the gap.
- Edge caching of pages: unconfirmed until measured; today pages are revalidated on every visit.
- Reviews kept in server memory: instances are replaced often and start empty, so this helps some visits, not all. It is one small fixed value, so it is safe.
- Compression is already applied by hosting and is not added in code.
- FAQ data on service pages will match the visible text as asked; Google no longer shows FAQ rich results for most sites, so expect no visible change in search from it.
- Lighthouse marks noindex pages below 100 for SEO, which is why `/blog` stays indexable. Hidden new pages will score below 100 for SEO until they go live.
- Performance varies a few points between runs; 95–100 every run is the target, not a guarantee.

## Technical details

- `claims.ts`: `{ id, text, usedIn: string[], status: "approved" | "pending", approvedBy: string | null, approvedOn: string | null }`; helper `claim(id)`; `SITE.insurance` and `SITE.credentials` derive from it. Warning behind `import.meta.env.DEV`. Vitest scans route and content sources for a health/insurance term list and fails on literals outside the file.
- Page gating: a content entry per page lists required claim ids; `isLive` when all are approved. Not live: `robots: noindex`, `staticData.sitemap: false`, absent from nav; pending sections render only in DEV with a marker.
- Content: `src/content/services.ts`, `conditions.ts`, `locations.ts`, `posts.ts` with `updated` dates; routes `services.index.tsx`, `services.$slug.tsx`, `conditions.$slug.tsx`, `blog.index.tsx`, `blog.$slug.tsx`, two flat location routes; unknown slugs throw `notFound()`. Each route has its own `head()` with title, description, canonical, og tags; schema `MedicalTherapy`/`MedicalCondition`/`Article`/`BreadcrumbList` where accurate.
- 404: splat route `src/routes/$.tsx` with its own `head()` and 404 status.
- Sitemap: follow the sitemap install recipe; `lastmod` from content `updated` only.
- Reviews: module-scope `{ value, expires }` in `reviews.functions.ts`, `AbortSignal.timeout(250)`.
- Cache header: route `headers()` on public routes; never on `/api`.
- Prerender fallback: `pages` + `prerender: { enabled: true, autoStaticPathsDiscovery: false }`, `TSS_PRERENDERING` timer guard, reviews via `queryOptions` with refetch on mount.
- CSS inline: `styles.css?inline` into a `<style>` in the root head if under 20 KB compressed.
- Lazy sections: `React.lazy` + `Suspense` with fixed-height fallbacks; confirm review text is still in the server HTML.
- `ScrollReveal`: IntersectionObserver + CSS transition; remove `framer-motion`.
- Sticky bar: one shared CSS variable for bar height used by the root wrapper and footer, cleared on dismiss.
- While editing `GoogleReviews.tsx`: one written-review check for the section and hero badge target; replace the obsolete carousel spec.
- `AGENTS.md`: claims-file rule, page gating rule, content-file `updated` rule, caching/prerender decision.
