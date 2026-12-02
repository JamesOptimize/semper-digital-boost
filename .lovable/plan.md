# Match the Semper logo to the official artwork

## What's off today (compared with the two references)
- The spine: our drawing has only 7 dots, all on the top half. The real logo has about 13 dots running the full height, following a longer, gentler S-curve that tapers to a fine point at the bottom.
- The colors: our spine is gold in dark mode and the favicon is gold on green. The real logo is ivory/cream on deep green (or deep green on cream) — no gold.
- The lettering: "SEMPER" is heavier (semibold) than the real one, which is a light, thin, high-contrast serif with wide spacing. "CHIROPRACTIC" in the real logo is a slate/blue-grey in light mode and widely spaced.
- Proportions: in the real logo the spine is taller than the two lines of text and the text sits close beside it.

## Changes
1. Redraw the spine mark from the reference: trace the S-curve and place 13 dots of graduated size along its right edge, top to bottom. Still one sharp, color-inheriting drawing used everywhere.
2. Header logo: lighter "SEMPER" (thinner weight, wider spacing, larger), "CHIROPRACTIC" in slate grey in light mode / soft ivory in dark mode; spine deep green in light mode, ivory in dark mode; rebalance sizes so the spine stands a little taller than the text.
3. Footer logo: stacked like the official artwork where space allows — spine above, "SEMPER", "CHIROPRACTIC", "HEALTH IS WEALTH" centered underneath, all in ivory (no gold), on the dark band.
4. Browser tab icon: ivory spine on the official deep green square.
5. Check against both references side by side at desktop and phone sizes in light and dark mode, plus the readability check.

## Technical details
- `src/components/brand/SpineLogo.tsx`: new path + 13 circles, new viewBox; `currentColor` kept.
- Load Cormorant Garamond weight 400/500 (currently only 600) in `__root.tsx`; `font-logo` uses the lighter weight.
- `SiteHeader.tsx` / `SiteFooter.tsx`: class changes only (`text-forest dark:text-ivory`, tracking, size); add a `--brand-slate` token in `src/styles.css` for "CHIROPRACTIC" if no matching token exists.
- `public/favicon.svg`: regenerate from the new path, ivory on #0B4A1E-ish green.
- No wording, links or other content change.
