import "server-only";
import nodemailer from "nodemailer";
import { type Lead, describeExtras } from "./lead-types";
import { RESPONSE_PROMISE as SITE_RESPONSE_PROMISE } from "./content";

/**
 * Two emails per lead:
 *   1. MANAGER  — "a new lead just landed, here it is, go call them"
 *   2. CLIENT   — a plain acknowledgement so the person knows they were heard
 *
 * IMPORTANT — read before editing the copy:
 * This is a SEBI-registered broker and an IRDAI-registered insurance marketing firm.
 * The client-facing email must NOT contain:
 *   - any assured/expected/indicative return, or any performance promise  (SEBI)
 *   - any rebate, discount, gift or inducement to buy insurance           (Insurance Act, s.41)
 *   - any response-time promise the team cannot actually keep
 * Keep it boring. Boring is compliant.
 *
 * ARCHITECTURE NOTE: email is a NOTIFICATION channel, not the pipeline. It is called
 * only AFTER the lead is safely archived in the sink. If it throws, the lead is not
 * lost — an alert fires and someone works it from the Sheet. This distinction is the
 * entire lesson of the incident that produced this codebase.
 */

const SMTP_HOST = process.env.SMTP_HOST ?? "smtp.zoho.in";
const SMTP_PORT = Number(process.env.SMTP_PORT ?? 587);
const SMTP_USER = process.env.SMTP_USER; // e.g. noreply@vishwasonline.com
const SMTP_PASSWORD = process.env.SMTP_PASSWORD; // Zoho APP-SPECIFIC password

const MANAGER_EMAIL = process.env.LEAD_MANAGER_EMAIL ?? "nipunr1@gmail.com";
const MANAGER_NAME = process.env.LEAD_MANAGER_NAME ?? "Nipun Rana";
const FROM = process.env.LEAD_FROM_EMAIL ?? `Vishwas Fincap <${SMTP_USER}>`;

/** The callback promise — env-overridable, defaulting to the SAME constant the
 *  site copy renders (lib/content.ts). Code default and env must agree. */
export const RESPONSE_PROMISE = process.env.LEAD_RESPONSE_PROMISE ?? SITE_RESPONSE_PROMISE;

const CONTACT_PHONE = process.env.LEAD_CONTACT_PHONE ?? "+91 92121 87004";

function transport() {
  if (!SMTP_USER || !SMTP_PASSWORD) {
    throw new Error("SMTP not configured (SMTP_USER / SMTP_PASSWORD)");
  }
  return nodemailer.createTransport({
    host: SMTP_HOST,
    port: SMTP_PORT,
    secure: SMTP_PORT === 465, // 465 = implicit TLS; 587 = STARTTLS
    auth: { user: SMTP_USER, pass: SMTP_PASSWORD },
  });
}

const SERVICE_LABEL: Record<Lead["service"], string> = {
  broking: "Broking / Demat",
  insurance: "Insurance",
  tax: "Tax & ITR",
  wealth: "Wealth Advisory",
  general: "General enquiry",
};

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** 1. Manager notification — dense, scannable, actionable. Nobody reads a pretty one. */
function managerEmail(lead: Lead) {
  const subject = `New ${SERVICE_LABEL[lead.service]} lead — ${lead.name} (${lead.mobile})`;

  const rows: Array<[string, string]> = [
    ["Service", SERVICE_LABEL[lead.service]],
    ["Name", lead.name],
    ["Mobile", lead.mobile],
    ["Email", lead.email || "—"],
    ["City", lead.city || "—"],
    ["Consent", lead.consent ? `Yes — ${lead.consentAt}` : "NO — DO NOT CALL"],
    ["Page", lead.meta?.page || "—"],
  ];

  const html = `
    <div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;max-width:600px">
      <h2 style="margin:0 0 4px">New lead: ${esc(lead.name)}</h2>
      <p style="margin:0 0 16px;color:#555">Call ${esc(RESPONSE_PROMISE)}.</p>
      <table cellpadding="6" style="border-collapse:collapse;width:100%;font-size:14px">
        ${rows
          .map(
            ([k, v]) =>
              `<tr><td style="border:1px solid #e5e5e5;background:#fafafa;width:120px"><strong>${k}</strong></td><td style="border:1px solid #e5e5e5">${esc(v)}</td></tr>`,
          )
          .join("")}
      </table>
      <h3 style="margin:20px 0 6px;font-size:14px">Details</h3>
      <pre style="white-space:pre-wrap;background:#fafafa;border:1px solid #e5e5e5;padding:10px;font-size:13px;margin:0">${esc(describeExtras(lead))}</pre>
      <p style="margin:20px 0 0">
        <a href="tel:${esc(lead.mobile.replace(/\s/g, ""))}" style="background:#2563eb;color:#fff;padding:10px 18px;border-radius:6px;text-decoration:none;display:inline-block">Call now</a>
        &nbsp;
        <a href="https://wa.me/${esc(lead.mobile.replace(/[^0-9]/g, ""))}" style="padding:10px 18px;border:1px solid #ccc;border-radius:6px;text-decoration:none;color:#111;display:inline-block">WhatsApp</a>
      </p>
      <p style="color:#888;font-size:12px;margin-top:20px">
        Also recorded in the leads Sheet and in Zoho CRM. If it isn't in Zoho, work it from the Sheet.
      </p>
    </div>`;

  const text = [
    `New ${SERVICE_LABEL[lead.service]} lead`,
    ...rows.map(([k, v]) => `${k}: ${v}`),
    "",
    describeExtras(lead),
  ].join("\n");

  return { subject, html, text };
}

