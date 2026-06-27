import "server-only";
import type { BlogPost } from "./blog-types";

// Live source (optional). Set both in .env.local to pull real posts.
const BASE = process.env.BLOG_API_URL;   // e.g. https://api.vishwasfincap.com/get_blogs
const AUTH = process.env.BLOG_API_AUTH;  // e.g. "Basic ...."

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

function last30Days(): string {
  const to = new Date();
  const from = new Date();
  from.setDate(from.getDate() - 30);
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  return `from_date=${fmt(from)}&to_date=${fmt(to)}`;
}

/** Live fetch (server-side only). Cached 10 min, 12s timeout, seed fallback. Never throws. */
export async function fetchLivePosts(limit = 6): Promise<BlogPost[]> {
  if (!BASE || !AUTH) return SEED.slice(0, limit);
  try {
    const url = BASE.includes("?") ? BASE : `${BASE}?${last30Days()}`;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 12000);
    const res = await fetch(url, {
      headers: { Authorization: AUTH, "Content-Type": "application/json" },
      signal: ctrl.signal,
      next: { revalidate: 600 },
    });
    clearTimeout(timer);
    if (!res.ok) return SEED.slice(0, limit);
    const data = (await res.json()) as { blogs?: Record<string, unknown>[] };
    const blogs = Array.isArray(data?.blogs) ? data.blogs : [];
    const mapped: BlogPost[] = blogs.slice(0, limit).map((b, i) => ({
      id: String(b.blog_id ?? i),
      tag: "Update",
      date: typeof b.postdate === "string" ? b.postdate.slice(0, 10) : "",
      heading: String(b.heading ?? "Market update"),
      summary: String(b.summary ?? ""),
      url: b.posturl ? String(b.posturl) : undefined,
      thumbnail: b.thumbnail ? String(b.thumbnail) : undefined,
    }));
    return mapped.length ? mapped : SEED.slice(0, limit);
  } catch {
    return SEED.slice(0, limit);
  }
}
