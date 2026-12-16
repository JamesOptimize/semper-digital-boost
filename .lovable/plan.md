# Lighthouse 100 and local ranking pages

Goal: Lighthouse mobile 100 for Accessibility, Best Practices and SEO, 95–100 for Performance on repeated runs, plus the pages the site needs to rank locally. Visible design, wording, hours, contact details and review quotes stay as they are unless a step says otherwise.

## Choices made on skipped questions

- New pages: one page per service (Family Chiropractic, Sports Injury & Performance, Veteran & Active Lifestyle) and a New Patients / FAQ page. No condition pages and no nearby-town pages.
- Blog: the three "Coming soon" entries that link nowhere are removed, and the blog is kept out of search results until real articles exist. No articles are invented.
- Claims: the claims file holds only wording that is live today. New pages add no new health claims.
- Fonts: all seven files stay; only how they load changes. Trimming weights is listed under Optional ideas.

## Findings this plan acts on

Checked against the code and the live site:

- Home waits on the reviews lookup for every visit: first response 0.96–1.38s, against 0.06–0.39s on other pages. Pages are served with `no-cache`.
- One style file (about 112 KB before compression) blocks first paint. Seven font files; two are preloaded, five are found late.
- The timeline chunk is 130 KB because it carries the animation library, used only for fade-ins. The main script is 670 KB before compression. The 151 KB "unused" figure was not re-measured.
- Credential tiles use an invalid list structure. Logo link labels do not match their visible text. "Learn More" links fail on visible text even though a hidden label exists. The 404 page has a correct 404 status but shows the home title and has no noindex.
- Blog entries link back to the blog. Services are three anchors on one page. The sitemap is a hand-written file with five addresses.

## Step 1 — Performance

1. Build Home, About, Services, Contact, Blog and the new pages to static HTML at publish time, so no visitor waits on the server or the reviews lookup.
2. Home carries the reviews and rating as of the last publish, so they stay visible to search engines, then refreshes them quietly in the browser so new reviews appear without a republish.
3. First check of this step: confirm the publish build can read the reviews. If it cannot, Home stays server-rendered and gets a cache header instead, and I report that.
4. Replace the animation library with a small scroll fade that looks the same and respects reduced motion, then remove the library.
5. Inspect what is in the 670 KB main script and the 147 KB home HTML, and remove what the visitor's browser does not need. Load the mobile menu code only when the menu is first opened.
6. Shrink the style file by removing unused interface components so their styles are no longer generated.
7. Preload the three fonts used on the first screen (body, headline, logo lettering); the other four keep loading on demand with the existing matched fallbacks.

## Step 2 — Accessibility

1. Credential tiles: valid structure with the same look, emblems and wording.
2. Header and footer logo links: the accessible name starts with the visible lettering, including "Health is Wealth" in the footer.
3. "Learn More" links: the service name becomes part of the link text, visually hidden, so the cards look unchanged.
4. Automated accessibility checks on every page, light and dark, phone and desktop; fix anything found.

## Step 3 — SEO fixes

1. 404 page: its own title and a noindex instruction, keeping the 404 status.
2. Sitemap generated from the site's pages instead of a hand-written file. "Last updated" dates only where a real content date exists.
3. Blog: remove the dead links, show a short note that articles are on the way, mark the page noindex and leave it out of the sitemap.
4. Hidden business data: service entries point to the new service pages, breadcrumbs added on inner pages, FAQ data lives on one page only.
5. Every page: unique title under 60 characters, description, canonical address and share tags.

## Step 4 — Claims file

1. One file listing every condition and benefit statement on the site, each marked approved or awaiting sign-off.
2. Services and the new pages read their lists from this file only, so wording cannot drift between pages.
3. "Recurring ear infections in children" and "Bedwetting & childhood constipation" are marked awaiting Dr. Scrimo's sign-off. They stay live as they are today; removing them waits for your go-ahead.
4. A test fails the build if a page shows a condition that is not in the file.

## Step 5 — New pages

1. `/services/family-chiropractic`, `/services/sports-injury-performance`, `/services/veteran-active-lifestyle`: each built from the existing section wording (who it is for, conditions from the claims file, what is included), the first-visit steps, insurance, hours, map and booking buttons.
2. `/new-patients`: the existing first-visit journey, exam details, insurance and the existing FAQ answers.
3. `/services` stays as the overview and links to the three pages. Existing `#family`, `#sports`, `#veteran` links keep working.
4. Homepage service cards, header, footer and sitemap link to the new pages.
5. Same design system as the rest of the site; no new photos or invented facts.

