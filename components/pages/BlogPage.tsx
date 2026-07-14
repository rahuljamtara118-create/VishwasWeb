"use client";
import PageHero from "@/components/inner/PageHero";
import type { BlogPost } from "@/lib/blog-types";
import { useLivePosts } from "@/lib/use-live-posts";
import BlogCard from "@/components/BlogCard";

export default function BlogPage({ posts }: { posts: BlogPost[] }) {
  const livePosts = useLivePosts(posts, 18);
  return (
    <>
      <PageHero
        breadcrumb="Home › Market Insights"
        title="Market insights & corporate updates"
        subtitle="AI-curated company news and market commentary — the intelligence behind your Portfolio Pulse."
        size={42}
      />
      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "70px clamp(16px, 4vw, 32px) 90px" }}>
        <div className="vf-3col" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 22 }}>
          {livePosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </>
  );
}
