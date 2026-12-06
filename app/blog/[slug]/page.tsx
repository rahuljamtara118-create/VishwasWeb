import type { Metadata } from "next";
import { notFound, permanentRedirect } from "next/navigation";
import SiteShell from "@/components/SiteShell";
import BlogPostPage, { type BlogPostView } from "@/components/pages/BlogPostPage";
import { findPostBySlug, fetchArticle, getRelatedPosts, clip } from "@/lib/blog";

const SITE = "https://www.vishwasfincap.com";

// Render each article the first time it's visited, then serve it from cache
// (ISR). An empty array is what turns on-demand caching on (Next 16 docs:
// generate-static-params → "All paths at runtime").
export async function generateStaticParams() {
  return [];
}
// Articles never change once published; the archive lookup is cached 10 min.
export const revalidate = 86400;
// A cold archive fetch takes ~8-10s.
export const maxDuration = 30;

type Props = { params: Promise<{ slug: string }> };

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const label = (iso?: string) => {
  const m = iso?.match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? `${Number(m[3])} ${MONTHS[Number(m[2]) - 1]} ${m[1]}` : undefined;
};

async function load(slug: string) {
  const post = await findPostBySlug(slug);
  if (!post) return null;
  const article = await fetchArticle(post.url);
  return { post, article };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const data = await load(slug);
  if (!data) return { title: "Market Insights", robots: { index: false } };
  const { post, article } = data;
  const title = article?.title || `${post.heading}: ${post.summary}`;
  const description = clip(article?.lead || `${post.heading} has filed a ${post.summary} announcement. A plain-English summary from Vishwas Fincap.`);
  const image = article?.hero || post.thumbnail;
  const path = `/blog/${post.slug}`;
  return {
    // Absolute: article headlines are long; the "· Vishwas Fincap" suffix would push them past ~60 chars.
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      url: path,
      title,
      description,
      siteName: "Vishwas Fincap",
      publishedTime: post.iso || undefined,
      section: post.tag,
      images: image ? [{ url: image, alt: title }] : undefined,
    },
    twitter: { card: "summary_large_image", title, description, images: image ? [image] : undefined },
  };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const data = await load(slug);
  if (!data) notFound();
  const { post, article } = data;
  // One URL per article: a slug with the right id but stale wording redirects.
  if (slug !== post.slug) permanentRedirect(`/blog/${post.slug}`);

  const related = await getRelatedPosts(post, 3);
  const canonicalUrl = `${SITE}/blog/${post.slug}`;
  const title = article?.title || `${post.heading}: ${post.summary}`;
  const image = article?.hero || post.thumbnail;

  const view: BlogPostView = {
    company: post.heading,
    tag: post.tag,
    publishedIso: post.iso,
    publishedLabel: label(post.iso) ?? post.date,
    announcedLabel: label(article?.announcedIso),
    canonicalUrl,
    sourceUrl: post.url,
    thumbnail: post.thumbnail,
    feedSummary: post.summary,
  };

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "NewsArticle",
      headline: title.slice(0, 110),
      description: clip(article?.lead || post.summary, 200),
      image: image ? [image] : undefined,
      datePublished: post.iso || undefined,
      dateModified: post.iso || undefined,
      articleSection: post.tag,
      about: { "@type": "Organization", name: post.heading },
      author: { "@type": "Organization", name: "Vishwas Fincap Research Desk", url: `${SITE}/about` },
      publisher: { "@type": "Organization", name: "Vishwas Fincap Services Pvt. Ltd.", url: SITE, logo: { "@type": "ImageObject", url: `${SITE}/assets/vishwas-logo.png` } },
      mainEntityOfPage: canonicalUrl,
      isAccessibleForFree: true,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "Market Insights", item: `${SITE}/blog` },
        { "@type": "ListItem", position: 3, name: post.heading, item: canonicalUrl },
      ],
    },
  ];

  return (
    <SiteShell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <BlogPostPage view={view} article={article} related={related} />
    </SiteShell>
  );
}
