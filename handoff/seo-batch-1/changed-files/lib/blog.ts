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
export type ArchivePost = BlogPost & { month: string; iso: string; slug: string };

/** "Scoobee Day Garments (India) Ltd" → "scoobee-day-garments-india-ltd" */
function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 70)
    .replace(/-+$/g, "");
}

/** Length of the blog_id prefix carried at the end of a slug. 10 hex chars
 *  = 1 in ~10^12 collision odds across the archive, and short enough to read. */
const ID_PREFIX = 10;

/** Readable, stable permalink: company + announcement type + id prefix.
 *  e.g. "india-finsec-ltd-agm-1baf149691". The id prefix is what resolves it,
 *  so a later change to the company name or tag never breaks old links. */
function makeSlug(heading: string, tag: string, id: string): string {
  const idPart = id.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, ID_PREFIX);
  return [slugify(heading), slugify(tag), idPart].filter(Boolean).join("-");
}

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
        const id = String(b.blog_id ?? i);
        const heading = String(b.heading ?? "Market update");
        const tag = deriveTag(summary);
        return {
          id,
          tag,
          date: iso ? displayDate(iso) : "",
          month: iso.slice(0, 7),
          iso,
          heading,
          summary,
          url: b.posturl ? String(b.posturl) : undefined,
          thumbnail: b.thumbnail ? String(b.thumbnail) : undefined,
          slug: makeSlug(heading, tag, id),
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

/* ───────────────────────── On-site article pages ─────────────────────────
 * Each post's body lives as a generated HTML file on S3. We fetch it server-side,
 * pull out only the article structure (headline, hero, h2 sections, paragraphs,
 * bold runs) and render it as React text nodes — never as raw HTML — so nothing
 * from the source file can inject markup or script into vishwasfincap.com. */

/** The only host article bodies may come from (the URL arrives via the API). */
const ARTICLE_HOST = "vishwash-blog.s3.ap-south-1.amazonaws.com";

/** Every post in the archive (for the sitemap). [] when the feed is down. */
export async function getArchivePosts(): Promise<ArchivePost[]> {
  return fetchArchive();
}

/** Resolve a permalink slug. Matches on the trailing id prefix, so an old link
 *  still resolves if the company name or tag wording changes later. */
export async function findPostBySlug(slug: string): Promise<ArchivePost | null> {
  const idPart = slug.toLowerCase().split("-").pop() ?? "";
  if (idPart.length < 6) return null;
  const all = await fetchArchive();
  return all.find((p) => p.id.toLowerCase().replace(/[^a-z0-9]/g, "").startsWith(idPart)) ?? null;
}

/** Newest posts in the same category, excluding the current one. */
export async function getRelatedPosts(post: ArchivePost, limit = 3): Promise<BlogPost[]> {
  const all = await fetchArchive();
  const same = all.filter((p) => p.id !== post.id && p.tag === post.tag);
  const pool = same.length >= limit ? same : all.filter((p) => p.id !== post.id);
  return pool.slice(0, limit).map(({ iso: _i, month: _m, ...p }) => p);
}

/** A run of text; `b` = rendered bold. */
export type Segment = { t: string; b?: boolean };
export type ArticleSection = { heading?: string; blocks: { kind: "p" | "li"; segs: Segment[] }[] };
export type Article = {
  title: string;
  hero?: string;
  sections: ArticleSection[];
  /** Plain-text lead (first paragraph) — used for meta description + JSON-LD. */
  lead: string;
  /** Date shown on the source page (the announcement), ISO yyyy-mm-dd, if present. */
  announcedIso?: string;
  words: number;
};

const ENTITIES: Record<string, string> = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "’", lsquo: "‘",
  rdquo: "”", ldquo: "“", ndash: "–", mdash: "—", hellip: "…", rupee: "₹", bull: "•",
};
function decode(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) => {
    if (e[0] === "#") {
      const n = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      return Number.isFinite(n) && n > 0 && n < 0x110000 ? String.fromCodePoint(n) : "";
    }
    return ENTITIES[e.toLowerCase()] ?? m;
  });
}
const stripTags = (s: string) => decode(s.replace(/<[^>]*>/g, "")).replace(/\s+/g, " ");

