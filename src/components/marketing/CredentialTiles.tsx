import type { ReactNode } from "react";
import usmc96 from "@/assets/brand/usmc-emblem-96.webp.asset.json";
import usmc192 from "@/assets/brand/usmc-emblem-192.webp.asset.json";
import usmc192png from "@/assets/brand/usmc-emblem-192.png.asset.json";
import acbsp64 from "@/assets/brand/acbsp-emblem-64.webp.asset.json";
import acbsp128 from "@/assets/brand/acbsp-emblem-128.webp.asset.json";
import acbsp128png from "@/assets/brand/acbsp-emblem-128.png.asset.json";
import dc64 from "@/assets/brand/dc-emblem-64.webp.asset.json";
import dc119 from "@/assets/brand/dc-emblem-119.webp.asset.json";
import dc119png from "@/assets/brand/dc-emblem-119.png.asset.json";

type Emblem = { small: string; large: string; largeW: number; fallback: string; alt: string; disc?: boolean };

/** Round credential emblem at 64px; srcset serves only native-width files. */
function EmblemMark({ small, large, largeW, fallback, alt, disc }: Emblem) {
  return (
    <picture
      className={`block h-16 w-16 shrink-0 rounded-full shadow-[0_8px_20px_-8px_rgb(0_0_0/0.55)] ring-1 ${
        disc ? "bg-white ring-bronze/45 ring-offset-0" : "ring-bronze/35"
      }`}
    >
      <source type="image/webp" srcSet={`${small} 64w, ${large} ${largeW}w`} sizes="64px" />
      <img src={fallback} alt={alt} width={64} height={64} loading="lazy" decoding="async" className="h-16 w-16 rounded-full" />
    </picture>
  );
}

const TILES: { label: string; value: ReactNode; emblem: Emblem }[] = [
  {
    label: "Degree",
    value: <>Doctor of<br className="hidden sm:inline" /> Chiropractic</>,
    emblem: { small: dc64.url, large: dc119.url, largeW: 119, fallback: dc119png.url, alt: "Doctor of Chiropractic seal", disc: true },
  },
  {
    label: "Certified",
    value: <>CCSP <span className="px-0.5 text-bronze" aria-hidden="true">·</span> Webster</>,
    emblem: { small: acbsp64.url, large: acbsp128.url, largeW: 128, fallback: acbsp128png.url, alt: "American Chiropractic Board of Sports Physicians emblem" },
  },
  {
    label: "Military Service",
    value: "USMC",
    emblem: { small: usmc96.url, large: usmc192.url, largeW: 192, fallback: usmc192png.url, alt: "United States Marine Corps emblem" },
  },
];

export function CredentialTiles() {
  return (
    <dl className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
      {TILES.map(({ label, value, emblem }) => (
        <div
          key={label}
          className="glass-card grid grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5 sm:flex sm:h-full sm:flex-col sm:items-start sm:gap-0 sm:p-6"
        >
          <EmblemMark {...emblem} />
          <div className="min-w-0 sm:mt-5 sm:w-full sm:border-t sm:border-bronze/20 sm:pt-4">
            <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground/65">{label}</dt>
            <dd className="mt-1 font-display text-[1.125rem] font-bold leading-tight tracking-[-0.01em] text-forest">{value}</dd>
          </div>
        </div>
      ))}
    </dl>
  );
}