## Step 6 — Verification

1. Production build, then Lighthouse mobile three times per page on that build; report the median and the spread.
2. Phone-size browser checks on every page in both themes: tap sizes, text sizes, sideways scroll, layout shift, largest image timing, link names, titles, hidden business data validity.
3. Tests for the claims rule and the reviews refresh.
4. Scores on the live site only change after you publish. I report local numbers and what remains for a live re-run.

## What hosting limits

- Page caching headers: the app can send them, but I cannot confirm the hosting edge will cache pages on them; today every page is revalidated. Static pages built at publish are the dependable alternative and remove the server wait entirely.
- Compression is already applied by hosting and must not be added in code.
- The server has little memory and keeps nothing between visits, so caching reviews in server memory is not an option. That is why Home uses the publish-time snapshot plus a browser refresh.
- Static pages mean a wording change appears after the next publish, which is already how the site works.
- Performance can vary by a few points between Lighthouse runs because of network and device simulation; 95–100 on every run is the target, not a guarantee.

## Optional ideas

- Drop two rarely used heading font weights for a slightly faster first paint.
- Keep one phone number and one address in the site settings and derive the header, About, Contact and hidden business data from them.
- Keep the New Patient Exam length in one place.
- Condition pages and nearby-town pages once approved claims and genuinely local content exist.

## Technical details

- Prerender: `pages` list plus `prerender: { enabled: true, autoStaticPathsDiscovery: false }` in `vite.config.ts`, keeping `server: { entry: "server" }`; `@lovable.dev/vite-tanstack-config` is 2.28.0, above the 2.20.0 minimum. Guard QueryClient timers with `TSS_PRERENDERING` in `src/router.tsx` and confirm the build exits. `/api/public/hooks/sync-google-reviews` and unknown paths stay per-request.
- Reviews: home loader moves to `ensureQueryData` with a shared `queryOptions`; component uses `useSuspenseQuery` with a refetch on mount. While editing `GoogleReviews.tsx`, use one written-review check for the section and the hero badge target, and replace the obsolete carousel spec in `tests/e2e/testimonials.spec.ts`.
- `ScrollReveal.tsx`: IntersectionObserver plus CSS transition on opacity/transform; `bun remove framer-motion`.
- Mobile menu: `React.lazy` for the Sheet content, loaded on first open intent.
- CSS: delete unused files under `src/components/ui` and their Radix packages; check whether `tw-animate-css` is still needed.
- Fonts: add the Cormorant 500 preload in `__root.tsx`; `font-display: swap` stays.
- `CredentialTiles.tsx`: each `<dl>` group `<div>` contains only `<dt>` and `<dd>`, with the emblem inside the `<dd>`.
- Logo links: drop `aria-label`, rely on visible text with a visually hidden "home" suffix. `PillarCard`: drop `aria-label`, add `<span class="sr-only"> about {title}</span>`.
- 404: splat route `src/routes/$.tsx` with its own `head()` (title, `robots: noindex`) and a 404 response status, rendering the existing not-found design.
- Sitemap: read the sitemap install recipe first, then router-derived generation with a required `staticData.sitemap` decision per route; `/blog` false. Remove `public/sitemap.xml`; `robots.txt` keeps its Sitemap line.
- Services: shared service definitions (stable IDs, labels, slugs) in `src/lib/services.ts`, consumed by Home cards, `/services`, the three new routes and the `Service` structured data. Routes: `src/routes/services.index.tsx` plus `src/routes/services.$slug.tsx` with the three slugs listed in `pages`, or three flat route files if typing is simpler.
- Claims: `src/lib/claims.ts` with `{ id, text, service, status: "approved" | "pending" }`; vitest asserts rendered condition lists are a subset.
- Structured data: `BreadcrumbList` on inner pages; `FAQPage` moves from Home to `/new-patients` if the FAQ moves, otherwise stays on Home only.
- Lighthouse: run from the sandbox against the production build served locally, mobile preset, three runs per URL.
- `AGENTS.md`: record the prerender rule, the claims-file rule and the shared service definitions.
