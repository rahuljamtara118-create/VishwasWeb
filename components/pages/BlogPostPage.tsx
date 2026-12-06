"use client";
/**
 * One Market Insights article, on vishwasfincap.com (not the raw S3 page):
 * site chrome, a real byline + dates, share buttons that share THIS url,
 * a compliance disclaimer, an account CTA and related posts.
 * The body arrives pre-parsed as plain text segments (lib/blog.ts fetchArticle),
 * so it renders as React text — no raw HTML from the source is ever injected.
 */
import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Link2, Check } from "lucide-react";
import { usePalette } from "@/lib/palette";
import type { BlogPost } from "@/lib/blog-types";
import type { Article, Segment } from "@/lib/blog";
import BlogCard from "@/components/BlogCard";
import { ONBOARDING_URL, REG } from "@/lib/content";

export type BlogPostView = {
  company: string;
  tag: string;
  publishedLabel: string;
  publishedIso: string;
  announcedLabel?: string;
  canonicalUrl: string;
  sourceUrl?: string;
  thumbnail?: string;
  feedSummary: string;
};

export default function BlogPostPage({ view, article, related }: { view: BlogPostView; article: Article | null; related: BlogPost[] }) {
  const p = usePalette();
  const title = article?.title || `${view.company}: ${view.feedSummary}`;
  const hero = article?.hero || view.thumbnail;
  const minutes = article ? Math.max(1, Math.round(article.words / 220)) : 1;

  return (
    <article style={{ maxWidth: 820, margin: "0 auto", padding: "40px clamp(16px, 4vw, 32px) 80px" }}>
      {/* breadcrumb — mirrors the BreadcrumbList JSON-LD */}
      <nav aria-label="Breadcrumb" style={{ fontSize: 13, color: p.inkSoft, marginBottom: 22, display: "flex", flexWrap: "wrap", gap: 6 }}>
        <Link href="/" style={{ color: p.inkSoft, textDecoration: "none" }}>Home</Link><span aria-hidden>›</span>
        <Link href="/blog" style={{ color: p.inkSoft, textDecoration: "none" }}>Market Insights</Link><span aria-hidden>›</span>
        <span style={{ color: p.ink }}>{view.company}</span>
      </nav>

      <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", marginBottom: 14 }}>
        <span style={{ fontSize: 12, fontWeight: 700, color: p.accent, background: p.accentSoft, padding: "4px 10px", borderRadius: 7 }}>{view.tag}</span>
        <span style={{ fontSize: 13, color: p.inkSoft }}>{view.company}</span>
      </div>

      <h1 className="sg" style={{ fontSize: "clamp(28px, 6vw, 42px)", fontWeight: 700, letterSpacing: "-1.2px", lineHeight: 1.12, color: p.ink, marginBottom: 16 }}>{title}</h1>

      {/* byline — named publisher + visible dates (what search & AI answers look for) */}
      <div style={{ fontSize: 13.5, color: p.inkSoft, lineHeight: 1.6, marginBottom: 20 }}>
        By <b style={{ color: p.ink, fontWeight: 600 }}>Vishwas Fincap Research Desk</b> · Published <time dateTime={view.publishedIso}>{view.publishedLabel}</time>
        {view.announcedLabel && <> · Filing dated {view.announcedLabel}</>} · {minutes} min read
      </div>

      <ShareRow url={view.canonicalUrl} title={title} />

      {hero && (
        <div style={{ margin: "26px 0 30px", borderRadius: 18, overflow: "hidden", background: "linear-gradient(135deg,#00258E,#2E6BFF)", aspectRatio: "16 / 9" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={hero} alt={`${view.company} — ${title}`} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            onError={(e) => { e.currentTarget.style.display = "none"; }} />
        </div>
      )}

      {/* body */}
      <div style={{ fontSize: 17, lineHeight: 1.75, color: p.ink }}>
        {article ? (
          article.sections.map((s, i) => (
            <section key={i} style={{ marginBottom: 26 }}>
              {s.heading && <h2 className="sg" style={{ fontSize: 23, fontWeight: 700, color: p.ink, letterSpacing: "-.4px", margin: "8px 0 12px" }}>{s.heading}</h2>}
              {s.blocks.some((b) => b.kind === "li") ? (
                <ul style={{ paddingLeft: 22, display: "grid", gap: 8 }}>
                  {s.blocks.map((b, j) => b.kind === "li" ? <li key={j}><Segs segs={b.segs} /></li> : <p key={j}><Segs segs={b.segs} /></p>)}
                </ul>
              ) : (
                s.blocks.map((b, j) => <p key={j} style={{ marginBottom: 14 }}><Segs segs={b.segs} /></p>)
              )}
            </section>
          ))
        ) : (
          <p style={{ marginBottom: 14 }}>
            {view.company} has published a corporate announcement: <b>{view.feedSummary}</b>.
            {view.sourceUrl && <> <a href={view.sourceUrl} target="_blank" rel="noopener noreferrer" style={{ color: p.accent }}>Read the full summary</a>.</>}
          </p>
        )}
      </div>

      {/* disclaimer — informational content from a SEBI-registered intermediary */}
      <aside style={{ marginTop: 10, padding: "16px 18px", borderRadius: 14, background: p.bandBg, border: `1px solid ${p.hair}`, fontSize: 12.5, lineHeight: 1.65, color: p.inkSoft }}>
        <b style={{ color: p.ink }}>About this update.</b> This is an AI-assisted summary of a corporate announcement filed by {view.company} on the stock exchange. It is for information only and is not investment advice or a recommendation to buy, sell or hold any security. Please read the company&apos;s original filing before acting. Investments in securities are subject to market risks. Vishwas Fincap Services Pvt. Ltd. — SEBI Reg. No. {REG.sebi}.
      </aside>

      {/* CTA */}
      <div style={{ marginTop: 30, padding: "28px clamp(20px, 4vw, 32px)", borderRadius: 20, background: p.ctaBg, color: "#fff" }}>
        <div className="sg" style={{ fontSize: 22, fontWeight: 700, lineHeight: 1.25, marginBottom: 8 }}>Hold {view.company}? Get updates like this automatically.</div>
        <p style={{ fontSize: 15, color: "rgba(255,255,255,.78)", lineHeight: 1.6, marginBottom: 18 }}>
          Vishwas account holders get a plain-English brief whenever a company they own files a dividend, result, AGM notice or order win — plus a dedicated account manager to call.
        </p>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <a href={ONBOARDING_URL} target="_blank" rel="noopener noreferrer" style={{ background: "#FAB804", color: "#001D47", fontWeight: 700, fontSize: 14.5, padding: "12px 22px", borderRadius: 100, textDecoration: "none" }}>Open a free account</a>
          <Link href="/blog" style={{ border: "1.5px solid rgba(255,255,255,.4)", color: "#fff", fontWeight: 600, fontSize: 14.5, padding: "11px 20px", borderRadius: 100, textDecoration: "none" }}>More market insights</Link>
        </div>
      </div>

      {/* related */}
      {related.length > 0 && (
        <section style={{ marginTop: 50 }}>
          <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", gap: 12, marginBottom: 18 }}>
            <h2 className="sg" style={{ fontSize: 22, fontWeight: 700, color: p.ink }}>More {view.tag} updates</h2>
            <Link href="/blog" style={{ display: "inline-flex", alignItems: "center", gap: 6, color: p.accent, fontWeight: 600, fontSize: 14, textDecoration: "none" }}>
              All insights <ArrowRight size={15} />
            </Link>
          </div>
          <div className="vf-3col" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }}>
            {related.map((r) => <BlogCard key={r.id} post={r} />)}
          </div>
        </section>
      )}
    </article>
  );
}

