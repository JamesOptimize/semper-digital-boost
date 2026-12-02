# Merge "Meet Dr. Scrimo" + "The path to the practice" into one section

## Goal
Replace the two stacked homepage sections (Meet Dr. Scrimo story + The Scrimo Journey timeline) with one cohesive, premium "Meet Dr. Scrimo" section, and rebuild the About page's portrait, credentials and timeline blocks in the same design language. All existing copy, credentials, emblems and facts stay word-for-word.

## New homepage section layout (desktop)
```text
┌─────────────────────────────────────────────────────────────┐
│ MEET DR. SCRIMO                                             │
│ Real accountability. Clinical mastery.        (full width)  │
├───────────────────────────┬─────────────────────────────────┤
│  Adjustment photo (4:5)   │  Story paragraphs (2)           │
│  + overlapping headshot   │  Credential tiles (DC/CCSP/USMC)│
│    inset card with        │                                 │
│    "DC · CCSP · Webster"  │  THE SCRIMO JOURNEY             │
│  (sticky while timeline   │  4-step compact timeline        │
│   scrolls)                │  (Marine Corps → Life Univ →    │
│                           │   CCSP → Today, Roswell)        │
│                           │  Read his full story →          │
└───────────────────────────┴─────────────────────────────────┘
```
- One heading hierarchy: single H2, timeline steps as H3.
- Photo composition: back-adjustment photo as the main frame, the suit headshot as a smaller overlapping inset with the credential caption — both photos kept, no duplication of images elsewhere on the section.
- Left column sticky on desktop so the image stays in view beside the journey; stacks naturally on phones (image → story → tiles → journey).
- Timeline restyled to match the tiles: thin gold rail, numbered gold nodes, tighter spacing, reveal-on-scroll kept (respects reduced motion).
- Works in light and dark themes; mobile keeps solid (no blur) surfaces.

## About page alignment
- Portrait + narrative block rebuilt with the same two-column composition (photo frame + inset, gold accents, typography scale).
- Credentials list restyled as the same emblem tile cards (DC seal, ACBSP, USMC) plus existing Webster detail, replacing the plain 4-column text list. Content unchanged.
- Timeline uses the same new journey component (shared with homepage), full-length detail version.
- "The practice" and final CTA sections keep content; spacing and frame styling matched.

## Technical details
- New `src/components/marketing/DoctorJourney.tsx` combining story + `CredentialTiles` + timeline; `AboutTimeline` refactored into a reusable `JourneyTimeline` with `compact` variant, timeline data kept in one place.
- `index.tsx`: replace `<DoctorStory />` + `<AboutTimeline />` with `<DoctorJourney />`.
- `about.tsx`: reuse the shared frame/inset and `JourneyTimeline`; credentials block uses `CredentialTiles` (extended with optional fourth Webster tile if needed).
- Existing responsive image sets reused; no new assets.
- Verify with Playwright at 1280 and 390 widths in both themes, axe contrast, and CLS check.
