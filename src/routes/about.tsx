import { createFileRoute } from "@tanstack/react-router";
import { SITE } from "@/lib/site";
import { ResponsiveImage } from "@/components/marketing/ResponsiveImage";
import { DoctorInset, JourneyTimeline } from "@/components/marketing/AboutTimeline";
import { CredentialTiles } from "@/components/marketing/CredentialTiles";
import teamAvif480 from "@/assets/team/team-480.avif";
import teamAvif720 from "@/assets/team/team-720.avif";
import teamAvif960 from "@/assets/team/team-960.avif";
import teamAvif1200 from "@/assets/team/team-1200.avif";
import teamWebp480 from "@/assets/team/team-480.webp";
import teamWebp720 from "@/assets/team/team-720.webp";
import teamWebp960 from "@/assets/team/team-960.webp";
import teamWebp1200 from "@/assets/team/team-1200.webp";
import teamJpg720 from "@/assets/team/team-720.jpg";
import teamJpg1200 from "@/assets/team/team-1200.jpg";

const teamAvif = `${teamAvif480} 480w, ${teamAvif720} 720w, ${teamAvif960} 960w, ${teamAvif1200} 1200w`;
const teamWebp = `${teamWebp480} 480w, ${teamWebp720} 720w, ${teamWebp960} 960w, ${teamWebp1200} 1200w`;
const teamJpg = `${teamJpg720} 720w, ${teamJpg1200} 1200w`;

const credentials = [
  { label: "Military Service", value: "USMC", detail: "Veteran, honorably served" },
  { label: "Degree", value: "DC", detail: "Doctor of Chiropractic, Life University" },
  { label: "Certification", value: "CCSP · Webster", detail: "Sports Physician · Webster Certified" },
  { label: "Clinic", value: "Roswell, GA", detail: "859 Mimosa Blvd" },
];

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Dr. Thomas Scrimo — Semper Chiropractic, Roswell" },
      {
        name: "description",
        content:
          "Veteran, Life University-trained Doctor of Chiropractic, and CCSP-certified sports injury specialist serving Roswell, GA.",
      },
      { property: "og:title", content: "About Dr. Thomas Scrimo" },
      {
        property: "og:description",
        content: "The values and clinical training behind Semper Chiropractic.",
      },

      { property: "og:url", content: "https://www.semper-chiropractic.com/about" },
      { property: "og:image", content: "https://www.semper-chiropractic.com/og-cover.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Dr. Thomas Scrimo, founder of Semper Chiropractic, Roswell GA" },
      { name: "twitter:image", content: "https://www.semper-chiropractic.com/og-cover.jpg" },
      { name: "twitter:image:alt", content: "Dr. Thomas Scrimo, founder of Semper Chiropractic" },
    ],
    links: [{ rel: "canonical", href: "https://www.semper-chiropractic.com/about" }],
  }),
  component: About,
});