/**
 * 2. Client acknowledgement — deliberately plain.
 * No returns, no offers, no inducements, no urgency. It exists to tell a human being
 * that a human being received their message.
 */
function clientEmail(lead: Lead) {
  const subject = "We've received your enquiry — Vishwas Fincap";

  const insuranceNote =
    lead.service === "insurance"
      ? `<p style="color:#666;font-size:13px">Insurance is the subject matter of solicitation.</p>`
      : "";

  const html = `
    <div style="font-family:system-ui,-apple-system,Segoe UI,sans-serif;max-width:560px;line-height:1.6">
      <p>Dear ${esc(lead.name.split(" ")[0] || "Sir/Madam")},</p>

      <p>Thank you for reaching out to <strong>Vishwas Fincap</strong>. We have received your
      enquiry regarding <strong>${esc(SERVICE_LABEL[lead.service])}</strong>, and one of our
      advisors will call you ${esc(RESPONSE_PROMISE)}.</p>

      <p>If you'd rather reach us first, call <strong>${esc(CONTACT_PHONE)}</strong> —
      we're available Monday to Saturday, 9:30 AM to 6:30 PM.</p>

      <p>Warm regards,<br/>
      <strong>${esc(MANAGER_NAME)}</strong><br/>
      Vishwas Fincap Services Pvt. Ltd.</p>

      <hr style="border:none;border-top:1px solid #eee;margin:24px 0"/>
      ${insuranceNote}
      <p style="color:#888;font-size:12px">
        You are receiving this because you submitted an enquiry form on our website and
        consented to be contacted. Investments in securities market are subject to market risks;
        read all the related documents carefully before investing.
      </p>
    </div>`;

  const text = [
    `Dear ${lead.name.split(" ")[0] || "Sir/Madam"},`,
    "",
    `Thank you for reaching out to Vishwas Fincap. We have received your enquiry regarding ${SERVICE_LABEL[lead.service]}, and one of our advisors will call you ${RESPONSE_PROMISE}.`,
    "",
    `If you'd rather reach us first, call ${CONTACT_PHONE} (Mon–Sat, 9:30 AM – 6:30 PM).`,
    "",
    `Warm regards,`,
    `${MANAGER_NAME}`,
    `Vishwas Fincap Services Pvt. Ltd.`,
    "",
    "Investments in securities market are subject to market risks; read all the related documents carefully before investing.",
  ].join("\n");

  return { subject, html, text };
}

/**
 * Send both. Throws if the MANAGER email fails (that's the one that gets someone to call).
 * A failed CLIENT email is logged but not fatal — the lead is archived and the manager
 * has been told; the person will still get their call.
 */
export async function sendLeadEmails(lead: Lead): Promise<void> {
  const tx = transport();

  const m = managerEmail(lead);
  await tx.sendMail({
    from: FROM,
    to: MANAGER_EMAIL,
    replyTo: lead.email || undefined,
    subject: m.subject,
    html: m.html,
    text: m.text,
  });

  // Only acknowledge if they gave us an address AND consented.
  if (lead.email && lead.consent) {
    const c = clientEmail(lead);
    try {
      await tx.sendMail({
        from: FROM,
        to: lead.email,
        subject: c.subject,
        html: c.html,
        text: c.text,
      });
    } catch (err) {
      console.error("[email] client acknowledgement failed (manager WAS notified)", err);
    }
  }
}
