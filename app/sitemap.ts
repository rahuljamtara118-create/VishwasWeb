import type { MetadataRoute } from "next";
import { getArchivePosts } from "@/lib/blog";

const SITE = "https://www.vishwasfincap.com";

// Rebuilt hourly so new Market Insights articles are discoverable quickly.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const routes = [
    "", "/about", "/broking", "/insurance", "/tax", "/contact", "/blog", "/downloads", "/fund-transfer", "/privacy", "/terms",
    // statutory pages (migration Task 2) — indexable and findable
    "/kmp-compliance-officer", "/authorized-persons", "/cyber-security-incident",
    "/investor-charter", "/legal-regulatory", "/investor-awareness",
  ];
  const pages: MetadataRoute.Sitemap = routes.map((path) => ({
    url: `${SITE}${path}`,
    changeFrequency: path === "" || path === "/blog" ? "daily" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));

  // Every Market Insights article, on our own domain. [] if the feed is down —
  // the core pages are still served, so the sitemap never fails.
  const posts = await getArchivePosts();
  const articles: MetadataRoute.Sitemap = posts.map((p) => ({
    url: `${SITE}/blog/${p.slug}`,
    lastModified: p.iso || undefined,
    changeFrequency: "yearly",
    priority: 0.5,
  }));

  return [...pages, ...articles];
}
