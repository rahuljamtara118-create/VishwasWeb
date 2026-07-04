"use client";
import { useState } from "react";
import { Check, X, Minus } from "lucide-react";
import { usePalette } from "@/lib/palette";
import { Eyebrow } from "@/components/ui";
import { COMPARE_ROWS } from "@/lib/content";

/** Small qualitative-answer chip: green check for Yes, muted X for No, neutral dash otherwise (e.g. "Limited", "Paid extra"). */
function Answer({ v, dim }: { v: string; dim?: boolean }) {
  const p = usePalette();
  if (v === "Yes") return <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 14, fontWeight: 600, color: dim ? p.inkSoft : p.ink }}><Check className="vf-pop" style={{ ["--d" as string]: "0.4s" }} size={15} strokeWidth={2.6} color={p.accent2dark} />{v}</span>;
  if (v === "No") return <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 14, color: p.inkSoft }}><X size={14} strokeWidth={2.2} style={{ opacity: 0.55 }} />{v}</span>;
  return <span style={{ display: "inline-flex", alignItems: "center", gap: 6, fontSize: 14, color: p.inkSoft }}><Minus size={14} strokeWidth={2.2} style={{ opacity: 0.55 }} />{v}</span>;
}

export default function ComparisonStrip() {
  const p = usePalette();
  const [openRow, setOpenRow] = useState(0);

  return (
    <section style={{ maxWidth: 1080, margin: "0 auto", padding: "82px 32px" }}>
      {/* zero-size marker: makes the reveal observer treat this as a stagger-host
          (so the section doesn't block-fade) and lets the rows choreograph. */}
      <span className="vf-stagger" aria-hidden="true" style={{ display: "none" }} />
      <div style={{ textAlign: "center", maxWidth: 620, margin: "0 auto 44px" }}>
        <Eyebrow label="The difference" />
        <h2 className="sg" style={{ fontSize: 38, fontWeight: 700, letterSpacing: "-1.1px", color: p.ink, margin: "12px 0", lineHeight: 1.1 }}>What you get with Vishwas</h2>
      </div>

      {/* Desktop / tablet: 3-column table */}
      <div className="vf-compare-desktop" style={{ background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 22, overflow: "hidden", boxShadow: `0 20px 50px ${p.cardShadow}` }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 1fr" }}>
          <div style={{ padding: "20px 26px", background: p.bandBg }} />
          <div style={{ padding: "20px 20px", background: p.accent, color: "#fff", display: "flex", alignItems: "center", gap: 9, fontWeight: 700, fontSize: 14.5 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/vishwas-symbol.png" alt="" width={22} height={22} />Vishwas
          </div>
          <div style={{ padding: "20px 20px", background: p.bandBg, color: p.inkSoft, fontWeight: 700, fontSize: 14.5, display: "flex", alignItems: "center" }}>Discount brokers</div>
          {COMPARE_ROWS.map((c, i) => {
            const dir = i % 2 === 0 ? "vf-crow-l" : "vf-crow-r";
            const d = { ["--d" as string]: `${i * 0.09}s` };
            return (
              <div key={c.k} style={{ display: "contents" }}>
                <div className={`vf-crow ${dir}`} style={{ padding: "18px 26px", fontSize: 14, fontWeight: 600, color: p.ink, borderTop: `1px solid ${p.hair}`, ...d }}>{c.k}</div>
                <div className={`vf-crow ${dir}`} style={{ padding: "18px 20px", borderTop: `1px solid ${p.hair}`, background: p.accentFaint, display: "flex", alignItems: "center", ...d }}><Answer v={c.us} /></div>
                <div className={`vf-crow ${dir}`} style={{ padding: "18px 20px", borderTop: `1px solid ${p.hair}`, display: "flex", alignItems: "center", ...d }}><Answer v={c.discount} dim /></div>
              </div>
            );
          })}
        </div>
        <div style={{ padding: "12px 26px 20px", borderTop: `1px solid ${p.hair}`, background: p.bandBg }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: p.inkSoft, marginBottom: 10 }}>vs. other full-service brokers</div>
          <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 1fr" }}>
            {COMPARE_ROWS.map((c) => (
              <div key={c.k} style={{ display: "contents" }}>
                <div style={{ padding: "6px 0", fontSize: 13.5, color: p.inkSoft }}>{c.k}</div>
                <div />
                <div style={{ padding: "6px 0" }}><Answer v={c.full} dim /></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile: accordion — one row per metric, expand to see all three columns */}
      <div className="vf-compare-mobile" style={{ flexDirection: "column", gap: 10 }}>
        {COMPARE_ROWS.map((c, i) => {
          const isOpen = openRow === i;
          return (
            <div key={c.k} style={{ background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 14, overflow: "hidden" }}>
              <button onClick={() => setOpenRow(isOpen ? -1 : i)} aria-expanded={isOpen}
                style={{ width: "100%", padding: "16px 18px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, cursor: "pointer", background: "transparent", border: "none", textAlign: "left" }}>
                <span style={{ fontSize: 14.5, fontWeight: 600, color: p.ink }}>{c.k}</span>
                <span style={{ display: "flex", alignItems: "center", gap: 10, flexShrink: 0 }}>
                  <Answer v={c.us} />
                  <span style={{ fontSize: 20, fontWeight: 400, color: p.accent, transform: isOpen ? "rotate(45deg)" : "rotate(0deg)", transition: "transform .25s" }}>+</span>
                </span>
              </button>
              <div style={{ maxHeight: isOpen ? 160 : 0, overflow: "hidden", transition: "max-height .42s cubic-bezier(.22,.61,.36,1)" }}>
                <div style={{ padding: "0 18px 16px", display: "flex", flexDirection: "column", gap: 8, borderTop: `1px solid ${p.hair}`, paddingTop: 12 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5 }}><span style={{ color: p.inkSoft }}>Vishwas</span><Answer v={c.us} /></div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5 }}><span style={{ color: p.inkSoft }}>Discount brokers</span><Answer v={c.discount} dim /></div>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13.5 }}><span style={{ color: p.inkSoft }}>Other full-service brokers</span><Answer v={c.full} dim /></div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
