import "server-only";
import nodemailer, { type Transporter } from "nodemailer";

// SMTP config from env — set these in .env.local (never committed).
// Works with your existing Zoho SMTP or any provider (Resend/SES/Gmail-app-pw).
const HOST = process.env.SMTP_HOST;
const PORT = Number(process.env.SMTP_PORT || 587);
const USER = process.env.SMTP_USER;
const PASS = process.env.SMTP_PASSWORD;
const FROM = process.env.SMTP_FROM || USER;
const TO = process.env.LEAD_TO_EMAIL;

const configured = Boolean(HOST && USER && PASS && TO);

let transporter: Transporter | null = null;
function getTransport(): Transporter {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: HOST, port: PORT, secure: PORT === 465, auth: { user: USER, pass: PASS },
    });
  }
  return transporter;
}

const SUBJECTS: Record<string, string> = {
  callback: "New callback request",
  insurance: "New insurance quote request",
  tax: "New tax & CA enquiry",
  contact: "New contact enquiry",
  "account-register": "New account registration (mobile)",
  advantage: "New Vishwas Advantage enquiry (active investor)",
};

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * Deliver a validated, sanitized lead to the configured inbox.
 * If SMTP isn't configured, logs (masked) instead of throwing — so the
 * site keeps working in dev/preview without credentials.
 */
export async function sendLeadEmail(kind: string, data: Record<string, unknown>): Promise<void> {
  const subject = SUBJECTS[kind] ?? "New website lead";
  if (!configured) {
    console.log(`[lead:${kind}] (email not configured — set SMTP_* + LEAD_TO_EMAIL)`, {
      ...data, mobile: typeof data.mobile === "string" ? data.mobile.slice(0, 2) + "******" + data.mobile.slice(-2) : data.mobile,
    });
    return;
  }
  const rows = Object.entries(data)
    .map(([k, v]) => `<tr><td style="padding:6px 12px;font-weight:600;color:#0B1B3F;text-transform:capitalize">${escapeHtml(k)}</td><td style="padding:6px 12px;color:#0B1B3F">${escapeHtml(String(v ?? ""))}</td></tr>`)
    .join("");
  const html = `
    <div style="font-family:Inter,Arial,sans-serif">
      <h2 style="color:#00258E;margin:0 0 12px">${subject}</h2>
      <table style="border-collapse:collapse;border:1px solid #E7ECF4;border-radius:8px">${rows}</table>
      <p style="color:#5A6B8C;font-size:13px;margin-top:14px">Source: vishwasfincap.com · form: ${escapeHtml(kind)}</p>
    </div>`;

  await getTransport().sendMail({
    from: FROM,
    to: TO,
    replyTo: typeof data.email === "string" ? (data.email as string) : undefined,
    subject: `${subject} — Vishwas Fincap`,
    html,
  });
}
