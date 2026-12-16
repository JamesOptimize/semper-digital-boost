# Roadmap — Lighthouse 100 and local ranking pages
Plan: .lovable/plan/lighthouse-100-and-local-ranking-pages-2026-12-16.md

- [x] 1. Claims file, dev warning, tests, docs/claims-for-dr-scrimo.md
- [x] 2. A11y/SEO fixes: credential tiles, logo links, card links, booking bar spacing, 404, generated sitemap, clinic JSON-LD
- [ ] 3. Performance
  - [x] Reviews: 10-minute cache, 250ms cap, browser refresh on fallback
  - [x] Cache-Control header on public pages (needs a publish to measure whether the edge honours it; if not, prerender)
  - [x] Animation library replaced; unused UI components and packages removed; sign-in client no longer shipped to browsers
  - [ ] Inline the stylesheet (12.9 KB gzipped, under the 20 KB bar)
  - [ ] Preload only the H1 font; confirm each font file is Latin-only
  - [ ] Hero photo: real `sizes`, add 640w AVIF
  - [ ] Lazy-load below-the-fold home sections if Lighthouse still flags unused JS
- [x] 4. New pages built and gated: 5 services, 4 conditions, 2 locations, blog article template, menus
  - [ ] Waits on Dr. Scrimo: approvals in docs/claims-for-dr-scrimo.md, review dates for condition pages
  - [ ] Waits on the practice: Alpharetta and Milton facts (route, landmarks, parking, services used)
- [ ] 5. Verification: Lighthouse per page, 3x home, phone browser checks in both themes, report table; replace obsolete tests/e2e/testimonials.spec.ts
