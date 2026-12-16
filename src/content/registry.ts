import { CLAIMS, type Claim } from "./claims";
import { PROPOSED_CLAIMS } from "./claims.proposed";

/** Every statement: live ones first, then wording drafted for new pages. */
export const ALL_CLAIMS: Claim[] = [...CLAIMS, ...PROPOSED_CLAIMS];

const byId = new Map(ALL_CLAIMS.map((c) => [c.id, c]));

export function findClaim(id: string): Claim {
  const found = byId.get(id);
  if (!found) throw new Error(`Unknown claim: ${id}`);
  return found;
}

export function allApproved(ids: readonly string[]): boolean {
  return ids.every((id) => findClaim(id).status === "approved");
}

/**
 * Pending wording and not-yet-live pages are shown only in the editor preview (dev server),
 * marked as awaiting approval. The published site never shows them.
 */
export const PREVIEW_PENDING: boolean = import.meta.env.DEV;

export function pendingClaims(): Claim[] {
  return ALL_CLAIMS.filter((c) => c.status === "pending");
}

let warned = false;
/** Dev-only console warning listing every claim still awaiting approval. */
export function warnPendingClaims(): void {
  if (!import.meta.env.DEV || warned) return;
  warned = true;
  const pending = pendingClaims();
  if (pending.length === 0) return;
  console.warn(
    `[claims] ${pending.length} statement(s) await Dr. Scrimo's approval (docs/claims-for-dr-scrimo.md):\n` +
      pending.map((c) => `  - ${c.id}: ${c.text.length > 90 ? `${c.text.slice(0, 90)}…` : c.text}`).join("\n"),
  );
}
