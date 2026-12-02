import type { ReactNode } from "react";
import { GraduationCap, Award } from "lucide-react";
import usmc96 from "@/assets/brand/usmc-emblem-96.webp.asset.json";
import usmc192 from "@/assets/brand/usmc-emblem-192.webp.asset.json";
import usmc192png from "@/assets/brand/usmc-emblem-192.png.asset.json";

const chip = "flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-bronze/35 bg-bronze/10 text-bronze";

const UsmcEmblem = (
  <picture className="block h-14 w-14 shrink-0 rounded-full shadow-[0_6px_16px_-6px_rgb(0_0_0/0.55)] ring-1 ring-bronze/40">
    <source type="image/webp" srcSet={`${usmc96.url} 96w, ${usmc192.url} 192w`} sizes="56px" />
    <img
      src={usmc192png.url}
      alt="United States Marine Corps emblem"
      width={56}
      height={56}
      loading="lazy"
      decoding="async"
      className="h-14 w-14 rounded-full"
    />
  </picture>
);

/** Doctor credential tiles — equal height; emblem/icon, label and value share one rhythm. */
const TILES: { label: string; value: ReactNode; mark: ReactNode }[] = [
  { label: "Degree", value: <>Doctor of<br className="hidden sm:inline" /> Chiropractic</>, mark: <span className={chip}><GraduationCap className="h-6 w-6" aria-hidden="true" /></span> },
  { label: "Certified", value: <>CCSP <span className="px-0.5 text-bronze" aria-hidden="true">·</span> Webster</>, mark: <span className={chip}><Award className="h-6 w-6" aria-hidden="true" /></span> },
  { label: "Military Service", value: "USMC", mark: UsmcEmblem },
];

export function CredentialTiles() {
  return (
    <dl className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
      {TILES.map(({ label, value, mark }) => (
        <div
          key={label}
          className="glass-card grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5 sm:flex sm:h-full sm:flex-col sm:items-start sm:gap-0"
        >
          {mark}
          <div className="min-w-0 sm:mt-4">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground/65">{label}</dt>
            <dd className="mt-1 font-display text-[1.125rem] font-bold leading-tight tracking-[-0.01em] text-forest">{value}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}
