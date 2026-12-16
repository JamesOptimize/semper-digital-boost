import { createFileRoute, Link } from "@tanstack/react-router";
import { SITE } from "@/lib/site";
import { PUBLIC_PAGE_HEADERS } from "@/lib/content-head";
import { POSTS } from "@/content/posts";
import { claim } from "@/content/claims";

export const Route = createFileRoute("/blog/")({
  staticData: { sitemap: true },
  headers: () => PUBLIC_PAGE_HEADERS,
  head: () => ({
    meta: [
      { title: "Wellness Blog — Semper Chiropractic, Roswell GA" },
      {
        name: "description",
        content: claim("meta-blog"),
      },
      { property: "og:title", content: "Wellness Blog — Semper Chiropractic" },
      {
        property: "og:description",
        content: claim("meta-blog-share"),
      },
      { property: "og:url", content: "https://www.semper-chiropractic.com/blog" },
      { property: "og:image", content: "https://www.semper-chiropractic.com/og-cover.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Semper Chiropractic wellness blog by Dr. Thomas Scrimo" },
      { name: "twitter:image", content: "https://www.semper-chiropractic.com/og-cover.jpg" },
      { name: "twitter:image:alt", content: "Semper Chiropractic wellness blog" },
    ],
    links: [{ rel: "canonical", href: "https://www.semper-chiropractic.com/blog" }],
  }),
  component: Blog,
});

function Blog() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-bronze">Wellness blog</p>
      <h1 className="mt-3 font-display text-5xl font-bold leading-[1.1] tracking-[-0.02em] text-forest md:text-6xl">
        Field notes from the clinic.
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-foreground/70">
        {claim("blog-intro")}
      </p>

      {POSTS.length > 0 ? (
        <div className="mt-14 divide-y divide-border border-y border-border">
          {POSTS.map((p) => (
            <article key={p.slug} className="group grid gap-4 py-8 md:grid-cols-12 md:items-baseline">
              <div className="text-xs font-semibold uppercase tracking-widest text-bronze md:col-span-2">
                {p.tag}
              </div>
              <div className="md:col-span-8">
                <h2 className="font-display text-2xl font-bold leading-snug text-forest group-hover:text-bronze md:text-3xl">
                  <Link to="/blog/$slug" params={{ slug: p.slug }}>
                    {p.title}
                  </Link>
                </h2>
                <p className="mt-2 text-foreground/70">{p.excerpt}</p>
              </div>
              <time dateTime={p.published} className="text-sm text-foreground/55 md:col-span-2 md:text-right">
                {p.published}
              </time>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-14 border-y border-border py-10">
          <h2 className="font-display text-2xl font-bold leading-snug text-forest md:text-3xl">
            The first articles are being written.
          </h2>
          <p className="mt-3 max-w-2xl text-foreground/70">
            Until they are published, the best place to learn how we work is the services page, or a
            conversation with the clinic.
          </p>
          <div className="mt-4 flex flex-wrap gap-x-6">
            <Link
              to="/services"
              className="inline-flex min-h-11 items-center text-sm font-semibold text-forest underline-offset-4 hover:text-bronze hover:underline"
            >
              See our services
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-11 items-center text-sm font-semibold text-forest underline-offset-4 hover:text-bronze hover:underline"
            >
              Contact the clinic
            </Link>
          </div>
        </div>
      )}

      <p className="mt-12 text-sm text-foreground/55">
        Have a question you'd like answered? Email{" "}
        <a className="inline-block py-3 text-forest underline underline-offset-4" href={`mailto:${SITE.email}`}>
          {SITE.email}
        </a>
        .
      </p>
    </div>
  );
}
