"use client";
import { Mail, Phone, MapPin } from "lucide-react";
import { usePalette } from "@/lib/palette";
import { LineIcon } from "@/components/LineIcon";
import { useLead } from "@/lib/useLead";
import { contactSchema } from "@/lib/validation";
import { Input, Textarea, Honeypot, SubmitBtn, ConsentCheckbox, CaptureFailed } from "@/components/forms/controls";
import PageHero from "@/components/inner/PageHero";
import { HO_LINES, BRANCHES } from "@/lib/inner-content";
// Single source of truth shared with /kmp-compliance-officer — SEBI expects the
// escalation PATH published consistently; import, never duplicate.
import { ESCALATION_MATRIX as ESCALATION } from "@/lib/legal-data";
import { RESPONSE_PROMISE } from "@/lib/content";

const MAP_SRC = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.5519725858903!2d77.10958049999999!3d28.6132146!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d03533461ecab%3A0x5629ae542e368714!2sVishwas%20Fincap%20Services%20Pvt.%20Ltd.!5e0!3m2!1sen!2sin!4v1782323849146!5m2!1sen!2sin";

export default function ContactPage() {
  const p = usePalette();
  const { values, set, errors, submitted, failedPhone, busy, submit } = useLead(
    contactSchema, "/api/contact",
    { name: "", email: "", mobile: "", subject: "", query: "", consent: false as boolean, company: "" },
  );

  return (
    <>
      <PageHero title="Contact Us" subtitle="A real person, not a ticket queue. Reach the desk directly." center size={46} />

      {/* head office + map */}
      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "64px clamp(16px, 4vw, 32px) 30px" }}>
        <div className="vf-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, alignItems: "stretch" }}>
          <div style={{ background: p.cardBg, border: `1px solid ${p.hair}`, borderLeft: `4px solid ${p.accent}`, borderRadius: 18, padding: 32, boxShadow: `0 14px 40px ${p.cardShadow}` }}>
            <h2 className="sg" style={{ fontSize: 22, fontWeight: 700, color: p.accent, marginBottom: 22 }}>Head Office</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {HO_LINES.map((l) => (
                <div key={l.k} style={{ display: "flex", gap: 13, alignItems: "flex-start" }}>
                  <div style={{ width: 38, height: 38, borderRadius: 11, background: p.accentSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><LineIcon name={l.icon} color={p.accent} size={17} /></div>
                  <div><div style={{ fontSize: 12, fontWeight: 700, color: p.inkSoft, textTransform: "uppercase", letterSpacing: ".4px" }}>{l.k}</div><div style={{ fontSize: 15, color: p.ink, fontWeight: 500 }}>{l.v}</div></div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ borderRadius: 18, overflow: "hidden", border: `1px solid ${p.hair}`, minHeight: 340, background: p.bandBg }}>
            <iframe src={MAP_SRC} title="Vishwas Fincap head office map" width="100%" height="100%" style={{ border: 0, minHeight: 340, display: "block" }} allowFullScreen loading="lazy" referrerPolicy="strict-origin-when-cross-origin" />
          </div>
        </div>
      </section>

      {/* branches */}
      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "30px clamp(16px, 4vw, 32px) 20px" }}>
        <h2 className="sg" style={{ fontSize: 26, fontWeight: 700, color: p.ink, marginBottom: 22, letterSpacing: "-.5px" }}>Branch Network</h2>
        <div className="vf-3col" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }}>
          {BRANCHES.map((b) => (
            <div key={b.city} style={{ background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 16, padding: 24 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <MapPin size={17} color={p.accent} strokeWidth={1.9} />
                <h3 className="sg" style={{ fontSize: 17, fontWeight: 700, color: p.ink }}>{b.city}</h3>
              </div>
              <p style={{ fontSize: 13.5, lineHeight: 1.55, color: p.inkSoft, marginBottom: 14 }}>{b.addr}</p>
              <div style={{ borderTop: `1px solid ${p.hair}`, paddingTop: 13, display: "flex", flexDirection: "column", gap: 6 }}>
                <div style={{ fontSize: 13, color: p.ink }}><b style={{ color: p.inkSoft, fontWeight: 600 }}>Contact:</b> {b.phone}</div>
                <div style={{ fontSize: 13, color: p.ink }}><b style={{ color: p.inkSoft, fontWeight: 600 }}>Person:</b> {b.person}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* inquiry form */}
      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "56px clamp(16px, 4vw, 32px)" }}>
        <div className="vf-2col" style={{ background: p.bandBg, border: `1px solid ${p.hair}`, borderRadius: 24, padding: 46, display: "grid", gridTemplateColumns: ".85fr 1fr", gap: 48, alignItems: "center" }}>
          <div>
            <h2 className="sg" style={{ fontSize: 32, fontWeight: 700, color: p.ink, letterSpacing: "-1px", lineHeight: 1.1, marginBottom: 14 }}>Have an inquiry or feedback?</h2>
            <p style={{ fontSize: 15.5, lineHeight: 1.6, color: p.inkSoft, marginBottom: 24 }}>Fill the form and we&apos;ll get back to you {RESPONSE_PROMISE}.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 11, fontSize: 14.5, color: p.ink, fontWeight: 500 }}><Mail size={16} color={p.accent} /> info@vishwasfincap.com</div>
              <div style={{ display: "flex", alignItems: "center", gap: 11, fontSize: 14.5, color: p.ink, fontWeight: 500 }}><Phone size={16} color={p.accent} /> 011 47115555-75 · IVR 9911345670</div>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
            <Input value={values.name} onChange={set("name")} placeholder="Full Name *" error={errors.name} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 13 }}>
              <Input value={values.email} onChange={set("email")} placeholder="Email Address *" type="email" error={errors.email} />
              <Input value={values.mobile} onChange={set("mobile")} placeholder="Mobile Number *" numeric error={errors.mobile} />
            </div>
            <Input value={values.subject} onChange={set("subject")} placeholder="Subject *" error={errors.subject} />
            <Textarea value={values.query} onChange={set("query")} placeholder="Your query *" rows={4} error={errors.query} />
            <ConsentCheckbox checked={values.consent} onChange={set("consent")} error={errors.consent} />
            <Honeypot value={values.company} onChange={set("company")} />
            {failedPhone && <CaptureFailed phone={failedPhone} />}
            <SubmitBtn onClick={submit} busy={busy} submitted={submitted} label="Send message" />
          </div>
        </div>
      </section>

      {/* escalation matrix */}
      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "0 clamp(16px, 4vw, 32px) 70px" }}>
        <h2 className="sg" style={{ fontSize: 24, fontWeight: 700, color: p.ink, marginBottom: 8, letterSpacing: "-.5px" }}>Escalation Matrix</h2>
        <p style={{ fontSize: 14, color: p.inkSoft, marginBottom: 22 }}>To register a complaint, email <b style={{ color: p.accent }}>grievance@vishwasfincap.com</b>. Status can be inquired on the same email.</p>
        <div style={{ background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 16, overflow: "hidden", boxShadow: `0 14px 40px ${p.cardShadow}` }}>
          <div className="vf-esc" style={{ display: "grid", gridTemplateColumns: "1.2fr 1.3fr 1.5fr 1fr", background: p.accent, color: "#fff" }}>
            {["Level", "Contact Person", "Email", "Hours"].map((h) => <div key={h} style={{ padding: "15px 20px", fontSize: 13, fontWeight: 700 }}>{h}</div>)}
          </div>
          {ESCALATION.map((e) => (
            <div key={e.level} className="vf-esc" style={{ display: "grid", gridTemplateColumns: "1.2fr 1.3fr 1.5fr 1fr", borderTop: `1px solid ${p.hair}` }}>
              <div style={{ padding: "16px 20px", fontSize: 14, fontWeight: 600, color: p.ink }}>{e.level}</div>
              <div style={{ padding: "16px 20px", fontSize: 14, color: p.inkSoft }}>{e.person}</div>
              <div style={{ padding: "16px 20px", fontSize: 13.5, color: p.accent, fontWeight: 500 }}>{e.email}</div>
              <div style={{ padding: "16px 20px", fontSize: 13.5, color: p.inkSoft }}>{e.hours}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
