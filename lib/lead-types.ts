export type LeadService = "broking" | "insurance" | "tax" | "wealth" | "general";

/** Must exactly match the Lead Source picklist values already built in Zoho. */
export const ZOHO_LEAD_SOURCE: Record<LeadService, string> = {
  broking: "Website - Broking",
  insurance: "Website - Insurance",
  tax: "Website - Tax",
  wealth: "Website - Wealth",
  general: "Website - Broking",
};

export interface Lead {
  service: LeadService;
  name: string;
  mobile: string;
  email?: string;
  city?: string;
  message?: string;
  consent: boolean;
  consentText: string;
  consentAt: string;
  extras?: Record<string, string | string[] | number | undefined>;
  meta?: {
    page?: string;
    referrer?: string;
    userAgent?: string;
    submittedAt: string;
  };
}

/** Flatten `extras` into a human-readable block for Zoho's Description field. */
export function describeExtras(lead: Lead): string {
  const lines: string[] = [];
  if (lead.message?.trim()) lines.push(lead.message.trim(), "");

  const extras = lead.extras ?? {};
  for (const [key, value] of Object.entries(extras)) {
    if (value === undefined || value === "" || (Array.isArray(value) && value.length === 0)) continue;
    const label = key
      .replace(/([a-z])([A-Z])/g, "$1 $2")
      .replace(/[_-]/g, " ")
      .replace(/^\w/, (c) => c.toUpperCase());
    lines.push(`${label}: ${Array.isArray(value) ? value.join(", ") : value}`);
  }

  if (lead.city) lines.push(`City: ${lead.city}`);
  lines.push(`Consent: ${lead.consent ? "yes" : "NO"} @ ${lead.consentAt}`);
  if (lead.meta?.page) lines.push(`Page: ${lead.meta.page}`);

  return lines.join("\n").slice(0, 32000);
}

/** Zoho makes Last_Name AND Company mandatory, even for retail individuals. */
export function splitName(fullName: string): { first?: string; last: string } {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { last: "(no name given)" };
  if (parts.length === 1) return { last: parts[0] };
  return { first: parts.slice(0, -1).join(" "), last: parts[parts.length - 1] };
}
