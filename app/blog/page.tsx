import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import BlogPage from "@/components/pages/BlogPage";
import { getSeedPosts } from "@/lib/blog";

export const metadata: Metadata = {
  alternates: { canonical: "/blog" },
  title: "Market Insights",
  description: "AI-curated corporate updates and market commentary from Vishwas Fincap — the intelligence behind your Portfolio Pulse.",
};

export default function Page() {
  // Instant seed; live feed swaps in client-side via /api/blog.
  return (
    <SiteShell>
      <BlogPage posts={getSeedPosts(18)} />
    </SiteShell>
  );
}
