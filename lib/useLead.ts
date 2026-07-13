"use client";
import { useState } from "react";
import type { ZodType } from "zod";
import { FALLBACK_PHONE } from "./validation";

/** Shared form state: validation (zod) + POST to an API route + honest outcome.
 *
 * `submitted` is only set when the server confirms the lead was durably
 * captured (HTTP 2xx). Anything else — 503 capture failure, network error —
 * sets `failedPhone` so the form can tell the visitor the truth and give them
 * a number to call, instead of a comforting lie.
 */
export function useLead<T extends Record<string, unknown>>(schema: ZodType, endpoint: string, initial: T) {
  const [values, setValues] = useState<T>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [failedPhone, setFailedPhone] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const set = <K extends keyof T>(k: K) => (v: T[K]) => setValues((s) => ({ ...s, [k]: v }));

  const submit = async () => {
    const parsed = schema.safeParse(values);
    if (!parsed.success) {
      const e: Record<string, string> = {};
      for (const issue of parsed.error.issues) e[String(issue.path[0])] = issue.message;
      setErrors(e);
      return;
    }
    setErrors({});
    setFailedPhone(null);
    setBusy(true);
    try {
      const res = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) });
      if (res.ok) {
        setSubmitted(true);
      } else {
        // The server could not durably capture the lead (503) or rejected the
        // request. NEVER show the thank-you screen here.
        const body = (await res.json().catch(() => ({}))) as { fallbackPhone?: string };
        setFailedPhone(typeof body.fallbackPhone === "string" ? body.fallbackPhone : FALLBACK_PHONE);
      }
    } catch {
      // Network failure — the lead never reached us.
      setFailedPhone(FALLBACK_PHONE);
    } finally {
      setBusy(false);
    }
  };

  return { values, set, errors, submitted, failedPhone, busy, submit };
}
