import type { MetadataRoute } from "next";

const SITE = "https://www.vishwasfincap.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/broking", "/insurance", "/tax", "/contact", "/blog", "/downloads", "/fund-transfer", "/privacy", "/terms"];
  return routes.map((path) => ({
    url: `${SITE}${path}`,
    changeFrequency: path === "" ? "daily" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
