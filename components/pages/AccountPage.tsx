"use client";
import { useState } from "react";
import Link from "next/link";
import { usePalette } from "@/lib/palette";

const TABS = ["Email", "Code", "PAN"] as const;
const PLACEHOLDER: Record<(typeof TABS)[number], string> = {
  Email: "Enter email or login ID", Code: "Enter your client code", PAN: "Enter your PAN",
};

export default function AccountPage() {
  const p = usePalette();
  const [tab, setTab] = useState<(typeof TABS)[number]>("Email");
  const [notice, setNotice] = useState(false);

  const field: React.CSSProperties = {
    padding: "15px 16px", borderRadius: 12, border: `1px solid ${p.hairStrong}`,
    background: p.cardBg, color: p.ink, fontSize: 14.5, fontFamily: "inherit", outline: "none", width: "100%",
  };

  return (
    <main className="vf-login" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "calc(100vh - 110px)" }}>
      {/* left image panel */}
      <div style={{ position: "relative", background: "#0B1B3F", overflow: "hidden", minHeight: 360 }}>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg,#00258E,#001D47)", display: "flex", alignItems: "center", justifyContent: "center", color: "rgba(255,255,255,.35)", fontSize: 14 }}>Handshake / advisor photo</div>
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,rgba(0,29,71,.05),rgba(0,29,71,.55))", pointerEvents: "none" }} />
        <div style={{ position: "absolute", left: 46, bottom: 46, zIndex: 1, maxWidth: 380 }}>
          <h2 className="sg" style={{ fontSize: 28, fontWeight: 700, color: "#fff", letterSpacing: "-.6px", lineHeight: 1.15, marginBottom: 8 }}>Welcome back to Vishwas</h2>
          <p style={{ fontSize: 15, lineHeight: 1.55, color: "rgba(255,255,255,.78)" }}>Your portfolio, AI Portfolio Pulse and dedicated advisor — all in one place.</p>
        </div>
      </div>

      {/* right sign-in card */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "50px 40px", background: p.cardBg }}>
        <div style={{ width: "100%", maxWidth: 400 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 14 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/vishwas-symbol.png" alt="" width={42} height={42} />
            <span className="sg" style={{ fontSize: 23, fontWeight: 700, color: p.ink }}>Vishwas <span style={{ fontSize: 12, letterSpacing: "2px", color: p.accent2 }}>FINCAP</span></span>
          </div>
          <p style={{ fontSize: 14.5, color: p.inkSoft, marginBottom: 30 }}>Delivering on your trust, reliably and consistently.</p>
          <h1 className="sg" style={{ fontSize: 30, fontWeight: 700, color: p.ink, letterSpacing: "-.8px", marginBottom: 22 }}>Sign in</h1>

          <div style={{ display: "flex", gap: 4, background: p.bandBg, border: `1px solid ${p.hair}`, borderRadius: 13, padding: 5, marginBottom: 22 }}>
            {TABS.map((t) => {
              const active = tab === t;
              return (
                <button key={t} onClick={() => setTab(t)}
                  style={{ flex: 1, border: "none", cursor: "pointer", fontFamily: "inherit", fontSize: 14, fontWeight: 600, padding: 10, borderRadius: 9, background: active ? p.cardBg : "transparent", color: active ? p.accent : p.inkSoft, boxShadow: active ? "0 2px 8px rgba(11,27,63,.10)" : "none", transition: ".18s" }}>{t}</button>
              );
            })}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            <input placeholder={PLACEHOLDER[tab]} aria-label={PLACEHOLDER[tab]} style={field} />
            <input type="password" placeholder="Password" aria-label="Password" style={field} />
            <button onClick={() => setNotice(true)}
              style={{ background: p.accent, color: "#fff", border: "none", borderRadius: 12, padding: 15, fontSize: 15.5, fontWeight: 600, cursor: "pointer", boxShadow: `0 6px 18px ${p.accentGlow}`, marginTop: 4 }}>Sign in</button>
            {notice && <div style={{ fontSize: 13, color: p.accent2dark, fontWeight: 600, textAlign: "center" }}>Client dashboard launches soon — sign-in will activate then.</div>}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 2 }}>
              <a href="#" style={{ fontSize: 13.5, color: p.accent, fontWeight: 600, textDecoration: "none" }}>Forgot password?</a>
              <span style={{ fontSize: 12.5, color: "#9AA8C2" }}>Version 3.1.6</span>
            </div>
          </div>

          <div style={{ marginTop: 26, paddingTop: 22, borderTop: `1px solid ${p.hair}`, textAlign: "center", fontSize: 14, color: p.inkSoft }}>
            Don&apos;t have an account? <Link href="/contact" style={{ color: p.accent, fontWeight: 700, textDecoration: "none" }}>Open a Demat account →</Link>
          </div>
          <div style={{ marginTop: 18, background: p.bandBg, border: `1px solid ${p.hair}`, borderRadius: 12, padding: "13px 15px", fontSize: 12.5, color: p.inkSoft, textAlign: "center" }}>🔒 Full client dashboard coming soon — inner workings built in a later stage.</div>
        </div>
      </div>
    </main>
  );
}
