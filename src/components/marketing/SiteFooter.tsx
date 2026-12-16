import { Link } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { SpineLogo } from "@/components/brand/SpineLogo";
import { SocialLinks } from "@/components/marketing/SocialLinks";
import { SITE } from "@/lib/site";
import { visibleServicePages } from "@/content/services";
import { visibleConditionPages } from "@/content/conditions";
import { visibleLocationPages } from "@/content/locations";

const heading = "text-xs font-semibold uppercase tracking-[0.28em] text-bronze";
const links: [string, string][] = [
  ["/about", "About Dr. Scrimo"],
  ["/services", "Services"],
  ["/blog", "Wellness Blog"],
  ["/contact", "Contact"],
];

const subLink =
  "inline-flex min-h-11 items-center text-navy-foreground/80 underline-offset-[6px] decoration-bronze/70 transition-colors hover:text-bronze hover:underline";

export function SiteFooter() {
  // These groups list only pages that are live (or, in the editor preview, awaiting approval).
  const services = visibleServicePages();
  const conditions = visibleConditionPages();
  const areas = visibleLocationPages();
  const hasMore = services.length + conditions.length + areas.length > 0;
  return (
    <footer className="mt-24 bg-navy pb-(--booking-bar-space) text-navy-foreground">
      <div className="mx-auto max-w-7xl px-5 pt-16 sm:px-6 md:pt-20 lg:px-8">
        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_0.8fr]">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" className="inline-flex items-center gap-4">
              <SpineLogo className="h-[4.25rem] w-auto shrink-0 text-navy-foreground" />
              <span className="flex flex-col">
                <span className="font-logo text-[1.9rem] uppercase leading-none tracking-[0.07em]">Semper </span>
                <span className="mt-1.5 text-xs font-medium uppercase tracking-[0.26em] text-navy-foreground/80">Chiropractic </span>
                <span className="mt-1.5 text-xs uppercase tracking-[0.12em] text-navy-foreground/60">Health is Wealth</span>
                <span className="sr-only"> home</span>
              </span>
            </Link>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-navy-foreground/70">
              Veteran-owned chiropractic care for Roswell families, athletes, and active adults.
            </p>
            <p className="mt-6 flex items-center gap-3 text-xs font-medium uppercase tracking-[0.24em] text-bronze">
              <span aria-hidden className="h-px w-6 bg-bronze/70" />
              Veteran owned &amp; operated
            </p>
            <div className="mt-6">
              <SocialLinks variant="footer" />
            </div>
          </div>

          {/* Visit */}
          <div>
            <h2 className={heading}>Visit</h2>
            <address className="mt-5 space-y-1 text-sm not-italic text-navy-foreground/80">
              <p className="grid grid-cols-[1rem_minmax(0,1fr)] gap-3">
                <MapPin aria-hidden className="mt-0.5 h-4 w-4 text-bronze/80" />
                <span>{SITE.addressParts.street}<br />{SITE.addressParts.cityStateZip}</span>
              </p>
              <a href={`tel:${SITE.phoneRaw}`} className="grid min-h-11 grid-cols-[1rem_minmax(0,1fr)] items-center gap-3 transition-colors hover:text-bronze">
                <Phone aria-hidden className="h-4 w-4 text-bronze/80" />
                <span>{SITE.phone}</span>
              </a>
              <a href={`mailto:${SITE.email}`} className="grid min-h-11 grid-cols-[1rem_minmax(0,1fr)] items-center gap-3 transition-colors hover:text-bronze">
                <Mail aria-hidden className="h-4 w-4 text-bronze/80" />
                <span className="break-all">{SITE.email}</span>
              </a>
            </address>
            <a
              href={SITE.bookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex h-11 items-center rounded-full border border-bronze/50 px-5 text-xs font-semibold uppercase tracking-[0.16em] text-bronze transition-colors hover:border-bronze hover:bg-bronze/10"
            >
              Book New Patient Exam
            </a>
          </div>

          {/* Hours */}
          <div>
            <h2 className={heading}>Hours</h2>
            <dl className="mt-5 grid grid-cols-[auto_minmax(0,1fr)] gap-x-5 gap-y-2.5 text-sm">
              {SITE.hoursRows.map((row) => (
                <div key={row.days} className="contents">
                  <dt className="whitespace-nowrap font-medium text-navy-foreground/90">{row.days}</dt>
                  <dd className="text-navy-foreground/70">
                    {row.value.split(", ").map((part) => (
                      <span key={part} className="block whitespace-nowrap">{part}</span>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Explore */}
          <nav aria-label="Footer">
            <h2 className={heading}>Explore</h2>
            <ul className="mt-2.5 text-sm">
              {links.map(([to, label]) => (
                <li key={to}>
                  <Link
                    to={to}
                    className="inline-flex min-h-11 items-center text-navy-foreground/80 underline-offset-[6px] decoration-bronze/70 transition-colors hover:text-bronze hover:underline"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {hasMore && (
          <div className="mt-14 grid gap-x-10 gap-y-10 border-t border-bronze/15 pt-12 sm:grid-cols-3">
            {services.length > 0 && (
              <nav aria-label="Services">
                <h2 className={heading}>Services</h2>
                <ul className="mt-2.5 text-sm">
                  {services.map((p) => (
                    <li key={p.slug}>
                      <Link to="/services/$slug" params={{ slug: p.slug }} className={subLink}>
                        {p.navLabel}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            {conditions.length > 0 && (
              <nav aria-label="Conditions">
                <h2 className={heading}>Conditions</h2>
                <ul className="mt-2.5 text-sm">
                  {conditions.map((p) => (
                    <li key={p.slug}>
                      <Link to="/conditions/$slug" params={{ slug: p.slug }} className={subLink}>
                        {p.navLabel}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
            {areas.length > 0 && (
              <nav aria-label="Areas we serve">
                <h2 className={heading}>Areas we serve</h2>
                <ul className="mt-2.5 text-sm">
                  {areas.map((p) => (
                    <li key={p.slug}>
                      <Link to={p.path} className={subLink}>
                        {p.town}, GA
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            )}
          </div>
        )}

        <div className="mt-16 flex flex-col items-center justify-between gap-2 border-t border-bronze/15 py-7 text-center text-[13px] text-navy-foreground/60 md:flex-row md:text-left">
          <p>© {new Date().getFullYear()} Semper Chiropractic. All rights reserved.</p>
          <p>Serving Roswell, Alpharetta, Milton &amp; greater North Atlanta.</p>
        </div>
      </div>
    </footer>
  );
}
