import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { BookingBanner, Breadcrumbs } from "@/components/marketing/ContentPageView";
import { NotFoundPage } from "@/components/marketing/NotFoundPage";
import { PUBLIC_PAGE_HEADERS } from "@/lib/content-head";
import { getPost, type BlogPost } from "@/content/posts";
import { SITE } from "@/lib/site";
import { NOT_FOUND_HEAD, ORIGIN, breadcrumbLd, pageHead } from "@/lib/content-head";

function postHead(post: BlogPost | undefined) {
  if (!post) return NOT_FOUND_HEAD;
  const path = `/blog/${post.slug}`;
  return pageHead({
    title: `${post.title} | ${SITE.name}`,
    description: post.excerpt,
    path,
    indexable: true,
    ogType: "article",
    scripts: [
      breadcrumbLd([
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
        { name: post.title, path },
      ]),
      {
        "@context": "https://schema.org",
        "@type": "Article",
        headline: post.title,
        description: post.excerpt,
        datePublished: post.published,
        dateModified: post.updated,
        author: { "@id": `${ORIGIN}/#dr-scrimo` },
        publisher: { "@id": `${ORIGIN}/#clinic` },
        mainEntityOfPage: `${ORIGIN}${path}`,
      },
    ],
  });
}

export const Route = createFileRoute("/blog/$slug")({
  // Published posts are added to the sitemap by the sitemap handler.
  staticData: { sitemap: true },
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post || post.body.length === 0) throw notFound();
    return { slug: post.slug };
  },
  head: ({ params, loaderData }) => postHead(loaderData ? getPost(params.slug) : undefined),
  headers: ({ loaderData }) => (loaderData ? PUBLIC_PAGE_HEADERS : {}),
  notFoundComponent: NotFoundPage,
  errorComponent: NotFoundPage,
  component: PostRoute,
});

function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y ?? 1970, (m ?? 1) - 1, d ?? 1)).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

function PostRoute() {
  const { slug } = Route.useParams();
  const post = getPost(slug);
  if (!post) return <NotFoundPage />;
  return (
    <article>
      <div className="mx-auto max-w-3xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <Breadcrumbs trail={[{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }, { name: post.title }]} />
        <p className="mt-6 text-xs font-semibold uppercase tracking-[0.25em] text-bronze">{post.tag}</p>
        <h1 className="mt-3 font-display text-4xl font-bold leading-[1.1] tracking-[-0.02em] text-forest md:text-5xl">
          {post.title}
        </h1>
        <p className="mt-5 text-sm text-foreground/70">
          By{" "}
          <Link to="/about" className="inline-flex min-h-11 items-center font-semibold text-forest underline underline-offset-4">
            {post.author}
          </Link>{" "}
          · Published <time dateTime={post.published}>{formatDate(post.published)}</time>
          {post.updated !== post.published && (
            <>
              {" "}
              · Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
            </>
          )}
        </p>
        <div className="mt-8 space-y-6 text-lg leading-relaxed text-foreground/80">
          {post.body.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>
        {post.links.length > 0 && (
          <section className="mt-12 border-t border-border pt-8">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em] text-forest">Related care</h2>
            <ul className="mt-2">
              {post.links.map((l) => (
                <li key={l.path}>
                  <a
                    href={l.path}
                    className="inline-flex min-h-11 items-center text-base font-semibold text-forest underline-offset-4 hover:text-bronze hover:underline"
                  >
                    {l.label}
                  </a>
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
