"use client";
import { ArrowRight } from "lucide-react";
import { usePalette } from "@/lib/palette";
import { cardHover } from "@/components/ui";
import PageHero from "@/components/inner/PageHero";
import type { BlogPost } from "@/lib/blog-types";
import { useLivePosts } from "@/lib/use-live-posts";

export default function BlogPage({ posts }: { posts: BlogPost[] }) {
  const p = usePalette();
  const livePosts = useLivePosts(posts, 18);
  return (
    <>
      <PageHero
        breadcrumb="Home › Market Insights"
        title="Market insights & corporate updates"
        subtitle="AI-curated company news and market commentary — the intelligence behind your Portfolio Pulse."
        size={42}
      />
      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "70px 32px 90px" }}>
        <div className="vf-3col" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 22 }}>
          {livePosts.map((post) => (
            <article key={post.id} {...cardHover(p)} style={{ background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 18, overflow: "hidden", transition: "transform .2s,box-shadow .2s", display: "flex", flexDirection: "column" }}>
              <div style={{ height: 7, background: "linear-gradient(90deg,#00258E,#2E6BFF)" }} />
              <div style={{ padding: 24, display: "flex", flexDirection: "column", flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                  <span style={{ fontSize: 11.5, fontWeight: 700, color: p.accent, background: p.accentSoft, padding: "3px 9px", borderRadius: 7 }}>{post.tag}</span>
                  {post.date && <span style={{ fontSize: 12.5, color: p.inkSoft }}>{post.date}</span>}
                </div>
                <h3 className="sg" style={{ fontSize: 18, fontWeight: 700, color: p.ink, marginBottom: 8, lineHeight: 1.3 }}>{post.heading}</h3>
                <p style={{ fontSize: 14, color: p.inkSoft, lineHeight: 1.6, flex: 1 }}>{post.summary}</p>
                <a href={post.url ?? "#"} {...(post.url ? { target: "_blank", rel: "noopener noreferrer" } : {})} style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 16, color: p.accent, fontWeight: 600, fontSize: 14, textDecoration: "none" }}>Read more <ArrowRight size={15} strokeWidth={2.2} /></a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
