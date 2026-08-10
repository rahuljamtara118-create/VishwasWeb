"use client";
/**
 * Market Insights — the full, navigable archive (985+ posts and growing).
 *
 * Reader hooks, in order of appearance:
 *   1. Featured strip — the newest story big, the next two beside it.
 *   2. Search — find any company instantly.
 *   3. Category pills — the announcement types (Order Wins, AGM, Dividend…).
 *   4. Month archive — jump to any month since the feed began.
 *   5. Load more — 24 at a time with a "Showing X of Y" progress line.
 *
 * All filtering happens server-side in /api/blog (lib/blog.ts caches the
 * archive 10 min). The SSR payload carries the real first page + facets.
 */
import { useEffect, useRef, useState } from "react";
import { Search, X, ArrowRight } from "lucide-react";
import { usePalette } from "@/lib/palette";
import PageHero from "@/components/inner/PageHero";
import type { BlogPost } from "@/lib/blog-types";
import BlogCard from "@/components/BlogCard";

export type BlogFacets = {
  total: number;
  archiveTotal: number;
  tags: { tag: string; count: number }[];
  months: { month: string; label: string; count: number }[];
};

const PAGE = 24;

export default function BlogPage({ posts: initialPosts, facets }: { posts: BlogPost[]; facets: BlogFacets }) {
  const p = usePalette();
  const [posts, setPosts] = useState<BlogPost[]>(initialPosts);
  const [total, setTotal] = useState(facets.total);
  const [q, setQ] = useState("");
  const [tag, setTag] = useState("");
  const [month, setMonth] = useState("");
  const [busy, setBusy] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const debounce = useRef<ReturnType<typeof setTimeout> | null>(null);
  const first = useRef(true);
  const filtered = Boolean(q || tag || month);

  const buildUrl = (offset: number) => {
    const u = new URLSearchParams({ limit: String(PAGE) });
    if (offset) u.set("offset", String(offset));
    if (q.trim()) u.set("q", q.trim());
    if (tag) u.set("tag", tag);
    if (month) u.set("month", month);
    return `/api/blog?${u}`;
  };

  // Re-query when any filter changes (debounced for typing). The SSR payload
  // already IS the unfiltered first page, so skip the initial fetch.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    if (debounce.current) clearTimeout(debounce.current);
    debounce.current = setTimeout(async () => {
      setBusy(true);
      try {
        const res = await fetch(buildUrl(0));
        if (res.ok) {
          const d = await res.json();
          setPosts(d.posts ?? []);
          setTotal(d.total ?? 0);
        }
      } catch { /* keep whatever is on screen */ }
      setBusy(false);
    }, q ? 300 : 0);
    return () => { if (debounce.current) clearTimeout(debounce.current); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, tag, month]);

  const loadMore = async () => {
    setLoadingMore(true);
    try {
      const res = await fetch(buildUrl(posts.length));
      if (res.ok) {
        const d = await res.json();
        setPosts((cur) => [...cur, ...(d.posts ?? [])]);
        setTotal(d.total ?? total);
      }
    } catch { /* button stays; user can retry */ }
    setLoadingMore(false);
  };

  const clear = () => { setQ(""); setTag(""); setMonth(""); };

  const featured = !filtered ? posts.slice(0, 3) : [];
  const gridPosts = !filtered ? posts.slice(3) : posts;

  const pill = (active: boolean): React.CSSProperties => ({
    border: `1.5px solid ${active ? p.accent : p.hairStrong}`,
    background: active ? p.accentSoft : "transparent",
    color: active ? p.accent : p.inkSoft,
    fontSize: 13, fontWeight: 600, fontFamily: "inherit",
    padding: "7px 14px", borderRadius: 100, cursor: "pointer", whiteSpace: "nowrap",
  });

  return (
    <>
      <PageHero
        breadcrumb="Home › Market Insights"
        title="Market insights & corporate updates"
        subtitle={`${facets.archiveTotal.toLocaleString("en-IN")} AI-curated company updates — every announcement that moves your holdings, since day one.`}
        size={42}
      />

      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "54px clamp(16px, 4vw, 32px) 90px" }}>

        {/* ── 1. Featured: newest story leads ── */}
        {featured.length === 3 && (
          <div className="vf-2col" style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 22, marginBottom: 44 }}>
            <FeatureCard post={featured[0]} big />
            <div style={{ display: "grid", gap: 22 }}>
              <FeatureCard post={featured[1]} />
              <FeatureCard post={featured[2]} />
            </div>
          </div>
        )}

        {/* ── 2–4. Controls: search, month archive, categories ── */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12, alignItems: "center", marginBottom: 14 }}>
          <div style={{ position: "relative", flex: "1 1 260px", maxWidth: 420 }}>
            <Search size={16} color={p.inkSoft} style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
            <input
              value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search a company… e.g. Tata, HFCL"
              aria-label="Search insights"
              style={{ width: "100%", padding: "12px 38px 12px 40px", borderRadius: 100, border: `1.5px solid ${p.hairStrong}`, background: p.cardBg, color: p.ink, fontSize: 14, fontFamily: "inherit", outline: "none" }}
            />
            {q && (
              <button onClick={() => setQ("")} aria-label="Clear search"
                style={{ position: "absolute", right: 10, top: "50%", transform: "translateY(-50%)", border: "none", background: "transparent", color: p.inkSoft, cursor: "pointer", display: "flex", padding: 4 }}>
                <X size={15} />
              </button>
            )}
          </div>

          {facets.months.length > 0 && (
            <select value={month} onChange={(e) => setMonth(e.target.value)} aria-label="Browse by month"
              style={{ padding: "11px 14px", borderRadius: 100, border: `1.5px solid ${month ? p.accent : p.hairStrong}`, background: p.cardBg, color: month ? p.accent : p.inkSoft, fontSize: 13.5, fontWeight: 600, fontFamily: "inherit", cursor: "pointer" }}>
              <option value="">All months</option>
              {facets.months.map((m) => (
                <option key={m.month} value={m.month}>{m.label} ({m.count})</option>
              ))}
            </select>
          )}
        </div>

        {facets.tags.length > 0 && (
          <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 26 }}>
            <button style={pill(!tag)} onClick={() => setTag("")}>All</button>
            {facets.tags.map((t) => (
              <button key={t.tag} style={pill(tag === t.tag)} onClick={() => setTag(tag === t.tag ? "" : t.tag)}>
                {t.tag} <span style={{ opacity: 0.65, fontWeight: 500 }}>{t.count}</span>
              </button>
            ))}
          </div>
        )}

        {/* result line */}
        <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 20, fontSize: 13.5, color: p.inkSoft }}>
          <span>
            Showing <b style={{ color: p.ink }}>{posts.length.toLocaleString("en-IN")}</b> of{" "}
            <b style={{ color: p.ink }}>{total.toLocaleString("en-IN")}</b>{filtered ? " matching" : ""} updates
          </span>
          {filtered && (
            <button onClick={clear} style={{ border: "none", background: "transparent", color: p.accent, fontSize: 13, fontWeight: 700, cursor: "pointer", fontFamily: "inherit", padding: 0 }}>
              Clear filters ×
            </button>
          )}
        </div>

        {/* ── grid ── */}
        <div className="vf-3col" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 22, opacity: busy ? 0.55 : 1, transition: "opacity .2s" }}>
          {gridPosts.map((post) => <BlogCard key={post.id} post={post} />)}
        </div>

        {/* empty state */}
        {!busy && posts.length === 0 && (
          <div style={{ textAlign: "center", padding: "70px 20px", color: p.inkSoft }}>
            <div className="sg" style={{ fontSize: 22, fontWeight: 700, color: p.ink, marginBottom: 8 }}>No updates match that</div>
            <p style={{ fontSize: 14.5, marginBottom: 18 }}>Try a different company name, or browse everything again.</p>
            <button onClick={clear} style={{ border: "none", background: p.accent, color: "#fff", borderRadius: 100, padding: "11px 22px", fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: "inherit" }}>
              Show all updates
            </button>
          </div>
        )}

        {/* ── 5. load more ── */}
        {posts.length < total && (
          <div style={{ textAlign: "center", marginTop: 40 }}>
            <button onClick={loadMore} disabled={loadingMore}
              style={{ border: `1.5px solid ${p.accent}`, background: "transparent", color: p.accent, borderRadius: 100, padding: "13px 30px", fontSize: 14.5, fontWeight: 700, cursor: loadingMore ? "wait" : "pointer", fontFamily: "inherit", opacity: loadingMore ? 0.6 : 1 }}>
              {loadingMore ? "Loading…" : `Load ${Math.min(PAGE, total - posts.length)} more`}
            </button>
            <div style={{ fontSize: 12.5, color: p.inkSoft, marginTop: 10 }}>
              {(total - posts.length).toLocaleString("en-IN")} more in the archive
            </div>
          </div>
        )}
      </section>
    </>
  );
}

