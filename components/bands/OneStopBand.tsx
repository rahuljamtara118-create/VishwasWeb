"use client";
import { Check, TrendingUp, ShieldCheck, FileText } from "lucide-react";

const ROWS = [
  { icon: TrendingUp, t: "Investing — stocks, MF, debt & commodities" },
  { icon: ShieldCheck, t: "Insurance — life, health & vehicle" },
  { icon: FileText, t: "Taxes — GST, ITR & advisory" },
];

export default function OneStopBand() {
  return (
    <div style={{ maxWidth: 1240, margin: "0 auto", padding: "70px clamp(16px, 4vw, 32px)" }}>
      <div className="vf-2col" style={{ background: "linear-gradient(135deg,#00258E,#001D47)", borderRadius: 24, padding: 48, display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 40, alignItems: "center", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: -50, right: -30, width: 280, height: 280, background: "radial-gradient(circle,rgba(250,184,4,.22),transparent 65%)", pointerEvents: "none" }} />
        <div style={{ position: "relative" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "#FAB804", color: "#001D47", fontSize: 10.5, fontWeight: 800, letterSpacing: ".4px", padding: "4px 11px", borderRadius: 100, marginBottom: 14 }}>
            <Check size={12} strokeWidth={3.4} /> ONE ROOF
          </span>
          <h2 className="sg" style={{ fontSize: 32, fontWeight: 700, color: "#fff", letterSpacing: "-1px", lineHeight: 1.1, marginBottom: 12 }}>Investing, insurance &amp; taxes — one advisor, zero juggling</h2>
          <p style={{ fontSize: 15.5, lineHeight: 1.6, color: "rgba(255,255,255,.8)" }}>Most brokers stop at trades. Vishwas carries your whole financial life, coordinated by one person who actually knows you.</p>
        </div>
        <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 12 }}>
          {ROWS.map((r) => (
            <div key={r.t} style={{ display: "flex", alignItems: "center", gap: 14, background: "rgba(255,255,255,.08)", border: "1px solid rgba(255,255,255,.14)", borderRadius: 14, padding: "16px 18px" }}>
              <r.icon size={24} color="#FAB804" strokeWidth={1.8} style={{ flexShrink: 0 }} />
              <span style={{ fontSize: 15, fontWeight: 600, color: "#fff" }}>{r.t}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
