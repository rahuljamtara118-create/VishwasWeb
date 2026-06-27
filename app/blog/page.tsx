import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import BlogPage from "@/components/pages/BlogPage";
import { getBlogPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Market Insights",
  description: "AI-curated corporate updates and market commentary from Vishwas Fincap — the intelligence behind your Portfolio Pulse.",
};

export default async function Page() {
  const posts = await getBlogPosts(18);
  return (
    <SiteShell>
      <BlogPage posts={posts} />
    </SiteShell>
  );
}
