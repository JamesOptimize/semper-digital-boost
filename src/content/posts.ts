/**
 * Blog articles. Add a post only when its full text exists: a post with no body must not
 * be listed. If the blog grows beyond a handful of articles, move the posts into the
 * database and read one at a time, rather than adding more text to this file.
 */
export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  tag: string;
  /** Author shown on the article. */
  author: string;
  /** YYYY-MM-DD */
  published: string;
  /** YYYY-MM-DD; equals published until the article is revised. */
  updated: string;
  /** Article body, one entry per paragraph. Health statements come from the claims file. */
  body: string[];
  /** Exactly two internal links to service or condition pages. */
  links: { label: string; path: string }[];
}

export const POSTS: BlogPost[] = [];

export function getPost(slug: string): BlogPost | undefined {
  return POSTS.find((p) => p.slug === slug);
}