function About() {
  return (
    <article>
      {/* Hero strip */}
      <section className="bg-cream">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-bronze">About</p>
          <h1 className="mt-3 max-w-3xl font-display text-5xl font-bold leading-[1.1] tracking-[-0.02em] text-forest md:text-6xl">
            The man behind Semper.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/75">
            Disciplined care. Clinical excellence. A single doctor, accountable to every patient
            who walks through the door.
          </p>

        </div>
      </section>

      {/* Portrait + narrative + credentials + journey */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-20 lg:px-8">
        <div className="grid items-start gap-14 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-5 md:sticky md:top-24">
            <div className="relative pb-16 pr-8 sm:pr-12">
              <div className="absolute -inset-10 -z-10 rounded-full bg-bronze/10 blur-3xl" aria-hidden />
              <ResponsiveImage
                avifSrcSet={teamAvif}
                webpSrcSet={teamWebp}
                jpgSrcSet={teamJpg}
                fallbackSrc={teamJpg1200}
                sizes="(min-width: 768px) 40vw, 100vw"
                alt="Dr. Thomas Scrimo and Mrs. Scrimo outside Semper Chiropractic in Roswell, GA"
                width={1280}
                height={1600}
                className="frame-photo block aspect-[4/5] w-full"
                imgClassName="h-full w-full object-cover"
              />
              <DoctorInset className="absolute bottom-0 right-0" />
            </div>
          </div>
          <div className="md:col-span-7 md:pl-6">
            <div className="space-y-6 text-lg leading-relaxed text-foreground/80">
              <p>
                Dr. Thomas Scrimo grew up understanding service before he understood medicine.
                Before earning his Doctorate of Chiropractic from{" "}
                <strong className="text-forest">Life University</strong>, he served as a United
                States Marine — and the values forged in uniform became the operating system of
                his practice.
              </p>
              <p>
                With advanced certification as a{" "}
                <strong className="text-forest">Certified Chiropractic Sports Physician (CCSP)</strong>,
                and Webster Certified for prenatal care, Dr. Scrimo treats athletes, families, and active adults
                with the same standard of care: excellence, accountability, and the kind
                of personal attention that big-box clinics simply don't offer.
              </p>
              <blockquote className="border-l-2 border-bronze pl-5 font-display text-2xl italic text-forest">
                "Your health is your wealth. Everything else depends on it."
                <footer className="mt-2 text-sm not-italic text-foreground/60">— Dr. Scrimo</footer>
              </blockquote>
            </div>

            <h2 className="mt-14 text-xs font-semibold uppercase tracking-[0.25em] text-bronze">Credentials</h2>
            <div className="-mt-4"><CredentialTiles /></div>
            <dl className="mt-6 grid gap-x-8 gap-y-4 text-sm sm:grid-cols-2">
              {credentials.map((c) => (
                <div key={c.label} className="border-t border-bronze/20 pt-3">
                  <dt className="text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/60">{c.label}</dt>
                  <dd className="mt-1 text-foreground/80"><span className="font-semibold text-forest">{c.value}</span> — {c.detail}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-14 border-t border-bronze/20 pt-10">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-bronze">The Scrimo Journey</p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.02em] text-forest md:text-4xl">
                The path to the practice.
              </h2>
              <p className="mt-3 text-lg text-foreground/75">
                Every chapter shaped the standard of care Roswell families receive today.
              </p>
              <JourneyTimeline />
            </div>
          </div>
        </div>
      </section>

      {/* The practice */}
      <section className="mx-auto max-w-5xl px-4 pt-8 sm:px-6 md:pt-12 lg:px-8">
        <div className="glass-card rounded-3xl p-8 md:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-bronze">The practice</p>
          <h2 className="mt-3 font-display text-3xl font-bold leading-[1.1] tracking-[-0.02em] text-forest md:text-4xl">
            A family-run office in Roswell.
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-foreground/75">
            Semper Chiropractic is owned and run by the Scrimos. You'll see the same faces at the
            front desk and in the treatment room every visit — that continuity is the point.
          </p>
        </div>
      </section>

      {/* Final CTA */}
      <section className="mx-auto max-w-5xl px-4 pb-20 pt-16 sm:px-6 md:pt-24 lg:px-8">
        <div className="rounded-3xl bg-forest p-10 text-forest-foreground md:p-12">
          <h2 className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.02em] md:text-4xl">
            Ready when you are.
          </h2>
          <p className="mt-2 max-w-xl text-forest-foreground/80">
            {SITE.address}. Reserve your new patient exam online or call the clinic directly.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={SITE.bookUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex h-12 items-center rounded-full bg-bronze px-6 text-sm font-semibold text-bronze-foreground transition-transform duration-200 ease-out hover:scale-[1.02]"
            >
              Book New Patient Exam
            </a>
            <a
              href={`tel:${SITE.phoneRaw}`}
              className="inline-flex h-12 items-center rounded-full border border-bronze/60 px-6 text-sm font-semibold text-forest-foreground transition-colors hover:bg-bronze/10"
            >
              Call {SITE.phone}
            </a>
          </div>
        </div>
      </section>
    </article>
  );
}
