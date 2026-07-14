"use client";
import { Check } from "lucide-react";
import { usePalette } from "@/lib/palette";
import { useLead } from "@/lib/useLead";
import { callbackBandSchema } from "@/lib/validation";
import { Input, Select, Honeypot, SubmitBtn, SecureNote, ConsentCheckbox, CaptureFailed } from "@/components/forms/controls";

const BULLETS = ["Free 1-on-1 onboarding call", "Live demo of the trading platform", "Customised brokerage quote for active traders"];
const INTERESTS = ["Equity trading", "Derivatives (F&O)", "Commodity trading", "Demat account"];

export default function CallbackBand() {
  const p = usePalette();
  const { values, set, errors, submitted, failedPhone, busy, submit } = useLead(
    callbackBandSchema, "/api/callback",
    { name: "", mobile: "", email: "", interest: "", consent: false as boolean, company: "" },
  );

  return (
    <div style={{ maxWidth: 1240, margin: "0 auto", padding: "60px clamp(16px, 4vw, 32px) 80px" }}>
      <div className="vf-2col" style={{ background: p.bandBg, border: `1px solid ${p.hair}`, borderRadius: 24, padding: 46, display: "grid", gridTemplateColumns: ".9fr 1fr", gap: 48, alignItems: "center" }}>
        <div>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 7, fontSize: 12, fontWeight: 700, color: p.accent, background: p.accentSoft, padding: "6px 14px", borderRadius: 100, marginBottom: 14 }}>
            <Check size={13} strokeWidth={3} /> Need assistance?
          </span>
          <h2 className="sg" style={{ fontSize: 32, fontWeight: 700, color: p.ink, letterSpacing: "-1px", lineHeight: 1.1, marginBottom: 14 }}>Have questions before you start?</h2>
          <p style={{ fontSize: 15.5, lineHeight: 1.6, color: p.inkSoft, marginBottom: 22 }}>Our team will walk you through account opening, brokerage and platform features — no obligation.</p>
          <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
            {BULLETS.map((b) => (
              <div key={b} style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 14.5, color: p.ink, fontWeight: 500 }}>
                <span style={{ width: 22, height: 22, borderRadius: 7, background: p.accentSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Check size={13} strokeWidth={3} color={p.accent} /></span>{b}
              </div>
            ))}
          </div>
        </div>
        <div style={{ background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 18, padding: 30, boxShadow: `0 20px 50px ${p.cardShadow}` }}>
          <h3 className="sg" style={{ fontSize: 22, fontWeight: 700, color: p.ink, marginBottom: 18 }}>Request a callback</h3>
          <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
            <Input value={values.name} onChange={set("name")} placeholder="Full Name" error={errors.name} />
            <Input value={values.mobile} onChange={set("mobile")} placeholder="Mobile Number" numeric error={errors.mobile} />
            <Input value={values.email} onChange={set("email")} placeholder="Email Address" type="email" error={errors.email} />
            <Select value={values.interest} onChange={set("interest")} options={INTERESTS} placeholder="I'm interested in…" error={errors.interest} />
            <ConsentCheckbox checked={values.consent} onChange={set("consent")} error={errors.consent} />
            <Honeypot value={values.company} onChange={set("company")} />
            {failedPhone && <CaptureFailed phone={failedPhone} />}
            <SubmitBtn onClick={submit} busy={busy} submitted={submitted} />
            <SecureNote />
          </div>
        </div>
      </div>
    </div>
  );
}
