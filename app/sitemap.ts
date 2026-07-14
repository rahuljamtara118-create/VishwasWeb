import type { MetadataRoute } from "next";

const SITE = "https://www.vishwasfincap.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "", "/about", "/broking", "/insurance", "/tax", "/contact", "/blog", "/downloads", "/fund-transfer", "/privacy", "/terms",
    // statutory pages (migration Task 2) — indexable and findable
    "/kmp-compliance-officer", "/authorized-persons", "/cyber-security-incident",
    "/investor-charter", "/legal-regulatory", "/investor-awareness",
  ];
  return routes.map((path) => ({
    url: `${SITE}${path}`,
    changeFrequency: path === "" ? "daily" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
