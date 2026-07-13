import "server-only";
import type { Lead } from "./lead-types";

const SINK_URL = process.env.LEAD_SINK_URL;
const SINK_SECRET = process.env.LEAD_SINK_SECRET;

export class SinkError extends Error {
  constructor(message: string, readonly detail?: unknown) {
    super(message);
    this.name = "SinkError";
  }
}

export async function archiveLead(lead: Lead): Promise<void> {
  if (!SINK_URL || !SINK_SECRET) {
    throw new SinkError("Lead sink is not configured (LEAD_SINK_URL / LEAD_SINK_SECRET)");
  }

  const res = await fetch(SINK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ secret: SINK_SECRET, lead }),
    cache: "no-store",
    signal: AbortSignal.timeout(10_000),
    redirect: "follow", // Apps Script 302s to script.googleusercontent.com
  });

  if (!res.ok) throw new SinkError(`Sink write failed (${res.status})`);

  const body = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
  if (!body.ok) throw new SinkError(`Sink rejected the lead: ${body.error ?? "unknown"}`);
}
