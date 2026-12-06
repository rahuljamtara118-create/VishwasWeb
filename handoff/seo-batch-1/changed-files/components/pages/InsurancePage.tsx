"use client";
import { Check } from "lucide-react";
import { usePalette } from "@/lib/palette";
import { Eyebrow } from "@/components/ui";
import { LineIcon } from "@/components/LineIcon";
import { useLead } from "@/lib/useLead";
import { insuranceSchema } from "@/lib/validation";
import { Input, Select, Textarea, Honeypot, SubmitBtn, ConsentCheckbox, CaptureFailed } from "@/components/forms/controls";
import OneStopBand from "@/components/bands/OneStopBand";
import { INSURANCE_POINTS, INS_STATS, INSURANCE_TYPES, INSURANCE_COVER_OPTS } from "@/lib/inner-content";
import { REG_INSURANCE, RESPONSE_PROMISE } from "@/lib/content";

export default function InsurancePage() {
  const p = usePalette();
  const { values, set, errors, submitted, failedPhone, busy, submit } = useLead(
    insuranceSchema, "/api/insurance",
    { name: "", mobile: "", email: "", type: "", requirement: "", consent: false as boolean, company: "" },
  );
  const hue = (h: string) => (h === "accent" ? p.accent : h === "yellow" ? p.accent2dark : h);
  const hueBg = (h: string) => (h === "accent" ? p.accentSoft : h === "yellow" ? "rgba(250,184,4,.16)" : `${h}1a`);

  return (
    <>
      {/* split hero */}
      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "64px clamp(16px, 4vw, 32px) 30px" }}>
        <div className="vf-2col" style={{ display: "grid", gridTemplateColumns: "1.05fr 1fr", gap: 54, alignItems: "center" }}>
          <div>
            <h1 style={{ display: "inline-block", fontSize: 12, fontWeight: 700, letterSpacing: ".5px", color: p.accent, background: p.accentFaint, padding: "7px 14px", borderRadius: 100, marginBottom: 20, fontFamily: "inherit" }}>Life, health &amp; motor insurance advisor in Delhi</h1>
            <p className="sg" style={{ fontSize: "clamp(28px, 7vw, 46px)", fontWeight: 700, letterSpacing: "-1.4px", color: p.ink, lineHeight: 1.06, marginBottom: 18 }}>Protect what matters most with <span style={{ color: p.accent }}>trusted plans</span></p>
            <p style={{ fontSize: 16.5, lineHeight: 1.65, color: p.inkSoft, marginBottom: 26 }}>Secure your family, health, vehicle and future with cover designed for complete peace of mind — matched to your goals by the same advisor who manages your investments. Transparent, needs-first advice — never a pushy sale.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 30 }}>
              {INSURANCE_POINTS.map((pt) => (
                <div key={pt} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 24, height: 24, borderRadius: 7, background: p.accentSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Check size={13} strokeWidth={3} color={p.accent} /></div>
                  <span style={{ fontSize: 15, color: p.ink, fontWeight: 500 }}>{pt}</span>
                </div>
              ))}
            </div>
            <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
              {INS_STATS.map((s) => (
                <div key={s.l} style={{ background: p.bandBg, border: `1px solid ${p.hair}`, borderRadius: 14, padding: "16px 22px", textAlign: "center" }}>
                  <div className="sg" style={{ fontSize: 26, fontWeight: 700, color: p.accent }}>{s.v}</div>
                  <div style={{ fontSize: 12, color: p.inkSoft, fontWeight: 500 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: p.bandBg, border: `1px solid ${p.hair}`, borderRadius: 22, padding: 32, boxShadow: `0 24px 60px ${p.cardShadow}` }}>
            <span style={{ display: "inline-block", fontSize: 12, fontWeight: 700, color: p.accent, background: p.accentSoft, padding: "6px 13px", borderRadius: 100, marginBottom: 14 }}>Get free consultation</span>
            <h3 className="sg" style={{ fontSize: 24, fontWeight: 700, color: p.ink, marginBottom: 6 }}>Request insurance quote</h3>
            <p style={{ fontSize: 13.5, color: p.inkSoft, marginBottom: 22 }}>Our insurance expert will call you {RESPONSE_PROMISE}.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 13 }}>
                <Input value={values.name} onChange={set("name")} placeholder="Full Name" error={errors.name} />
                <Input value={values.mobile} onChange={set("mobile")} placeholder="Mobile Number" numeric error={errors.mobile} />
              </div>
              <Input value={values.email} onChange={set("email")} placeholder="Email Address" type="email" error={errors.email} />
              <Select value={values.type} onChange={set("type")} options={INSURANCE_COVER_OPTS} placeholder="Select insurance type" error={errors.type} />
              <Textarea value={values.requirement} onChange={set("requirement")} placeholder="Your requirement (optional)" rows={3} />
              <ConsentCheckbox checked={values.consent} onChange={set("consent")} error={errors.consent} />
              <Honeypot value={values.company} onChange={set("company")} />
              {failedPhone && <CaptureFailed phone={failedPhone} />}
              <SubmitBtn onClick={submit} busy={busy} submitted={submitted} label="Request quote" />
            </div>
          </div>
        </div>
      </section>

      {/* coverage types */}
      <section style={{ background: p.bandBg, padding: "70px 0", borderTop: `1px solid ${p.hair}`, borderBottom: `1px solid ${p.hair}`, marginTop: 30 }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 clamp(16px, 4vw, 32px)" }}>
          <div style={{ textAlign: "center", maxWidth: 560, margin: "0 auto 44px" }}>
            <Eyebrow label="Coverage" />
            <h2 className="sg" style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-1px", color: p.ink, margin: "12px 0", lineHeight: 1.1 }}>Cover for every part of life</h2>
          </div>
          <div className="vf-4col" style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 18 }}>
            {INSURANCE_TYPES.map((t) => (
              <div key={t.t} style={{ background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 18, padding: 26 }}>
                <div style={{ width: 50, height: 50, borderRadius: 14, background: hueBg(t.hue), display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}><LineIcon name={t.icon} color={hue(t.hue)} size={24} /></div>
                <h3 className="sg" style={{ fontSize: 17, fontWeight: 700, color: p.ink, marginBottom: 7 }}>{t.t}</h3>
                <p style={{ fontSize: 13.5, lineHeight: 1.55, color: p.inkSoft }}>{t.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IRDAI regulatory disclosure — required wherever insurance is solicited */}
      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "34px clamp(16px, 4vw, 32px)" }}>
        <div style={{ background: p.bandBg, border: `1px solid ${p.hair}`, borderRadius: 16, padding: "22px 26px", fontSize: 13, lineHeight: 1.7, color: p.inkSoft }}>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: ".5px", textTransform: "uppercase", color: p.ink, marginBottom: 8 }}>IRDAI Registration</div>
          <p style={{ margin: 0 }}>
            Insurance products are solicited and procured by <strong style={{ color: p.ink }}>{REG_INSURANCE.entity}</strong>, a group company registered with the Insurance Regulatory and Development Authority of India (IRDAI) as an Insurance Marketing Firm — <strong style={{ color: p.ink }}>Registration No. {REG_INSURANCE.imf}</strong> (valid till {REG_INSURANCE.validTo}).{" "}
            <a href={REG_INSURANCE.certificate} target="_blank" rel="noopener noreferrer" style={{ color: p.accent, fontWeight: 600, textDecoration: "none" }}>View certificate →</a>
          </p>
          <p style={{ margin: "8px 0 0" }}>
            Insurance is the subject matter of solicitation. For more details on risk factors, terms and conditions, please read the sales brochure / policy document carefully before concluding a sale.
          </p>
        </div>
      </section>

      <OneStopBand />
    </>
  );
}