function Segs({ segs }: { segs: Segment[] }) {
  return <>{segs.map((s, i) => (s.b ? <b key={i}>{s.t}</b> : <span key={i}>{s.t}</span>))}</>;
}

/** Share buttons that share the on-site URL (so X/LinkedIn show our preview card). */
function ShareRow({ url, title }: { url: string; title: string }) {
  const p = usePalette();
  const [copied, setCopied] = useState(false);
  const enc = encodeURIComponent;
  const links = [
    { label: "Post on X", href: `https://twitter.com/intent/tweet?text=${enc(title)}&url=${enc(url)}` },
    { label: "WhatsApp", href: `https://wa.me/?text=${enc(`${title} ${url}`)}` },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}` },
  ];
  const btn: React.CSSProperties = {
    display: "inline-flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 600, fontFamily: "inherit",
    padding: "8px 14px", borderRadius: 100, border: `1.5px solid ${p.hairStrong}`, background: "transparent",
    color: p.ink, textDecoration: "none", cursor: "pointer",
  };
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }} aria-label="Share this update">
      {links.map((l) => (
        <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer" style={btn}>{l.label}</a>
      ))}
      <button type="button" style={btn} onClick={async () => {
        try { await navigator.clipboard.writeText(url); setCopied(true); setTimeout(() => setCopied(false), 1800); } catch { /* clipboard blocked */ }
      }}>
        {copied ? <Check size={14} /> : <Link2 size={14} />} {copied ? "Copied" : "Copy link"}
      </button>
    </div>
  );
}
