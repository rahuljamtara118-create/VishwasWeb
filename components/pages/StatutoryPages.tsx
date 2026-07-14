"use client";
/**
 * The six statutory pages rebuilt from the legacy ASP.NET site (Task 2 of the
 * migration brief). Content is compliance material — data lives in
 * lib/legal-data.ts and changes go through the Compliance Officer.
 */
import { usePalette } from "@/lib/palette";
import PageHero from "@/components/inner/PageHero";
import {
  KMP, ESCALATION_MATRIX, GRIEVANCE, AUTHORIZED_PERSONS, CYBER_SECURITY,
  POLICY_DOCS, CLIENT_PORTALS,
} from "@/lib/legal-data";
import { FileText, ExternalLink, ShieldAlert, Mail, Phone } from "lucide-react";

const GUTTER = "clamp(16px, 4vw, 32px)";

/* ── shared bits ────────────────────────────────────────────────────────── */

function Section({ children, narrow }: { children: React.ReactNode; narrow?: boolean }) {
  return <section style={{ maxWidth: narrow ? 860 : 1240, margin: "0 auto", padding: `54px ${GUTTER} 80px` }}>{children}</section>;
}

function DocList({ docs }: { docs: { label: string; href: string }[] }) {
  const p = usePalette();
  return (
    <div style={{ display: "grid", gap: 10 }}>
      {docs.map((d) => (
        <a key={d.href + d.label} href={d.href} target="_blank" rel="noopener noreferrer"
          style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none", background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 13, padding: "14px 18px", color: p.ink, fontSize: 14.5, fontWeight: 600 }}>
          <FileText size={17} color={p.accent} strokeWidth={1.9} style={{ flexShrink: 0 }} />
          <span style={{ flex: "1 1 auto", minWidth: 0 }}>{d.label}</span>
          <span style={{ fontSize: 12, color: p.inkSoft, fontWeight: 500, flexShrink: 0 }}>PDF ↗</span>
        </a>
      ))}
    </div>
  );
}

function EscalationTable() {
  const p = usePalette();
  return (
    <div style={{ background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 16, overflow: "hidden", boxShadow: `0 14px 40px ${p.cardShadow}` }}>
      <div className="vf-esc" style={{ display: "grid", gridTemplateColumns: "1.2fr 1.3fr 1.5fr 1fr", background: p.accent, color: "#fff" }}>
        {["Level", "Contact Person", "Email", "Hours"].map((h) => <div key={h} style={{ padding: "14px 18px", fontSize: 13, fontWeight: 700 }}>{h}</div>)}
      </div>
      {ESCALATION_MATRIX.map((e) => (
        <div key={e.level} className="vf-esc" style={{ display: "grid", gridTemplateColumns: "1.2fr 1.3fr 1.5fr 1fr", borderTop: `1px solid ${p.hair}` }}>
          <div style={{ padding: "15px 18px", fontSize: 14, fontWeight: 600, color: p.ink }}>{e.level}</div>
          <div style={{ padding: "15px 18px", fontSize: 14, color: p.inkSoft }}>{e.person}</div>
          <div style={{ padding: "15px 18px", fontSize: 13.5, fontWeight: 500, overflowWrap: "anywhere" }}>
            <a href={`mailto:${e.email}`} style={{ color: p.accent, textDecoration: "none" }}>{e.email}</a>
          </div>
          <div style={{ padding: "15px 18px", fontSize: 13.5, color: p.inkSoft }}>{e.hours}</div>
        </div>
      ))}
    </div>
  );
}

/* ── 1. /kmp-compliance-officer ─────────────────────────────────────────── */

