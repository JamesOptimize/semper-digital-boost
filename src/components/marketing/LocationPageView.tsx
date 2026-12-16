import { Link } from "@tanstack/react-router";
import { Clock, MapPin } from "lucide-react";
import { SITE } from "@/lib/site";
import { LazyMap } from "@/components/marketing/LazyMap";
import { BookingBanner, Breadcrumbs, PendingMark } from "@/components/marketing/ContentPageView";
import { LOCATION_FACTS_NEEDED, locationIsLive, type LocationPage } from "@/content/locations";
import { SERVICE_PAGES } from "@/content/services";
import { isVisible } from "@/content/pages";
import { NOT_FOUND_HEAD, breadcrumbLd, pageHead } from "@/lib/content-head";

export function locationHead(page: LocationPage | undefined) {
  if (!page) return NOT_FOUND_HEAD;
  return pageHead({
    title: page.title,
    description: page.description,
    path: page.path,
    indexable: locationIsLive(page),
    scripts: [breadcrumbLd([{ name: "Home", path: "/" }, { name: page.h1, path: page.path }])],
  });
}

/** Shared template for the "areas we serve" pages. Town-specific facts come from the practice. */
export function LocationPageView({ page }: { page: LocationPage }) {
  const facts = page.facts;
  const services = facts ? SERVICE_PAGES.filter((s) => facts.servicesUsed.includes(s.path) && isVisible(s)) : [];

  return (
    <article>
      <section className="bg-cream">
        <div className="mx-auto max-w-5xl px-4 pb-14 pt-6 sm:px-6 md:pb-20 lg:px-8">
          <Breadcrumbs trail={[{ name: "Home", path: "/" }, { name: page.h1 }]} />
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-bronze">Areas we serve</p>
          <h1 className="mt-3 max-w-3xl font-display text-5xl font-bold leading-[1.1] tracking-[-0.02em] text-forest md:text-6xl">
            {page.h1}
          </h1>
          {facts ? (
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-foreground/80">{facts.intro}</p>
          ) : (
            <div className="mt-6 max-w-2xl rounded-2xl border border-dashed border-bronze/70 bg-bronze/10 p-6">
              <PendingMark>Preview only. This page is not on the live site yet.</PendingMark>
              <p className="text-base text-foreground">
                It needs these details from the practice for {page.town} before it can be published:
              </p>
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-base text-foreground">
                {LOCATION_FACTS_NEEDED.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <div className="mx-auto grid max-w-5xl gap-12 px-4 pb-16 pt-14 sm:px-6 md:grid-cols-2 lg:px-8">
        <div className="space-y-10">
          {facts && (
            <>
              <section>
                <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-forest">
                  Getting here from {page.town}
                </h2>
                <p className="mt-4 text-lg leading-relaxed text-foreground/80">{facts.route}</p>
                {facts.landmarks.length > 0 && (
                  <ul className="mt-4 space-y-2 text-base text-foreground/80">
                    {facts.landmarks.map((l) => (
                      <li key={l} className="flex gap-3">
                        <span aria-hidden="true" className="mt-2.5 inline-block h-1.5 w-1.5 flex-none rounded-full bg-bronze" />
                        <span>{l}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </section>
              <section>
                <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-forest">Parking</h2>
                <p className="mt-4 text-lg leading-relaxed text-foreground/80">{facts.parking}</p>
              </section>
              {services.length > 0 && (
                <section>
                  <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-forest">
                    Care {page.town} patients ask for
                  </h2>
                  <ul className="mt-2">
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link
                          to="/services/$slug"
                          params={{ slug: s.slug }}
                          className="inline-flex min-h-11 items-center text-base font-semibold text-forest underline-offset-4 hover:text-bronze hover:underline"
                        >
                          {s.navLabel}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              )}
            </>
          )}

          <section>
            <h2 className="font-display text-3xl font-bold tracking-[-0.02em] text-forest">Address and hours</h2>
            <div className="mt-5 space-y-5 text-foreground/80">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-bronze" aria-hidden />
                <div>
                  <p className="font-semibold text-forest">{SITE.address}</p>
                  <a
                    href={SITE.mapsLink}
                    target="_blank"
                    rel="noreferrer"
                    className="-mb-2 inline-flex min-h-11 items-center text-sm text-foreground/70 underline-offset-4 hover:text-bronze hover:underline"
                  >
                    Get directions
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 text-bronze" aria-hidden />
                <div className="text-sm">
                  {SITE.hoursRows.map((row) => (
                    <p key={row.days}>
                      <span className="font-semibold text-forest">{row.days}</span> · {row.value}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>

        <LazyMap
          title={`Map to Semper Chiropractic from ${page.town}`}
          className="h-[380px] w-full overflow-hidden rounded-3xl bg-muted ring-1 ring-border"
        />
      </div>

      <BookingBanner
        heading={`Book from ${page.town}.`}
        copy={`${SITE.address}. Reserve your new patient exam online or call the clinic directly.`}
      />
    </article>
  );
}