/** Inner HTML of a <p>/<li> → text segments, keeping only bold runs. */
function toSegments(inner: string): Segment[] {
  const out: Segment[] = [];
  const re = /<(b|strong)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(inner))) {
    if (m.index > last) out.push({ t: stripTags(inner.slice(last, m.index)) });
    out.push({ t: stripTags(m[2]), b: true });
    last = re.lastIndex;
  }
  if (last < inner.length) out.push({ t: stripTags(inner.slice(last)) });
  const segs = out.filter((s) => s.t.length);
  if (segs.length) {
    segs[0].t = segs[0].t.replace(/^\s+/, "");
    segs[segs.length - 1].t = segs[segs.length - 1].t.replace(/\s+$/, "");
  }
  return segs.filter((s) => s.t.length);
}

/** "03/09/2026 16:45:24" → "2026-09-03" */
function ddmmyyyyToIso(s: string): string | undefined {
  const m = s.match(/(\d{2})\/(\d{2})\/(\d{4})/);
  return m ? `${m[3]}-${m[2]}-${m[1]}` : undefined;
}

/** Fetch + parse one article body. Cached a day (posts don't change).
 *  Returns null on any failure — the page then falls back to the feed summary. */
export async function fetchArticle(sourceUrl?: string): Promise<Article | null> {
  if (!sourceUrl) return null;
  try {
    const u = new URL(sourceUrl);
    if (u.protocol !== "https:" || u.hostname !== ARTICLE_HOST) return null;
    const ctrl = new AbortController();
    const timer = setTimeout(() => ctrl.abort(), 10000);
    const res = await fetch(u.toString(), { signal: ctrl.signal, next: { revalidate: 86400 } });
    clearTimeout(timer);
    if (!res.ok) return null;
    const html = await res.text();

    const title = stripTags(html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? "").trim();
    const heroTag = html.match(/<img[^>]*class=["'][^"']*hero-img[^"']*["'][^>]*>/i)?.[0] ?? "";
    const heroSrc = heroTag.match(/src=["']([^"']+)["']/i)?.[1];
    const hero = heroSrc && heroSrc.startsWith(`https://${ARTICLE_HOST}/`) ? heroSrc : undefined;
    const announcedIso = ddmmyyyyToIso(html.match(/📅\s*([^<]+)/)?.[1] ?? "");

    const start = html.search(/class=["']content["']/i);
    if (start < 0 || !title) return null;
    let body = html.slice(start);
    const end = body.search(/<footer\b|<\/body>/i);
    if (end > 0) body = body.slice(0, end);

    const sections: ArticleSection[] = [];
    const re = /<(h2|h3|p|li)\b[^>]*>([\s\S]*?)<\/\1>/gi;
    let m: RegExpExecArray | null;
    while ((m = re.exec(body))) {
      const tag = m[1].toLowerCase();
      if (tag === "h2" || tag === "h3") {
        const heading = stripTags(m[2]).trim();
        if (heading) sections.push({ heading, blocks: [] });
        continue;
      }
      const segs = toSegments(m[2]);
      if (!segs.length) continue;
      if (!sections.length) sections.push({ blocks: [] });
      sections[sections.length - 1].blocks.push({ kind: tag as "p" | "li", segs });
    }
    const filled = sections.filter((s) => s.blocks.length);
    if (!filled.length) return null;

    const firstText = filled[0].blocks[0].segs.map((s) => s.t).join("");
    const words = filled.reduce((n, s) => n + s.blocks.reduce((k, b) => k + b.segs.map((x) => x.t).join("").split(/\s+/).length, 0), 0);
    return { title, hero, sections: filled, lead: firstText, announcedIso, words };
  } catch {
    return null;
  }
}

/** Trim to a meta-description length on a word boundary. */
export function clip(text: string, max = 155): string {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  return t.slice(0, max - 1).replace(/\s+\S*$/, "") + "…";
}
