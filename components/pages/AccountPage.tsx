"use client";
import { useState } from "react";
import Link from "next/link";
import { Smartphone, ArrowRight, ShieldCheck } from "lucide-react";
import { usePalette } from "@/lib/palette";
import { MOBILE_RE } from "@/lib/validation";
import { ONBOARDING_URL } from "@/lib/content";

export default function AccountPage() {
  const p = usePalette();
  const [step, setStep] = useState<"mobile" | "verify">("mobile");
  const [mobile, setMobile] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const masked = mobile ? `+91 ${mobile.slice(0, 2)}xxxx${mobile.slice(-2)}` : "";

  const submitMobile = async () => {
    if (!MOBILE_RE.test(mobile)) { setError("Enter a valid 10-digit mobile number"); return; }
    setError(""); setBusy(true);
    try {
      // capture the number into the lead pipeline; OTP/registration is wired later
      await fetch("/api/account-register", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile, company: "" }),
      });
    } catch { /* non-blocking */ }
    setBusy(false);
    setStep("verify");
  };

  return (
    <main className="vf-login" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", minHeight: "calc(100vh - 110px)" }}>
      {/* left welcome panel */}
      <div style={{ position: "relative", overflow: "hidden", minHeight: 360, background: "linear-gradient(135deg,#00258E,#001D47)" }}>
        <div style={{ position: "absolute", top: -60, right: -40, width: 340, height: 340, background: "radial-gradient(circle,rgba(250,184,4,.20),transparent 65%)" }} />
        <div style={{ position: "absolute", left: 46, bottom: 46, zIndex: 1, maxWidth: 400 }}>
          <h2 className="sg" style={{ fontSize: 30, fontWeight: 700, color: "#fff", letterSpacing: "-.6px", lineHeight: 1.15, marginBottom: 10 }}>Your account, the modern way</h2>
          <p style={{ fontSize: 15.5, lineHeight: 1.55, color: "rgba(255,255,255,.8)" }}>One number gets you in. Your portfolio, real-time exchange updates and a dedicated advisor — all in one place.</p>
        </div>
      </div>

      {/* right card */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", padding: "50px 40px", background: p.bandBg }}>
        <div style={{ width: "100%", maxWidth: 420, background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 22, padding: "38px 34px", boxShadow: `0 24px 60px ${p.cardShadow}` }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 11, marginBottom: 22 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/vishwas-symbol.png" alt="Vishwas Fincap" width={44} height={44} />
            <span className="sg" style={{ fontSize: 24, fontWeight: 700, color: p.ink }}>Vishwas <span style={{ fontSize: 12, letterSpacing: "2px", color: p.accent2 }}>FINCAP</span></span>
          </div>

          {step === "mobile" ? (
            <>
              <div style={{ width: 50, height: 50, borderRadius: 14, background: p.accentSoft, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                <Smartphone size={24} color={p.accent} strokeWidth={1.8} />
              </div>
              <h1 className="sg" style={{ fontSize: 24, fontWeight: 700, color: p.ink, textAlign: "center", marginBottom: 6 }}>Log in to your account</h1>
              <p style={{ fontSize: 14, color: p.inkSoft, textAlign: "center", marginBottom: 24, lineHeight: 1.5 }}>Enter your registered mobile number and we&apos;ll text a one-time code to sign you in.</p>

              <label style={{ fontSize: 13, fontWeight: 600, color: p.ink, display: "block", marginBottom: 8 }}>Mobile number</label>
              <div style={{ display: "flex", alignItems: "stretch", border: `1px solid ${error ? p.neg : p.hairStrong}`, borderRadius: 12, overflow: "hidden", background: p.cardBg }}>
                <span style={{ display: "flex", alignItems: "center", padding: "0 14px", fontSize: 15, fontWeight: 600, color: p.inkSoft, background: p.bandBg, borderRight: `1px solid ${p.hair}` }}>+91</span>
                <input value={mobile} onChange={(e) => setMobile(e.target.value.replace(/\D/g, "").slice(0, 10))}
                  onKeyDown={(e) => { if (e.key === "Enter") submitMobile(); }}
                  placeholder="Mobile Number" inputMode="numeric" aria-label="Mobile number" autoFocus
                  style={{ flex: 1, padding: "15px 16px", border: "none", outline: "none", background: "transparent", color: p.ink, fontSize: 15.5, fontFamily: "inherit" }} />
              </div>
              {error && <div style={{ color: p.neg, fontSize: 12.5, marginTop: 6 }}>{error}</div>}

              <button onClick={submitMobile} disabled={busy}
                style={{ width: "100%", marginTop: 20, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: p.accent, color: "#fff", border: "none", borderRadius: 12, padding: 15, fontSize: 15.5, fontWeight: 700, cursor: busy ? "wait" : "pointer", boxShadow: `0 6px 18px ${p.accentGlow}`, opacity: busy ? 0.7 : 1 }}>
                {busy ? "Please wait…" : <>Continue <ArrowRight size={17} strokeWidth={2.4} /></>}
              </button>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 7, marginTop: 16, fontSize: 12.5, color: p.inkSoft }}>
                <ShieldCheck size={14} color={p.pos} /> Your number is encrypted and never shared.
              </div>

              <div style={{ marginTop: 22, paddingTop: 20, borderTop: `1px solid ${p.hair}`, textAlign: "center", fontSize: 13.5, color: p.inkSoft }}>
                New to Vishwas? <a href={ONBOARDING_URL} target="_blank" rel="noopener noreferrer" style={{ color: p.accent, fontWeight: 700, textDecoration: "none" }}>Open an account →</a>
                <div style={{ marginTop: 8 }}>Prefer to talk first? <Link href="/contact" style={{ color: p.accent, fontWeight: 600, textDecoration: "none" }}>Request a callback</Link></div>
              </div>
            </>
          ) : (
            <>
              <h1 className="sg" style={{ fontSize: 23, fontWeight: 700, color: p.ink, textAlign: "center", marginBottom: 6 }}>Verify your number</h1>
              <p style={{ fontSize: 14, color: p.inkSoft, textAlign: "center", marginBottom: 22, lineHeight: 1.5 }}>We&apos;ll text a 6-digit code to <b style={{ color: p.ink }}>{masked}</b>.</p>

              <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 18 }}>
                {Array.from({ length: 6 }).map((_, i) => (
                  <input key={i} disabled maxLength={1} aria-label={`Digit ${i + 1}`}
                    style={{ width: 44, height: 52, textAlign: "center", fontSize: 20, fontWeight: 700, color: p.ink, border: `1px solid ${p.hairStrong}`, borderRadius: 11, background: p.bandBg, fontFamily: "inherit" }} />
                ))}
              </div>

              <div style={{ background: p.accentFaint, border: `1px solid ${p.accentSoft}`, borderRadius: 12, padding: "13px 15px", fontSize: 13, color: p.inkSoft, lineHeight: 1.5, textAlign: "center", marginBottom: 18 }}>
                🔒 OTP sign-in is launching soon. We&apos;ve noted your number — we&apos;ll be in touch.
              </div>

              <button onClick={() => { setStep("mobile"); setMobile(""); }}
                style={{ width: "100%", background: "transparent", color: p.accent, border: `1.5px solid ${p.hairStrong}`, borderRadius: 12, padding: 13, fontSize: 14.5, fontWeight: 600, cursor: "pointer" }}>
                Use a different number
              </button>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
