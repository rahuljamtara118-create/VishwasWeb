"use client";
import { useEffect, useRef, useState } from "react";
import { Phone, Check, X } from "lucide-react";
import { usePalette } from "@/lib/palette";
import { callbackSchema, FALLBACK_PHONE } from "@/lib/validation";
import { RESPONSE_PROMISE } from "@/lib/content";
import { ConsentCheckbox, CaptureFailed } from "@/components/forms/controls";

const INTERESTS = ["Investing & SIPs", "Insurance", "Tax filing", "Everything (one-stop)"];

export default function CallbackModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const p = usePalette();
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [interest, setInterest] = useState(INTERESTS[0]);
  const [consent, setConsent] = useState(false);
  const [company, setCompany] = useState(""); // honeypot
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [failedPhone, setFailedPhone] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const firstField = useRef<HTMLInputElement>(null);

  // reset + focus on open; ESC to close; lock body scroll
  useEffect(() => {
    if (!open) return;
    setSubmitted(false); setErrors({}); setFailedPhone(null);
    const t = setTimeout(() => firstField.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { clearTimeout(t); document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open, onClose]);

  if (!open) return null;

  const submit = async () => {
    const parsed = callbackSchema.safeParse({ name, mobile, interest, consent, company });
    if (!parsed.success) {
      const e: Record<string, string> = {};
      for (const issue of parsed.error.issues) e[String(issue.path[0])] = issue.message;
      setErrors(e);
      return;
    }
    setErrors({}); setFailedPhone(null); setBusy(true);
    try {
      const res = await fetch("/api/callback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (res.ok) {
        setSubmitted(true);
      } else {
        // Capture failed (503) — tell the visitor the truth, never a fake thank-you.
        const body = (await res.json().catch(() => ({}))) as { fallbackPhone?: string };
        setFailedPhone(typeof body.fallbackPhone === "string" ? body.fallbackPhone : FALLBACK_PHONE);
      }
    } catch {
      setFailedPhone(FALLBACK_PHONE); // network failure — the lead never reached us
    } finally {
      setBusy(false);
    }
  };

  const field: React.CSSProperties = {
    padding: "13px 15px", borderRadius: 11, border: `1px solid ${p.hairStrong}`,
    background: p.inputBg, color: p.ink, fontSize: 14.5, fontFamily: "inherit", outline: "none", width: "100%",
  };
  const err: React.CSSProperties = { color: p.neg, fontSize: 12, marginTop: 4 };

  return (
    <div
      onClick={onClose}
      className="vf-overlay-in"
      style={{
        position: "fixed", inset: 0, zIndex: 100, background: "rgba(0,29,71,.55)",
        backdropFilter: "blur(5px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24,
      }}
    >
      <div
        role="dialog" aria-modal="true" className="vf-modal-in" aria-label="Request a callback"
        onClick={(e) => e.stopPropagation()}
        style={{ background: p.cardBg, borderRadius: 22, width: "100%", maxWidth: 440, padding: 34, boxShadow: "0 40px 100px rgba(0,0,0,.4)", position: "relative" }}
      >
        <button onClick={onClose} aria-label="Close"
          style={{ position: "absolute", top: 20, right: 20, width: 32, height: 32, borderRadius: 9, border: `1px solid ${p.hair}`, background: "transparent", color: p.ink, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <X size={16} />
        </button>

        <div style={{ width: 50, height: 50, borderRadius: 14, background: p.accentSoft, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
          <Phone size={24} color={p.accent} strokeWidth={1.8} />
        </div>
        <h3 className="sg" style={{ fontSize: 24, fontWeight: 700, color: p.ink, marginBottom: 7 }}>Let&apos;s talk</h3>
        <p style={{ fontSize: 14.5, color: p.inkSoft, marginBottom: 22, lineHeight: 1.55 }}>
          Leave your number and a senior advisor will call you back {RESPONSE_PROMISE}.
        </p>

        {submitted ? (
          <div style={{ background: p.accentFaint, border: `1px solid ${p.accentSoft}`, borderRadius: 14, padding: 20, textAlign: "center" }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: p.accent2, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 10px" }}>
              <Check size={24} color="#001D47" strokeWidth={3} />
            </div>
            <div style={{ fontSize: 16, fontWeight: 700, color: p.ink, marginBottom: 4 }}>Thank you!</div>
            <div style={{ fontSize: 13.5, color: p.inkSoft }}>We&apos;ll call you {RESPONSE_PROMISE}.</div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
            <div>
              <input ref={firstField} value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" aria-label="Full name" style={field} />
              {errors.name && <div style={err}>{errors.name}</div>}
            </div>
            <div>
              <input value={mobile} onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))} placeholder="Mobile number" inputMode="numeric" aria-label="Mobile number" style={field} />
              {errors.mobile && <div style={err}>{errors.mobile}</div>}
            </div>
            <select value={interest} onChange={(e) => setInterest(e.target.value)} aria-label="Interest" style={field}>
              {INTERESTS.map((i) => <option key={i} value={i}>{`I'm interested in… ${i}`}</option>)}
            </select>
            <ConsentCheckbox checked={consent} onChange={setConsent} error={errors.consent} />
            {failedPhone && <CaptureFailed phone={failedPhone} />}
            {/* honeypot — visually hidden, off-screen, not tab-focusable */}
            <input value={company} onChange={(e) => setCompany(e.target.value)} name="company" tabIndex={-1} autoComplete="off" aria-hidden="true"
              style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
            <button onClick={submit} disabled={busy}
              style={{ background: p.accent, color: "#fff", border: "none", borderRadius: 11, padding: 14, fontSize: 15, fontWeight: 600, cursor: busy ? "wait" : "pointer", marginTop: 4, opacity: busy ? 0.7 : 1 }}>
              {busy ? "Sending…" : "Request callback"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
