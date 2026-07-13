import "server-only";
import { type Lead, ZOHO_LEAD_SOURCE, describeExtras, splitName } from "./lead-types";

const ACCOUNTS_HOST = process.env.ZOHO_ACCOUNTS_HOST ?? "https://accounts.zoho.in";
const API_HOST = process.env.ZOHO_API_HOST ?? "https://www.zohoapis.in";

let cachedToken: { value: string; expiresAt: number } | null = null;

export class ZohoError extends Error {
  constructor(message: string, readonly detail?: unknown) {
    super(message);
    this.name = "ZohoError";
  }
}

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new ZohoError(`Missing env var ${name}`);
  return value;
}

async function getAccessToken(): Promise<string> {
  if (cachedToken && Date.now() < cachedToken.expiresAt) return cachedToken.value;

  const params = new URLSearchParams({
    refresh_token: requireEnv("ZOHO_REFRESH_TOKEN"),
    client_id: requireEnv("ZOHO_CLIENT_ID"),
    client_secret: requireEnv("ZOHO_CLIENT_SECRET"),
    grant_type: "refresh_token",
  });

  const res = await fetch(`${ACCOUNTS_HOST}/oauth/v2/token?${params}`, {
    method: "POST",
    cache: "no-store",
    signal: AbortSignal.timeout(8000),
  });

  const body = (await res.json().catch(() => ({}))) as {
    access_token?: string;
    expires_in?: number;
    error?: string;
  };

  if (!res.ok || !body.access_token) {
    throw new ZohoError(`Token refresh failed (${res.status})`, body.error);
  }

  const ttlMs = (body.expires_in ?? 3600) * 1000;
  cachedToken = { value: body.access_token, expiresAt: Date.now() + ttlMs - 60_000 };
  return cachedToken.value;
}

// Leads are owned by the relationship manager, not the admin account.
// Must be the numeric Zoho USER id (Setup → Users), not an email/record id —
// a wrong value makes the insert fail with INVALID_DATA on Owner.
const OWNER_ID = process.env.ZOHO_OWNER_ID;

function toZohoRecord(lead: Lead): Record<string, unknown> {
  const { first, last } = splitName(lead.name);
  return {
    Last_Name: last,
    First_Name: first,
    Company: (lead.extras?.company as string) || "Individual",
    Mobile: lead.mobile,
    Phone: lead.mobile,
    Email: lead.email || undefined,
    City: lead.city || undefined,
    Lead_Source: ZOHO_LEAD_SOURCE[lead.service],
    Lead_Status: "New",
    Description: describeExtras(lead),
    ...(OWNER_ID ? { Owner: { id: OWNER_ID } } : {}),
  };
}

export async function createZohoLead(lead: Lead): Promise<{ id: string }> {
  const token = await getAccessToken();

  const res = await fetch(`${API_HOST}/crm/v2/Leads`, {
    method: "POST",
    headers: {
      Authorization: `Zoho-oauthtoken ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ data: [toZohoRecord(lead)], trigger: [] }),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
  });

  const body = (await res.json().catch(() => ({}))) as {
    data?: Array<{ code?: string; status?: string; message?: string; details?: { id?: string } }>;
  };

  // Must invalidate BEFORE the throw, or a warm lambda holding a stale token
  // fails every lead until it cold-starts.
  if (res.status === 401) cachedToken = null;

  const record = body.data?.[0];

  if (!res.ok || record?.status !== "success" || !record?.details?.id) {
    throw new ZohoError(
      `Lead create failed (${res.status}): ${record?.code ?? "UNKNOWN"} ${record?.message ?? ""}`.trim(),
      record,
    );
  }

  return { id: record.details.id };
}

export const EXPECTED_ZGID = process.env.ZOHO_EXPECTED_ZGID;

export async function zohoHealth(): Promise<
  { ok: true; zgid: string; company: string } | { ok: false; error: string }
> {
  try {
    const token = await getAccessToken();
    const res = await fetch(`${API_HOST}/crm/v2/org`, {
      headers: { Authorization: `Zoho-oauthtoken ${token}` },
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) return { ok: false, error: `org lookup failed (${res.status})` };

    const body = (await res.json()) as { org?: Array<{ zgid?: string; company_name?: string }> };
    const org = body.org?.[0];
    if (!org?.zgid) return { ok: false, error: "no org in response" };

    if (EXPECTED_ZGID && org.zgid !== EXPECTED_ZGID) {
      return {
        ok: false,
        error: `WRONG ORG: token points at ${org.zgid} (${org.company_name}), expected ${EXPECTED_ZGID}`,
      };
    }

    return { ok: true, zgid: org.zgid, company: org.company_name ?? "" };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
}
