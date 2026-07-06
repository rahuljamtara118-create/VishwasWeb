"use client";
import Link from "next/link";
import { usePalette } from "@/lib/palette";
import {
  FOOT_COLS, REG, CONTACT, SOCIAL, APP_LINKS, FOOT_RESOURCES,
  FOOT_REGULATORY, FOOT_AWARENESS, FOOT_EXTERNAL, FOOT_COMPLIANCE, REG_INSURANCE, BROKERAGE_DISCLAIMER, REGISTERED_ADDRESS, OLD_SITE_URL, type SocialKey,
} from "@/lib/content";

const LINKMAP: Record<string, string> = {
  "About us": "/about", "Our advisors": "/about", Pricing: "/#pricing", Contact: "/contact",
  "Life Insurance": "/insurance", "Health Insurance": "/insurance", "Tax Filing": "/tax", "Goal Planning": "/tax",
  "Stocks & ETFs": "/broking", "Mutual Funds": "/broking", "SIP Calculator": "/#top", Commodities: "/broking", "Bonds & Debt": "/broking",
};

const SOCIAL_PATHS: Record<SocialKey, string> = {
  facebook: "M14 9h2.5l.5-3H14V4.3c0-.86.24-1.45 1.47-1.45H17V.2A20 20 0 0 0 14.7 0C12.4 0 11 1.4 11 3.9V6H8.5v3H11v8h3V9z",
  linkedin: "M4.98 3.5A2.5 2.5 0 1 1 0 3.5a2.5 2.5 0 0 1 4.98 0zM0 8h5v13H0V8zm7.5 0h4.8v1.8h.07c.67-1.2 2.3-2.46 4.73-2.46C22 7.34 24 9.6 24 14v7h-5v-6.2c0-1.48-.03-3.4-2.07-3.4-2.07 0-2.39 1.62-2.39 3.3V21h-5V8z",
  instagram: "M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 0 1-1.38-.9 3.7 3.7 0 0 1-.9-1.38c-.16-.42-.36-1.06-.41-2.23C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07c-1.28.06-2.15.26-2.91.56-.79.3-1.46.72-2.13 1.38A5.9 5.9 0 0 0 .63 4.14c-.3.76-.5 1.63-.56 2.91C.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.06 1.28.26 2.15.56 2.91.3.79.72 1.46 1.38 2.13.67.66 1.34 1.08 2.13 1.38.76.3 1.63.5 2.91.56C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c1.28-.06 2.15-.26 2.91-.56a5.9 5.9 0 0 0 2.13-1.38 5.9 5.9 0 0 0 1.38-2.13c.3-.76.5-1.63.56-2.91.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.06-1.28-.26-2.15-.56-2.91a5.9 5.9 0 0 0-1.38-2.13A5.9 5.9 0 0 0 19.86.63c-.76-.3-1.63-.5-2.91-.56C15.67.01 15.26 0 12 0zm0 5.84A6.16 6.16 0 1 0 12 18.16 6.16 6.16 0 0 0 12 5.84zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm7.85-10.41a1.44 1.44 0 1 1-2.88 0 1.44 1.44 0 0 1 2.88 0z",
};

const HEAD: React.CSSProperties = { fontSize: 13, fontWeight: 700, color: "#fff", textTransform: "uppercase", letterSpacing: ".5px", marginBottom: 15 };
const ITEM: React.CSSProperties = { display: "block", fontSize: 14, color: "rgba(255,255,255,.66)", textDecoration: "none", marginBottom: 10 };

/** Internal paths ("/", "#") use Next Link; external (http/mailto/tel) open in a new tab. */
function FootLink({ href, label, style }: { href: string; label: string; style?: React.CSSProperties }) {
  const internal = href.startsWith("/") || href.startsWith("#");
  if (internal) return <Link href={href} style={{ ...ITEM, ...style }}>{label}</Link>;
  const ext = href.startsWith("http");
  return (
    <a href={href} style={{ ...ITEM, ...style }} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {label}
    </a>
  );
}