export function KmpCompliancePage() {
  const p = usePalette();
  return (
    <>
      <PageHero breadcrumb="Home › Compliance › KMP & Compliance Officer" title="Key Managerial Personnel & Compliance Officer" size={40} />
      <Section>
        <p style={{ fontSize: 15.5, lineHeight: 1.7, color: p.inkSoft, maxWidth: 760, marginBottom: 30 }}>
          Details of the Key Managerial Personnel and the Compliance Officer of Vishwas Fincap Services Pvt. Ltd., published as required under SEBI regulations.
        </p>
        <div style={{ background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 16, overflow: "hidden", boxShadow: `0 14px 40px ${p.cardShadow}`, marginBottom: 40 }}>
          <div className="vf-esc" style={{ display: "grid", gridTemplateColumns: ".6fr 1.4fr 1.3fr 1fr 1.7fr", background: p.accent, color: "#fff" }}>
            {["S.No", "Name", "Designation", "Contact No.", "Email"].map((h) => <div key={h} style={{ padding: "14px 18px", fontSize: 13, fontWeight: 700 }}>{h}</div>)}
          </div>
          {KMP.map((k) => (
            <div key={k.sno} className="vf-esc" style={{ display: "grid", gridTemplateColumns: ".6fr 1.4fr 1.3fr 1fr 1.7fr", borderTop: `1px solid ${p.hair}` }}>
              <div style={{ padding: "15px 18px", fontSize: 14, color: p.inkSoft }}>{k.sno}</div>
              <div style={{ padding: "15px 18px", fontSize: 14, fontWeight: 600, color: p.ink }}>{k.name}</div>
              <div style={{ padding: "15px 18px", fontSize: 14, color: p.inkSoft }}>{k.designation}</div>
              <div style={{ padding: "15px 18px", fontSize: 13.5, color: p.inkSoft }}>{k.phone}</div>
              <div style={{ padding: "15px 18px", fontSize: 13.5, fontWeight: 500, overflowWrap: "anywhere" }}>
                <a href={`mailto:${k.email}`} style={{ color: p.accent, textDecoration: "none" }}>{k.email}</a>
              </div>
            </div>
          ))}
        </div>

        <h2 className="sg" style={{ fontSize: 24, fontWeight: 700, color: p.ink, marginBottom: 8 }}>Investor grievance escalation matrix</h2>
        <p style={{ fontSize: 14.5, lineHeight: 1.65, color: p.inkSoft, maxWidth: 760, marginBottom: 20 }}>
          For investor grievances, please write to <a href={`mailto:${GRIEVANCE.email}`} style={{ color: p.accent, fontWeight: 600, textDecoration: "none" }}>{GRIEVANCE.email}</a>. If unresolved, escalate to the Compliance Officer above. Unresolved grievances may also be escalated via{" "}
          <a href={GRIEVANCE.sebiScores} target="_blank" rel="noopener noreferrer" style={{ color: p.accent, fontWeight: 600, textDecoration: "none" }}>SEBI SCORES</a> or{" "}
          <a href={GRIEVANCE.smartOdr} target="_blank" rel="noopener noreferrer" style={{ color: p.accent, fontWeight: 600, textDecoration: "none" }}>Smart ODR</a>.
        </p>
        <EscalationTable />
      </Section>
    </>
  );
}

/* ── 2. /authorized-persons ─────────────────────────────────────────────── */

