// Simple in-memory fixed-window rate limiter (per IP + form).
// NOTE: in-memory resets per server instance — fine for a single node / dev.
// For multi-instance production, back this with Redis/Upstash.

type Entry = { count: number; reset: number };
const buckets = new Map<string, Entry>();

export function rateLimit(key: string, limit = 5, windowMs = 60_000) {
  const now = Date.now();
  const e = buckets.get(key);
  if (!e || now > e.reset) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return { ok: true, retryAfter: 0 };
  }
  if (e.count >= limit) return { ok: false, retryAfter: Math.ceil((e.reset - now) / 1000) };
  e.count++;
  return { ok: true, retryAfter: 0 };
}
