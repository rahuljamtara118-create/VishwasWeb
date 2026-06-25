import { NextRequest, NextResponse } from "next/server";
import type { ZodType } from "zod";
import { rateLimit } from "./rate-limit";
import { sanitize } from "./validation";
import { sendLeadEmail } from "./email";

function clientIp(req: NextRequest): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
}

/**
 * Shared secure lead handler: rate-limit → content-type → JSON parse →
 * zod validation → honeypot → sanitize → (forward to CRM). Never logs full PII.
 */
export async function handleLead<T extends Record<string, unknown>>(
  req: NextRequest, schema: ZodType<T>, kind: string,
): Promise<NextResponse> {
  // 1. rate limit (5 / minute / IP / form)
  const rl = rateLimit(`${kind}:${clientIp(req)}`, 5, 60_000);
  if (!rl.ok) {
    return NextResponse.json({ ok: false, error: "Too many requests. Please try again shortly." },
      { status: 429, headers: { "Retry-After": String(rl.retryAfter) } });
  }
  // 2. content-type guard (blunts CSRF via simple form posts)
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ ok: false, error: "Unsupported media type" }, { status: 415 });
  }
  // 3. parse
  let body: unknown;
  try { body = await req.json(); } catch { return NextResponse.json({ ok: false, error: "Bad request" }, { status: 400 }); }
  // 4. validate (server-side, independent of the client)
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Validation failed", issues: parsed.error.flatten().fieldErrors }, { status: 400 });
  }
  const data = parsed.data as Record<string, unknown>;
  // 5. honeypot — bot filled the hidden field: pretend success, drop silently
  if (typeof data.company === "string" && data.company.length > 0) {
    return NextResponse.json({ ok: true });
  }
  // 6. sanitize string fields
  const clean: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(data)) {
    if (k === "company") continue;
    clean[k] = typeof v === "string" ? sanitize(v) : v;
  }

  // 7. Deliver to the configured inbox over TLS. Graceful if SMTP isn't set
  //    (logs masked instead). Email failure never blocks the user's response.
  try {
    await sendLeadEmail(kind, clean);
  } catch (err) {
    console.error(`[lead:${kind}] email delivery failed`, err);
  }

  return NextResponse.json({ ok: true });
}
