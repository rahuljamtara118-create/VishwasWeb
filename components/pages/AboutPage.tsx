"use client";
import { Target, Sparkles } from "lucide-react";
import { usePalette } from "@/lib/palette";
import { Eyebrow, Container } from "@/components/ui";
import { LineIcon } from "@/components/LineIcon";
import PageHero from "@/components/inner/PageHero";
import { ABOUT_STATS, JOURNEY, ENTITIES, VALUES, ABOUT_USPS } from "@/lib/inner-content";

export default function AboutPage() {
  const p = usePalette();
  return (
    <>
      <PageHero breadcrumb="Home › Our Story" title={<>Built on trust since 1996.<br />Run by people, sharpened by AI.</>} />

      {/* company profile */}
      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "74px clamp(16px, 4vw, 32px)" }}>
        <div className="vf-2col" style={{ display: "grid", gridTemplateColumns: "1.05fr 1fr", gap: 56, alignItems: "center" }}>
          <div>
            <Eyebrow label="About the company" />
            <h2 className="sg" style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-1.1px", color: p.ink, margin: "12px 0 18px", lineHeight: 1.1 }}>A boutique broker with an institution&apos;s discipline</h2>
            <p style={{ fontSize: 16, lineHeight: 1.7, color: p.inkSoft, marginBottom: 16 }}>Vishwas Group was founded in 1996 in New Delhi by a team of Chartered Accountants with one conviction: <b style={{ color: p.ink }}>retail investors deserve the same quality of service that institutions take for granted.</b> What began as a single-office brokerage has grown, over nearly three decades, into a multi-vertical financial services group.</p>
            <p style={{ fontSize: 16, lineHeight: 1.7, color: p.inkSoft }}>Through bull and bear markets, the dematerialisation revolution and the rise of retail SIPs, we&apos;ve stayed anchored to one principle — <b style={{ color: p.ink }}>your trust comes before our growth.</b> Today Vishwas is a SEBI-registered stockbroker, a member of NSE, BSE &amp; MCX, a CDSL depository participant and an AMFI-registered mutual fund distributor.</p>
          </div>
          <div style={{ borderRadius: 22, overflow: "hidden", border: `1px solid ${p.hair}`, boxShadow: `0 30px 70px ${p.cardShadow}`, aspectRatio: "16 / 11", background: p.bandBg }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/office-team.jpg" alt="Vishwas Fincap advisors in a client meeting at the office" width={1760} height={982} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} loading="lazy" />
          </div>
        </div>
      </section>

      {/* stats */}
      <section style={{ background: "#001D47", padding: "54px 0" }}>
        <div className="vf-4col" style={{ maxWidth: 1240, margin: "0 auto", padding: "0 clamp(16px, 4vw, 32px)", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
          {ABOUT_STATS.map((s) => (
            <div key={s.l} style={{ textAlign: "center" }}>
              <div className="sg" style={{ fontSize: 42, fontWeight: 700, color: "#fff", letterSpacing: "-1.4px" }}>{s.v}</div>
              <div style={{ fontSize: 13.5, color: "rgba(255,255,255,.6)", fontWeight: 500, marginTop: 4 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* journey timeline */}
      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "76px clamp(16px, 4vw, 32px) 60px" }}>
        <div style={{ textAlign: "center", maxWidth: 580, margin: "0 auto 48px" }}>
          <Eyebrow label="Our journey" />
          <h2 className="sg" style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-1.1px", color: p.ink, margin: "12px 0", lineHeight: 1.1 }}>1996 → 2026</h2>
          <p style={{ fontSize: 16, color: p.inkSoft }}>Three decades of milestones that built a trusted boutique broker.</p>
        </div>
        <div className="vf-journey" style={{ display: "grid", gridTemplateColumns: "repeat(6,1fr)", gap: 16, position: "relative" }}>
          <div style={{ position: "absolute", top: 13, left: "6%", right: "6%", height: 2, background: p.hair }} />
          {JOURNEY.map((j) => (
            <div key={j.y} style={{ position: "relative", textAlign: "center" }}>
              <div style={{ width: 28, height: 28, borderRadius: "50%", background: p.cardBg, border: `3px solid ${p.accent}`, margin: "0 auto 16px", position: "relative", zIndex: 1 }} />
              <div className="sg" style={{ fontSize: 22, fontWeight: 700, color: p.accent, marginBottom: 8 }}>{j.y}</div>
              <div style={{ fontSize: 13, lineHeight: 1.5, color: p.inkSoft, padding: "0 4px" }}>{j.t}</div>
            </div>
          ))}
        </div>
      </section>

      {/* entities + values */}
      <section style={{ background: p.bandBg, padding: "74px 0", borderTop: `1px solid ${p.hair}`, borderBottom: `1px solid ${p.hair}` }}>
        <Container style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }} >
          <div className="vf-entities-wrap" style={{ display: "contents" }}>
            <div>
              <h3 className="sg" style={{ fontSize: 26, fontWeight: 700, color: p.ink, marginBottom: 22, letterSpacing: "-.5px" }}>Group Entities</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
                {ENTITIES.map((e) => (
                  <div key={e.n} style={{ background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 14, padding: "18px 20px", display: "flex", gap: 15, alignItems: "center" }}>
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: p.accentSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><LineIcon name={e.icon} color={p.accent} size={20} /></div>
                    <div><div style={{ fontSize: 15.5, fontWeight: 700, color: p.ink }}>{e.n}</div><div style={{ fontSize: 13, color: p.inkSoft }}>{e.d}</div></div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="sg" style={{ fontSize: 26, fontWeight: 700, color: p.ink, marginBottom: 22, letterSpacing: "-.5px" }}>Core Values</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
                {VALUES.map((v) => (
                  <div key={v.n} style={{ background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 14, padding: "18px 20px", display: "flex", gap: 15, alignItems: "center" }}>
                    <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(250,184,4,.16)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><LineIcon name={v.icon} color={p.accent2dark} size={20} /></div>
                    <div><div style={{ fontSize: 15.5, fontWeight: 700, color: p.ink }}>{v.n}</div><div style={{ fontSize: 13, color: p.inkSoft }}>{v.d}</div></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* USP spine */}
      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "76px clamp(16px, 4vw, 32px)" }}>
        <div style={{ textAlign: "center", maxWidth: 620, margin: "0 auto 46px" }}>
          <Eyebrow label="Why Vishwas" />
          <h2 className="sg" style={{ fontSize: 36, fontWeight: 700, letterSpacing: "-1.1px", color: p.ink, margin: "12px 0", lineHeight: 1.1 }}>What sets us apart from a regular broker</h2>
        </div>
        <div className="vf-3col" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
          {ABOUT_USPS.map((u) => (
            <div key={u.no} style={{ background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 18, padding: 26, position: "relative" }}>
              <div className="sg" style={{ position: "absolute", top: 20, right: 24, fontSize: 34, fontWeight: 700, color: p.accentFaint }}>{u.no}</div>
              <div style={{ width: 50, height: 50, borderRadius: 14, background: u.yellow ? "rgba(250,184,4,.16)" : p.accentSoft, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}><LineIcon name={u.icon} color={u.yellow ? p.accent2dark : p.accent} size={24} /></div>
              <h3 className="sg" style={{ fontSize: 18, fontWeight: 700, color: p.ink, marginBottom: 8, maxWidth: "88%" }}>{u.t}</h3>
              <p style={{ fontSize: 14, lineHeight: 1.6, color: p.inkSoft }}>{u.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* mission / vision */}
      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "0 clamp(16px, 4vw, 32px) 80px" }}>
        <div className="vf-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
          <div style={{ background: "linear-gradient(135deg,#00258E,#001D47)", borderRadius: 22, padding: 40, color: "#fff" }}>
            <div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(255,255,255,.12)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}><Target size={26} color="#fff" strokeWidth={1.8} /></div>
            <h3 className="sg" style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>Our Mission</h3>
            <p style={{ fontSize: 15.5, lineHeight: 1.65, color: "rgba(255,255,255,.8)" }}>To empower investors with reliable financial solutions backed by research, technology and integrity — building long-term relationships through consistent value and exceptional service.</p>
          </div>
          <div style={{ background: p.bandBg, border: `1px solid ${p.hair}`, borderRadius: 22, padding: 40 }}>
            <div style={{ width: 52, height: 52, borderRadius: 14, background: p.accentSoft, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}><Sparkles size={26} color={p.accent} strokeWidth={1.8} /></div>
            <h3 className="sg" style={{ fontSize: 24, fontWeight: 700, color: p.ink, marginBottom: 12 }}>Our Vision</h3>
            <p style={{ fontSize: 15.5, lineHeight: 1.65, color: p.inkSoft }}>To become one of India&apos;s most trusted and innovative financial service providers — known for excellence, transparency and genuine client success in wealth creation.</p>
          </div>
        </div>
      </section>
    </>
  );
}
