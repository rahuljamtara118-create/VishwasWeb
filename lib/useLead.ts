"use client";
import { useState } from "react";
import type { ZodType } from "zod";

/** Shared form state: validation (zod) + POST to an API route + success/busy. */
export function useLead<T extends Record<string, unknown>>(schema: ZodType<T>, endpoint: string, initial: T) {
  const [values, setValues] = useState<T>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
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
    setBusy(true);
    try {
      await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(parsed.data) });
      setSubmitted(true);
    } catch {
      setSubmitted(true); // graceful; server validates + logs
    } finally {
      setBusy(false);
    }
  };

  return { values, set, errors, submitted, busy, submit };
}
