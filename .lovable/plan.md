# Semper Content Engine

A staff-only system that turns Dr. Scrimo's expertise into approved articles and posts, built in the order of the uploaded document (its Prompts 9–15), after the open speed work is finished.

## What was checked on the site

- The clinic's hidden business data uses the types LocalBusiness, MedicalBusiness and Physician. The Physician type must go.
- The site has no sign-in. Stored data is limited to Google reviews and rating totals.
- The blog article template exists and the article list is empty.
- All 197 statements in the claims file are still pending approval.
- No booking-click tracking with source tags exists.
- A Google Search Console connection exists in the workspace and is not yet linked to this project. No Google Business Profile or Meta connection exists.
- Still open from the earlier work: inlining the stylesheet, font preload check, hero photo sizing, Lighthouse runs and report.

## Decisions used

- Speed work first, then the engine (your answer).
- Sign-in: Google and email with password, for approved people only (your answer).
- Report emails: sent to the project owner's Lovable inbox as plain notices, since that question was skipped. Branded emails to Dr. Scrimo from the clinic's domain wait for your go-ahead, because they need the clinic's domain set up for sending.

## Build order

### Step 0 — Finish the speed work
Remaining items on the task list: inline stylesheet, preload only the headline font, hero photo sizes, lazy-load lower home sections if still flagged, Lighthouse on every page (home three times), phone checks in both themes, report table.

### Step 1 — Compliance foundation (Prompt 9)
- Business data: clinic type becomes MedicalClinic and LocalBusiness, specialty Chiropractic; doctor's suffix "DC".
- Compliance rules file: banned wording (guarantees, cures, superiority, "chiropractic physician", free offers), patient-identifier patterns, required disclaimer, approved titles.
- A checker that returns findings marked block or warn, and flags any health or insurance statement that is not an approved claim.
- Tests for every banned pattern, every identifier pattern, and an approved-claim pass.
- Brand voice guide and an authorizations register listing every patient photo on the site, with the infant and pediatric photos flagged.
- "Certified Chiropractic Sports Physician" stays as written, marked for Dr. Scrimo to confirm Board recognition.

### Step 2 — Admin area, sign-in and data (Prompt 10)
- Sign-in page with Google and email/password; accounts open only to an approved list; two roles, doctor and staff, stored separately from profiles.
- Admin pages hidden from search and excluded from the sitemap; robots file disallows /admin.
- Tables: topics, expert notes, front-desk questions, drafts, approvals, social items, metrics, plus settings (kill switch, scoring weights) and published articles.
- Screens: Dashboard, Topics, Questions log, Expert notes, Drafts with findings beside the text, Approval queue, Social calendar, Settings.
- Notes page for phones: this week's three questions, a record button and a text box. Recordings are transcribed, then discarded unless you want audio kept.
- Patient-data guard: a warning banner on every input form; saving is refused when identifier patterns match, checked on the server as well as in the form.

### Step 3 — Research and topic scoring (Prompt 11)
- Inputs: Search Console (through the existing connection once linked, with file upload as fallback), Business Profile file upload, front-desk questions from the last 60 days, a seasonal calendar, the list of existing pages.
- Monthly run on the first business day at 6:00 Eastern: cluster queries and questions into topics, score 0–100 with the document's weights, drop duplicates of existing pages and suggest an update instead, save the top 12, set the three weekly questions, send the summary notice.
- Demand with no data is marked "estimated".

### Step 4 — Drafting, check and approval (Prompt 12)
- "Create draft" on a topic; automatic for the top two each month once expert notes exist.
- Draft contents as the document specifies: direct answer first, "When to see a medical doctor", Semper's approach from approved claims only, 3–5 FAQs, disclaimer, internal links, booking link.
- Sentences needing a source are marked and block approval.
- Approval screen for the doctor role only: preview, findings, changes from the previous version, Approve / Request changes / Reject. Each approval records who, when and which version.
- Publishing an approved article creates its blog page with article data, "Medically reviewed by" line, breadcrumbs, FAQ data, sitemap entry, and a "Related reading" link on the matching service or condition page. Nothing publishes without approval.
- Published articles are stored in the database, as the blog file's own note requires once the blog grows.

### Step 5 — Social and Business Profile pack (Prompt 13)
- For each approved article: Business Profile post, Instagram carousel (1080×1350 slides in brand colours and fonts), Facebook post, short video script with shot list, newsletter blurb.
- Each item runs through the checker and needs its own approval. Items with AI-made imagery are marked. Patient images are refused unless an authorization record exists.

