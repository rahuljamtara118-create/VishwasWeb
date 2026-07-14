"use client";
import { useState } from "react";
import { Landmark, Smartphone, Copy, Check, ArrowRight, ShieldCheck } from "lucide-react";
import { usePalette } from "@/lib/palette";
import { cardHover } from "@/components/ui";
import PageHero from "@/components/inner/PageHero";
import { BANK_ACCOUNTS, UPI_PORTAL_URL } from "@/lib/bank";

export default function FundTransferPage() {
  const p = usePalette();
  const [copied, setCopied] = useState<string | null>(null);

  const copy = (val: string) => {
    navigator.clipboard?.writeText(val).then(() => {
      setCopied(val);
      setTimeout(() => setCopied((c) => (c === val ? null : c)), 1500);
    }).catch(() => {});
  };

  return (
    <>
      <PageHero
        breadcrumb="Home › Fund Transfer"
        title="Fund transfer — bank accounts & UPI"
        subtitle="Add funds via NEFT / IMPS / RTGS to any account below, or pay instantly through the UPI portal."
        size={42}
      />

      <section style={{ maxWidth: 1240, margin: "0 auto", padding: "56px clamp(16px, 4vw, 32px) 30px" }}>
        {/* UPI card */}
        {/* overflow:hidden clips the glow — mobile fix is min-width, not overflow */}
        <div style={{ background: "linear-gradient(135deg,#00258E,#001D47)", borderRadius: 22, padding: "clamp(20px, 6vw, 32px) clamp(18px, 6vw, 36px)", display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap", position: "relative", overflow: "hidden", marginBottom: 40 }}>
          <div style={{ position: "absolute", top: -50, right: -30, width: 240, height: 240, background: "radial-gradient(circle,rgba(250,184,4,.22),transparent 65%)", pointerEvents: "none" }} />
          <div style={{ width: 60, height: 60, borderRadius: 16, background: "rgba(255,255,255,.14)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, position: "relative" }}>
            <Smartphone size={28} color="#fff" strokeWidth={1.8} />
          </div>
          <div style={{ flex: 1, minWidth: "min(260px, 100%)", position: "relative" }}>
            <h2 className="sg" style={{ fontSize: 22, fontWeight: 700, color: "#fff", marginBottom: 6 }}>Pay instantly via UPI</h2>
            <p style={{ fontSize: 15, color: "rgba(255,255,255,.82)", lineHeight: 1.55 }}>Use the secure UPI payment portal to add funds to your trading account in seconds.</p>
          </div>
          <a href={UPI_PORTAL_URL} target="_blank" rel="noopener noreferrer"
            style={{ display: "inline-flex", alignItems: "center", gap: 8, background: p.accent2, color: "#001D47", fontWeight: 700, fontSize: 15.5, padding: "14px 26px", borderRadius: 12, textDecoration: "none", position: "relative", whiteSpace: "nowrap" }}>
            Open UPI portal <ArrowRight size={17} strokeWidth={2.4} />
          </a>
        </div>

        {/* bank accounts */}
        <h2 className="sg" style={{ fontSize: 22, fontWeight: 700, color: p.ink, letterSpacing: "-.4px", marginBottom: 6 }}>Bank accounts (USCNBA)</h2>
        <p style={{ fontSize: 14.5, color: p.inkSoft, marginBottom: 22, lineHeight: 1.55 }}>Always transfer from your own bank account registered with us. Use your client code as the payment reference.</p>
        <div className="vf-3col" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 18 }}>
          {BANK_ACCOUNTS.map((b) => (
            <div key={b.account} {...cardHover(p)} style={{ background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 18, overflow: "hidden", transition: "transform .2s,box-shadow .2s", display: "flex", flexDirection: "column" }}>
              <div style={{ height: 7, background: "linear-gradient(90deg,#00258E,#2E6BFF)" }} />
              <div style={{ padding: 22 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 16 }}>
                  <div style={{ width: 42, height: 42, borderRadius: 11, background: p.accentSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Landmark size={20} color={p.accent} strokeWidth={1.8} />
                  </div>
                  <span className="sg" style={{ fontSize: 17, fontWeight: 700, color: p.ink }}>{b.bank}</span>
                </div>
                {[
                  { k: "Account No", v: b.account, copyable: true },
                  { k: "IFSC", v: b.ifsc, copyable: true },
                  { k: "Type", v: b.type },
                  { k: "Branch", v: b.branch },
                ].map((row) => (
                  <div key={row.k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, padding: "8px 0", borderTop: `1px solid ${p.hair}` }}>
                    <span style={{ fontSize: 12.5, color: p.inkSoft, fontWeight: 500 }}>{row.k}</span>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 7 }}>
                      <span className="sg" style={{ fontSize: 14, fontWeight: 700, color: p.ink }}>{row.v}</span>
                      {row.copyable && (
                        <button onClick={() => copy(row.v)} aria-label={`Copy ${row.k}`}
                          style={{ border: "none", background: "transparent", color: copied === row.v ? p.pos : p.inkSoft, cursor: "pointer", display: "flex", padding: 0 }}>
                          {copied === row.v ? <Check size={14} /> : <Copy size={14} />}
                        </button>
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 24, fontSize: 13, color: p.inkSoft }}>
          <ShieldCheck size={15} color={p.pos} /> Third-party transfers are not accepted as per regulatory norms.
        </div>
        <div style={{ marginTop: 8, fontSize: 13, color: p.inkSoft }}>
          Always cross-check account details against the official{" "}
          <a href="/Policy/BankDetails.pdf" target="_blank" rel="noopener noreferrer" style={{ color: p.accent, fontWeight: 600, textDecoration: "none" }}>USCNB bank details disclosure (PDF)</a>{" "}
          before transferring.
        </div>
      </section>
    </>
  );
}
