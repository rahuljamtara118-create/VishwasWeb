import "server-only";
import type { BlogPost } from "./blog-types";

// Live source (optional). Set both in .env.local to pull real posts.
const BASE = process.env.BLOG_API_URL;   // e.g. https://api.vishwasfincap.com/get_blogs
const AUTH = process.env.BLOG_API_AUTH;  // e.g. "Basic ...."

// The feed archive starts Feb 2026; a wide window future-proofs the fetch.
const ARCHIVE_FROM = "2018-01-01";

const SEED: BlogPost[] = [
  { id: "s1", tag: "Earnings", date: "Jun 2026", heading: "Q1 results season: what to watch in your holdings", summary: "The companies reporting this fortnight, the numbers that matter, and what each could mean for your portfolio." },
  { id: "s2", tag: "Dividend", date: "Jun 2026", heading: "Dividend declarations you shouldn't miss", summary: "A round-up of interim and final dividends announced this week across large- and mid-caps." },
  { id: "s3", tag: "Markets", date: "Jun 2026", heading: "Nifty near record highs — where the money is rotating", summary: "Sector leadership is shifting. Here's how the rotation is playing out and what it signals for the months ahead." },
  { id: "s4", tag: "Policy", date: "Jun 2026", heading: "RBI policy review: the rate call and its market impact", summary: "What the latest monetary policy means for rate-sensitive sectors and your debt allocation." },
  { id: "s5", tag: "IPO", date: "Jun 2026", heading: "The mainboard IPO pipeline this quarter", summary: "Upcoming issues, key dates, and how to apply through your Vishwas account." },
  { id: "s6", tag: "Tax", date: "Jun 2026", heading: "ITR season: your capital-gains checklist", summary: "Everything to keep ready before you file — and how a capital-gains-aware approach saves tax." },
];

/** Instant seed for first paint (SSR). Live posts swap in client-side via /api/blog. */
export function getSeedPosts(limit = 6): BlogPost[] {
  return SEED.slice(0, limit);
}

/* The upstream `summary` is really the ANNOUNCEMENT TYPE ("AGM", "Acquisition",
 * "Award of Order / Receipt of Order"…). Clean it into a short display tag —
 * these become the category filters on /blog. */
function deriveTag(raw: string): string {
  const s = raw.trim().toLowerCase();
  if (!s) return "Update";
  if (s.includes("award of order") || s.includes("receipt of order")) return "Order Wins";
  if (s.includes("agm")) return "AGM";
  if (s.includes("egm")) return "EGM";
  if (s.includes("acquisition")) return "Acquisition";
  if (s.includes("open offer")) return "Open Offer";
  if (s.includes("dividend")) return "Dividend";
  if (s.includes("result")) return "Results";
  if (s.includes("buyback") || s.includes("buy back")) return "Buyback";
  if (s.includes("bonus")) return "Bonus";
  if (s.includes("split")) return "Stock Split";
  if (s.includes("merger") || s.includes("amalgamation")) return "Merger";
  if (s.includes("rights issue")) return "Rights Issue";
  if (s.includes("preferential")) return "Preferential Issue";
  if (s.includes("board meeting")) return "Board Meeting";
  const t = raw.trim().replace(/\s+/g, " ");
  return t.length > 24 ? t.slice(0, 22) + "…" : t;
}

const MONTH_NAMES = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2026-07-13" → "13 Jul 2026" */
function displayDate(iso: string): string {
  const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!m) return iso;
  return `${Number(m[3])} ${MONTH_NAMES[Number(m[2]) - 1]} ${m[1]}`;
}

/** "2026-07" → "Jul 2026" */
function monthLabel(key: string): string {
  const m = key.match(/^(\d{4})-(\d{2})/);
  if (!m) return key;
  return `${MONTH_NAMES[Number(m[2]) - 1]} ${m[1]}`;
}

type RawBlog = Record<string, unknown>;
type ArchivePost = BlogPost & { month: string; iso: string };

/** The FULL archive (every post the legacy API has), newest first.
 *  Cached 10 min via fetch revalidate; [] when unconfigured or down. */
