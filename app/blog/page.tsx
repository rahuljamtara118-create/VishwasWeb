import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import BlogPage from "@/components/pages/BlogPage";
import { getBlogIndex } from "@/lib/blog";

export const metadata: Metadata = {
  alternates: { canonical: "/blog" },
  title: "Market Insights",
  description: "The full archive of AI-curated corporate updates from Vishwas Fincap — searchable by company, category and month. The intelligence behind your Portfolio Pulse.",
};

// Archive fetch is cached 10 min (lib/blog.ts); re-render on that cadence.
export const revalidate = 600;
// The legacy archive API takes ~8-10s cold — give ISR regeneration headroom.
export const maxDuration = 30;

export default async function Page() {
  // SSR the REAL first page + facets: crawlers and first paint both get the
  // live archive, not seeds. Filters/pagination continue via /api/blog.
  const index = await getBlogIndex({ limit: 27 }); // 3 featured + 24 grid
  return (
    <SiteShell>
      <BlogPage
        posts={index.posts}
        facets={{ total: index.total, archiveTotal: index.archiveTotal, tags: index.tags, months: index.months }}
      />
    </SiteShell>
  );
}
