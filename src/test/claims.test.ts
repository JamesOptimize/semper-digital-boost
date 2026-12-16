import { describe, expect, it } from "vitest";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { CLAIMS } from "@/content/claims";
import { PROPOSED_CLAIMS } from "@/content/claims.proposed";
import { ALL_CLAIMS } from "@/content/registry";
import { pageLiveWith, requiredClaims, type ContentPage } from "@/content/pages";
import { SERVICE_PAGES } from "@/content/services";
import { CONDITION_PAGES } from "@/content/conditions";
import { LOCATION_PAGES, locationIsLive } from "@/content/locations";
import { POSTS } from "@/content/posts";
import { REVIEWED_WORDING } from "./reviewed-wording";

const ids = new Set(ALL_CLAIMS.map((c) => c.id));
const pages: ContentPage[] = [...SERVICE_PAGES, ...CONDITION_PAGES];

describe("claims file", () => {
  it("has unique ids and complete fields", () => {
    expect(ids.size).toBe(ALL_CLAIMS.length);
    for (const c of ALL_CLAIMS) {
      expect(c.text.trim().length, c.id).toBeGreaterThan(0);
      expect(c.usedIn.length, c.id).toBeGreaterThan(0);
      if (c.status === "approved") {
        expect(c.approvedBy, `${c.id} approvedBy`).toBeTruthy();
        expect(c.approvedOn, `${c.id} approvedOn`).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      }
    }
  });

  it("includes the statements the practice asked to track", () => {
    const text = CLAIMS.map((c) => c.text).join("\n");
    for (const needle of [
      "BCBS",
      "Aetna",
      "Cigna",
      "United Healthcare",
      "Medicare",
      "Is chiropractic safe for kids and pregnancy?",
      "notice change within the first 1–3 visits",
      "about 60 minutes",
      "Webster",
      "CCSP",
      "Doctor of Chiropractic",
    ]) {
      expect(text, needle).toContain(needle);
    }
  });

  it("drafted wording for new pages starts as pending", () => {
    // Wording that was never on the site may only become approved with a name and a date.
    for (const c of PROPOSED_CLAIMS) {
      if (c.status === "approved") expect(c.approvedBy && c.approvedOn, c.id).toBeTruthy();
    }
  });
});

describe("new pages use only statements from the claims file", () => {
  it("every statement a page refers to exists", () => {
    for (const page of pages) {
      const used = [
        page.meta,
        ...page.intro,
        ...page.sections.flatMap((s) => [...(s.lead ? [s.lead] : []), ...s.claims, ...(s.close ? [s.close] : [])]),
      ];
      for (const id of used) expect(ids.has(id), `${page.path} uses unknown claim "${id}"`).toBe(true);
    }
  });

  it("FAQ sections hold question and answer pairs", () => {
    for (const page of pages) {
      for (const s of page.sections.filter((x) => x.kind === "faq")) {
        expect(s.claims.length % 2, page.path).toBe(0);
        expect(s.claims.length / 2, page.path).toBeGreaterThanOrEqual(3);
        expect(s.claims.length / 2, page.path).toBeLessThanOrEqual(5);
      }
    }
  });
});

describe("a page goes live only when its statements are approved", () => {
  const service = SERVICE_PAGES[0]!;
  const condition = CONDITION_PAGES[0]!;

  it("is live when every required statement is approved", () => {
    expect(pageLiveWith(service, () => true)).toBe(true);
  });

  it("stays hidden while any required statement is pending", () => {
    const blocked = requiredClaims(service)[0]!;
    expect(pageLiveWith(service, (list) => !list.includes(blocked))).toBe(false);
  });

  it("does not wait on optional FAQ statements", () => {
    const faqOnly = service.sections
      .filter((s) => s.optional)
      .flatMap((s) => s.claims)
      .filter((id) => !requiredClaims(service).includes(id));
    expect(faqOnly.length).toBeGreaterThan(0);
    expect(pageLiveWith(service, (list) => !list.some((id) => faqOnly.includes(id)))).toBe(true);
  });

  it("keeps a condition page hidden until Dr. Scrimo has reviewed it", () => {
    expect(pageLiveWith({ ...condition, reviewedOn: null }, () => true)).toBe(false);
    expect(pageLiveWith({ ...condition, reviewedOn: "2027-01-05" }, () => true)).toBe(true);
  });

  it("keeps a location page hidden until the practice's details are in", () => {
    for (const page of LOCATION_PAGES) expect(locationIsLive(page)).toBe(page.facts !== null);
    const [a, b] = LOCATION_PAGES;
    if (a?.facts && b?.facts) expect(a.facts.intro).not.toBe(b.facts.intro);
  });

  it("lists a blog post only when it has a body and two internal links", () => {
    for (const post of POSTS) {
      expect(post.body.length, post.slug).toBeGreaterThan(0);
      expect(post.links.length, post.slug).toBe(2);
    }
  });
});

