"use client";
import Link from "next/link";
import { usePalette } from "@/lib/palette";
import { FOOT_COLS, REG } from "@/lib/content";

const LINKMAP: Record<string, string> = {
  "About us": "/about", "Our advisors": "/about", Pricing: "/#pricing", Contact: "/contact",
  "Life Insurance": "/insurance", "Health Insurance": "/insurance", "Tax Filing": "/tax", "Goal Planning": "/tax",
  "Stocks & ETFs": "/broking", "Mutual Funds": "/broking", "SIP Calculator": "/#top", Commodities: "/broking", "Bonds & Debt": "/broking",
};

export default function Footer() {
  const p = usePalette();
  return (
    <footer style={{ background: p.darkBand, padding: "60px 0 30px", color: "rgba(255,255,255,.7)" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 32px" }}>
        <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 1fr", gap: 40, paddingBottom: 40, borderBottom: "1px solid rgba(255,255,255,.12)" }} className="vf-foot-grid">
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/vishwas-symbol.png" alt="" width={36} height={36} />
              <span className="sg" style={{ fontSize: 20, fontWeight: 700, color: "#fff" }}>
                Vishwas <span style={{ fontSize: 11, letterSpacing: "2px", color: p.accent2 }}>FINCAP</span>
              </span>
            </div>
            <p style={{ fontSize: 14, lineHeight: 1.6, maxWidth: 300 }}>
              One-stop wealth management — investing, insurance and taxes, backed by AI and decades of broking experience.
            </p>
            <p style={{ fontSize: 12.5, lineHeight: 1.7, marginTop: 16, color: "rgba(255,255,255,.5)" }}>
              SEBI Reg {REG.sebi} · CDSL {REG.cdsl} · NSE {REG.nse}<br />Member NSE · BSE · MCX · AMFI-registered
            </p>
          </div>
          {FOOT_COLS.map((col) => (
            <div key={col.h}>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#fff", textTransform: "uppercase", letterSpacing: ".5px", marginBottom: 15 }}>{col.h}</div>
              {col.items.map((it) => (
                <Link key={it} href={LINKMAP[it] ?? "#"} style={{ display: "block", fontSize: 14, color: "rgba(255,255,255,.66)", textDecoration: "none", marginBottom: 10 }}>{it}</Link>
              ))}
            </div>
          ))}
        </div>
        <div style={{ paddingTop: 24, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, fontSize: 12.5, color: "rgba(255,255,255,.5)" }}>
          <span>© 2026 Vishwas Fincap Services Pvt. Ltd. · CIN {REG.cin}. Investments are subject to market risks.</span>
          <span>SEBI Reg · Member NSE &amp; BSE · CDSL Depository Participant</span>
        </div>
      </div>
    </footer>
  );
}