export function AuthorizedPersonsPage() {
  const p = usePalette();
  const apCodes = (a: (typeof AUTHORIZED_PERSONS)[number]) =>
    [a.nseAp && `NSE: ${a.nseAp}`, a.bseAp && `BSE: ${a.bseAp}`, a.mcxAp && `MCX: ${a.mcxAp}`].filter(Boolean);
  return (
    <>
      <PageHero breadcrumb="Home › Compliance › Authorized Persons" title="Authorized Persons" size={44} />
      <Section>
        <p style={{ fontSize: 15.5, lineHeight: 1.7, color: p.inkSoft, maxWidth: 760, marginBottom: 30 }}>
          Authorized Persons registered with Vishwas Fincap Services Pvt. Ltd. across NSE, BSE and MCX, as required by the exchanges. All listed persons are individuals with Active status.
        </p>

        {/* desktop table */}
        <div className="vf-ap-table" style={{ background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 16, overflow: "auto", boxShadow: `0 14px 40px ${p.cardShadow}` }}>
          <table style={{ borderCollapse: "collapse", width: "100%", minWidth: 900, fontSize: 13.5 }}>
            <thead>
              <tr style={{ background: p.accent, color: "#fff", textAlign: "left" }}>
                {["#", "Name", "Registration codes", "Constitution", "Status", "Address", "City", "PIN"].map((h) => (
                  <th key={h} style={{ padding: "13px 14px", fontSize: 12.5, fontWeight: 700, whiteSpace: "nowrap" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {AUTHORIZED_PERSONS.map((a) => (
                <tr key={a.sno} style={{ borderTop: `1px solid ${p.hair}` }}>
                  <td style={{ padding: "13px 14px", color: p.inkSoft }}>{a.sno}</td>
                  <td style={{ padding: "13px 14px", fontWeight: 600, color: p.ink, whiteSpace: "nowrap" }}>{a.name}</td>
                  <td style={{ padding: "13px 14px", color: p.inkSoft }}>{apCodes(a).map((c) => <div key={c as string}>{c}</div>)}</td>
                  <td style={{ padding: "13px 14px", color: p.inkSoft }}>{a.constitution}</td>
                  <td style={{ padding: "13px 14px" }}><span style={{ color: p.pos, fontWeight: 700 }}>{a.status}</span></td>
                  <td style={{ padding: "13px 14px", color: p.inkSoft, minWidth: 220 }}>{a.address}</td>
                  <td style={{ padding: "13px 14px", color: p.inkSoft, whiteSpace: "nowrap" }}>{a.city}</td>
                  <td style={{ padding: "13px 14px", color: p.inkSoft }}>{a.pincode}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* mobile cards */}
        <div className="vf-ap-cards" style={{ display: "none", gap: 14 }}>
          {AUTHORIZED_PERSONS.map((a) => (
            <div key={a.sno} style={{ background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 14, padding: 18 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 8, marginBottom: 6 }}>
                <div style={{ fontSize: 15.5, fontWeight: 700, color: p.ink }}>{a.sno}. {a.name}</div>
                <span style={{ color: p.pos, fontSize: 12.5, fontWeight: 700 }}>{a.status}</span>
              </div>
              <div style={{ fontSize: 13, color: p.inkSoft, lineHeight: 1.6 }}>
                {apCodes(a).map((c) => <div key={c as string} style={{ fontWeight: 600 }}>{c}</div>)}
                <div style={{ marginTop: 6 }}>{a.constitution}</div>
                <div>{a.address}</div>
                <div>{a.city} — {a.pincode}</div>
              </div>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}

/* ── 3. /cyber-security-incident ────────────────────────────────────────── */

export function CyberSecurityPage() {
  const p = usePalette();
  return (
    <>
      <PageHero breadcrumb="Home › Compliance › Cyber Security" title="Report a Cyber-Security Incident" size={42} />
      <Section narrow>
        <p style={{ fontSize: 15.5, lineHeight: 1.7, color: p.inkSoft, marginBottom: 28 }}>
          If you notice suspicious activity on your account, receive communication that appears to impersonate Vishwas Fincap, or believe you have found a security vulnerability affecting our systems, report it immediately using the contacts below. Please include what you observed, when, and any relevant screenshots — and do not share your password or OTP with anyone, including us.
        </p>
        <div style={{ display: "grid", gap: 14, marginBottom: 26 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 14, padding: "18px 20px" }}>
            <div style={{ width: 42, height: 42, borderRadius: 12, background: p.accentSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Mail size={19} color={p.accent} /></div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: p.inkSoft, textTransform: "uppercase", letterSpacing: ".4px" }}>Email</div>
              <a href={`mailto:${CYBER_SECURITY.email}`} style={{ fontSize: 15.5, fontWeight: 600, color: p.accent, textDecoration: "none", overflowWrap: "anywhere" }}>{CYBER_SECURITY.email}</a>
            </div>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 14, padding: "18px 20px" }}>
            <div style={{ width: 42, height: 42, borderRadius: 12, background: p.accentSoft, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><Phone size={19} color={p.accent} /></div>
            <div>
              <div style={{ fontSize: 12, fontWeight: 700, color: p.inkSoft, textTransform: "uppercase", letterSpacing: ".4px" }}>Support</div>
              <div style={{ fontSize: 15.5, fontWeight: 600, color: p.ink }}>{CYBER_SECURITY.phone}</div>
              <div style={{ fontSize: 13, color: p.inkSoft }}>{CYBER_SECURITY.hours}</div>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 12, alignItems: "flex-start", background: p.accentFaint, border: `1px solid ${p.accentSoft}`, borderRadius: 14, padding: "16px 18px", fontSize: 13.5, lineHeight: 1.6, color: p.inkSoft }}>
          <ShieldAlert size={18} color={p.accent} style={{ flexShrink: 0, marginTop: 2 }} />
          <span>Vishwas Fincap never asks for your password, OTP or full card details over phone, email or WhatsApp. See also the <a href="/Policy/ImpersonationCautionNotice-INVESTOR ALERT.pdf" target="_blank" rel="noopener noreferrer" style={{ color: p.accent, fontWeight: 600, textDecoration: "none" }}>Investor Alert — Impersonation Caution Notice</a>.</span>
        </div>
      </Section>
    </>
  );
}

/* ── 4. /investor-charter ───────────────────────────────────────────────── */

const CHARTER_TIMELINES: [string, string][] = [
  ["KYC entered into KRA system and CKYCR", "10 days of account opening"],
  ["Client onboarding", "Immediate, but not later than one week"],
  ["Order execution", "Immediate on receipt of order, but not later than the same day"],
  ["Allocation of Unique Client Code", "Before trading"],
  ["Copy of duly completed Client Registration Documents to clients", "7 days from the date of upload of the Unique Client Code to the Exchange"],
  ["Issuance of contract notes", "24 hours of execution of trades"],
  ["Collection of upfront margin from client", "Before initiation of trade"],
  ["Issuance of intimations regarding other margin due payments", "At the end of the T day"],
  ["Settlement of client funds", "30 / 90 days for running account settlement as per client preference; within 24 hours of pay-out if no running-account consent"],
  ["Statement of accounts for funds, securities and commodities", "Weekly (within four trading days of the following week)"],
  ["Issuance of retention statement of funds/commodities", "5 days from the date of settlement"],
  ["Issuance of Annual Global Statement", "30 days from the end of the financial year"],
  ["Investor grievances redressal", "30 days from receipt of the complaint"],
];

export function InvestorCharterPage() {
  const p = usePalette();
  const charterDocs = POLICY_DOCS.filter((d) => d.group === "charter");
  return (
    <>
      <PageHero breadcrumb="Home › Compliance › Investor Charter" title="Investor Charter — Stock Broking" size={42} />
      <Section narrow>
        <a href="/Downloads/Investor.Charter.in_.respect.of_.Stock_.Broking.pdf" target="_blank" rel="noopener noreferrer"
          style={{ display: "inline-flex", alignItems: "center", gap: 9, background: p.accent, color: "#fff", textDecoration: "none", borderRadius: 12, padding: "13px 22px", fontSize: 14.5, fontWeight: 600, marginBottom: 36 }}>
          <FileText size={16} /> Read the full Investor Charter (PDF)
        </a>

        <h2 className="sg" style={{ fontSize: 22, fontWeight: 700, color: p.ink, marginBottom: 8 }}>Vision</h2>
        <p style={{ fontSize: 15, lineHeight: 1.7, color: p.inkSoft, marginBottom: 26 }}>
          To follow the highest standards of ethics and compliances while facilitating trading by clients in securities in a fair and transparent manner, so as to contribute to the creation of wealth for investors.
        </p>

        <h2 className="sg" style={{ fontSize: 22, fontWeight: 700, color: p.ink, marginBottom: 8 }}>Mission</h2>
        <ul style={{ fontSize: 15, lineHeight: 1.8, color: p.inkSoft, margin: "0 0 26px", paddingLeft: 22 }}>
          <li>To provide high quality and dependable service through innovation, capacity enhancement and use of technology.</li>
          <li>To establish and maintain a relationship of trust and ethics with investors.</li>
          <li>To observe the highest standards of compliance and transparency.</li>
          <li>To always keep protection of investors&apos; interest as the goal while providing service.</li>
        </ul>

        <h2 className="sg" style={{ fontSize: 22, fontWeight: 700, color: p.ink, marginBottom: 8 }}>Services provided to investors</h2>
        <ul style={{ fontSize: 15, lineHeight: 1.8, color: p.inkSoft, margin: "0 0 26px", paddingLeft: 22 }}>
          <li>Execution of trades on behalf of investors and issuance of contract notes</li>
          <li>Intimations regarding margin due payments and facilitation of early pay-in obligations</li>
          <li>Settlement of client funds and issuance of retention statements</li>
          <li>Intimation of securities held in the Client Unpaid Securities Account (CUSA)</li>
          <li>Risk management systems to mitigate operational and market risk</li>
          <li>Client profile changes as instructed, sharing of exchange circulars, and redressal of investor grievances</li>
        </ul>

        <h2 className="sg" style={{ fontSize: 22, fontWeight: 700, color: p.ink, marginBottom: 8 }}>Rights of investors</h2>
        <ul style={{ fontSize: 15, lineHeight: 1.8, color: p.inkSoft, margin: "0 0 26px", paddingLeft: 22 }}>
          <li>Receive complete information about the risks, obligations and costs of any investment before investing</li>
          <li>Receive recommendations consistent with your financial needs and investment objectives</li>
          <li>Receive copies of all completed account forms and agreements, and accurate, understandable account statements</li>
          <li>Access your funds in a timely manner and receive information about any restrictions on access</li>
          <li>Receive complete information about service charges, fees and penalties</li>
          <li>Discuss grievances with the firm&apos;s Compliance Officer and receive prompt, fair consideration</li>
        </ul>

        <h2 className="sg" style={{ fontSize: 22, fontWeight: 700, color: p.ink, marginBottom: 14 }}>Service timelines</h2>
        <div style={{ background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 16, overflow: "hidden", boxShadow: `0 14px 40px ${p.cardShadow}`, marginBottom: 26 }}>
          {CHARTER_TIMELINES.map(([activity, timeline], i) => (
            <div key={activity} style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: 10, padding: "13px 18px", borderTop: i ? `1px solid ${p.hair}` : "none", fontSize: 13.5, lineHeight: 1.55 }}>
              <div style={{ color: p.ink, fontWeight: 600 }}>{i + 1}. {activity}</div>
              <div style={{ color: p.inkSoft }}>{timeline}</div>
            </div>
          ))}
        </div>

        <h2 className="sg" style={{ fontSize: 22, fontWeight: 700, color: p.ink, marginBottom: 8 }}>DOs and DON&apos;Ts</h2>
        <ul style={{ fontSize: 15, lineHeight: 1.8, color: p.inkSoft, margin: "0 0 8px", paddingLeft: 22 }}>
          <li><b style={{ color: p.ink }}>Do</b> read all documents and conditions before signing the account opening form, and keep copies of your KYC and Unique Client Code.</li>
          <li><b style={{ color: p.ink }}>Do</b> read the operational framework and timelines for trading, clearing and settlement processes.</li>
          <li><b style={{ color: p.ink }}>Don&apos;t</b> deal with unregistered stockbrokers, and don&apos;t submit incomplete account opening or KYC forms.</li>
          <li><b style={{ color: p.ink }}>Don&apos;t</b> forget to strike off blanks in your account opening and KYC documents.</li>
        </ul>
        <p style={{ fontSize: 13.5, color: p.inkSoft, marginBottom: 30 }}>The complete lists are in the charter PDF above.</p>

        <h2 className="sg" style={{ fontSize: 22, fontWeight: 700, color: p.ink, marginBottom: 14 }}>Grievance redressal & related disclosures</h2>
        <p style={{ fontSize: 14.5, lineHeight: 1.65, color: p.inkSoft, marginBottom: 18 }}>
          Complaints are redressed within 30 days of receipt. Write to <a href={`mailto:${GRIEVANCE.email}`} style={{ color: p.accent, fontWeight: 600, textDecoration: "none" }}>{GRIEVANCE.email}</a>; unresolved matters can be escalated via <a href={GRIEVANCE.sebiScores} target="_blank" rel="noopener noreferrer" style={{ color: p.accent, fontWeight: 600, textDecoration: "none" }}>SEBI SCORES</a> or <a href={GRIEVANCE.smartOdr} target="_blank" rel="noopener noreferrer" style={{ color: p.accent, fontWeight: 600, textDecoration: "none" }}>Smart ODR</a>.
        </p>
        <DocList docs={charterDocs.filter((d) => !d.href.includes("Investor.Charter"))} />
      </Section>
    </>
  );
}

/* ── 5. /legal-regulatory ───────────────────────────────────────────────── */

export function LegalRegulatoryPage() {
  const p = usePalette();
  const groups: { title: string; docs: typeof POLICY_DOCS }[] = [
    { title: "Policies & Disclosures", docs: POLICY_DOCS.filter((d) => d.group === "policies") },
    { title: "Investor Awareness", docs: POLICY_DOCS.filter((d) => d.group === "awareness") },
    { title: "Investor Charter", docs: POLICY_DOCS.filter((d) => d.group === "charter") },
  ];
  return (
    <>
      <PageHero breadcrumb="Home › Compliance › Legal & Regulatory" title="Legal & Regulatory" size={44} />
      <Section>
        <p style={{ fontSize: 15.5, lineHeight: 1.7, color: p.inkSoft, maxWidth: 760, marginBottom: 34 }}>
          Statutory policies, disclosures and investor-awareness material published by Vishwas Fincap Services Pvt. Ltd. — SEBI Reg. INZ000189835, Member NSE · BSE · MCX, CDSL Depository Participant.
        </p>
        <div className="vf-2col" style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr", gap: 36, alignItems: "start" }}>
          <div>
            {groups.map((g) => (
              <div key={g.title} style={{ marginBottom: 32 }}>
                <h2 className="sg" style={{ fontSize: 21, fontWeight: 700, color: p.ink, marginBottom: 14 }}>{g.title}</h2>
                <DocList docs={g.docs} />
              </div>
            ))}
          </div>
          <div style={{ background: p.bandBg, border: `1px solid ${p.hair}`, borderRadius: 18, padding: 24, position: "sticky", top: 90 }}>
            <h2 className="sg" style={{ fontSize: 19, fontWeight: 700, color: p.ink, marginBottom: 14 }}>Client portals</h2>
            <div style={{ display: "grid", gap: 8 }}>
              {CLIENT_PORTALS.map((c) => (
                <a key={c.label} href={c.href} target="_blank" rel="noopener noreferrer"
                  style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, textDecoration: "none", color: p.ink, fontSize: 14, fontWeight: 600, background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 11, padding: "12px 15px" }}>
                  {c.label} <ExternalLink size={14} color={p.inkSoft} />
                </a>
              ))}
            </div>
            <div style={{ fontSize: 12, color: p.inkSoft, marginTop: 12, lineHeight: 1.5 }}>Each opens your secure client portal in a new tab.</div>
          </div>
        </div>
      </Section>
    </>
  );
}

/* ── 6. /investor-awareness ─────────────────────────────────────────────── */

export function InvestorAwarenessPage() {
  const p = usePalette();
  const EDU = [
    { label: "SEBI Investor Education (investor.sebi.gov.in)", href: "https://investor.sebi.gov.in/" },
    { label: "NSE Investor Awareness", href: "https://www.nseindia.com/invest/first-time-investor-different-types-of-financial-markets" },
    { label: "BSE Investor Protection", href: "https://www.bseindia.com/investors/invguide.aspx" },
    { label: "CDSL Investor Education", href: "https://www.cdslindia.com/Investors/InvestorCorner.html" },
  ];
  return (
    <>
      <PageHero breadcrumb="Home › Compliance › Investor Awareness" title="Investor Awareness" size={44} />
      <Section narrow>
        <p style={{ fontSize: 15.5, lineHeight: 1.7, color: p.inkSoft, marginBottom: 30 }}>
          Investor-education and awareness material — read these before you trade, and be especially wary of anyone promising assured returns or asking for your login credentials.
        </p>
        <h2 className="sg" style={{ fontSize: 21, fontWeight: 700, color: p.ink, marginBottom: 14 }}>Awareness documents</h2>
        <div style={{ marginBottom: 34 }}>
          <DocList docs={POLICY_DOCS.filter((d) => d.group === "awareness")} />
        </div>
        <h2 className="sg" style={{ fontSize: 21, fontWeight: 700, color: p.ink, marginBottom: 14 }}>SEBI & exchange investor education</h2>
        <div style={{ display: "grid", gap: 10 }}>
          {EDU.map((e) => (
            <a key={e.href} href={e.href} target="_blank" rel="noopener noreferrer"
              style={{ display: "flex", alignItems: "center", gap: 12, textDecoration: "none", background: p.cardBg, border: `1px solid ${p.hair}`, borderRadius: 13, padding: "14px 18px", color: p.ink, fontSize: 14.5, fontWeight: 600 }}>
              <ExternalLink size={16} color={p.accent} style={{ flexShrink: 0 }} />
              {e.label}
            </a>
          ))}
        </div>
      </Section>
    </>
  );
}
