# Raise the Speed, Search and Mobile scores

The review scored the homepage as a phone sees it: Speed 89, Search 80, Mobile 85, Conversion 100. It did not list the individual failures, so I checked all five pages on a phone-sized screen and read the live site's visitor speed data. Nothing in this plan changes wording, photos, colors or layout that you would notice, apart from slightly larger small print and roomier links.

## What the checks found

**Mobile (85)**
- Many links are too short to tap comfortably. The three "Learn More" links, "Read his full story", "Read every review on Google", "Leave a review", "Get directions", the phone and email links, and the footer Explore links are 17–20px tall. The Services jump buttons are 30px and the footer booking button is 40px. The usual minimum is 44px.
- Some small print is below the readable minimum of 12px: the logo's "CHIROPRACTIC" (9–10px) and "HEALTH IS WEALTH" (8.5px), the social labels (10px), and the small gold labels such as "Veteran Owned & Operated", "Degree", "Visit", "Hours" (11px).
- No sideways scrolling on any page. That part is fine.

**Search (80)**
- The three homepage "Learn More" links all read the same, so search engines and screen readers cannot tell them apart.
- Two page titles are longer than the roughly 60 characters search results show: Home (62) and Services (70).
- The homepage repeats the doctor's details in a second hidden record instead of pointing to the main one.
- The sitemap has no "last updated" dates.
- Already correct: one main headline per page, descriptions, page addresses, image descriptions, robots file, and the two spare domains redirect to the main one.

**Speed (89)**
- Three style files hold up the first paint, two of them from outside font services, loading 11 font weights across three families.
- Live visitors: first paint is slow (3.7s at the 75th percentile from 34 visits; good is under 1.8s) and the server's first response is 1.5s. The main image appears at 2.7s from 25 visits, which is too few to judge firmly. Layout shift and tap response are both excellent.
- The homepage loads every section's code up front, including the reviews, gallery and timeline far below the first screen.

## Changes

1. **Tap sizes.** Give every text link, footer link and Services jump button a tap area of at least 44px using padding, so the page looks the same but is easier to press. Raise the footer booking button to 44px.
2. **Small print.** Lift all text under 12px to 12px, adjusting letter spacing so the logo lockup and labels keep their proportions.
3. **Link names.** Each "Learn More" keeps its visible wording and gains a hidden name such as "Learn more about Family Chiropractic".
4. **Titles.** Shorten Home and Services titles to under 60 characters with the same keywords, for example "Semper Chiropractic | Veteran-Owned Chiropractor, Roswell GA" and "Chiropractic Services in Roswell, GA | Semper Chiropractic". Share titles follow.
5. **Hidden business data.** Point the homepage's doctor record at the main one instead of repeating it. Add "last updated" dates to the sitemap.
6. **Fonts.** Host the font files with the site, load only the weights in use, preload the two used on the first screen, and remove the two outside font style files so nothing outside the site delays the first paint.
7. **Code loading.** Load the below-the-fold homepage sections (reviews, gallery, journey, map) only as they are needed, and trim the icon bundle to the icons used.
8. **Measure and confirm.** Re-run the phone checks on all five pages in light and dark, compare visible text before and after, and report before/after numbers. Real scores update only after you publish and re-run the review.

## What I can't promise
The review tool's exact rules aren't shown, so I'm fixing what standard phone, search and speed audits penalise. The server's 1.5s first response is partly hosting and partly the review lookup on each homepage visit; step 7 includes caching that lookup briefly, but it may not reach 100.

## Technical details
- Tap targets: `inline-flex min-h-11 items-center` (plus `-my-*` where vertical rhythm must hold) in `index.tsx`, `GoogleReviews.tsx`, `SiteFooter.tsx`, `contact.tsx`, `blog.tsx`, `services.tsx`, `PillarCard.tsx`, `SocialLinks.tsx`.
- Font sizes: replace `text-[8.5px]`, `text-[9px]`, `text-[10px]`, `text-[11px]` with `text-xs` and retune tracking in `SiteHeader.tsx`, `SiteFooter.tsx`, `CredentialTiles.tsx`, `AboutTimeline.tsx`, `SocialLinks.tsx`, route files.
- `aria-label` on PillarCard links; visible text stays the start of the label.
- `index.tsx` Person JSON-LD becomes an `@id` reference to `#dr-scrimo`; `public/sitemap.xml` gains `<lastmod>`.
- Fonts: self-host Satoshi, Inter and Cormorant Garamond as woff2 via `@font-face` in `src/styles.css` with `font-display: swap` and the existing size-adjusted fallbacks; drop the fontshare and Google Fonts links and preconnects from `__root.tsx`; preload the hero headline and body weights.
- Code splitting: `React.lazy` for `GoogleReviews`, `PracticeGallery`, `AboutTimeline`, `LazyMap` with fixed-height fallbacks to keep CLS at zero; confirm lucide imports tree-shake in the production build.
- Reviews loader: short `staleTime` / cache header on the public read so repeat visits skip the database round trip.
- Verification: Playwright at 390px on `/`, `/about`, `/services`, `/contact`, `/blog` for tap sizes, minimum font size, overflow, link names, title lengths, JSON-LD validity, CLS and LCP; axe in both themes.