### Step 6 — Publishing (Prompt 14)
- From day one: Copy text, Download image, Open Business Profile, Mark as posted, and a weekly export file for schedulers.
- Automatic posting to Google Business Profile, Instagram and Facebook is built behind the kill switch and switched on only when access exists.
- Failures mark the item failed and send a notice.

### Step 7 — Measurement (Prompt 15)
- Booking links on the site record a click with its source tags.
- Weekly import on Monday 7:30 Eastern; results screen per article and per channel for 30 and 90 days; underperformers after 60 days flagged "update or merge"; results feed next month's scoring; monthly report.

## What needs an account, approval or a decision

| Item | Status | Meanwhile |
| --- | --- | --- |
| Claims approval by Dr. Scrimo | All pending | Drafts can be written and checked, none can be approved or published |
| Search Console | Connection exists, needs linking to this project | File upload |
| Google Business Profile posting | No connection; Google must grant access | Copy-and-post from the calendar |
| Instagram and Facebook posting | Needs a Meta app with publishing permission, keys stored as project secrets | Copy-and-post plus scheduler export |
| Branded emails to Dr. Scrimo | Needs the clinic's domain set up for sending | Plain notices to the project owner |
| Patient newsletter sending | Lovable's built-in email does not send newsletters | Blurb is generated for use in a newsletter service you choose |
| HIPAA authorizations for existing photos | Office to confirm | Register lists them as unconfirmed |

## Conflicts with the document

- "Lovable workflows": this project does not show them as available, so recurring work runs as scheduled jobs. Behaviour is the same.
- Every 15 minutes, 7:00–20:00: that is about 52 runs a day and keeps the database awake when nothing is scheduled. The plan wakes the publisher only when an item is scheduled and stops it once the queue is empty; with copy-and-post only, no schedule runs at all.
- The monthly summary and report go out as single notices to one inbox, not as a mailing to a list.
- The engine's checker treats pending claims as unapproved, so it cannot pass a draft until Dr. Scrimo approves the statements that draft uses.

## Optional ideas

- Keep the audio recordings alongside transcripts.
- A review-request link page for the front desk.
- Location articles for Alpharetta and Milton once their facts arrive.

## Technical details

- Sign-in: Supabase Auth with Google and email/password; `attachSupabaseAuth` re-added in `src/start.ts`, loaded so public pages do not ship the backend client; routes under `src/routes/_authenticated/admin/*` with a role guard; roles in `user_roles` with a `has_role` security-definer function; an `allowed_staff` email list checked by a signup trigger.
- RLS on every new table: staff and doctor read and write working tables; `approvals` insert only for the doctor role; published articles readable by anon only when `status = 'published'`; policies use `(select auth.uid())` and `TO authenticated`.
- `src/content/compliance.ts` exports `bannedPatterns`, `phiPatterns`, `requiredDisclaimer`, `approvedTitles`, `checkCompliance(text)`; reuses the wording scanner in `src/test/claims.test.ts`; server functions call it before every insert.
- AI calls through `@lovable.dev/ai-gateway` in server functions only: text on the Responses surface with structured output, transcription with `transcribeAudio`, slide images rendered from HTML templates rather than generated imagery.
- Blog: `src/routes/blog.$slug.tsx` and `blog.index.tsx` read published rows through a server function with the public cache header; `sitemap[.]xml.ts` adds them with `updated_at`; `src/content/posts.ts` retired.
- JSON-LD: `__root.tsx` `@type` to `["MedicalClinic","LocalBusiness"]`; `services.index.tsx` aligned; Person node gains `honorificSuffix: "DC"`.
- Schedules: pg_cron jobs calling `/api/public/hooks/*` routes with the managed cron credential; monthly and weekly jobs fixed; publisher job scheduled on enqueue and unscheduled on drain.
- Connectors: `google_search_console` linked and read server-side into a snapshot table after listing verified properties; `google_business_profile` `my_business` localPosts when connected; Meta Graph calls with secrets `META_APP_ID`, `META_APP_SECRET`, `META_PAGE_TOKEN`, `IG_USER_ID`.
- Notices via `notifyOwner` with idempotency keys per run.
- Tracking: a registered `project.book_click` event with `utm_source`, `utm_campaign` and `placement` properties.
- Admin routes send no public cache header and set `noindex`; `staticData.sitemap` false.
