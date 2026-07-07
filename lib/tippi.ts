import "server-only";

// ── Tippi lead-management integration ────────────────────────────────────
// Every website form (contact, callback, insurance, tax, Vishwas Advantage)
// flows through handleLead → here, which creates a ticket in Tippi.
//
// Config comes from env (never hard-code the token):
//   TIPPI_API_URL      — endpoint (defaults to the known URL)
//   TIPPI_API_TOKEN    — JWT bearer token (REQUIRED to activate; without it,
//                        this is a no-op so the site still builds/runs)
//   TIPPI_CATEGORY_ID  — ticketCategory.id for the Vishwas lead queue
//   TIPPI_AUTH_SCHEME  — header scheme, default "" (Tippi wants the RAW JWT in
//                        Authorization, no "Bearer" prefix); set "Bearer" to prefix
//   TIPPI_AUTH_HEADER  — header name, default "Authorization"
const API_URL = process.env.TIPPI_API_URL || "https://tippi.linuxmantra.com/api/tickets";
const TOKEN = process.env.TIPPI_API_TOKEN;
const CATEGORY_ID = process.env.TIPPI_CATEGORY_ID || "6a4d018ebb823914372ff051";
const AUTH_SCHEME = process.env.TIPPI_AUTH_SCHEME ?? "";
const AUTH_HEADER = process.env.TIPPI_AUTH_HEADER || "Authorization";

const configured = Boolean(TOKEN);

// Human label for the "Type of service requested" field, per form.
const KIND_LABEL: Record<string, string> = {
  callback: "Callback request",
  contact: "General enquiry",
  insurance: "Insurance",
  tax: "Tax & CA advisory",
  advantage: "Vishwas Advantage (active investor)",
};

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function splitName(full: string): { first: string; last: string } {
  const parts = full.trim().split(/\s+/).filter(Boolean);
  return { first: parts[0] || full, last: parts.slice(1).join(" ") };
}

/** Build the Tippi ticket payload from a validated, sanitized website lead. */
function buildTicket(kind: string, d: Record<string, unknown>) {
  const str = (k: string) => (typeof d[k] === "string" ? (d[k] as string) : "");
  const name = str("name");
  const { first, last } = splitName(name);
  const email = str("email");
  const mobile = str("mobile");
  const label = KIND_LABEL[kind] || kind;

  // The specific selection the user made, per form.
  const specific =
    kind === "callback" ? str("interest") :
    kind === "tax" ? str("service") :
    kind === "insurance" ? str("type") :
    kind === "contact" ? str("subject") :
    kind === "advantage" ? "Advantage plan" : "";
  const serviceType = specific ? `${label} — ${specific}` : label;

  // Free-text detail, per form.
  const detail =
    kind === "contact" ? str("query") :
    kind === "insurance" ? str("requirement") :
    kind === "advantage"
      ? `Approx. turnover: ${str("turnover")}. Segments: ${Array.isArray(d.segments) ? (d.segments as string[]).join(", ") : ""}`
      : "";

  const customFieldList: Record<string, string> = {
    firstname: first,
    lastname: last,
    emailaddress: email,
    phonenumber: mobile,
    "Type of service requested": serviceType,
    "Description of the issue or request": detail,
    SourceName: "WEB",
    Country: "India",
  };

  const rows = Object.entries({
    Name: name, Email: email, Mobile: mobile, Service: serviceType, Details: detail,
  }).filter(([, v]) => v).map(([k, v]) => `<p><b>${k}:</b> ${esc(String(v))}</p>`).join("");

  return {
    ticketSource: "_internal",
    ticketCategory: { id: CATEGORY_ID },
    ticketInfo: {
      ticketSummary: `New ${label} lead${name ? ` — ${name}` : ""}`,
      ticketDescription: rows || "<p>Website lead</p>",
      customFieldList,
      labels: [] as string[],
    },
    watch: [] as string[],
  };
}

/**
 * Create a Tippi ticket for a website lead. No-op (logs) when the token isn't
 * configured, so the site keeps working. Throws on HTTP error so the caller
 * can log it — but the caller treats delivery as non-blocking for the user.
 */
export async function sendLeadToTippi(kind: string, data: Record<string, unknown>): Promise<void> {
  if (!configured) {
    console.warn(`[tippi:${kind}] skipped — TIPPI_API_TOKEN not set`);
    return;
  }
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  headers[AUTH_HEADER] = AUTH_SCHEME ? `${AUTH_SCHEME} ${TOKEN}` : String(TOKEN);

  const res = await fetch(API_URL, {
    method: "POST",
    headers,
    body: JSON.stringify(buildTicket(kind, data)),
    // Don't let a slow CRM hang the request thread indefinitely.
    signal: AbortSignal.timeout(12_000),
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Tippi ${res.status}: ${text.slice(0, 200)}`);
  }
}
