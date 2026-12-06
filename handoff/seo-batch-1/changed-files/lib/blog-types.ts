// Shared (non-server-only) type so client components can import it too.
export type BlogPost = {
  id: string;
  tag: string;
  date: string;
  heading: string;
  summary: string;
  /** Original HTML page on S3 (source of the article body). */
  url?: string;
  thumbnail?: string;
  /** On-site permalink slug → /blog/<slug>. Absent on seed posts. */
  slug?: string;
};

/** Where a card should link: the on-site article when we have one, else the raw source. */
export function postHref(post: BlogPost): string | undefined {
  if (post.slug) return `/blog/${post.slug}`;
  return post.url;
}
