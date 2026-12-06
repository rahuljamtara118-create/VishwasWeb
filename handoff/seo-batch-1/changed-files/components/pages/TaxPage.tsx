"use client";
import { usePalette } from "@/lib/palette";
import { Eyebrow } from "@/components/ui";
import { LineIcon } from "@/components/LineIcon";
import { useLead } from "@/lib/useLead";
import { taxSchema } from "@/lib/validation";
import { Input, Select, Honeypot, SubmitBtn, ConsentCheckbox, CaptureFailed } from "@/components/forms/controls";
import PageHero from "@/components/inner/PageHero";
import OneStopBand from "@/components/bands/OneStopBand";
import { TAX_SERVICES } from "@/lib/inner-content";

const SERVICES_OPTS = ["GST & tax filing", "Business registration", "Financial advisory", "Accounting"];

export default function TaxPage() {
  const p = usePalette();
  const { values, set, errors, submitted, failedPhone, busy, submit } = useLead(
    taxSchema, "/api/tax",
    { name: "", mobile: "", email: "", service: "", consent: false as boolean, company: "" },
  );

  return (
    <>
      <PageHero breadcrumb="Home › Services › Tax & Financial Advisory" title="Expert CA & income tax filing services in Delhi" size={44} />

      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "64px clamp(16px, 4vw, 32px)" }}>
        <div className="vf-2col" style={{ display: "grid", gridTemplateColumns: "1.05fr 1fr", gap: 54, alignItems: "start" }}>
          <div>
            <Eyebrow label="Professional CA & tax solutions" />
            <h2 className="sg" style={{ fontSize: 30, fontWeight: 700, letterSpacing: "-.9px", color: p.ink, margin: "12px 0 16px", lineHeight: 1.1 }}>Simplify taxation, accounting &amp; compliance</h2>
            <p style={{ fontSize: 16, lineHeight: 1.65, color: p.inkSoft, marginBottom: 26 }}>GST filing, company registration and financial compliance handled by trusted Chartered Accountants — the same group that manages your investments and insurance, so everything stays joined up.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {TAX_SERVICES.map((s) => (
                <div key={s.t} style={{ background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 16, padding: 22, display: "flex", gap: 17, alignItems: "flex-start", boxShadow: `0 10px 30px ${p.cardShadow}` }}>
                  <div style={{ width: 46, height: 46, borderRadius: 13, background: p.accent, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><LineIcon name={s.icon} color="#fff" size={21} /></div>
                  <div><h3 className="sg" style={{ fontSize: 17, fontWeight: 700, color: p.ink, marginBottom: 5 }}>{s.t}</h3><p style={{ fontSize: 14, lineHeight: 1.55, color: p.inkSoft }}>{s.d}</p></div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ position: "sticky", top: 90, background: p.bandBg, border: `1px solid ${p.hair}`, borderRadius: 22, padding: 32, boxShadow: `0 24px 60px ${p.cardShadow}` }}>
            <span style={{ display: "inline-block", fontSize: 12, fontWeight: 700, color: p.accent, background: p.accentSoft, padding: "6px 13px", borderRadius: 100, marginBottom: 14 }}>Free consultation</span>
            <h3 className="sg" style={{ fontSize: 24, fontWeight: 700, color: p.ink, marginBottom: 6 }}>Request a callback</h3>
            <p style={{ fontSize: 13.5, color: p.inkSoft, marginBottom: 22 }}>Expert CA guidance for GST, tax filing, compliance and business setup.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 13 }}>
                <Input value={values.name} onChange={set("name")} placeholder="Full Name" error={errors.name} />
                <Input value={values.mobile} onChange={set("mobile")} placeholder="Mobile Number" numeric error={errors.mobile} />
              </div>
              <Input value={values.email} onChange={set("email")} placeholder="Email Address" type="email" error={errors.email} />
              <Select value={values.service} onChange={set("service")} options={SERVICES_OPTS} placeholder="Select service" error={errors.service} />
              <ConsentCheckbox checked={values.consent} onChange={set("consent")} error={errors.consent} />
              <Honeypot value={values.company} onChange={set("company")} />
              {failedPhone && <CaptureFailed phone={failedPhone} />}
              <SubmitBtn onClick={submit} busy={busy} submitted={submitted} />
            </div>
          </div>
        </div>
      </section>

      <OneStopBand />
    </>
  );
}
