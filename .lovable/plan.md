# Logo audit: match the official Semper logo in every location

## What I compared
Your two reference images, side by side with every place the logo shows: the top menu (desktop and phone), the footer, the browser tab icon, the phone/home-screen icon and the link-share image.

## What's still off
1. **The spine is too thin and the dots too small.** In your logo the spine is a bold, tapered curve. It is widest in the middle, about a twelfth of its height, and the 13 round dots are clearly bigger than the gap between them. Ours is a hairline with 11 tiny dots, so at header size it reads as a faint squiggle.
2. **Dot count and spacing.** The reference has 13 dots spaced evenly along the right side of the curve, getting a little bigger toward the middle. Ours has 11, unevenly spaced.
3. **Header balance.** On phones the spine sits right on the left edge and looks clipped. In your header version the spine stands about 1.3× the height of the two text lines, with a small gap before "SEMPER".
4. **"CHIROPRACTIC" color.** In your header version it's a slate blue-grey. Ours is a neutral grey.
5. **Browser tab icon.** The spine fills only about half the square, so at tab size it's almost invisible. The square also isn't the exact green from your artwork.
6. **No phone home-screen icon.** iPhones fall back to a screenshot instead of your logo.
7. **Share image** (the picture shown when the site is shared by text or on social media): it uses the old headshot and plain text "SEMPER CHIROPRACTIC" with no logo.

## Changes
1. Redraw the spine to the reference proportions: a bold tapered S-curve with 13 evenly spaced dots, larger toward the middle. I'll check it by laying the drawing over your image until the outlines line up.
2. Header: spine slightly taller than the text with a proper gap and no clipping on phones. "SEMPER" in green (cream in dark mode), "CHIROPRACTIC" in slate blue-grey (soft cream in dark mode).
3. Footer: keep the stacked layout and use the new spine. Match your artwork's spacing between spine, "SEMPER", "CHIROPRACTIC" and "HEALTH IS WEALTH".
4. Browser tab icon: the cream spine fills most of a square in your artwork's green.
5. Add a home-screen icon for phones in the same design.
6. Share image: rebuild it with the official logo on your green, next to the current hero photo of Dr. Scrimo adjusting the infant. Same wording as today.
7. Check every location against your reference at desktop and phone sizes, in light and dark mode, plus the readability check.

## Technical details
- `SpineLogo.tsx`: new path traced from image-9 (viewBox ~0 0 40 100), 13 circles with r ≈ 2.6–3.4. Keep `currentColor`.
- Add a `--brand-slate` token in `styles.css` for "CHIROPRACTIC" in the light header.
- `public/favicon.svg` regenerated with a tight viewBox. Add `public/apple-touch-icon.png` (180×180) and link it in `__root.tsx`.
- Regenerate `public/og-cover.jpg` at 1200×630 with PIL. Same URL, so the page tags don't change.
