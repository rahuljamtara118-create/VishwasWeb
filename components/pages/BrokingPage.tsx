"use client";
import { useState } from "react";
import { Mail, Phone } from "lucide-react";
import { usePalette } from "@/lib/palette";
import { Eyebrow } from "@/components/ui";
import { LineIcon } from "@/components/LineIcon";
import CallbackBand from "@/components/bands/CallbackBand";
import PricingCard from "@/components/PricingCard";
import AdvantageModal from "@/components/AdvantageModal";
import { BROKING_SERVICES, WHY_CHOOSE } from "@/lib/inner-content";
import { PRICING_CLASSIC, PRICING_ADVANTAGE, ONBOARDING_URL } from "@/lib/content";

export default function BrokingPage() {
  const p = usePalette();
  const [advOpen, setAdvOpen] = useState(false);
  const hue = (h: string) => (h === "accent" ? p.accent : h === "yellow" ? p.accent2dark : h);
  const hueBg = (h: string) => (h === "accent" ? p.accentSoft : h === "yellow" ? "rgba(250,184,4,.16)" : `${h}1a`);

  return (
    <>
      {/* hero */}
      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "64px clamp(16px, 4vw, 32px) 20px", textAlign: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 9, background: p.accentFaint, border: `1px solid ${p.chipBd}`, borderRadius: 100, padding: "7px 16px", marginBottom: 22 }}>
          <span style={{ background: "#FAB804", color: "#001D47", fontSize: 10.5, fontWeight: 800, letterSpacing: ".4px", padding: "3px 8px", borderRadius: 100 }}>BROKING</span>
          <h1 style={{ fontSize: 13, fontWeight: 600, color: p.inkSoft, margin: 0, fontFamily: "inherit", letterSpacing: "normal" }}>Stock broking, demat &amp; F&amp;O trading in Delhi</h1>
        </div>
        <p className="sg" style={{ fontSize: "clamp(28px, 7vw, 48px)", fontWeight: 700, letterSpacing: "-1.5px", color: p.ink, lineHeight: 1.05, maxWidth: 780, margin: "0 auto 18px" }}>Explore our <span style={{ color: p.accent }}>share market</span> services</p>
        <p style={{ fontSize: 17, lineHeight: 1.6, color: p.inkSoft, maxWidth: 560, margin: "0 auto" }}>Stocks, F&amp;O, commodities and demat — secure platforms, advanced research, and an experienced desk that calls you on the big moves.</p>
      </section>

      {/* service cards */}
      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "40px clamp(16px, 4vw, 32px)" }}>
        <div className="vf-2col" style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 20 }}>
          {BROKING_SERVICES.map((s) => (
            <div key={s.t} style={{ background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 20, padding: 30, boxShadow: `0 14px 40px ${p.cardShadow}` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
                <div style={{ width: 54, height: 54, borderRadius: 15, background: hueBg(s.hue), display: "flex", alignItems: "center", justifyContent: "center" }}><LineIcon name={s.icon} color={hue(s.hue)} size={26} /></div>
                <h3 className="sg" style={{ fontSize: 21, fontWeight: 700, color: p.ink }}>{s.t}</h3>
              </div>
              <p style={{ fontSize: 14.5, lineHeight: 1.6, color: p.inkSoft, marginBottom: 18 }}>{s.d}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {s.tags.map((t) => <span key={t} style={{ fontSize: 12.5, fontWeight: 600, color: p.accent, background: p.accentFaint, padding: "6px 12px", borderRadius: 8 }}>{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* USP callouts */}
      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "36px clamp(16px, 4vw, 32px) 20px" }}>
        <div className="vf-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div style={{ background: "linear-gradient(135deg,#00258E,#001D47)", borderRadius: 22, padding: 34, color: "#fff", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", top: -40, right: -30, width: 200, height: 200, background: "radial-gradient(circle,rgba(250,184,4,.22),transparent 65%)" }} />
            <div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(255,255,255,.12)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14, position: "relative" }}><Mail size={26} color="#fff" strokeWidth={1.8} /></div>
            <h3 className="sg" style={{ fontSize: 22, fontWeight: 700, marginBottom: 10, position: "relative" }}>AI Portfolio Pulse on every holding</h3>
            <p style={{ fontSize: 15, lineHeight: 1.6, color: "rgba(255,255,255,.82)", position: "relative" }}>When a company you own reports earnings, declares a dividend or gets downgraded, our AI emails you a plain-English brief — and what it means for your position. No chasing news.</p>
          </div>
          <div style={{ background: "#FAB804", borderRadius: 22, padding: 34, color: "#001D47", position: "relative", overflow: "hidden" }}>
            <div style={{ width: 52, height: 52, borderRadius: 14, background: "rgba(0,29,71,.10)", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}><Phone size={26} color="#001D47" strokeWidth={1.8} /></div>
            <h3 className="sg" style={{ fontSize: 22, fontWeight: 700, marginBottom: 10 }}>Phone execution when tech fails</h3>
            <p style={{ fontSize: 15, lineHeight: 1.6, color: "rgba(0,29,71,.78)" }}>If an outage ever takes the platform down, your dedicated agent executes your trades over the phone — keeping your capital moving while online-only brokers leave investors stranded.</p>
          </div>
        </div>
      </section>

      {/* why choose us */}
      <section style={{ background: p.bandBg, padding: "70px 0", borderTop: `1px solid ${p.hair}`, borderBottom: `1px solid ${p.hair}`, marginTop: 40 }}>
        <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 clamp(16px, 4vw, 32px)" }}>
          <div style={{ textAlign: "center", maxWidth: 560, margin: "0 auto 44px" }}>
            <Eyebrow label="Why choose us" />
            <h2 className="sg" style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-1px", color: p.ink, margin: "12px 0", lineHeight: 1.1 }}>A trusted trading partner for modern investors</h2>
          </div>
          <div className="vf-3col" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
            {WHY_CHOOSE.map((w) => (
              <div key={w.t} style={{ background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 18, padding: 30, textAlign: "center" }}>
                <div style={{ width: 56, height: 56, borderRadius: 16, background: p.accentSoft, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}><LineIcon name={w.icon} color={p.accent} size={26} /></div>
                <h3 className="sg" style={{ fontSize: 18, fontWeight: 700, color: p.ink, marginBottom: 8 }}>{w.t}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.6, color: p.inkSoft }}>{w.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* pricing recap */}
      <section style={{ maxWidth: 980, margin: "0 auto", padding: "70px 32px 30px" }}>
        <div style={{ textAlign: "center", maxWidth: 560, margin: "0 auto 36px" }}>
          <Eyebrow label="Transparent pricing" />
          <h2 className="sg" style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-1px", color: p.ink, margin: "12px 0", lineHeight: 1.1 }}>Two plans. Pick how you trade.</h2>
        </div>
        <div className="vf-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <PricingCard
            title={PRICING_CLASSIC.name}
            badge={PRICING_CLASSIC.badge}
            highlighted
            rateValue={PRICING_CLASSIC.rateValue}
            rateSub={PRICING_CLASSIC.rateSub}
            tagline={PRICING_CLASSIC.tagline}
            features={PRICING_CLASSIC.features}
            ctaLabel="Open an Account"
            ctaHref={ONBOARDING_URL}
          />
          <PricingCard
            title={PRICING_ADVANTAGE.name}
            badge={PRICING_ADVANTAGE.badge}
            headline={PRICING_ADVANTAGE.headline}
            body={PRICING_ADVANTAGE.body}
            ctaLabel="Talk to a Relationship Manager"
            onCtaClick={() => setAdvOpen(true)}
          />
        </div>
      </section>

      <CallbackBand />
      <AdvantageModal open={advOpen} onClose={() => setAdvOpen(false)} />
    </>
  );
}
