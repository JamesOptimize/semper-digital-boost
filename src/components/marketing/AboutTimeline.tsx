import { ScrollReveal } from "./ScrollReveal";
import { ResponsiveImage } from "./ResponsiveImage";
import { Flag, GraduationCap, Award, Stethoscope } from "lucide-react";
import heroAvif480 from "@/assets/hero/scrimo-480.avif";
import heroAvif720 from "@/assets/hero/scrimo-720.avif";
import heroAvif960 from "@/assets/hero/scrimo-960.avif";
import heroAvif1200 from "@/assets/hero/scrimo-1200.avif";
import heroWebp480 from "@/assets/hero/scrimo-480.webp";
import heroWebp720 from "@/assets/hero/scrimo-720.webp";
import heroWebp960 from "@/assets/hero/scrimo-960.webp";
import heroWebp1200 from "@/assets/hero/scrimo-1200.webp";
import heroJpg720 from "@/assets/hero/scrimo-720.jpg";
import heroJpg1200 from "@/assets/hero/scrimo-1200.jpg";

const portraitAvif = `${heroAvif480} 480w, ${heroAvif720} 720w, ${heroAvif960} 960w, ${heroAvif1200} 1200w`;
const portraitWebp = `${heroWebp480} 480w, ${heroWebp720} 720w, ${heroWebp960} 960w, ${heroWebp1200} 1200w`;
const portraitJpg = `${heroJpg720} 720w, ${heroJpg1200} 1200w`;

const timeline = [
  {
    year: "Marine Corps",
    title: "Service before medicine",
    copy: "Enlisted in the United States Marine Corps, where he built the discipline and accountability that still shape how he runs the practice.",
    Icon: Flag,
  },
  {
    year: "Life University",
    title: "Doctor of Chiropractic",
    copy: "Earned his DC from one of the most respected chiropractic programs in the country, with a focus on full-body biomechanics.",
    Icon: GraduationCap,
  },
  {
    year: "CCSP",
    title: "Certified Chiropractic Sports Physician",
    copy: "Advanced post-doctoral certification in sports injury rehab — the same credential held by chiropractors who treat Olympic and professional athletes.",
    Icon: Award,
  },
  {
    year: "Today",
    title: "Semper Chiropractic, Roswell",
    copy: "Treating families, athletes, and active adults in Roswell and surrounding areas with careful precision and genuine human warmth.",
    Icon: Stethoscope,
  },
];


type InsetSize = "compact" | "feature";

/** Headshot card of Dr. Scrimo: small overlapping inset (homepage) or large feature portrait (About). */
export function DoctorInset({
  className = "",
  size = "compact",
}: {
  className?: string;
  size?: InsetSize;
}) {
  const feature = size === "feature";
  return (
    <figure
      className={`${feature ? "w-full rounded-3xl" : "w-40 rounded-2xl sm:w-48"} overflow-hidden bg-navy text-navy-foreground shadow-[var(--shadow-elegant)] ring-1 ring-bronze/40 ${className}`}
    >
      <ResponsiveImage
        avifSrcSet={portraitAvif}
        webpSrcSet={portraitWebp}
        jpgSrcSet={portraitJpg}
        fallbackSrc={feature ? heroJpg1200 : heroJpg720}
        sizes={feature ? "(min-width: 768px) 42vw, 92vw" : "192px"}
        alt="Portrait of Dr. Thomas Scrimo, founder of Semper Chiropractic"
        width={480}
        height={600}
        className="block aspect-[4/5] w-full"
        imgClassName="h-full w-full object-cover object-top"
      />
      <figcaption className={feature ? "px-6 py-5" : "px-4 py-3"}>
        <span
          className={`block font-semibold uppercase tracking-[0.25em] text-bronze ${feature ? "text-xs" : "text-[10px]"}`}
        >
          Dr. Thomas Scrimo
        </span>
        <span
          className={`mt-1 block font-display font-semibold leading-snug ${feature ? "text-base" : "text-xs"}`}
        >
          DC · CCSP · Webster Certified
        </span>
      </figcaption>
    </figure>
  );
}

/** Shared numbered journey timeline (homepage + About). */
export function JourneyTimeline({ compact = false }: { compact?: boolean }) {
  return (
    <ol
      aria-label="Dr. Scrimo's professional timeline"
      className={`relative ${compact ? "mt-6 space-y-6" : "mt-10 space-y-9"} border-l border-bronze/35 pl-8`}
    >
      {timeline.map((item, i) => (
        <ScrollReveal as="li" key={item.year} delay={i * 0.06} y={20} className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[45px] top-0 flex h-7 w-7 items-center justify-center rounded-full border border-bronze/60 bg-background font-display text-[11px] font-bold text-bronze shadow-[0_0_0_4px_color-mix(in_oklab,var(--brand-bronze)_14%,transparent)]"
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-bronze">
            <item.Icon className="h-3.5 w-3.5" aria-hidden />
            <span className="sr-only">Phase: </span>
            {item.year}
          </p>
          <h3 className={`mt-1.5 font-display font-bold tracking-[-0.01em] text-forest ${compact ? "text-lg" : "text-2xl"}`}>
            {item.title}
          </h3>
          <p className={`mt-1.5 leading-relaxed text-foreground/75 ${compact ? "text-sm" : "text-base"}`}>
            {item.copy}
          </p>
        </ScrollReveal>
      ))}
    </ol>
  );
}
