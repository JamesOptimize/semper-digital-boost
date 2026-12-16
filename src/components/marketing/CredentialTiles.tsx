import type { ReactNode } from "react";
import { claim } from "@/content/claims";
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
      className={`col-start-1 row-span-2 row-start-1 block h-16 w-16 shrink-0 rounded-full shadow-[0_8px_20px_-8px_rgb(0_0_0/0.55)] ring-1 sm:row-span-1 ${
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
    emblem: { small: dc64.url, large: dc119.url, largeW: 119, fallback: dc119png.url, alt: claim("emblem-dc-alt"), disc: true },
  },
  {
    label: "Certified",
    value: <>{claim("cred-ccsp")} <span className="px-0.5 text-bronze" aria-hidden="true">·</span> {claim("cred-webster-short")}</>,
    emblem: { small: acbsp64.url, large: acbsp128.url, largeW: 128, fallback: acbsp128png.url, alt: claim("emblem-acbsp-alt") },
  },
  {
    label: "Military Service",
    value: claim("cred-usmc"),
    emblem: { small: usmc96.url, large: usmc192.url, largeW: 192, fallback: usmc192png.url, alt: "United States Marine Corps emblem" },
  },
];

/**
 * Valid description list: each tile is a <div> holding exactly one <dt> and one <dd>.
 * The emblem lives inside the <dd>, which uses display:contents so the tile grid places
 * emblem, label and value: emblem left on phones, emblem on top from sm up.
 */
export function CredentialTiles() {
  return (
    <dl className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
      {TILES.map(({ label, value, emblem }) => (
        <div
          key={label}
          className="glass-card grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 rounded-2xl p-5 transition-transform duration-200 hover:-translate-y-0.5 sm:h-full sm:grid-cols-1 sm:content-start sm:items-start sm:p-6"
        >
          <dt className="col-start-2 row-start-1 min-w-0 self-end text-xs font-semibold uppercase tracking-[0.18em] text-foreground/65 sm:col-start-1 sm:row-start-2 sm:mt-5 sm:self-start sm:border-t sm:border-bronze/20 sm:pt-4">
            {label}
          </dt>
          <dd className="contents">
            <EmblemMark {...emblem} />
            <span className="col-start-2 row-start-2 mt-1 min-w-0 self-start font-display text-[1.125rem] font-bold leading-tight tracking-[-0.01em] text-forest sm:col-start-1 sm:row-start-3">
              {value}
            </span>
          </dd>
        </div>
      ))}
    </dl>
  );
}