/** Featured cards — the newest three get the top of the page. */
function FeatureCard({ post, big }: { post: BlogPost; big?: boolean }) {
  const p = usePalette();
  return (
    <a href={post.url ?? "#"} {...(post.url ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      style={{ display: "flex", flexDirection: big ? "column" : "row", textDecoration: "none", background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 20, overflow: "hidden", boxShadow: `0 14px 40px ${p.cardShadow}`, minHeight: big ? 380 : 0 }}>
      <div style={{ background: "linear-gradient(135deg,#00258E,#2E6BFF)", position: "relative", overflow: "hidden", flexShrink: 0, ...(big ? { height: 240 } : { width: "min(130px, 38%)" }) }}>
        {post.thumbnail && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.thumbnail} alt={post.heading} loading="lazy"
            onError={(e) => { e.currentTarget.style.display = "none"; }}
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", position: "absolute", inset: 0 }} />
        )}
        <span style={{ position: "absolute", top: 12, left: 12, fontSize: 11, fontWeight: 800, letterSpacing: ".4px", background: "#FAB804", color: "#001D47", padding: "4px 10px", borderRadius: 100 }}>
          {big ? "LATEST" : post.tag.toUpperCase()}
        </span>
      </div>
      <div style={{ padding: big ? "22px 26px 24px" : "16px 18px", display: "flex", flexDirection: "column", flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12.5, color: p.inkSoft, marginBottom: 6 }}>{post.tag} · {post.date}</div>
        <h3 className="sg" style={{ fontSize: big ? 26 : 16.5, fontWeight: 700, color: p.ink, lineHeight: 1.25, marginBottom: 6 }}>{post.heading}</h3>
        {big && <p style={{ fontSize: 14.5, color: p.inkSoft, lineHeight: 1.6 }}>{post.summary}</p>}
        <span style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: "auto", paddingTop: 8, color: p.accent, fontWeight: 600, fontSize: 13.5 }}>
          Read more <ArrowRight size={14} strokeWidth={2.2} />
        </span>
      </div>
    </a>
  );
}
