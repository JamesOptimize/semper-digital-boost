import { Link } from "@tanstack/react-router";
import { ChevronRight, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { SITE } from "@/lib/site";
import { allApproved, findClaim } from "@/content/registry";
import { isLive, type ContentPage, type PageSection } from "@/content/pages";
import { SERVICE_PAGES } from "@/content/services";
import { CONDITION_PAGES } from "@/content/conditions";
import { isVisible } from "@/content/pages";
import { showClaims, visibleFaqs } from "@/lib/content-head";

/** Editor-preview-only marker for wording that is not on the live site yet. */
export function PendingMark({ children = "Awaiting Dr. Scrimo's approval. Hidden on the live site." }: { children?: ReactNode }) {
  return (
    <p className="mb-3 inline-flex rounded-md border border-dashed border-bronze/70 bg-bronze/10 px-2.5 py-1 text-xs font-semibold text-foreground">
      {children}
    </p>
  );
}

export function Breadcrumbs({ trail }: { trail: { name: string; path?: "/" | "/services" | "/blog" }[] }) {
  return (
    <nav aria-label="Breadcrumb">
      <ol className="flex flex-wrap items-center gap-x-1 text-sm text-foreground/70">
        {trail.map((t, i) => (
          <li key={t.name} className="flex items-center gap-1">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-bronze" aria-hidden />}
            {t.path ? (
              <Link to={t.path} className="inline-flex min-h-11 items-center underline-offset-4 hover:text-bronze hover:underline">
                {t.name}
              </Link>
            ) : (
              <span aria-current="page" className="inline-flex min-h-11 items-center font-semibold text-forest">
                {t.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function BookingActions({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${className}`}>
      <a
        href={SITE.bookUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex h-14 items-center justify-center rounded-full bg-bronze px-7 text-base font-semibold text-bronze-foreground transition-transform duration-200 ease-out hover:scale-[1.02]"
      >
        Book a new patient exam
      </a>
      <a
        href={`tel:${SITE.phoneRaw}`}
        className="inline-flex h-14 items-center justify-center gap-2 rounded-full border-2 border-bronze/60 px-7 text-base font-semibold text-forest-foreground"
      >
        <Phone className="h-5 w-5" aria-hidden />
        Call {SITE.phone}
      </a>
    </div>
  );
}

export function BookingBanner({ heading, copy }: { heading: string; copy: string }) {
  return (
    <section className="mx-auto max-w-5xl px-4 pb-20 pt-4 sm:px-6 lg:px-8">
      <div className="rounded-3xl bg-forest p-10 text-forest-foreground md:p-12">
        <h2 className="font-display text-3xl font-bold leading-[1.1] tracking-[-0.02em] md:text-4xl">{heading}</h2>
        <p className="mt-2 max-w-xl text-forest-foreground/80">{copy}</p>
        <BookingActions className="mt-6" />
      </div>
    </section>
  );
}

function sectionClaims(s: PageSection): string[] {
  return [...(s.lead ? [s.lead] : []), ...s.claims, ...(s.close ? [s.close] : [])];
}

function Section({ section }: { section: PageSection }) {
  const text = (id: string) => findClaim(id).text;

  if (section.kind === "faq") {
    const faqs = visibleFaqs(section);
    if (faqs.length === 0) return null;
    return (
      <section className="mt-14">
        <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-forest">{section.heading}</h2>
        <dl className="mt-6 divide-y divide-border border-y border-border">
          {faqs.map((f) => (
            <div key={f.q} className="py-5">
              <dt className="font-display text-lg font-semibold text-forest">{f.q}</dt>
              <dd className="mt-2 text-base leading-relaxed text-foreground/80">
                {f.pending && <PendingMark />}
                <span className="block">{f.a}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>
    );
  }

  const ids = sectionClaims(section);
  if (!showClaims(ids)) return null;
  return (
    <section className="mt-14">
      <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-forest">{section.heading}</h2>
      <div className="mt-5">
        {!allApproved(ids) && <PendingMark />}
        {section.lead && <p className="text-lg leading-relaxed text-foreground/80">{text(section.lead)}</p>}
        {section.kind === "list" ? (
          <ul className="mt-4 space-y-3 text-base leading-relaxed text-foreground/80">
            {section.claims.map((id) => (
              <li key={id} className="flex gap-3">
                <span aria-hidden="true" className="mt-2.5 inline-block h-1.5 w-1.5 flex-none rounded-full bg-bronze" />
                <span>{text(id)}</span>
              </li>
            ))}
          </ul>
        ) : (
          <div className="space-y-5 text-lg leading-relaxed text-foreground/80">
            {section.claims.map((id) => (
              <p key={id}>{text(id)}</p>
            ))}
          </div>
        )}
        {section.close && <p className="mt-5 text-base leading-relaxed text-foreground/80">{text(section.close)}</p>}
      </div>
    </section>
  );
}

function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y ?? 1970, (m ?? 1) - 1, d ?? 1)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

/** One template for every service and condition page. */
export function ContentPageView({ page }: { page: ContentPage }) {
  const live = isLive(page);
  const parent = page.kind === "service" ? ({ name: "Services", path: "/services" } as const) : null;
  const related = [...SERVICE_PAGES, ...CONDITION_PAGES].filter((p) => page.related.includes(p.path) && isVisible(p));
  const introShown = showClaims(page.intro);

  return (
    <article>
      <section className="bg-cream">
        <div className="mx-auto max-w-5xl px-4 pb-14 pt-6 sm:px-6 md:pb-20 lg:px-8">
          <Breadcrumbs trail={[{ name: "Home", path: "/" as const }, ...(parent ? [parent] : []), { name: page.navLabel }]} />
          {!live && (
            <div className="mt-4">
              <PendingMark>
                Preview only. This page is not on the live site until every statement on it is approved.
              </PendingMark>
            </div>
          )}
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-bronze">{page.eyebrow}</p>
          <h1 className="mt-3 max-w-3xl font-display text-5xl font-bold leading-[1.1] tracking-[-0.02em] text-forest md:text-6xl">
            {page.h1}
          </h1>
          {introShown && (
            <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed text-foreground/80">
              {!allApproved(page.intro) && <PendingMark />}
              {page.intro.map((id) => (
                <p key={id}>{findClaim(id).text}</p>
              ))}
            </div>
          )}
          {page.kind === "condition" &&
            (page.reviewedOn ? (
              <p className="mt-6 text-sm text-foreground/70">
                Medically reviewed by{" "}
                <Link to="/about" className="inline-flex min-h-11 items-center font-semibold text-forest underline underline-offset-4">
                  {`Dr. Thomas Scrimo, ${findClaim("cred-ld-suffix").text}`}
                </Link>{" "}
                on <time dateTime={page.reviewedOn}>{formatDate(page.reviewedOn)}</time>
              </p>
            ) : (
              <div className="mt-6">
                <PendingMark>Not yet reviewed by Dr. Scrimo. The review line appears once he has.</PendingMark>
              </div>
            ))}
        </div>
      </section>

      <div className="mx-auto max-w-3xl px-4 pb-16 sm:px-6 lg:px-8">
        {page.sections.map((s) => (
          <Section key={s.heading} section={s} />
        ))}

        {related.length > 0 && (
          <section className="mt-14">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-forest">
              {page.kind === "service" ? "Related conditions" : "Related services"}
            </h2>
            <ul className="mt-3 flex flex-wrap gap-x-6">
              {related.map((r) => (
                <li key={r.path}>
                  <Link
                    to={r.kind === "service" ? "/services/$slug" : "/conditions/$slug"}
                    params={{ slug: r.slug }}
                    className="inline-flex min-h-11 items-center gap-1 text-base font-semibold text-forest underline-offset-4 hover:text-bronze hover:underline"
                  >
                    {r.navLabel}
                    <ChevronRight className="h-4 w-4" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      <BookingBanner
        heading="Ready when you are."
        copy={`${SITE.address}. Reserve your new patient exam online or call the clinic directly.`}
      />
    </article>
  );
}
