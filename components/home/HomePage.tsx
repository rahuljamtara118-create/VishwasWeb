"use client";
import { useState } from "react";
import Link from "next/link";
import { Check, ArrowRight, Phone, X } from "lucide-react";
import { usePalette } from "@/lib/palette";
import { useModal } from "@/lib/modal";
import { fmt, fmtFull, sipFutureValue } from "@/lib/format";
import { VfIcon } from "@/components/Icon";
import { Eyebrow, PrimaryBtn, GhostBtn, Container, cardHover } from "@/components/ui";
import type { BlogPost } from "@/lib/blog-types";
import { useLivePosts } from "@/lib/use-live-posts";
import {
  HERO_TRUST, REG_BADGES, USPS, AI_POINTS, MAIL_ITEMS, SERVICES, PRICING, PRICING_NOTES,
  COMPARE, STATS, ADVISOR_STATS, APP_POINTS, HOLDINGS, TESTIMONIALS, FAQS, GOOGLE_URL, ONBOARDING_URL,
} from "@/lib/content";

export default function HomePage({ posts = [] }: { posts?: BlogPost[] }) {
  const p = usePalette();
  const { open } = useModal();
  const livePosts = useLivePosts(posts, 6);
  const [sipAmt, setSipAmt] = useState(15000);
  const [sipYrs, setSipYrs] = useState(15);
  const [sipRate, setSipRate] = useState(12);
  const [openFaq, setOpenFaq] = useState(0);

  const { total, invested, gain } = sipFutureValue(sipAmt, sipYrs, sipRate);
  const sipBars = [0.25, 0.4, 0.55, 0.7, 0.85, 1].map((f, i) => ({ h: Math.round(f * 100) + "%", c: i >= 4 ? p.accent2 : p.accent }));

  const mailColor = (kind: string) =>
    kind === "pos" ? { tagc: "#0E9F6E", tagbg: "rgba(14,159,110,.12)", movec: "#0E9F6E" }
      : kind === "warn" ? { tagc: "#C98A00", tagbg: "rgba(201,138,0,.14)", movec: p.inkSoft }
      : { tagc: "#00258E", tagbg: "rgba(0,37,142,.10)", movec: "#0E9F6E" };

  const tintBg = (yellow: boolean) => (yellow ? "rgba(250,184,4,.14)" : p.accentSoft);
  const tintFg = (yellow: boolean) => (yellow ? p.accent2dark : p.accent);
  const slider = { width: "100%", height: 6, cursor: "pointer", color: p.accent, accentColor: p.accent } as React.CSSProperties;
  const tick = (size = 14, sw = 3.2, color = p.accent) => <Check size={size} strokeWidth={sw} color={color} />;

  return (
    <>
      {/* ── HERO ── */}
      <section style={{ position: "relative", maxWidth: 1240, margin: "0 auto", padding: "62px 32px 34px" }}>
        <div style={{ position: "absolute", top: -40, right: -80, width: 480, height: 480, background: `radial-gradient(circle,${p.blob1} 0%,transparent 68%)`, pointerEvents: "none", zIndex: 0 }} />
        <div className="vf-hero" style={{ position: "relative", zIndex: 1, display: "grid", gridTemplateColumns: "1.05fr 1fr", gap: 56, alignItems: "center" }}>
          <div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 10, background: p.chipBg, border: `1px solid ${p.chipBd}`, borderRadius: 100, padding: "6px 15px 6px 7px", marginBottom: 22 }}>
              <span style={{ background: p.accent2, color: "#001D47", fontSize: 10.5, fontWeight: 800, letterSpacing: ".4px", padding: "3px 9px", borderRadius: 100 }}>SINCE 1996</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: p.inkSoft }}>A local name your family knows — now AI-powered</span>
            </div>
            <h1 className="sg" style={{ fontSize: 53, lineHeight: 1.05, fontWeight: 700, letterSpacing: "-1.6px", color: p.ink, marginBottom: 22 }}>
              The trust of a local broker.<br /><span style={{ color: p.accent }}>The tools of a modern one.</span>
            </h1>
            <p style={{ fontSize: 18, lineHeight: 1.6, color: p.inkSoft, maxWidth: 490, marginBottom: 30, fontWeight: 450 }}>
              Stocks, mutual funds, equity, debt &amp; commodities — managed in one place by people who pick up the phone. Backed by AI that keeps you informed, and account managers with decades on the desk.
            </p>
            <div style={{ display: "flex", gap: 13, marginBottom: 34, flexWrap: "wrap" }}>
              <PrimaryBtn href={ONBOARDING_URL}>Open free account<ArrowRight size={17} strokeWidth={2.2} /></PrimaryBtn>
              <GhostBtn onClick={open}><Phone size={17} strokeWidth={1.9} />Talk to an advisor</GhostBtn>
            </div>
            <div style={{ display: "flex", gap: 30, flexWrap: "wrap" }}>
              {HERO_TRUST.map((h) => (
                <div key={h.l} style={{ display: "flex", flexDirection: "column", gap: 1 }}>
                  <span className="sg" style={{ fontSize: 25, fontWeight: 700, color: p.ink, letterSpacing: "-.5px" }}>{h.n}</span>
                  <span style={{ fontSize: 12.5, color: p.inkSoft, fontWeight: 500 }}>{h.l}</span>
                </div>
              ))}
            </div>
          </div>

          {/* SIP calculator */}
          <div style={{ position: "relative" }}>
            <div style={{ position: "absolute", top: -18, right: -6, background: p.accent2, color: "#001D47", fontSize: 12, fontWeight: 800, padding: "8px 15px", borderRadius: 11, boxShadow: "0 8px 20px rgba(250,184,4,.35)", zIndex: 3, animation: "floaty 4s ease-in-out infinite" }}>Personalised SIP</div>
            <div style={{ background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 24, padding: 30, boxShadow: `0 30px 70px ${p.cardShadow}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 6 }}>
                <h3 className="sg" style={{ fontSize: 19, fontWeight: 700, color: p.ink }}>SIP Calculator</h3>
                <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 11.5, fontWeight: 600, color: p.accent2dark, background: p.chipBg, padding: "5px 10px", borderRadius: 8 }}>
                  <span style={{ width: 7, height: 7, borderRadius: "50%", background: p.accent2dark, animation: "pulse 1.6s ease-in-out infinite" }} />Live
                </span>
              </div>
              <p style={{ fontSize: 13, color: p.inkSoft, marginBottom: 22 }}>See what a monthly SIP could become.</p>

              {([
                { label: "Monthly investment", val: `₹${fmtFull(sipAmt)}`, min: 500, max: 100000, step: 500, value: sipAmt, set: setSipAmt },
                { label: "Time period", val: `${sipYrs} yrs`, min: 1, max: 30, step: 1, value: sipYrs, set: setSipYrs },
                { label: "Expected return", val: `${sipRate}% p.a.`, min: 6, max: 24, step: 1, value: sipRate, set: setSipRate },
              ] as const).map((s, idx) => (
                <div key={s.label} style={{ marginBottom: idx === 2 ? 24 : 20 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 9 }}>
                    <span style={{ fontSize: 13.5, fontWeight: 600, color: p.ink }}>{s.label}</span>
                    <span className="sg" style={{ fontSize: 15, fontWeight: 700, color: p.accent }}>{s.val}</span>
                  </div>
                  <input type="range" min={s.min} max={s.max} step={s.step} value={s.value} onChange={(e) => s.set(+e.target.value)} aria-label={s.label} style={slider} />
                </div>
              ))}

              <div style={{ background: p.resultBg, borderRadius: 16, padding: 20, display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
                <div>
                  <div style={{ fontSize: 12, color: p.inkSoft, fontWeight: 600, marginBottom: 3 }}>Projected value</div>
                  <div className="sg" style={{ fontSize: 32, fontWeight: 700, color: p.ink, letterSpacing: "-1px" }}>₹{fmt(total)}</div>
                  <div style={{ fontSize: 12, color: p.accent2dark, fontWeight: 600, marginTop: 4 }}>Invested ₹{fmt(invested)} · Gain ₹{fmt(gain)}</div>
                </div>
                <div style={{ display: "flex", alignItems: "flex-end", gap: 5, height: 62 }}>
                  {sipBars.map((b, i) => <div key={i} style={{ width: 11, borderRadius: "4px 4px 0 0", background: b.c, height: b.h }} />)}
                </div>
              </div>
              <a href={ONBOARDING_URL} target="_blank" rel="noopener noreferrer" onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-2px)")} onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                style={{ display: "block", width: "100%", marginTop: 16, background: p.accent, color: "#fff", textAlign: "center", textDecoration: "none", borderRadius: 12, padding: 14, fontSize: 14.5, fontWeight: 600, cursor: "pointer", transition: "transform .15s" }}>Start this SIP →</a>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST STRIP ── */}
      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "30px 32px 50px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, flexWrap: "wrap", justifyContent: "center" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 12.5, fontWeight: 700, color: p.ink, letterSpacing: ".3px" }}>
            <VfIcon name="shield" color={p.accent2dark} size={15} />A local name since 1996
          </span>
          <span style={{ width: 1, height: 18, background: p.hair }} />
          {REG_BADGES.map((r) => (
            <span key={r} style={{ fontSize: 13, fontWeight: 700, color: p.ink, border: `1px solid ${p.hair}`, padding: "7px 14px", borderRadius: 9 }}>{r}</span>
          ))}
        </div>
      </section>

      {/* ── USP SPINE ── */}
      <section id="why" style={{ background: p.bandBg, padding: "74px 0", borderTop: `1px solid ${p.hair}`, borderBottom: `1px solid ${p.hair}` }}>
        <Container>
          <div style={{ textAlign: "center", maxWidth: 660, margin: "0 auto 50px" }}>
            <Eyebrow label="Why Vishwas" />
            <h2 className="sg" style={{ fontSize: 40, fontWeight: 700, letterSpacing: "-1.2px", color: p.ink, margin: "12px 0 14px", lineHeight: 1.08 }}>Four things a regular broker won&apos;t do for you</h2>
            <p style={{ fontSize: 16.5, color: p.inkSoft, lineHeight: 1.6 }}>Most brokers hand you a terminal and wish you luck. We do the opposite — a real advisor, AI that keeps you informed, and your whole financial life under one roof.</p>
          </div>
          <div className="vf-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22 }}>
            {USPS.map((u) => (
              <div key={u.no} {...cardHover(p)} style={{ background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 20, padding: 30, display: "flex", gap: 20, alignItems: "flex-start", position: "relative", overflow: "hidden", transition: "transform .2s,box-shadow .2s" }}>
                <div className="sg" style={{ position: "absolute", top: 18, right: 22, fontSize: 46, fontWeight: 700, color: p.ghostNum, lineHeight: 1 }}>{u.no}</div>
                <div style={{ width: 54, height: 54, borderRadius: 15, background: tintBg(u.yellow), display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <VfIcon name={u.icon} color={tintFg(u.yellow)} />
                </div>
                <div style={{ position: "relative", zIndex: 1 }}>
                  <h3 className="sg" style={{ fontSize: 20, fontWeight: 700, color: p.ink, marginBottom: 8, maxWidth: "90%" }}>{u.t}</h3>
                  <p style={{ fontSize: 14.5, lineHeight: 1.6, color: p.inkSoft }}>{u.d}</p>
                </div>
              </div>
            ))}
          </div>
          {/* USP 05 */}
          <div style={{ marginTop: 22, background: p.ctaBg, borderRadius: 22, padding: "34px 40px", display: "flex", gap: 28, alignItems: "center", position: "relative", overflow: "hidden", flexWrap: "wrap" }}>
            <div style={{ position: "absolute", top: -50, right: -30, width: 260, height: 260, background: "radial-gradient(circle,rgba(250,184,4,.22),transparent 65%)", pointerEvents: "none" }} />
            <div style={{ width: 66, height: 66, borderRadius: 18, background: "rgba(255,255,255,.14)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, position: "relative", zIndex: 1 }}>
              <Phone size={30} color="#fff" strokeWidth={1.7} />
            </div>
            <div style={{ position: "relative", zIndex: 1, flex: 1, minWidth: 280 }}>
              <span style={{ display: "inline-block", background: p.accent2, color: "#001D47", fontSize: 10.5, fontWeight: 800, letterSpacing: ".4px", padding: "4px 10px", borderRadius: 100, marginBottom: 11 }}>INVESTOR-FIRST</span>
              <h3 className="sg" style={{ fontSize: 24, fontWeight: 700, color: "#fff", marginBottom: 8, letterSpacing: "-.5px" }}>An outage should never lock you out of your own money</h3>
              <p style={{ fontSize: 15.5, lineHeight: 1.6, color: "rgba(255,255,255,.82)", maxWidth: 780 }}>If a tech glitch ever takes the platform down, you&apos;re not stranded. Call your dedicated agent and we execute your trades over the phone — keeping your capital moving while online-only brokers leave investors helpless.</p>
            </div>
          </div>
        </Container>
      </section>

      {/* ── AI PULSE ── */}
      <section id="ai" style={{ maxWidth: 1240, margin: "0 auto", padding: "80px 32px" }}>
        <div className="vf-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1.05fr", gap: 60, alignItems: "center" }}>
          <div>
            <Eyebrow label="Portfolio Pulse" />
            <h2 className="sg" style={{ fontSize: 38, fontWeight: 700, letterSpacing: "-1.1px", color: p.ink, margin: "12px 0 16px", lineHeight: 1.1 }}>Real-time exchange updates, pushed straight to you</h2>
            <p style={{ fontSize: 16.5, lineHeight: 1.65, color: p.inkSoft, marginBottom: 26 }}>The moment a stock, share or listed entity you hold publishes to the exchange — results, dividends, board changes, rating actions — we push a real-time update straight to you as an account holder. No chasing news, no delay.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {AI_POINTS.map((pt) => (
                <div key={pt} style={{ display: "flex", alignItems: "center", gap: 13 }}>
                  <div style={{ width: 26, height: 26, borderRadius: 8, background: p.accentSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{tick(15, 3)}</div>
                  <span style={{ fontSize: 15, color: p.ink, fontWeight: 500 }}>{pt}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ background: p.mailWin, border: `1px solid ${p.hair}`, borderRadius: 20, overflow: "hidden", boxShadow: `0 30px 70px ${p.cardShadow}` }}>
            <div style={{ background: p.mailBar, padding: "13px 18px", display: "flex", alignItems: "center", gap: 8, borderBottom: `1px solid ${p.hair}` }}>
              {["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} style={{ width: 11, height: 11, borderRadius: "50%", background: c }} />)}
              <span style={{ marginLeft: 10, fontSize: 12.5, color: p.inkSoft, fontWeight: 600 }}>Portfolio Pulse — your morning brief</span>
            </div>
            <div style={{ padding: 24 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 11, paddingBottom: 16, borderBottom: `1px solid ${p.hair}` }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/vishwas-symbol.png" alt="" width={36} height={36} />
                <div><div style={{ fontSize: 14, fontWeight: 700, color: p.ink }}>Vishwas AI</div><div style={{ fontSize: 12, color: p.inkSoft }}>to you · 7:30 AM</div></div>
                <span style={{ marginLeft: "auto", background: p.accentSoft, color: p.accent, fontSize: 11, fontWeight: 700, padding: "4px 9px", borderRadius: 7 }}>3 holdings</span>
              </div>
              {MAIL_ITEMS.map((m) => {
                const c = mailColor(m.kind);
                return (
                  <div key={m.co} style={{ padding: "16px 0", borderBottom: `1px solid ${p.hair}` }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 9, marginBottom: 6 }}>
                      <span style={{ fontSize: 14.5, fontWeight: 700, color: p.ink }}>{m.co}</span>
                      <span style={{ fontSize: 12, fontWeight: 700, color: c.tagc, background: c.tagbg, padding: "2px 8px", borderRadius: 6 }}>{m.tag}</span>
                      <span style={{ marginLeft: "auto", fontSize: 13, fontWeight: 700, color: c.movec }}>{m.move}</span>
                    </div>
                    <p style={{ fontSize: 13.5, lineHeight: 1.55, color: p.inkSoft }}>{m.txt}</p>
                  </div>
                );
              })}
              <div style={{ display: "inline-flex", alignItems: "center", gap: 6, paddingTop: 15, fontSize: 13, color: p.accent, fontWeight: 600, cursor: "pointer" }}>Read full brief<ArrowRight size={15} strokeWidth={2.2} /></div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" style={{ background: p.bandBg, padding: "78px 0", borderTop: `1px solid ${p.hair}`, borderBottom: `1px solid ${p.hair}` }}>
        <Container>
          <div style={{ maxWidth: 560, marginBottom: 40 }}>
            <Eyebrow label="One roof" />
            <h2 className="sg" style={{ fontSize: 38, fontWeight: 700, letterSpacing: "-1.1px", color: p.ink, margin: "12px 0 10px", lineHeight: 1.1 }}>Invest, insure &amp; file taxes — without switching apps</h2>
            <p style={{ fontSize: 16, color: p.inkSoft, lineHeight: 1.6 }}>Most brokers stop at trades. We carry your whole financial life — and it all talks to one advisor.</p>
          </div>
          <div className="vf-3col" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 20 }}>
            {SERVICES.map((s) => (
              <div key={s.t} {...cardHover(p)} style={{ background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 18, padding: 26, transition: "transform .2s,box-shadow .2s", cursor: "pointer" }}>
                <div style={{ width: 48, height: 48, borderRadius: 13, background: tintBg(s.yellow), display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 16 }}>
                  <VfIcon name={s.icon} color={tintFg(s.yellow)} size={22} />
                </div>
                <h3 className="sg" style={{ fontSize: 18, fontWeight: 700, color: p.ink, marginBottom: 7 }}>{s.t}</h3>
                <p style={{ fontSize: 14, lineHeight: 1.55, color: p.inkSoft }}>{s.d}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── PRICING ── */}
      <section id="pricing" style={{ maxWidth: 1240, margin: "0 auto", padding: "82px 32px 70px" }}>
        <div style={{ textAlign: "center", maxWidth: 620, margin: "0 auto 44px" }}>
          <Eyebrow label="Transparent pricing" />
          <h2 className="sg" style={{ fontSize: 38, fontWeight: 700, letterSpacing: "-1.1px", color: p.ink, margin: "12px 0 12px", lineHeight: 1.1 }}>Two simple plans. Pick how you trade.</h2>
          <p style={{ fontSize: 16.5, color: p.inkSoft, lineHeight: 1.6 }}>One transparent rate card per plan — no advisory retainer, no hidden charges. The same dedicated advisor either way.</p>
        </div>
        <div className="vf-2col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 22, maxWidth: 880, margin: "0 auto" }}>
          {PRICING.map((pl) => (
            <div key={pl.name} {...cardHover(p)} style={{ background: p.cardBg, border: `1.5px solid ${pl.popular ? p.accent : p.hair}`, borderRadius: 22, padding: 30, position: "relative", boxShadow: `0 ${pl.popular ? "24px 60px" : "14px 40px"} ${p.cardShadow}`, transition: "transform .2s" }}>
              {pl.popular && <span style={{ position: "absolute", top: 26, right: 28, background: p.accent2, color: "#001D47", fontSize: 10, fontWeight: 800, padding: "4px 11px", borderRadius: 100, letterSpacing: ".5px" }}>BEST VALUE</span>}
              <h3 className="sg" style={{ fontSize: 21, fontWeight: 700, color: p.ink, marginBottom: 6 }}>{pl.name}</h3>
              <p style={{ fontSize: 13.5, color: p.inkSoft, marginBottom: 20, lineHeight: 1.5, maxWidth: "88%" }}>{pl.tag}</p>
              <div style={{ display: "flex", flexDirection: "column" }}>
                {pl.rows.map((r) => (
                  <div key={r.seg} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, padding: "13px 0", borderTop: `1px solid ${p.hair}` }}>
                    <span style={{ fontSize: 14.5, fontWeight: 600, color: p.ink }}>{r.seg}</span>
                    <span style={{ textAlign: "right" }}>
                      <span className="sg" style={{ fontSize: 18, fontWeight: 700, color: pl.popular ? p.accent : p.ink, display: "block", lineHeight: 1.15 }}>{r.rate}</span>
                      <span style={{ fontSize: 11.5, color: p.inkSoft, fontWeight: 500 }}>{r.sub}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", gap: 22, justifyContent: "center", flexWrap: "wrap", marginTop: 28 }}>
          {PRICING_NOTES.map((n) => (
            <div key={n} style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 14, fontWeight: 600, color: p.inkSoft }}>{tick(16, 2.6, p.accent2dark)}{n}</div>
          ))}
        </div>
      </section>

      {/* ── COMPARISON ── */}
      <section style={{ maxWidth: 1080, margin: "0 auto", padding: "82px 32px" }}>
        <div style={{ textAlign: "center", maxWidth: 600, margin: "0 auto 44px" }}>
          <Eyebrow label="The difference" />
          <h2 className="sg" style={{ fontSize: 38, fontWeight: 700, letterSpacing: "-1.1px", color: p.ink, margin: "12px 0", lineHeight: 1.1 }}>Vishwas vs a regular broker</h2>
        </div>
        <div style={{ background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 22, overflow: "hidden", boxShadow: `0 20px 50px ${p.cardShadow}` }}>
          <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr" }}>
            <div style={{ padding: "20px 26px", background: p.bandBg }} />
            <div style={{ padding: "20px 22px", background: p.accent, color: "#fff", display: "flex", alignItems: "center", gap: 9, fontWeight: 700, fontSize: 15 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/vishwas-symbol.png" alt="" width={24} height={24} />Vishwas
            </div>
            <div style={{ padding: "20px 22px", background: p.bandBg, color: p.inkSoft, fontWeight: 700, fontSize: 15, display: "flex", alignItems: "center" }}>Regular broker</div>
            {COMPARE.map((c) => (
              <div key={c.k} style={{ display: "contents" }}>
                <div style={{ padding: "18px 26px", fontSize: 14.5, fontWeight: 600, color: p.ink, borderTop: `1px solid ${p.hair}` }}>{c.k}</div>
                <div style={{ padding: "18px 22px", borderTop: `1px solid ${p.hair}`, background: p.accentFaint, display: "flex", alignItems: "center", gap: 9, fontSize: 14, fontWeight: 600, color: p.ink }}>{tick(16, 2.6, p.accent2dark)}{c.us}</div>
                <div style={{ padding: "18px 22px", borderTop: `1px solid ${p.hair}`, display: "flex", alignItems: "center", gap: 9, fontSize: 14, color: p.inkSoft }}><X size={15} strokeWidth={2.2} style={{ opacity: 0.55 }} />{c.them}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section style={{ background: p.darkBand, padding: "66px 0" }}>
        <div className="vf-4col" style={{ maxWidth: 1240, margin: "0 auto", padding: "0 32px", display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 24 }}>
          {STATS.map((s) => (
            <div key={s.l} style={{ textAlign: "center" }}>
              <div className="sg" style={{ fontSize: 46, fontWeight: 700, color: "#fff", letterSpacing: "-1.5px" }}>{s.v}</div>
              <div style={{ fontSize: 14, color: "rgba(255,255,255,.62)", fontWeight: 500, marginTop: 4 }}>{s.l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ADVISOR ── */}
      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "82px 32px" }}>
        <div className="vf-2col" style={{ display: "grid", gridTemplateColumns: "1.05fr 1fr", gap: 56, alignItems: "center" }}>
          <div style={{ borderRadius: 22, overflow: "hidden", border: `1px solid ${p.hair}`, boxShadow: `0 30px 70px ${p.cardShadow}`, aspectRatio: "5 / 4", background: p.resultBg, display: "flex", alignItems: "center", justifyContent: "center", color: p.inkSoft, fontSize: 13 }}>
            Team / desk photo
          </div>
          <div>
            <Eyebrow label="Real people" />
            <h2 className="sg" style={{ fontSize: 38, fontWeight: 700, letterSpacing: "-1.1px", color: p.ink, margin: "12px 0 16px", lineHeight: 1.1 }}>A dedicated account manager who&apos;s seen every market</h2>
            <p style={{ fontSize: 16.5, lineHeight: 1.65, color: p.inkSoft, marginBottom: 24 }}>Not a chatbot, not a ticket queue. You get one experienced broker who knows your portfolio, your goals, and your risk appetite — and has navigated 2008, 2020 and everything since.</p>
            <div style={{ display: "flex", gap: 30, flexWrap: "wrap" }}>
              {ADVISOR_STATS.map((a) => (
                <div key={a.l}><div className="sg" style={{ fontSize: 30, fontWeight: 700, color: p.accent, letterSpacing: "-.8px" }}>{a.n}</div><div style={{ fontSize: 13, color: p.inkSoft, fontWeight: 500 }}>{a.l}</div></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── APP MOCK ── */}
      <section style={{ background: p.bandBg, padding: "78px 0", borderTop: `1px solid ${p.hair}`, borderBottom: `1px solid ${p.hair}` }}>
        <div className="vf-2col" style={{ maxWidth: 1240, margin: "0 auto", padding: "0 32px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 54, alignItems: "center" }}>
          <div>
            <Eyebrow label="One portfolio" />
            <h2 className="sg" style={{ fontSize: 38, fontWeight: 700, letterSpacing: "-1.1px", color: p.ink, margin: "12px 0 16px", lineHeight: 1.1 }}>Every asset class, one personalised SIP</h2>
            <p style={{ fontSize: 16.5, lineHeight: 1.65, color: p.inkSoft, marginBottom: 26 }}>Stocks, mutual funds, equity, debt and commodities — rebalanced to your goals automatically. One number to track, one app, one advisor behind it.</p>
            <div style={{ display: "flex", flexDirection: "column", gap: 13 }}>
              {APP_POINTS.map((pt) => (
                <div key={pt} style={{ display: "flex", alignItems: "center", gap: 13 }}>
                  <div style={{ width: 26, height: 26, borderRadius: 8, background: p.accentSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{tick(15, 3)}</div>
                  <span style={{ fontSize: 15, color: p.ink, fontWeight: 500 }}>{pt}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <div style={{ width: 300, background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 28, padding: 18, boxShadow: `0 30px 70px ${p.cardShadow}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, padding: "4px 4px 0" }}>
                <div><div style={{ fontSize: 12, color: p.inkSoft, fontWeight: 500 }}>Portfolio value</div><div className="sg" style={{ fontSize: 26, fontWeight: 700, color: p.ink, letterSpacing: "-.6px" }}>₹18,42,910</div></div>
                <div style={{ background: p.accentSoft, color: p.accent2dark, fontSize: 13, fontWeight: 700, padding: "6px 10px", borderRadius: 9 }}>+14.2%</div>
              </div>
              <div style={{ height: 90, borderRadius: 14, background: p.chartBg, position: "relative", overflow: "hidden", marginBottom: 16 }}>
                <svg viewBox="0 0 300 90" preserveAspectRatio="none" style={{ width: "100%", height: "100%" }}>
                  <path d="M0,70 C40,60 60,40 90,46 C120,52 140,20 175,28 C210,36 240,12 300,8" fill="none" stroke={p.accent} strokeWidth={3} />
                  <path d="M0,70 C40,60 60,40 90,46 C120,52 140,20 175,28 C210,36 240,12 300,8 L300,90 L0,90 Z" fill={p.accentFaint} />
                </svg>
              </div>
              {HOLDINGS.map((h) => (
                <div key={h.i} style={{ display: "flex", alignItems: "center", gap: 11, padding: "9px 4px" }}>
                  <div style={{ width: 32, height: 32, borderRadius: 9, background: h.yellow ? "rgba(250,184,4,.18)" : "rgba(0,37,142,.10)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, color: h.yellow ? "#C98A00" : p.accent }}>{h.i}</div>
                  <div style={{ flex: 1 }}><div style={{ fontSize: 13.5, fontWeight: 600, color: p.ink }}>{h.n}</div><div style={{ fontSize: 11.5, color: p.inkSoft }}>{h.t}</div></div>
                  <div style={{ textAlign: "right" }}><div style={{ fontSize: 13, fontWeight: 700, color: p.ink }}>{h.v}</div><div style={{ fontSize: 11.5, fontWeight: 600, color: "#0E9F6E" }}>{h.p}</div></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "82px 32px" }}>
        <div style={{ textAlign: "center", maxWidth: 580, margin: "0 auto 44px" }}>
          <Eyebrow label="Investors talk" />
          <h2 className="sg" style={{ fontSize: 38, fontWeight: 700, letterSpacing: "-1.1px", color: p.ink, margin: "12px 0 18px", lineHeight: 1.1 }}>Trusted by families, founders &amp; first-timers</h2>
          <a href={GOOGLE_URL} target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 11, background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 100, padding: "9px 18px 9px 15px", textDecoration: "none", boxShadow: `0 6px 18px ${p.cardShadow}` }}>
            <svg width="19" height="19" viewBox="0 0 48 48"><path fill="#4285F4" d="M45.1 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h11.8c-.5 2.7-2 5-4.4 6.6v5.5h7.1c4.1-3.8 6.6-9.5 6.6-16.1z" /><path fill="#34A853" d="M24 46c5.9 0 10.9-2 14.5-5.4l-7.1-5.5c-2 1.3-4.5 2.1-7.4 2.1-5.7 0-10.5-3.8-12.2-9H4.5v5.7C8.1 41.1 15.4 46 24 46z" /><path fill="#FBBC05" d="M11.8 28.2c-.4-1.3-.7-2.7-.7-4.2s.2-2.9.7-4.2v-5.7H4.5C3 17.1 2.1 20.4 2.1 24s.9 6.9 2.4 9.9l7.3-5.7z" /><path fill="#EA4335" d="M24 10.8c3.2 0 6.1 1.1 8.4 3.3l6.3-6.3C34.9 4.1 29.9 2 24 2 15.4 2 8.1 6.9 4.5 14.1l7.3 5.7c1.7-5.2 6.5-9 12.2-9z" /></svg>
            <span style={{ fontSize: 14.5, fontWeight: 700, color: p.ink }}>4.8</span>
            <span style={{ color: p.accent2, fontSize: 13, letterSpacing: "1.5px" }}>★★★★★</span>
            <span style={{ fontSize: 13.5, color: p.inkSoft, fontWeight: 500 }}>on Google</span>
          </a>
        </div>
        <div className="vf-3col" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 22 }}>
          {TESTIMONIALS.map((t) => {
            const fg = t.hue === "accent" ? p.accent : t.hue;
            const bg = t.hue === "accent" ? "rgba(0,37,142,.10)" : t.hue === "#7C3AED" ? "rgba(124,58,237,.15)" : "rgba(250,184,4,.2)";
            return (
              <div key={t.n} style={{ background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 18, padding: 28, display: "flex", flexDirection: "column" }}>
                <div style={{ fontSize: 15, color: p.accent2, marginBottom: 13, letterSpacing: "2px" }}>★★★★★</div>
                <p style={{ fontSize: 15, lineHeight: 1.6, color: p.ink, fontWeight: 450, flex: 1 }}>&ldquo;{t.q}&rdquo;</p>
                <div style={{ display: "flex", alignItems: "center", gap: 11, marginTop: 20 }}>
                  <div style={{ width: 40, height: 40, borderRadius: "50%", background: bg, color: fg, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 15 }}>{t.in}</div>
                  <div><div style={{ fontSize: 14, fontWeight: 700, color: p.ink }}>{t.n}</div><div style={{ fontSize: 12.5, color: p.inkSoft }}>{t.r}</div></div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* ── MARKET INSIGHTS / BLOG ── */}
      {livePosts.length > 0 && (
      <section style={{ background: p.bandBg, padding: "80px 0", borderTop: `1px solid ${p.hair}`, borderBottom: `1px solid ${p.hair}` }}>
        <Container>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 40, flexWrap: "wrap", gap: 18 }}>
            <div style={{ maxWidth: 600 }}>
              <Eyebrow label="Market insights" />
              <h2 className="sg" style={{ fontSize: 38, fontWeight: 700, letterSpacing: "-1.1px", color: p.ink, margin: "12px 0 10px", lineHeight: 1.1 }}>Latest corporate updates</h2>
              <p style={{ fontSize: 16, color: p.inkSoft, lineHeight: 1.6 }}>AI-curated company updates and market news — the same intelligence that powers your Portfolio Pulse.</p>
            </div>
            <Link href="/blog" style={{ display: "inline-flex", alignItems: "center", gap: 6, color: p.accent, fontWeight: 600, fontSize: 14.5, textDecoration: "none", whiteSpace: "nowrap" }}>View all <ArrowRight size={16} strokeWidth={2.2} /></Link>
          </div>
          <div className="vf-3col" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 22 }}>
            {livePosts.slice(0, 6).map((post) => (
              <article key={post.id} {...cardHover(p)} style={{ background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 18, overflow: "hidden", transition: "transform .2s,box-shadow .2s", display: "flex", flexDirection: "column" }}>
                <div style={{ height: 7, background: "linear-gradient(90deg,#00258E,#2E6BFF)" }} />
                <div style={{ padding: 24, display: "flex", flexDirection: "column", flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                    <span style={{ fontSize: 11.5, fontWeight: 700, color: p.accent, background: p.accentSoft, padding: "3px 9px", borderRadius: 7 }}>{post.tag}</span>
                    {post.date && <span style={{ fontSize: 12.5, color: p.inkSoft }}>{post.date}</span>}
                  </div>
                  <h3 className="sg" style={{ fontSize: 18, fontWeight: 700, color: p.ink, marginBottom: 8, lineHeight: 1.3 }}>{post.heading}</h3>
                  <p style={{ fontSize: 14, color: p.inkSoft, lineHeight: 1.6, flex: 1 }}>{post.summary}</p>
                  <a href={post.url ?? "#"} {...(post.url ? { target: "_blank", rel: "noopener noreferrer" } : {})} style={{ display: "inline-flex", alignItems: "center", gap: 6, marginTop: 16, color: p.accent, fontWeight: 600, fontSize: 14, textDecoration: "none" }}>Read more <ArrowRight size={15} strokeWidth={2.2} /></a>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>
      )}

      {/* ── FAQ ── */}
      <section id="faq" style={{ background: p.bandBg, padding: "78px 0", borderTop: `1px solid ${p.hair}` }}>
        <div style={{ maxWidth: 820, margin: "0 auto", padding: "0 32px" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <Eyebrow label="Questions" />
            <h2 className="sg" style={{ fontSize: 38, fontWeight: 700, letterSpacing: "-1.1px", color: p.ink, margin: "12px 0", lineHeight: 1.1 }}>Good to know</h2>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {FAQS.map((f, i) => {
              const isOpen = openFaq === i;
              return (
                <div key={f.q} style={{ background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 14, overflow: "hidden" }}>
                  <button onClick={() => setOpenFaq(isOpen ? -1 : i)} aria-expanded={isOpen}
                    style={{ width: "100%", padding: "20px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", gap: 16, background: "transparent", border: "none", textAlign: "left" }}>
                    <span style={{ fontSize: 16, fontWeight: 600, color: p.ink }}>{f.q}</span>
                    <span style={{ fontSize: 22, fontWeight: 400, color: p.accent, transform: isOpen ? "rotate(45deg)" : "rotate(0deg)", transition: "transform .25s", flexShrink: 0 }}>+</span>
                  </button>
                  <div style={{ maxHeight: isOpen ? 260 : 0, overflow: "hidden", transition: "max-height .3s ease" }}>
                    <p style={{ padding: "0 24px 22px", fontSize: 14.5, lineHeight: 1.65, color: p.inkSoft }}>{f.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "84px 32px" }}>
        <div style={{ background: p.ctaBg, borderRadius: 28, padding: "60px 48px", position: "relative", overflow: "hidden", textAlign: "center" }}>
          <div style={{ position: "absolute", top: -60, right: -40, width: 300, height: 300, background: "radial-gradient(circle,rgba(250,184,4,.28),transparent 65%)", pointerEvents: "none" }} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <h2 className="sg" style={{ fontSize: 42, fontWeight: 700, letterSpacing: "-1.3px", color: "#fff", marginBottom: 14, lineHeight: 1.08 }}>Your money deserves a real partner</h2>
            <p style={{ fontSize: 17, color: "rgba(255,255,255,.78)", maxWidth: 520, margin: "0 auto 30px", lineHeight: 1.6 }}>Open a free account in minutes. Get your dedicated advisor and your first AI Portfolio Pulse this week.</p>
            <div style={{ display: "flex", gap: 13, justifyContent: "center", flexWrap: "wrap" }}>
              <a href={ONBOARDING_URL} target="_blank" rel="noopener noreferrer" onMouseOver={(e) => (e.currentTarget.style.transform = "translateY(-2px)")} onMouseOut={(e) => (e.currentTarget.style.transform = "translateY(0)")}
                style={{ background: p.accent2, color: "#001D47", textDecoration: "none", borderRadius: 13, padding: "16px 30px", fontSize: 16, fontWeight: 700, cursor: "pointer", transition: "transform .15s" }}>Open free account →</a>
              <button onClick={open} style={{ background: "rgba(255,255,255,.12)", color: "#fff", border: "1px solid rgba(255,255,255,.3)", borderRadius: 13, padding: "16px 28px", fontSize: 16, fontWeight: 600, cursor: "pointer" }}>Request a callback</button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
