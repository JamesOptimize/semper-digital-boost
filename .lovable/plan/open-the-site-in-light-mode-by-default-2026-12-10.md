# Open the site in Light mode by default

## Goal
New visitors see the light version (cream background, company colors) when the site opens. The sun/moon switch in the header still flips to dark mode, and both looks stay exactly as they are today.

## Behavior
- First visit: light mode, with no flash of dark colors while loading
- Visitors who already picked dark mode keep dark; visitors who picked light keep light
- Switch icon and label match the current mode ("Switch to dark mode" on first visit)
- Phone browser bar color matches light mode on first load (cream instead of green)

## Verification
- First visit in a fresh browser: light from the first paint, on desktop and phone
- Toggle to dark, reload: stays dark with no flash; toggle back to light, reload: stays light
- Browser bar color correct in both modes

## Technical details
- src/routes/__root.tsx: render `<html class="light">` on the server; change the pre-paint script to remove `light` only when `localStorage.theme === 'dark'` and set the theme-color meta to match; change the default theme-color meta from #0A3D2A to #F8F5F0
- src/components/marketing/ThemeToggle.tsx: initial state "light"; it already reads the real mode from the html class after load, so storage and colors stay aligned with the root script
- src/styles.css: no change (light = `.light` class, dark = no class)
- AGENTS.md: record that light is the default theme and the root script, toggle and CSS class must stay aligned
- Save the user's choice "site opens in light mode by default" to project memory