async function fetchArchive(): Promise<ArchivePost[]> {
  if (!BASE || !AUTH) return [];
  try {
    const to = new Date().toISOString().slice(0, 10);
    const url = BASE.includes("?") ? BASE : `${BASE}?from_date=${ARCHIVE_FROM}&to_date=${to}`;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 15000);
    const res = await fetch(url, {
      headers: { Authorization: AUTH, "Content-Type": "application/json" },
      signal: ctrl.signal,
      next: { revalidate: 600 },
    });
    clearTimeout(timer);
    if (!res.ok) return [];
    const data = (await res.json()) as { blogs?: RawBlog[] };
    const blogs = Array.isArray(data?.blogs) ? data.blogs : [];
    return blogs
      .map((b, i): ArchivePost => {
        const iso = typeof b.postdate === "string" ? b.postdate.slice(0, 10) : "";
        const summary = String(b.summary ?? "");
        return {
          id: String(b.blog_id ?? i),
          tag: deriveTag(summary),
          date: iso ? displayDate(iso) : "",
          month: iso.slice(0, 7),
          iso,
          heading: String(b.heading ?? "Market update"),
          summary,
          url: b.posturl ? String(b.posturl) : undefined,
          thumbnail: b.thumbnail ? String(b.thumbnail) : undefined,
        };
      })
      .filter((p) => p.heading)
      .sort((a, b) => b.iso.localeCompare(a.iso));
  } catch {
    return [];
  }
}

export interface BlogIndex {
  posts: BlogPost[];
  /** posts matching the current filter */
  total: number;
  /** posts in the whole archive */
  archiveTotal: number;
  tags: { tag: string; count: number }[];
  months: { month: string; label: string; count: number }[];
}

export interface BlogQuery {
  limit?: number;
  offset?: number;
  /** free-text match on company/heading */
  q?: string;
  /** exact display tag, e.g. "Order Wins" */
  tag?: string;
  /** "2026-07" */
  month?: string;
}

/** One entry point for /blog and /api/blog: full archive → facets → filter → page. */
export async function getBlogIndex(query: BlogQuery = {}): Promise<BlogIndex> {
  const limit = Math.min(Math.max(query.limit ?? 24, 1), 48);
  const offset = Math.max(query.offset ?? 0, 0);
  const all = await fetchArchive();

  if (!all.length) {
    // Unconfigured/down: serve the seed so the page never looks broken.
    return {
      posts: SEED.slice(offset, offset + limit),
      total: SEED.length,
      archiveTotal: SEED.length,
      tags: [],
      months: [],
    };
  }

  // Facets always describe the WHOLE archive so the controls never vanish
  // while a filter is active.
  const tagCounts = new Map<string, number>();
  const monthCounts = new Map<string, number>();
  for (const p of all) {
    tagCounts.set(p.tag, (tagCounts.get(p.tag) ?? 0) + 1);
    if (p.month) monthCounts.set(p.month, (monthCounts.get(p.month) ?? 0) + 1);
  }
  const tags = [...tagCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([tag, count]) => ({ tag, count }));
  const months = [...monthCounts.entries()]
    .sort((a, b) => b[0].localeCompare(a[0]))
    .map(([month, count]) => ({ month, label: monthLabel(month), count }));

  const q = (query.q ?? "").trim().toLowerCase();
  const filtered = all.filter((p) =>
    (!q || p.heading.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q)) &&
    (!query.tag || p.tag === query.tag) &&
    (!query.month || p.month === query.month),
  );

  return {
    posts: filtered.slice(offset, offset + limit).map(({ iso: _i, month: _m, ...post }) => post),
    total: filtered.length,
    archiveTotal: all.length,
    tags,
    months,
  };
}

/** Newest N posts (homepage strip). Seed fallback keeps first paint instant. */
export async function fetchLivePosts(limit = 6): Promise<BlogPost[]> {
  const idx = await getBlogIndex({ limit });
  return idx.posts.length ? idx.posts : SEED.slice(0, limit);
}