export default function Footer() {
  const p = usePalette();
  const hair = "1px solid rgba(255,255,255,.12)";
  return (
    <footer style={{ background: p.darkBand, padding: "60px 0 30px", color: "rgba(255,255,255,.7)" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto", padding: "0 32px" }}>
        {/* Row 1 — brand + primary link columns */}
        <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr 1fr 1fr 1fr", gap: 40, paddingBottom: 40, borderBottom: hair }} className="vf-foot-grid">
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
              Regd. Office: {REGISTERED_ADDRESS}<br />
              SEBI Reg {REG.sebi} · CDSL {REG.cdsl} · NSE {REG.nse}<br />Member NSE · BSE · MCX · AMFI-registered<br />
              <span style={{ color: "rgba(255,255,255,.42)" }}>
                Insurance by {REG_INSURANCE.entity} ·{" "}
                <a href={REG_INSURANCE.certificate} target="_blank" rel="noopener noreferrer" style={{ color: "rgba(255,255,255,.55)", textDecoration: "none" }}>IRDAI IMF Regn. {REG_INSURANCE.imf}</a>
              </span>
            </p>
          </div>
          {FOOT_COLS.map((col) => (
            <div key={col.h}>
              <div style={HEAD}>{col.h}</div>
              {col.items.map((it) => (
                <FootLink key={it} href={LINKMAP[it] ?? "#"} label={it} />
              ))}
            </div>
          ))}
          <div>
            <div style={HEAD}>Resources</div>
            {FOOT_RESOURCES.map((it) => (
              <FootLink key={it.label} href={it.href} label={it.label} />
            ))}
          </div>
        </div>

        {/* Row 2 — regulatory, awareness & external regulators */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1.3fr", gap: 40, padding: "36px 0", borderBottom: hair }} className="vf-foot-grid">
          <div>
            <div style={HEAD}>Policies &amp; Disclosures</div>
            {FOOT_REGULATORY.map((it) => (
              <FootLink key={it.label} href={it.href} label={it.label} />
            ))}
          </div>
          <div>
            <div style={HEAD}>Investor Awareness</div>
            {FOOT_AWARENESS.map((it) => (
              <FootLink key={it.label} href={it.href} label={it.label} />
            ))}
          </div>
          <div>
            <div style={HEAD}>Regulators &amp; Exchanges</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 24 }}>
              {FOOT_EXTERNAL.map((it) => (
                <FootLink key={it.label} href={it.href} label={it.label} style={{ fontSize: 13 }} />
              ))}
            </div>
          </div>
        </div>

        {/* Row 3 — social, apps & contact */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 24, padding: "28px 0", borderBottom: hair }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap" }}>
            <div style={{ display: "flex", gap: 10 }}>
              {SOCIAL.map((s) => (
                <a
                  key={s.icon} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} title={s.label}
                  style={{ width: 38, height: 38, borderRadius: 9, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(255,255,255,.08)", border: hair }}
                >
                  <svg width="17" height="17" viewBox="0 0 24 24" fill="rgba(255,255,255,.82)" aria-hidden="true">
                    <path d={SOCIAL_PATHS[s.icon]} />
                  </svg>
                </a>
              ))}
            </div>
            <div style={{ fontSize: 13.5, color: "rgba(255,255,255,.66)", display: "flex", gap: 18, flexWrap: "wrap" }}>
              <a href={CONTACT.phoneHref} style={{ color: "rgba(255,255,255,.82)", textDecoration: "none" }}>{CONTACT.phone}</a>
              <a href={CONTACT.phone2Href} style={{ color: "rgba(255,255,255,.82)", textDecoration: "none" }}>{CONTACT.phone2}</a>
              <a href={`mailto:${CONTACT.emailInfo}`} style={{ color: "rgba(255,255,255,.66)", textDecoration: "none" }}>{CONTACT.emailInfo}</a>
            </div>
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <AppBadge href={APP_LINKS.ios} top="Download on the" bottom="App Store" icon="apple" hair={hair} />
            <AppBadge href={APP_LINKS.android} top="Get it on" bottom="Google Play" icon="play" hair={hair} />
          </div>
        </div>

        {/* Bottom — copyright + SEBI-mandated grievance/disclosure line */}
        <div style={{ paddingTop: 24, display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, fontSize: 12.5, color: "rgba(255,255,255,.5)" }}>
          <span>© 2026 Vishwas Fincap Services Pvt. Ltd. · CIN {REG.cin}. Investments are subject to market risks.</span>
          <span style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            <a href={OLD_SITE_URL} target="_blank" rel="noopener noreferrer" style={{ color: "rgba(255,255,255,.72)", textDecoration: "none" }}>Visit our classic site ↗</a>
            <Link href="/privacy" style={{ color: "rgba(255,255,255,.5)", textDecoration: "none" }}>Privacy Policy</Link>
            <Link href="/terms" style={{ color: "rgba(255,255,255,.5)", textDecoration: "none" }}>Terms of Use</Link>
            {FOOT_COMPLIANCE.map((c) => (
              <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer" style={{ color: "rgba(255,255,255,.5)", textDecoration: "none" }}>{c.label}</a>
            ))}
            <a href="https://scores.sebi.gov.in/" target="_blank" rel="noopener noreferrer" style={{ color: "rgba(255,255,255,.5)", textDecoration: "none" }}>SEBI SCORES</a>
            <a href="https://smartodr.in/login" target="_blank" rel="noopener noreferrer" style={{ color: "rgba(255,255,255,.5)", textDecoration: "none" }}>Smart ODR</a>
            <a href={`mailto:${CONTACT.emailGrievance}`} style={{ color: "rgba(255,255,255,.5)", textDecoration: "none" }}>Grievances: {CONTACT.emailGrievance}</a>
            <a href={`mailto:${CONTACT.emailCompliance}`} style={{ color: "rgba(255,255,255,.5)", textDecoration: "none" }}>Compliance: {CONTACT.emailCompliance}</a>
          </span>
        </div>
        <div className="a11y-fineprint" style={{ paddingTop: 14, fontSize: 11.5, lineHeight: 1.7, color: "rgba(255,255,255,.4)" }}>
          {BROKERAGE_DISCLAIMER}
        </div>
        <div className="a11y-fineprint" style={{ paddingTop: 10, fontSize: 11.5, lineHeight: 1.7, color: "rgba(255,255,255,.4)" }}>
          Attention Investors: Prevent unauthorised transactions in your account — update your mobile number/email ID with your stock broker/depository participant.
          Receive alerts on your registered mobile/email for all debits and other important transactions directly from CDSL on the same day.
          KYC is a one-time exercise while dealing in securities markets. No need to issue cheques by investors while subscribing to an IPO — just write the bank account number and sign the application form.
        </div>
      </div>
    </footer>
  );
}

function AppBadge({ href, top, bottom, icon, hair }: { href: string; top: string; bottom: string; icon: "apple" | "play"; hair: string }) {
  return (
    <a
      href={href} target="_blank" rel="noopener noreferrer" aria-label={bottom}
      style={{ display: "flex", alignItems: "center", gap: 9, padding: "8px 14px", borderRadius: 10, background: "rgba(255,255,255,.06)", border: hair, textDecoration: "none", minWidth: 130 }}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="rgba(255,255,255,.9)" aria-hidden="true">
        {icon === "apple" ? (
          <path d="M16.4 12.7c0-2.2 1.8-3.3 1.9-3.4-1-1.5-2.6-1.7-3.2-1.7-1.4-.14-2.7.8-3.4.8-.7 0-1.8-.78-2.9-.76-1.5.02-2.9.86-3.6 2.2-1.6 2.7-.4 6.8 1.1 9 .74 1.1 1.6 2.3 2.8 2.26 1.1-.05 1.5-.72 2.9-.72 1.3 0 1.7.72 2.9.7 1.2-.02 2-1.1 2.7-2.2.86-1.3 1.2-2.5 1.2-2.6-.03-.01-2.3-.88-2.3-3.5zM14.2 5.9c.6-.74 1-1.76.9-2.8-.86.04-1.9.58-2.5 1.3-.56.64-1 1.7-.9 2.7.95.07 1.9-.48 2.5-1.2z" />
        ) : (
          <path d="M3.6 2.3c-.3.3-.5.8-.5 1.4v16.6c0 .6.2 1.1.5 1.4l.1.1L13 12.1v-.2L3.7 2.2l-.1.1zM16.3 15.2l-3.1-3.1v-.2l3.1-3.1.07.04 3.7 2.1c1.05.6 1.05 1.57 0 2.17l-3.7 2.1-.07.04zM15.6 15.9l-3.2-3.2-9.1 9.1c.35.37.92.42 1.57.05l10.7-6z" />
        )}
      </svg>
      <span style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
        <span style={{ fontSize: 9, color: "rgba(255,255,255,.6)", textTransform: "uppercase", letterSpacing: ".3px" }}>{top}</span>
        <span style={{ fontSize: 14, fontWeight: 600, color: "#fff" }}>{bottom}</span>
      </span>
    </a>
  );
}
