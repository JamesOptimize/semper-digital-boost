/**
 * Single source of every medical, insurance, credential and outcome statement on the site.
 * Components read their wording from here; never write such a statement in a page.
 *
 * - CLAIMS: statements that were already live when this file was created (verbatim).
 * - PROPOSED_CLAIMS (claims.proposed.ts): wording drafted for new pages, awaiting sign-off.
 *
 * A "pending" claim in CLAIMS still renders on the existing pages. New pages show a
 * section only when every claim it needs is "approved".
 */
export type ClaimStatus = "approved" | "pending";

export interface Claim {
  id: string;
  text: string;
  /** Where the statement is shown: page path plus section. */
  usedIn: string[];
  status: ClaimStatus;
  approvedBy: string | null;
  approvedOn: string | null;
}

function pending<const I extends string>(id: I, text: string, usedIn: string[]): Claim & { id: I } {
  return { id, text, usedIn, status: "pending", approvedBy: null, approvedOn: null };
}

const HOME = "/ (Home)";
const ABOUT = "/about";
const SERVICES = "/services";
const SITEWIDE = "Every page";
const LD = "Hidden business data (search engines)";

export const CLAIMS = [
  /* ---------- Insurance ---------- */
  pending("ins-bcbs", "BCBS", [`${HOME} — trust bar`]),
  pending("ins-aetna", "Aetna", [`${HOME} — trust bar`]),
  pending("ins-cigna", "Cigna", [`${HOME} — trust bar`]),
  pending("ins-uhc", "United Healthcare", [`${HOME} — trust bar`]),
  pending("ins-medicare", "Medicare", [`${HOME} — trust bar`]),
  pending("ins-self-pay", "Self Pay", [`${HOME} — trust bar`]),
  pending("faq-insurance-q", "Do you take insurance?", [`${HOME} — FAQ`, LD]),
  pending(
    "faq-insurance-a",
    "We accept most major plans including BCBS, Aetna, Cigna, United Healthcare, and Medicare. We'll verify your benefits before your visit.",
    [`${HOME} — FAQ`, LD],
  ),
  pending(
    "journey-book",
    "Reserve online in under 60 seconds. We'll confirm insurance and send intake forms.",
    [`${HOME} — New patient journey, step 1`],
  ),

  /* ---------- Credentials ---------- */
  pending("cred-dc", "Doctor of Chiropractic", [`${HOME} — trust bar, credential tile`, `${ABOUT} — credential tile`]),
  pending("cred-ccsp", "CCSP", [`${HOME} — trust bar, credential tile`, `${ABOUT} — credential tile`]),
  pending("cred-webster", "Webster Certified", [`${HOME} — trust bar`, `${ABOUT}`]),
  pending("cred-webster-short", "Webster", [`${HOME} — credential tile`, `${ABOUT} — credential tile`]),
  pending("cred-usmc", "USMC", [`${HOME} — credential tile, hero photo card`, `${ABOUT} — credentials`]),
  pending("cred-line-portrait", "DC · CCSP · Webster Certified", [`${HOME} — portrait caption`, `${ABOUT} — portrait caption`]),
  pending("cred-line-hero", "DC · CCSP · USMC", [`${HOME} — hero photo card`]),
  pending("cred-about-usmc", "Veteran, honorably served", [`${ABOUT} — credentials list`]),
  pending("cred-about-dc-short", "DC", [`${ABOUT} — credentials list`]),
  pending("cred-about-dc", "Doctor of Chiropractic, Life University", [`${ABOUT} — credentials list`]),
  pending("cred-about-cert-short", "CCSP · Webster", [`${ABOUT} — credentials list`]),
  pending("cred-about-cert", "Sports Physician · Webster Certified", [`${ABOUT} — credentials list`]),
  pending("cred-ld-dc", "Doctor of Chiropractic (DC)", [LD]),
  pending("cred-ld-ccsp", "Certified Chiropractic Sports Physician (CCSP)", [LD]),
  pending("cred-ld-webster", "Webster Technique Certified (ICPA)", [LD]),
  pending("cred-ld-school", "Life University", [LD]),
  pending("cred-ld-suffix", "DC, CCSP", [LD]),
  pending("cred-ld-job", "Doctor of Chiropractic", [LD]),
  pending("emblem-dc-alt", "Doctor of Chiropractic seal", [`${HOME} — credential tile image`, `${ABOUT} — credential tile image`]),
  pending("emblem-acbsp-alt", "American Chiropractic Board of Sports Physicians emblem", [`${HOME} — credential tile image`, `${ABOUT} — credential tile image`]),

  /* ---------- Doctor story ---------- */
  pending(
    "story-home-1",
    "Before opening Semper Chiropractic, Dr. Thomas Scrimo served as a United States Marine. That discipline now shapes every patient interaction — from the precision of the first exam to the personal accountability behind every care plan.",
    [`${HOME} — Meet Dr. Scrimo`],
  ),
  pending(
    "story-home-2",
    "Trained at Life University with advanced certification in sports chiropractic (CCSP), he treats families, athletes, and active adults with the same standard he has always held: excellence.",
    [`${HOME} — Meet Dr. Scrimo`],
  ),
  pending(
    "story-about-1",
    "Dr. Thomas Scrimo grew up understanding service before he understood medicine. Before earning his Doctorate of Chiropractic from Life University, he served as a United States Marine — and the values forged in uniform became the operating system of his practice.",
    [`${ABOUT} — story`],
  ),
  pending(
    "story-about-2",
    "With advanced certification as a Certified Chiropractic Sports Physician (CCSP), and Webster Certified for prenatal care, Dr. Scrimo treats athletes, families, and active adults with the same standard of care: excellence, accountability, and the kind of personal attention that big-box clinics simply don't offer.",
    [`${ABOUT} — story`],
  ),
  pending(
    "timeline-usmc",
    "Enlisted in the United States Marine Corps, where he built the discipline and accountability that still shape how he runs the practice.",
    [`${HOME} — journey`, `${ABOUT} — journey`],
  ),
  pending(
    "timeline-life",
    "Earned his DC from one of the most respected chiropractic programs in the country, with a focus on full-body biomechanics.",
    [`${HOME} — journey`, `${ABOUT} — journey`],
  ),
  pending("timeline-ccsp-title", "Certified Chiropractic Sports Physician", [`${HOME} — journey`, `${ABOUT} — journey`]),
  pending(
    "timeline-ccsp",
    "Advanced post-doctoral certification in sports injury rehab — the same credential held by chiropractors who treat Olympic and professional athletes.",
    [`${HOME} — journey`, `${ABOUT} — journey`],
  ),
  pending(
    "timeline-today",
    "Treating families, athletes, and active adults in Roswell and surrounding areas with careful precision and genuine human warmth.",
    [`${HOME} — journey`, `${ABOUT} — journey`],
  ),

  pending(
    "about-practice",
    "Semper Chiropractic is owned and run by the Scrimos. You'll see the same faces at the front desk and in the treatment room every visit — that continuity is the point.",
    [`${ABOUT} — The practice`],
  ),
  pending(
    "hero-intro",
    "Treating families, athletes and active adults in Roswell and surrounding areas with thoughtful precision and personalized care.",
    [`${HOME} — opening paragraph`],
  ),

  /* ---------- Home: service cards ---------- */
  pending(
    "pillar-family",
    "Whole-family care from newborns to grandparents — gentle, pediatric, and Webster certified for prenatal care.",
    [`${HOME} — service card`],
  ),
  pending(
    "pillar-sports",
    "CCSP-certified rehabilitation to return athletes to peak performance faster.",
    [`${HOME} — service card`],
  ),
  pending(
    "pillar-veteran",
    "Focused, disciplined care for veterans, first responders, and anyone who trains hard.",
    [`${HOME} — service card`],
  ),

  /* ---------- Home: standard of care ---------- */
  pending(
    "standard-one-doctor",
    "Dr. Scrimo performs every exam and every adjustment himself. No rotating providers, no hand-offs.",
    [`${HOME} — standard of care`],
  ),
  pending(
    "standard-exam-first",
    "Posture, movement, and neurological screening come first. Care begins only when the findings support it.",
    [`${HOME} — standard of care`],
  ),
  pending(
    "standard-technique",
    "Low-force instrument and gentle mobilization work for infants, children, and prenatal patients; manual work where it's appropriate.",
    [`${HOME} — standard of care`],
  ),
  pending(
    "standard-plan",
    "You'll know the goal and how progress is measured before you commit to anything.",
    [`${HOME} — standard of care`],
  ),

  /* ---------- Home: new patient journey + FAQ ---------- */
  pending(
    "journey-exam",
    "A 60-minute consultation, movement screen, and — if appropriate — your first adjustment.",
    [`${HOME} — New patient journey, step 2`],
  ),
  pending(
    "journey-plan",
    "We build a plan around your goals, schedule, and budget. No long-term contracts.",
    [`${HOME} — New patient journey, step 3`],
  ),
  pending("faq-first-visit-q", "What should I expect at my first visit?", [`${HOME} — FAQ`, LD]),
  pending(
    "faq-first-visit-a",
    "A thorough consultation, posture and movement assessment, and — when appropriate — your first gentle adjustment. Plan on about 60 minutes.",
    [`${HOME} — FAQ`, LD],
  ),
  pending("faq-safe-q", "Is chiropractic safe for kids and pregnancy?", [`${HOME} — FAQ`, LD]),
  pending(
    "faq-safe-a",
    "Yes. Dr. Scrimo uses gentle, low-force techniques specifically suited to pediatric and prenatal patients.",
    [`${HOME} — FAQ`, LD],
  ),
  pending("faq-results-q", "How long until I feel results?", [`${HOME} — FAQ`, LD]),
  pending(
    "faq-results-a",
    "Many patients notice change within the first 1–3 visits. Lasting results come from a personalized care plan we build with you.",
    [`${HOME} — FAQ`, LD],
  ),
  pending(
    "cta-same-week",
    "Book your new patient exam — same-week appointments available.",
    [`${HOME} — closing banner`],
  ),

  /* ---------- Home: photo captions ---------- */
  pending(
    "gallery-pediatric-alt",
    "Dr. Scrimo performing a gentle pediatric adjustment on a young patient",
    [`${HOME} — gallery photo description`],
  ),
  pending(
    "gallery-infant-alt",
    "Low-force infant chiropractic care with a smiling baby on the adjusting table",
    [`${HOME} — gallery photo description`],
  ),

  /* ---------- Services: intro ---------- */
  pending(
    "services-intro",
    "Every service at Semper Chiropractic is delivered by Dr. Scrimo personally — no rotating practitioners, no shortcuts.",
    [`${SERVICES} — intro`],
  ),

  /* ---------- Services: Family Chiropractic ---------- */
  pending("svc-family-title", "Whole-family care, from newborns to grandparents.", [`${SERVICES} — Family Chiropractic`]),
  pending(
    "svc-family-copy",
    "Gentle, low-force techniques designed for expecting mothers, growing children, and the adults raising them. Every adjustment is calibrated to the patient — never one-size-fits-all.",
    [`${SERVICES} — Family Chiropractic`, LD],
  ),
  pending("svc-family-treats-1", "Prenatal back & pelvic pain", [`${SERVICES} — Family, conditions treated`]),
  pending("svc-family-treats-2", "Infant colic, latch & sleep concerns", [`${SERVICES} — Family, conditions treated`]),
  pending("svc-family-treats-3", "Pediatric posture & sports growth", [`${SERVICES} — Family, conditions treated`]),
  pending("svc-family-treats-4", "Recurring ear infections in children", [`${SERVICES} — Family, conditions treated`]),
  pending("svc-family-treats-5", "Bedwetting & childhood constipation", [`${SERVICES} — Family, conditions treated`]),
  pending("svc-family-treats-6", "Chronic adult back, neck & headache pain", [`${SERVICES} — Family, conditions treated`]),
  pending("svc-family-includes-1", "60-minute new patient exam", [`${SERVICES} — Family, what's included`]),
  pending("svc-family-includes-2", "Webster Certified prenatal care", [`${SERVICES} — Family, what's included`]),
  pending("svc-family-includes-3", "Family block scheduling available", [`${SERVICES} — Family, what's included`]),

  /* ---------- Services: Sports Injury & Performance ---------- */
  pending(
    "svc-sports-title",
    "CCSP-certified rehab to return athletes to peak performance faster.",
    [`${SERVICES} — Sports Injury & Performance`],
  ),
  pending(
    "svc-sports-copy",
    "The same post-doctoral credential held by chiropractors who treat Olympic and professional athletes. Built for high-school standouts, collegiate competitors, and lifelong recreational athletes alike.",
    [`${SERVICES} — Sports Injury & Performance`, LD],
  ),
  pending("svc-sports-treats-1", "Sprains, strains & soft-tissue injuries", [`${SERVICES} — Sports, conditions treated`]),
  pending("svc-sports-treats-2", "Shoulder, hip, knee & ankle dysfunction", [`${SERVICES} — Sports, conditions treated`]),
  pending("svc-sports-treats-3", "Post-concussion movement screening", [`${SERVICES} — Sports, conditions treated`]),
  pending("svc-sports-treats-4", "Return-to-play assessments", [`${SERVICES} — Sports, conditions treated`]),
  pending("svc-sports-includes-1", "Movement-based diagnostic exam", [`${SERVICES} — Sports, what's included`]),
  pending("svc-sports-includes-2", "Soft-tissue work & mobility programming", [`${SERVICES} — Sports, what's included`]),
  pending("svc-sports-includes-3", "Rehab plans built around your season", [`${SERVICES} — Sports, what's included`]),

  /* ---------- Services: Veteran & Active Lifestyle ---------- */
  pending("svc-veteran-title", "Disciplined care for those who serve and train.", [`${SERVICES} — Veteran & Active Lifestyle`]),
  pending(
    "svc-veteran-copy",
    "Care tuned for active-duty, reserve, and retired service members, first responders, and anyone who trains like they do — with accountability built into every plan.",
    [`${SERVICES} — Veteran & Active Lifestyle`, LD],
  ),
  pending("svc-veteran-treats-1", "Load-bearing spinal compression", [`${SERVICES} — Veteran, conditions treated`]),
  pending("svc-veteran-treats-2", "Heavy-carry, lift & impact recovery", [`${SERVICES} — Veteran, conditions treated`]),
  pending("svc-veteran-treats-3", "Service-connected chronic pain support", [`${SERVICES} — Veteran, conditions treated`]),
  pending("svc-veteran-treats-4", "High-demand athlete mobility & strength", [`${SERVICES} — Veteran, conditions treated`]),
  pending("svc-veteran-includes-1", "Veteran-owned, veteran-operated", [`${SERVICES} — Veteran, what's included`]),
  pending("svc-veteran-includes-2", "Direct scheduling, no rotating staff", [`${SERVICES} — Veteran, what's included`]),
  pending("svc-veteran-includes-3", "Plans that fit demanding training cycles", [`${SERVICES} — Veteran, what's included`]),

  /* ---------- Search and share descriptions ---------- */
  pending(
    "meta-home",
    "Precision chiropractic care for Roswell families, athletes, and active adults. Personal, one-doctor care. Book your new patient exam.",
    [`${HOME} — search result description`],
  ),
  pending(
    "meta-home-share",
    "Family, sports, and active-lifestyle chiropractic care in Roswell. Book your new patient exam today.",
    [`${HOME} — share preview`],
  ),
  pending(
    "meta-default",
    "Precision chiropractic care for Roswell families, athletes, and active adults. Veteran-owned. Book your new patient exam today.",
    [`${SITEWIDE} — default search result description`],
  ),
  pending(
    "meta-default-share",
    "Precision chiropractic care for Roswell families, athletes, and active adults. Veteran-owned.",
    [`${SITEWIDE} — default share preview`],
  ),
  pending(
    "meta-about",
    "Veteran, Life University-trained Doctor of Chiropractic, and CCSP-certified sports injury specialist serving Roswell, GA.",
    [`${ABOUT} — search result description`],
  ),
  pending(
    "meta-services",
    "Family chiropractic, CCSP-certified sports rehab, and veteran-tuned care in Roswell, GA. Personal, one-doctor care from Dr. Thomas Scrimo.",
    [`${SERVICES} — search result description`],
  ),
  pending(
    "meta-services-share",
    "Family, sports, and veteran chiropractic services delivered by Dr. Scrimo personally.",
    [`${SERVICES} — share preview`],
  ),
  pending(
    "meta-blog",
    "Practical chiropractic, mobility, and recovery insights from Dr. Thomas Scrimo, DC, CCSP — Roswell, Georgia.",
    ["/blog — search result description"],
  ),
  pending("meta-blog-share", "Practical chiropractic, mobility, and recovery insights.", ["/blog — share preview"]),
  pending(
    "blog-intro",
    "Practical insights on mobility, recovery, and family wellness — written from a working chiropractic practice in Roswell.",
    ["/blog — opening paragraph"],
  ),
  pending(
    "share-alt-home",
    "Dr. Thomas Scrimo, DC · CCSP · USMC Veteran — Semper Chiropractic, Roswell, GA",
    [`${HOME} — share preview image description`],
  ),
  pending("ld-knows-1", "Chiropractic care", [LD]),
  pending("ld-knows-2", "Sports injury rehabilitation", [LD]),
  pending("ld-knows-3", "Prenatal chiropractic (Webster Technique)", [LD]),
  pending("ld-knows-4", "Pediatric chiropractic", [LD]),
  pending("ld-knows-5", "Veteran wellness", [LD]),
  pending("ld-specialty", "Chiropractic", [LD]),
  pending("ld-accepting-new-patients", "Accepting new patients", [LD]),
] as const satisfies readonly Claim[];

export type ClaimId = (typeof CLAIMS)[number]["id"];

const byId = new Map<string, Claim>(CLAIMS.map((c) => [c.id, c]));

/** Text of a statement that was already live. Renders whether pending or approved. */
export function claim(id: ClaimId): string {
  const found = byId.get(id);
  if (!found) throw new Error(`Unknown claim: ${id}`);
  return found.text;
}

/** Texts of every live statement whose id starts with the prefix, in file order. */
export function claimList(prefix: string): string[] {
  return CLAIMS.filter((c) => c.id.startsWith(prefix)).map((c) => c.text);
}

export function isApproved(c: Claim): boolean {
  return c.status === "approved";
}

export const INSURANCE_PLANS = claimList("ins-");
export const CREDENTIAL_LINE = [claim("cred-dc"), claim("cred-ccsp"), claim("cred-webster")];
