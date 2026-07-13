"use client";
import { useEffect, useRef } from "react";
import { TrendingUp, Check, X } from "lucide-react";
import { usePalette } from "@/lib/palette";
import { useLead } from "@/lib/useLead";
import { advantageSchema } from "@/lib/validation";
import { Input, Select, CheckboxGroup, Honeypot, ConsentCheckbox, CaptureFailed } from "@/components/forms/controls";
import { ADVANTAGE_TURNOVER_OPTS, ADVANTAGE_SEGMENT_OPTS, RESPONSE_PROMISE } from "@/lib/content";

export default function AdvantageModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const p = usePalette();
  const { values, set, errors, submitted, failedPhone, busy, submit } = useLead(
    advantageSchema, "/api/advantage",
    { name: "", mobile: "", email: "", turnover: "", segments: [] as string[], plan_interest: "advantage" as const, consent: false as boolean, company: "" },
  );
  const firstField = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => firstField.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { clearTimeout(t); document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      onClick={onClose}
      className="vf-overlay-in"
      style={{ position: "fixed", inset: 0, zIndex: 100, background: "rgba(0,29,71,.55)", backdropFilter: "blur(5px)", display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}
    >
      <div
        role="dialog" aria-modal="true" className="vf-modal-in" aria-label="Talk to a Relationship Manager"
        onClick={(e) => e.stopPropagation()}
        style={{ background: p.cardBg, borderRadius: 22, width: "100%", maxWidth: 460, padding: 34, boxShadow: "0 40px 100px rgba(0,0,0,.4)", position: "relative", maxHeight: "90vh", overflowY: "auto" }}
      >
        <button onClick={onClose} aria-label="Close"
          style={{ position: "absolute", top: 20, right: 20, width: 32, height: 32, borderRadius: 9, border: `1px solid ${p.hair}`, background: "transparent", color: p.ink, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <X size={16} />
        </button>

        <div style={{ width: 50, height: 50, borderRadius: 14, background: p.accentSoft, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
          <TrendingUp size={24} color={p.accent} strokeWidth={1.8} />
        </div>
        <h3 className="sg" style={{ fontSize: 24, fontWeight: 700, color: p.ink, marginBottom: 7 }}>Vishwas Advantage</h3>
        <p style={{ fontSize: 14.5, color: p.inkSoft, marginBottom: 22, lineHeight: 1.55 }}>
          Tell us a bit about your trading activity — your Relationship Manager will review your rate directly with you.
        </p>

        {submitted ? (
          <div style={{ background: p.accentFaint, border: `1px solid ${p.accentSoft}`, borderRadius: 14, padding: 20, textAlign: "center" }}>
            <div style={{ width: 44, height: 44, borderRadius: "50%", background: p.accent2, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 10px" }}>
              <Check size={24} color="#001D47" strokeWidth={3} />
            </div>
            <div style={{ fontSize: 16, fontWeight: 700, color: p.ink, marginBottom: 4 }}>Thank you!</div>
            <div style={{ fontSize: 13.5, color: p.inkSoft }}>Our Relationship Manager will call you {RESPONSE_PROMISE}.</div>
          </div>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
            <Input value={values.name} onChange={set("name")} placeholder="Full Name" error={errors.name} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 13 }}>
              <Input value={values.mobile} onChange={set("mobile")} placeholder="Mobile Number" numeric error={errors.mobile} />
              <Input value={values.email} onChange={set("email")} placeholder="Email Address" type="email" error={errors.email} />
            </div>
            <Select value={values.turnover} onChange={set("turnover")} options={ADVANTAGE_TURNOVER_OPTS} placeholder="Approximate annual trading turnover" error={errors.turnover} />
            <div>
              <div style={{ fontSize: 12.5, fontWeight: 600, color: p.inkSoft, marginBottom: 8 }}>Segments traded</div>
              <CheckboxGroup
                value={values.segments}
                onChange={set("segments")}
                options={ADVANTAGE_SEGMENT_OPTS}
                error={errors.segments}
                ariaLabel="Segments traded"
              />
            </div>
            <ConsentCheckbox checked={values.consent} onChange={set("consent")} error={errors.consent} />
            <Honeypot value={values.company ?? ""} onChange={set("company")} />
            {failedPhone && <CaptureFailed phone={failedPhone} />}
            <button onClick={submit} disabled={busy}
              style={{ background: p.accent, color: "#fff", border: "none", borderRadius: 11, padding: 14, fontSize: 15, fontWeight: 600, cursor: busy ? "wait" : "pointer", marginTop: 4, opacity: busy ? 0.7 : 1 }}>
              {busy ? "Sending…" : "Talk to a Relationship Manager"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
