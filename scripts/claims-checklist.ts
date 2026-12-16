/**
 * Writes docs/claims-for-dr-scrimo.md from the claims file.
 * Run after any change to the claims:  bun scripts/claims-checklist.ts
 */
import { writeFileSync } from "node:fs";
import { CLAIMS, type Claim } from "../src/content/claims";
import { PROPOSED_CLAIMS } from "../src/content/claims.proposed";

function item(c: Claim, n: number): string {
  const status =
    c.status === "approved" ? `Approved by ${c.approvedBy ?? "?"} on ${c.approvedOn ?? "?"}` : "Awaiting your decision";
  return [
    `### ${n}. ${c.text}`,
    "",
    `- Shown on: ${c.usedIn.join("; ")}`,
    `- Status: ${status}`,
    `- [ ] Approve   [ ] Change   [ ] Remove`,
    `- If changing, new wording: ______________________________________________`,
    `- Reference: \`${c.id}\``,
    "",
  ].join("\n");
}

function groupByPlace(claims: readonly Claim[]): Map<string, Claim[]> {
  const groups = new Map<string, Claim[]>();
  for (const c of claims) {
    const place = (c.usedIn[0] ?? "Other").split(" — ")[0] ?? "Other";
    groups.set(place, [...(groups.get(place) ?? []), c]);
  }
  return groups;
}

let n = 0;
const out: string[] = [
  "# Statements for Dr. Scrimo to review",
  "",
  "Every medical, insurance, credential and outcome statement on the Semper Chiropractic website is listed below.",
  "For each one, tick **Approve**, **Change** (and write the new wording) or **Remove**, then return this list.",
  "",
  `- Part 1: ${CLAIMS.length} statements that are on the website today. They stay visible while you review them.`,
  `- Part 2: ${PROPOSED_CLAIMS.length} statements drafted for new pages. None of these is on the live website. Each new page is published only after you approve the statements on it.`,
  "",
  "Please read Part 2 with extra care: it was drafted for you, not by you. Correct anything that does not match how you practice, including statements about what happens at a visit.",
  "",
  "---",
  "",
  "## Part 1: On the website today",
  "",
];
for (const [place, claims] of groupByPlace(CLAIMS)) {
  out.push(`## ${place}`, "");
  for (const c of claims) out.push(item(c, ++n));
}
out.push("---", "", "## Part 2: Proposed wording for new pages (not live)", "");
for (const [place, claims] of groupByPlace(PROPOSED_CLAIMS)) {
  out.push(`## ${place}`, "");
  for (const c of claims) out.push(item(c, ++n));
}
out.push(
  "---",
  "",
  "## Also needed before the new pages can be published",
  "",
  "- Condition pages (back pain, neck pain, sciatica, headaches): the date you reviewed each page, so it can say \"Medically reviewed by Dr. Thomas Scrimo, DC, CCSP\".",
  "- Alpharetta and Milton pages: typical drive time and route to 859 Mimosa Blvd, two or three nearby landmarks, where patients park, which services patients from each town use most, and one or two sentences about each town.",
  "",
  "Signed: ____________________________   Date: ______________",
  "",
);

writeFileSync(new URL("../docs/claims-for-dr-scrimo.md", import.meta.url), out.join("\n"));
console.log(`Wrote ${n} statements`);
