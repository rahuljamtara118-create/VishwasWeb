import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { JsonLd, breadcrumbLd } from "@/lib/seo";
import BlogPage from "@/components/pages/BlogPage";
import { getBlogIndex } from "@/lib/blog";

export const metadata: Metadata = {
  alternates: { canonical: "/blog" },
  title: "Stock Market Updates & BSE Announcements",
  description: "Plain-English summaries of BSE corporate announcements — dividends, AGMs, results, order wins and acquisitions. Search any company by name or month.",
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
    <>
      <JsonLd data={breadcrumbLd("Market Insights", "/blog")} />
      <SiteShell>
      <BlogPage
        posts={index.posts}
        facets={{ total: index.total, archiveTotal: index.archiveTotal, tags: index.tags, months: index.months }}
      />
    </SiteShell>
    </>
  );
}
