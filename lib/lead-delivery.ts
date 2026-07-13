import "server-only";
import type { Lead } from "./lead-types";
import { archiveLead } from "./lead-sink";
import { createZohoLead } from "./zoho";
import { alert } from "./alert";

export type DeliveryResult =
  | { ok: true; archived: true; zohoId?: string; emailed: boolean }
  | { ok: false; reason: "sink_failed" };

type EmailSender = (lead: Lead) => Promise<void>;

export async function deliverLead(lead: Lead, sendEmail?: EmailSender): Promise<DeliveryResult> {
  // STEP 1 — Archive first, in a store we own. Load-bearing.
  try {
    await archiveLead(lead);
  } catch (err) {
    await alert(
      "🚨 LEAD LOST — sink write failed",
      [
        "A visitor submitted a form and we could not archive it.",
        "They are being shown a fallback phone number.",
        "",
        `Name: ${lead.name}`,
        `Mobile: ${lead.mobile}`,
        `Service: ${lead.service}`,
        `Error: ${err instanceof Error ? err.message : String(err)}`,
      ].join("\n"),
    );
    return { ok: false, reason: "sink_failed" };
  }

  // STEP 2 — Fan out. The lead is SAFE from here; failures below are annoyances,
  // not data loss, so we alert loudly but still tell the visitor the truth: a human
  // will call them.
  let zohoId: string | undefined;
  let emailed = false;

  const [zohoOutcome, emailOutcome] = await Promise.allSettled([
    createZohoLead(lead),
    sendEmail ? sendEmail(lead) : Promise.reject(new Error("email sender not wired")),
  ]);

  if (zohoOutcome.status === "fulfilled") {
    zohoId = zohoOutcome.value.id;
  } else {
    await alert(
      "⚠️ Zoho CRM insert failed (lead IS archived, not lost)",
      [
        `Name: ${lead.name} — ${lead.mobile}`,
        `Service: ${lead.service}`,
        `Error: ${zohoOutcome.reason instanceof Error ? zohoOutcome.reason.message : String(zohoOutcome.reason)}`,
        "",
        "Recover it from the leads Sheet and enter it manually.",
      ].join("\n"),
    );
  }

  if (emailOutcome.status === "fulfilled") {
    emailed = true;
  } else if (sendEmail) {
    await alert(
      "⚠️ Lead notification email failed (lead IS archived, not lost)",
      `Check the SMTP credential. ${
        emailOutcome.reason instanceof Error ? emailOutcome.reason.message : String(emailOutcome.reason)
      }`,
    );
  }

  return { ok: true, archived: true, zohoId, emailed };
}
