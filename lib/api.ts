import { NextRequest, NextResponse } from "next/server";
import type { ZodType } from "zod";
import { rateLimit } from "./rate-limit";
import { sanitize, CONSENT_TEXT, FALLBACK_PHONE } from "./validation";
import type { Lead, LeadService } from "./lead-types";
import { deliverLead } from "./lead-delivery";
import { sendLeadEmails } from "./email";
import { sendLeadToTippi } from "./tippi";

function clientIp(req: NextRequest): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
}

/** Which Zoho Lead Source bucket each form feeds. The callback form carries an
 *  "interest" the visitor picked, so it routes on that instead of the page. */
function leadService(kind: string, data: Record<string, unknown>): LeadService {
  switch (kind) {
    case "insurance": return "insurance";
    case "tax": return "tax";
    case "advantage": return "broking"; // active-trader pricing plan
    case "callback": {
      const interest = String(data.interest ?? "").toLowerCase();
      if (interest.includes("insurance")) return "insurance";
      if (interest.includes("tax")) return "tax";
      if (interest.includes("invest") || interest.includes("sip")) return "wealth";
      if (interest.includes("everything")) return "general";
      return "broking"; // Broking band options: equity / F&O / commodity / demat
    }
    default: return "general"; // contact
  }
}

/** Normalise a validated, sanitised form payload into the canonical Lead.
 *  Fields Zoho Free cannot store go into `extras` — flattened into the Zoho
 *  Description for humans, preserved as structured JSON in the sink. */
function toLead(kind: string, data: Record<string, unknown>, req: NextRequest): Lead {
  const str = (k: string) => (typeof data[k] === "string" ? (data[k] as string) : "");
  const now = new Date().toISOString();

  const extras: NonNullable<Lead["extras"]> = {};
  let message: string | undefined;
  switch (kind) {
    case "contact":
      message = str("query") || undefined;
      extras.subject = str("subject");
      break;
    case "insurance":
      message = str("requirement") || undefined;
      extras.insuranceType = str("type");
      break;
    case "tax":
      extras.serviceRequested = str("service");
      break;
    case "callback":
      extras.interest = str("interest");
      break;
    case "advantage":
      extras.turnover = str("turnover");
      extras.segments = Array.isArray(data.segments) ? (data.segments as string[]) : [];
      extras.planInterest = str("plan_interest") || "advantage";
      break;
  }

  const digits = str("mobile");
  return {
    service: leadService(kind, data),
    name: str("name"),
    mobile: digits ? `+91 ${digits}` : "",
    email: str("email") || undefined,
    message,
    consent: data.consent === true,
    consentText: CONSENT_TEXT, // server-side constant — the exact wording shown on the form
    consentAt: now,
    extras,
    meta: {
      page: req.headers.get("referer") ?? undefined,
      userAgent: req.headers.get("user-agent") ?? undefined,
      submittedAt: now,
    },
  };
}

/**
 * Shared secure lead handler: rate-limit → content-type → JSON parse →
 * zod validation → honeypot → sanitize → durable delivery. Never logs full PII.
 *
 * INVARIANT: a lead is EITHER durably recorded in a store we own, OR the
 * visitor is told the truth and given a phone number. There is no third
 * outcome. Never `catch → log → return ok` around delivery.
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

  // 7. Durable delivery: archive to the sink we own FIRST, then fan out to
  //    Zoho CRM + notification emails (manager + client acknowledgement).
  //    If the archive fails, the visitor is told the truth and given a phone
  //    number — never a comforting lie. Email runs post-archive: it can fail
  //    (alert fires) but can never lose a lead.
  const lead = toLead(kind, clean, req);
  const result = await deliverLead(lead, sendLeadEmails);

  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: "capture_failed", fallbackPhone: FALLBACK_PHONE },
      { status: 503 },
    );
  }

  // 8. Tippi ticketing (the ops team's existing queue) — fan-out only. The
  //    lead is already archived + in Zoho, so a Tippi failure is an
  //    annoyance, not data loss.
  try {
    await sendLeadToTippi(kind, clean);
  } catch (err) {
    console.error(`[lead:${kind}] tippi delivery failed (lead IS archived)`, err);
  }

  return NextResponse.json({ ok: true });
}