/* ---------- Wording scan ---------- */

const TERMS =
  /\b(insurance|insurer|medicare|medicaid|bcbs|aetna|cigna|united healthcare|self[- ]pay|benefits|coverage|covered|pain|ache|injur\w*|rehab\w*|recover\w*|treat\w*|heal\w*|cure\w*|relie\w*|safe\w*|gentle|low-force|certif\w*|ccsp|webster|prenatal|pregnan\w*|pediatric|infant\w*|newborn\w*|colic|adjust\w*|results?|visits?|minutes?|concussion|posture|chronic|symptom\w*|diagnos\w*|sciatica|headaches?|migraine\w*|disc|nerve\w*|spinal|spine|therap\w*|wellness|mobility|doctor of chiropractic|life university)\b/i;

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) return sourceFiles(full);
    return /\.(ts|tsx)$/.test(name) ? [full] : [];
  });
}

/** Human-readable wording in a source file: quoted strings and JSX text of four or more words. */
function wordingIn(source: string): string[] {
  const code = source
    .replace(/\/\*[\s\S]*?\*\//g, " ")
    .replace(/^\s*\/\/.*$/gm, " ")
    .replace(/^import .*$/gm, " ")
    .replace(/(className|class|d|viewBox|sizes|srcSet|rel|href|to|type|key|id)=("[^"]*"|\{`[^`]*`\}|\{"[^"]*"\})/g, " ");
  const found: string[] = [];
  for (const m of code.matchAll(/"((?:[^"\\\n]|\\.)*)"|`((?:[^`\\]|\\.)*)`/g)) found.push(m[1] ?? m[2] ?? "");
  for (const m of code.matchAll(/>([^<>{}]+)</g)) found.push(m[1] ?? "");
  return found
    .map((t) => t.replace(/\s+/g, " ").replace(/&amp;/g, "&").trim())
    // Four or more words, and not a class list (class lists have no capital letters).
    .filter((t) => t.split(" ").length >= 4 && /[A-Z]/.test(t) && !/^[a-z0-9\-\[\]:/.()%_,!&>*=+'# ]+$/.test(t));
}

describe("health and insurance wording lives in the claims file", () => {
  const scanned = [
    ...sourceFiles("src/routes"),
    ...sourceFiles("src/components/marketing"),
    "src/content/services.ts",
    "src/content/conditions.ts",
    "src/content/locations.ts",
    "src/content/posts.ts",
    "src/lib/site.ts",
    "src/lib/content-head.ts",
  ];
  const reviewed = new Set(REVIEWED_WORDING);

  it("finds no such wording written directly in a page", () => {
    const offenders: string[] = [];
    for (const file of scanned) {
      for (const text of wordingIn(readFileSync(file, "utf8"))) {
        if (TERMS.test(text) && !reviewed.has(text)) offenders.push(`${file}: ${text}`);
      }
    }
    expect(
      offenders.join("\n"),
      "Move these statements into src/content/claims.ts, or, if they promise nothing, add them to src/test/reviewed-wording.ts",
    ).toBe("");
  });

  it("the reviewed list holds no stale entries", () => {
    const all = scanned.flatMap((f) => wordingIn(readFileSync(f, "utf8")));
    for (const text of reviewed) expect(all, text).toContain(text);
  });
});
