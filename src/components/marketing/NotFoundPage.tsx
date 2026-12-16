import { Link } from "@tanstack/react-router";
import { SITE } from "@/lib/site";

const secondary =
  "inline-flex h-12 items-center justify-center rounded-full border border-forest/40 px-6 text-sm font-semibold text-forest transition-colors hover:border-bronze hover:text-bronze focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze";

/** Shared 404 view: used by the root not-found boundary and the catch-all route. */
export function NotFoundPage() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-24 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-bronze">Error 404</p>
      <h1 className="mt-3 font-display text-5xl font-bold leading-[1.1] tracking-[-0.02em] text-forest md:text-6xl">
        Page not found
      </h1>
      <p className="mt-5 text-lg leading-relaxed text-foreground/75">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link to="/" className={secondary}>
          Home
        </Link>
        <Link to="/services" className={secondary}>
          Services
        </Link>
        <a
          href={SITE.bookUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex h-12 items-center justify-center rounded-full bg-forest px-6 text-sm font-semibold text-forest-foreground transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-bronze focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Book New Patient Exam
        </a>
      </div>
    </div>
  );
}
