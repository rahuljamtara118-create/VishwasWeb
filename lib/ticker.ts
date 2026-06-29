import "server-only";
import { TICKER } from "./content";
import type { TickerItem } from "./ticker-types";

/** Display label → Yahoo Finance symbol. INR indices, the four most-traded large-caps, and USD/INR. */
const SYMBOLS: { sym: string; yahoo: string }[] = [
  { sym: "NIFTY 50", yahoo: "^NSEI" },
  { sym: "SENSEX", yahoo: "^BSESN" },
  { sym: "BANKNIFTY", yahoo: "^NSEBANK" },
  { sym: "RELIANCE", yahoo: "RELIANCE.NS" },
  { sym: "TCS", yahoo: "TCS.NS" },
  { sym: "HDFCBANK", yahoo: "HDFCBANK.NS" },
  { sym: "INFY", yahoo: "INFY.NS" },
  { sym: "USDINR", yahoo: "USDINR=X" },
];

/** Static fallback (matches the design). Shown instantly on first paint; live values swap in via /api/ticker. */
export function getSeedTicker(): TickerItem[] {
  return TICKER as TickerItem[];
}

function fmtPrice(n: number): string {
  return n.toLocaleString("en-IN", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

type ChartMeta = { regularMarketPrice?: number; chartPreviousClose?: number; previousClose?: number };

async function fetchOne(s: { sym: string; yahoo: string }, signal: AbortSignal): Promise<TickerItem | null> {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(s.yahoo)}?interval=1d&range=1d`;
  const res = await fetch(url, {
    headers: { "User-Agent": "Mozilla/5.0", Accept: "application/json" },
    signal,
    next: { revalidate: 60 },
  });
  if (!res.ok) return null;
  const data = (await res.json()) as { chart?: { result?: { meta?: ChartMeta }[] } };
  const meta = data?.chart?.result?.[0]?.meta;
  const price = meta?.regularMarketPrice;
  const prev = meta?.chartPreviousClose ?? meta?.previousClose;
  if (typeof price !== "number" || typeof prev !== "number" || !prev) return null;
  const chgPct = ((price - prev) / prev) * 100;
  return { sym: s.sym, price: fmtPrice(price), chg: Math.abs(chgPct).toFixed(2) + "%", up: chgPct >= 0 };
}

/** Live quotes (server-side only). Cached 60s, 8s timeout. Per-symbol seed fallback; never throws. */
export async function fetchLiveTicker(): Promise<TickerItem[]> {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 8000);
  try {
    const results = await Promise.all(SYMBOLS.map((s) => fetchOne(s, ctrl.signal).catch(() => null)));
    const seedBy = new Map(getSeedTicker().map((x) => [x.sym, x]));
    // Any symbol that failed keeps its seed value, so the ticker is never half-empty.
    const merged = SYMBOLS.map((s, i) => results[i] ?? seedBy.get(s.sym)).filter(Boolean) as TickerItem[];
    return merged.length ? merged : getSeedTicker();
  } catch {
    return getSeedTicker();
  } finally {
    clearTimeout(timer);
  }
}
