"use client";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { usePalette } from "@/lib/palette";
import { cardHover } from "@/components/ui";
import { postHref, type BlogPost } from "@/lib/blog-types";

/** Internal article → same-tab Link; raw source / seed → plain anchor. */
export function PostLink({ post, style, children }: { post: BlogPost; style?: React.CSSProperties; children: React.ReactNode }) {
  const href = postHref(post);
  if (href?.startsWith("/")) return <Link href={href} style={style}>{children}</Link>;
  return (
    <a href={href ?? "#"} {...(href ? { target: "_blank", rel: "noopener noreferrer" } : {})} style={style}>{children}</a>
  );
}

export default function BlogCard({ post }: { post: BlogPost }) {
  const p = usePalette();
  return (
    <article {...cardHover(p)} style={{ background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 18, overflow: "hidden", transition: "transform .2s,box-shadow .2s", display: "flex", flexDirection: "column", position: "relative" }}>
      {/* thumbnail — gradient shows while loading or if the image is missing/broken */}
      <div style={{ height: 170, background: "linear-gradient(135deg,#00258E,#2E6BFF)", position: "relative", overflow: "hidden" }}>
        {post.thumbnail && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.thumbnail} alt={post.heading} loading="lazy"
            onError={(e) => { e.currentTarget.style.display = "none"; }}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
        )}
      </div>
      <div style={{ padding: 24, display: "flex", flexDirection: "column", flex: 1 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
          <span style={{ fontSize: 11.5, fontWeight: 700, color: p.accent, background: p.accentSoft, padding: "3px 9px", borderRadius: 7 }}>{post.tag}</span>
          {post.date && <span style={{ fontSize: 12.5, color: p.inkSoft }}>{post.date}</span>}
        </div>
        <h3 className="sg" style={{ fontSize: 18, fontWeight: 700, color: p.ink, marginBottom: 8, lineHeight: 1.3 }}>
          {/* the heading carries the link (crawlable anchor text = company name) */}
          <PostLink post={post} style={{ color: "inherit", textDecoration: "none" }}>{post.heading}</PostLink>
        </h3>
        <p style={{ fontSize: 14, color: p.inkSoft, lineHeight: 1.6, flex: 1 }}>{post.summary}</p>
        <PostLink post={post} style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 16, color: p.accent, fontWeight: 600, fontSize: 14, textDecoration: "none" }}>
          Read more <ArrowRight size={15} strokeWidth={2.2} />
        </PostLink>
      </div>
    </article>
  );
}
