# Footer refinement

Make the footer feel cleaner and more deliberate, using the same content, links, hours, contact details and social icons it has now. Nothing is added or removed.

## Layout (desktop)

```text
┌───────────────────────────────────────────────────────────────────────┐
│ [spine]  SEMPER            │ VISIT            │ HOURS          │ EXPLORE│
│          CHIROPRACTIC      │ 859 Mimosa Blvd  │ Mon–Thu  8–1,  │ About  │
│          HEALTH IS WEALTH  │ Roswell, GA      │          3–6   │ Services│
│                            │ (678) 226-1333   │ Fri      8–1   │ Blog   │
│ Veteran-owned care for...  │ email            │ Sat   Appt only│ Contact│
│ ◆ VETERAN OWNED & OPERATED │ [Book New Patient Exam]           │        │
│ (ig) (in) (fb)             │                  │                │        │
├───────────────────────────────────────────────────────────────────────┤
│ © 2026 Semper Chiropractic          Serving Roswell, Alpharetta, ...  │
└───────────────────────────────────────────────────────────────────────┘
```

- **Brand column:** the logo gets a horizontal lockup, with the spine to the left of the stacked SEMPER / CHIROPRACTIC / HEALTH IS WEALTH lettering, at a matched optical size. This removes the tall centered stack that leaves empty space. The tagline, the "Veteran owned & operated" line with a small gold rule, and the social icons follow on an even 24px rhythm. The "Follow Semper" label goes, because the icons already have accessible names.
- **Hours get their own column**, laid out as a two-column table with aligned day labels. Time ranges won't break mid-range: "Mon–Thu" stays on one line, and the two time blocks sit on separate lines. That fixes the awkward "Mon– / Thurs" wrap you can see now.
- **Visit column:** the address, phone and email, with small icons for each, then one quiet outline "Book New Patient Exam" button.
- **Explore column:** the links unchanged, with tighter spacing and a slim gold underline on hover.
- **Columns:** the gaps are tuned to share one baseline. All headings are gold, the same size, with matched tracking.
- **Bottom bar:** a hairline divider in a gold-tinted tone. Copyright sits on the left and the service area on the right, at a slightly larger size so they're easier to read.
- **Phones:** the brand comes first, then Visit and Hours side by side when there's room, otherwise stacked. Explore follows, and the bottom bar is centered. Extra space at the bottom keeps the sticky booking bar from covering the copyright line.
- **Themes:** checked in both dark and light, with text kept at AA contrast.

## Technical details

- I'll edit only `src/components/layout/SiteFooter.tsx`, or wherever `SiteFooter` lives. It keeps using `SpineLogo`, `SocialLinks` and the `SITE` values for address, phone, email, hours and booking URL, so nothing is hard-coded.
- The day labels display as-is from `SITE.hoursRows`. The time value splits on ", " so each range renders on its own line, and `whitespace-nowrap` keeps each range intact.
- Grid: `lg:grid-cols-[1.4fr_1fr_1fr_0.8fr]`, `sm:grid-cols-2`.
- Check in Playwright at 1280px and 390px in both themes, plus an axe contrast run.
