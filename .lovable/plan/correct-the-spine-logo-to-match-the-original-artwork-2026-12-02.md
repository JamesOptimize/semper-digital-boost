# Correct the spine logo to match the original artwork

## What's wrong (measured from the original green logo)
The current header/footer mark was traced from an earlier website screenshot, not the original logo, so it differs:

| | Original logo | Current site logo |
|---|---|---|
| Number of dots | 12 | 13 (one extra near the top) |
| Curve length | Runs the full height: top tip level with the first dot, bottom tip level with the last dot | Starts below the top two dots, so the dots "float" above the curve |
| Dot sizes | 4 slightly larger dots through the middle bend (dots 5–8), the rest smaller | Sizes uneven, larger ones shifted lower |
| Dot path | Dots follow the curve's outer edge at a steady gap, swinging furthest right at dots 7–8, then sweeping back left to sit just under the bottom tip | Gap and swing drift away from the curve near the top |

## Fix
- Re-trace the mark from the original green logo (the largest, cleanest file): the curve as one smooth tapered shape, and the 12 dots placed as exact circles at their measured centres and sizes, so they stay perfectly round and evenly spaced at any size.
- Use that single corrected mark everywhere: header, footer, mobile menu, browser-tab icon, home-screen icon and the shared-link preview image.
- Keep current colours, sizes and wording around the mark unchanged.

## Check
- Side-by-side overlay of the new mark on the original logo to confirm dot count, positions and curve ends line up.
- View header and footer on computer and phone, light and dark themes.

## Technical details
- `src/components/brand/SpineLogo.tsx`: curve path from potrace of image-19 (dots masked out), plus 12 `<circle>` elements from measured centroids/radii (centres ≈ x 117/106/101/104/117/131/145/145/140/126/97, radii ≈ 10 small, 11.7 large), viewBox cropped to the mark.
- Regenerate `public/favicon.svg`, `public/apple-touch-icon.png`, and the spine area of `public/og-cover.jpg` from the same mark.
