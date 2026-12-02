import { GraduationCap, Award, Medal, type LucideIcon } from "lucide-react";

type Tile = { label: string; value: string; Icon: LucideIcon };

/** Doctor credential tiles — equal height, icon chip, label, value. */
const TILES: Tile[] = [
  { label: "Degree", value: "Doctor of Chiropractic", Icon: GraduationCap },
  { label: "Certified", value: "CCSP · Webster", Icon: Award },
  { label: "Military Service", value: "USMC", Icon: Medal },
];

export function CredentialTiles() {
  return (
    <dl className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
      {TILES.map(({ label, value, Icon }) => (
        <div
          key={label}
          className="glass-card flex h-full flex-col rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-bronze/30 bg-bronze/10 text-bronze">
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <dt className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/65">{label}</dt>
          <dd className="mt-1.5 font-display text-lg font-bold leading-snug text-forest text-balance">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
