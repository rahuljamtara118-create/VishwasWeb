// All marketing copy/data lifted verbatim from the approved design files.
// Theme colours are resolved in components via the palette; icons by key.

export type IconKey =
  | "mail" | "layers" | "shield" | "users" | "trend" | "pie" | "coins" | "file" | "target";

// Account opening (NEW clients) — the existing onboarding flow. Kept separate
// from Login (existing clients → the myaccount.vishwasfincap.com sign-in). Env-overridable.
export const ONBOARDING_URL =
  process.env.NEXT_PUBLIC_ONBOARDING_URL || "https://myaccount.vishwasfincap.com/onboarding";

// Top-bar page navigation — identical across the homepage and every inner page.
export const NAV = [
  { label: "Home", href: "/" },
  { label: "Our Story", href: "/about" },
  { label: "Broking", href: "/broking" },
  { label: "Insurance", href: "/insurance" },
  { label: "Tax & CA", href: "/tax" },
  { label: "Contact Us", href: "/contact" },
];

// Resources live in their own systematic integration layer — see lib/resources.ts
// (single source of truth, env-configurable hosts, portal→dashboard mode switch).

export const HERO_TRUST = [
  { n: "25+ yrs", l: "Trusted since 1996" },
  { n: "₹110 Cr+", l: "Assets invested" },
  { n: "10,000+", l: "Clients served" },
];

export const REG_BADGES = ["SEBI Registered", "Member NSE", "Member BSE", "CDSL DP", "AMFI Registered"];

// THE response-time promise. One source of truth — the site copy, form
// success states and the lead emails all import this exact string. If the
// business changes the SLA, change it here (and LEAD_RESPONSE_PROMISE in
// Vercel to match); never fork the wording per-surface.
export const RESPONSE_PROMISE = "within 1 working day (Mon–Sat, 9:30 AM – 6:30 PM)";

// Rotating hook lines shown beside the open-account CTAs (2s cadence).
export const CTA_TAGLINES = [
  "Make Your Money Show Up for Work",
  "The Market's Open. Are You?",
  "Less Watching, More Owning",
];

export const TICKER = [
  { sym: "NIFTY 50", price: "23,847", chg: "0.84%", up: true },
  { sym: "SENSEX", price: "78,492", chg: "0.71%", up: true },
  { sym: "BANKNIFTY", price: "51,203", chg: "0.22%", up: false },
  { sym: "RELIANCE", price: "2,941", chg: "1.12%", up: true },
  { sym: "TCS", price: "4,118", chg: "0.38%", up: true },
  { sym: "HDFCBANK", price: "1,684", chg: "0.31%", up: false },
  { sym: "INFY", price: "1,892", chg: "0.94%", up: true },
  { sym: "USDINR", price: "83.41", chg: "0.08%", up: false },
];

export const USPS: { no: string; icon: IconKey; yellow: boolean; t: string; d: string }[] = [
  { no: "01", icon: "mail", yellow: false, t: "Real-time updates on every stock you own", d: "The instant a stock, share or listed entity you hold publishes to the exchange, we push you a real-time update — results, dividends, board changes and more. No app-checking, no missed news." },
  { no: "02", icon: "layers", yellow: true, t: "One personalised SIP, all asset classes", d: "Stocks, mutual funds, equity, debt and commodities — a single SIP tuned to your goals, not five disconnected products." },
  { no: "03", icon: "shield", yellow: false, t: "Investing, insurance & taxes under one roof", d: "Stop juggling apps and agents. Your whole financial life in one place, coordinated by one advisor who actually knows you." },
  { no: "04", icon: "users", yellow: true, t: "Account managers with decades of experience", d: "A dedicated, seasoned broker who has navigated every market cycle — reachable by name, not a ticket number." },
];

export const AI_POINTS = [
  "Real-time — the moment it's published to the exchange",
  "Every stock, share & listed entity you hold",
  "Pushed straight to account holders",
];

export const MAIL_ITEMS = [
  { co: "HDFC Bank", tag: "Earnings", kind: "pos", move: "+7.3%", txt: "Q3 net profit beat estimates on strong NII. Your 40-share position is up — long-term thesis intact." },
  { co: "Tata Motors", tag: "Rating", kind: "warn", move: "Hold", txt: "Brokerage cut target on JLR margin pressure. Worth watching, no action needed on your SIP." },
  { co: "ITC", tag: "Dividend", kind: "blue", move: "₹6.25", txt: "Board declared an interim dividend — credited to your account on the 28th." },
] as const;

export const SERVICES: { icon: IconKey; yellow: boolean; t: string; d: string }[] = [
  { icon: "trend", yellow: false, t: "Equity & Derivatives", d: "Trade stocks, F&O and ETFs with a desk that calls you on the big moves." },
  { icon: "pie", yellow: true, t: "Mutual Funds & SIPs", d: "Curated, personalised baskets across equity, debt and hybrid funds." },
  { icon: "coins", yellow: false, t: "Commodities & Debt", d: "Gold, bonds and fixed income to balance and protect your portfolio." },
  { icon: "shield", yellow: true, t: "Insurance", d: "Life and health cover matched to your goals — transparent, needs-first advice." },
  { icon: "file", yellow: false, t: "Tax Filing & Planning", d: "Capital-gains-aware filing and year-round planning, handled for you." },
  { icon: "target", yellow: true, t: "Goal-based Advisory", d: "Retirement, education, a home — plans that adapt as life changes." },
];

// Qualitative only — no competitor names, no competitor prices (per pricing brief).
export const COMPARE_ROWS = [
  { k: "Dedicated Relationship Manager", us: "Yes", discount: "No", full: "Paid extra" },
  { k: "Personalised advice", us: "Yes", discount: "No", full: "Limited" },
  { k: "Tax & ITR support", us: "Yes", discount: "No", full: "No" },
  { k: "Insurance advisory", us: "Yes", discount: "No", full: "Limited" },
  { k: "Human help when markets move", us: "Yes", discount: "App-only", full: "Call centre" },
];

export const STATS = [
  { v: "₹110 Cr+", l: "Assets invested" },
  { v: "5,000+", l: "Investors" },
  { v: "10,000+", l: "Clients served" },
  { v: "4.8★", l: "Google rating" },
];

export const PRICING_CLASSIC = {
  name: "Vishwas Nidhi",
  badge: "Most Popular",
  rateValue: "0.20%",
  rateSub: "on equity delivery",
  tagline: "One transparent rate. Everything included.",
  features: [
    "Dedicated Relationship Manager",
    "Personalised trade guidance & research",
    "Annual portfolio review",
    "Preferential rates on ITR filing & tax services",
    "Insurance portfolio review",
    "NSE, BSE & MCX access",
  ],
};

export const PRICING_ADVANTAGE = {
  name: "Vishwas Advantage",
  badge: "For Active Investors",
  headline: "Trade more, pay less — automatically.",
  body: "High-turnover clients qualify for reduced brokerage that applies automatically as your annual volume grows. No upfront fees. No subscriptions. Your rate is reviewed with your Relationship Manager.",
};

export const PRICING_NOTES = ["Free account opening", "No advisory retainer", "Same dedicated advisor on both plans"];

// Approximate-turnover / segment options for the Vishwas Advantage enquiry form.
export const ADVANTAGE_TURNOVER_OPTS = ["Below ₹25L", "₹25L–₹1Cr", "₹1Cr–₹5Cr", "Above ₹5Cr"];
export const ADVANTAGE_SEGMENT_OPTS = ["Delivery", "Intraday", "F&O", "Commodity"];

export const BROKERAGE_DISCLAIMER =
  "Brokerage as per agreed tariff schedule. Statutory charges (STT, exchange charges, GST, stamp duty, SEBI fees) apply additionally. Maximum brokerage as per SEBI regulations.";

export const ADVISOR_STATS = [
  { n: "25+ yrs", l: "Avg desk experience" },
  { n: "1:1", l: "Dedicated manager" },
  { n: "≤1 day", l: "Callback (Mon–Sat)" },
];

export const APP_POINTS = ["Auto-rebalanced to your goals", "One number, not five apps", "Start, pause or step up anytime"];
export const HOLDINGS = [
  { i: "RE", yellow: false, n: "Reliance Ind.", t: "Equity · 40 sh", v: "₹1,17,640", p: "+12.4%" },
  { i: "PP", yellow: true, n: "Parag Flexi Cap", t: "Mutual Fund", v: "₹3,82,100", p: "+18.9%" },
  { i: "GD", yellow: true, n: "Sovereign Gold", t: "Commodity", v: "₹2,14,500", p: "+9.1%" },
  { i: "BD", yellow: false, n: "Govt Bond 2034", t: "Debt", v: "₹1,40,000", p: "+6.2%" },
];

export const GOOGLE_URL = "https://share.google/RsAgiINEmdAkU61Kf";

export const TESTIMONIALS = [
  { q: "Amazing support for all my financial needs — approachable and friendly staff.", n: "Mukul Gupta", r: "Google review", in: "M", hue: "#7C3AED" },
  { q: "A great supporting team. I was nervous about trading at first, but I am happy with it now and have earned solid profits with the help of Vishwas Fincap. Thank you!", n: "Rahul Kumar", r: "Google review", in: "RK", hue: "accent" },
  { q: "I got an email about my HDFC shares before I even opened the news app. That alone is worth switching.", n: "Rohan Mehta", r: "Software engineer, Pune", in: "RM", hue: "#C98A00" },
  { q: "My advisor moved my SIP allocation before the correction. A discount broker would never have called.", n: "Anjali Verma", r: "Doctor, Jaipur", in: "AV", hue: "accent" },
  { q: "Investments, insurance and tax filing in one place, with one person to call. Finally simple.", n: "Suresh Iyer", r: "Business owner, Chennai", in: "SI", hue: "#C98A00" },
  { q: "When the app went down on an expiry day, my manager placed my orders over the phone. I did not miss the move.", n: "Neha Kapoor", r: "Active trader, Gurgaon", in: "NK", hue: "accent" },
];

export const FAQS = [
  { q: "What makes Vishwas unique?", a: "Discount brokers give you a platform and leave you alone; full-service brokers charge high fees for generic advice. Vishwas pairs a dedicated, experienced account manager with AI that proactively keeps you updated — across investing, insurance and taxes in one place, backed by 25+ years of local trust." },
  { q: "What is the AI Portfolio Pulse email?", a: "Whenever a company you hold reports earnings, changes leadership, declares a dividend or sees a major rating change, our AI sends you a plain-English brief explaining what happened and what it means for your specific position — automatically." },
  { q: "Can I really manage stocks, mutual funds, debt and commodities together?", a: "Yes. Your personalised SIP can span equity, mutual funds, debt and commodities, all rebalanced to your goals and visible as a single portfolio with one advisor behind it." },
  { q: "Do you charge for opening an account?", a: "Opening an account is free. You only pay transparent brokerage and standard regulatory charges on trades — no hidden advisory retainers." },
  { q: "Is my money and data safe?", a: "Vishwas is SEBI-registered and a member of NSE & BSE with CDSL depository participation. Your holdings sit in your own demat account, and your data is encrypted end to end." },
];

export const FOOT_COLS = [
  { h: "Invest", items: ["Stocks & ETFs", "Mutual Funds", "SIP Calculator", "Commodities", "Bonds & Debt"] },
  { h: "Protect", items: ["Life Insurance", "Health Insurance", "Tax Filing", "Goal Planning"] },
  { h: "Company", items: ["About us", "Our advisors", "Pricing", "Contact"] },
];

export const REG = {
  sebi: "INZ000189835", cdsl: "12074200", nse: "14024", cin: "U65999DL1996PTC08204",
};

// Registered office (kept consistent with the Organization JSON-LD in app/layout.tsx).
export const REGISTERED_ADDRESS = "WZ-310, Nangal Raya, Delhi Cantt, New Delhi 110046";

// IRDAI Insurance Marketing Firm registration — held by the group insurance entity
// (distinct from the broking company). Source: IRDAI Form D renewal certificate, 05-Apr-2024.
export const REG_INSURANCE = {
  entity: "Vishwas Financial and Insurance Marketing Private Limited",
  imf: "IMF186648040220180197",
  validFrom: "20 Feb 2024",
  validTo: "19 Feb 2027",
  area: "South West Delhi, Delhi",
  certificate: "/certificates/IRDAI-IMF-Certificate.pdf",
};

// ── Footer: contact, social, apps & compliance links (from the old site / link-comparison audit) ──
const OLD = "https://www.vishwasfincap.com";

export const CONTACT = {
  phone: "+91 99113 45670",
  phoneHref: "tel:+919911345670",
  phone2: "+91 92121 87004",
  phone2Href: "tel:+919212187004",
  whatsapp: "https://wa.me/919911345670",
  emailInfo: "info@vishwasfincap.com",
  emailCompliance: "compliance@vishwasfincap.com",
  emailGrievance: "grievance@vishwasfincap.com",
};

export type SocialKey = "facebook" | "linkedin" | "instagram";
export const SOCIAL: { label: string; href: string; icon: SocialKey }[] = [
  { label: "Facebook", href: "https://www.facebook.com/share/18WEKXLBmY/", icon: "facebook" },
  { label: "LinkedIn", href: "https://www.linkedin.com/company/vishwas-fincap-services-pvt-ltd/", icon: "linkedin" },
  { label: "Instagram", href: "https://www.instagram.com/vishwas.fincap/", icon: "instagram" },
];

export const APP_LINKS = {
  ios: "https://apps.apple.com/in/app/vishwas-trading-app/id1449111165",
  android: "https://play.google.com/store/apps/details?id=com.vishwas.mobile",
};

export const BACK_OFFICE = "https://bo.vishwasfincap.com:8443/CAP/";

// The previous (legacy) website, kept online for users who prefer it.
// NOTE: the `old` subdomain must be pointed in DNS before this resolves.
export const OLD_SITE_URL = process.env.NEXT_PUBLIC_OLD_SITE_URL || "https://old.vishwasfincap.com";

// Existing-client sign-in. "Login" opens the current portals below; the older
// back-office is kept reachable but de-emphasized for legacy accounts. Every
// URL is env-overridable so it can change without touching components.
export const LOGIN_PORTALS: { label: string; desc: string; href: string }[] = [
  { label: "Online Trading", desc: "Live web trading terminal",
    href: process.env.NEXT_PUBLIC_LOGIN_TRADE || "https://trade.vishwasonline.com/" },
  { label: "My Account", desc: "Portfolio, holdings & dashboard",
    href: process.env.NEXT_PUBLIC_LOGIN_PORTAL || "https://myaccount.vishwasfincap.com/sign-in" },
];

// Legacy back-office — kept available for older clients, shown low-key.
export const LOGIN_LEGACY: { label: string; href: string } = {
  label: "Old Back Office login",
  href: process.env.NEXT_PUBLIC_LOGIN_LEGACY || BACK_OFFICE,
};

// Internal pages + key external portals, shown as a footer "Resources" column.
export const FOOT_RESOURCES: { label: string; href: string }[] = [
  { label: "My Account", href: LOGIN_PORTALS[1].href },
  { label: "Downloads", href: "/downloads" },
  { label: "Fund Transfer", href: "/fund-transfer" },
  { label: "Income Tax Calculator", href: "/tax" },
  { label: "Back Office", href: BACK_OFFICE },
];

// SEBI / depository policies & disclosures (PDFs & pages live on the old domain).
export const FOOT_REGULATORY: { label: string; href: string }[] = [
  { label: "Investor Charter", href: `${OLD}/investor-charter.aspx` },
  { label: "Risk Disclosures", href: `${OLD}/Downloads/RISKDISCLOSURES.pdf` },
  { label: "PMLA Policy", href: `${OLD}/Policy/PMLA_Updated.pdf` },
  { label: "RMS Policy", href: `${OLD}/Policy/RMS_POLICY.pdf` },
  { label: "Inactive Accounts Policy", href: `${OLD}/Policy/Inactive_Client_Policy.pdf` },
  { label: "Conflict of Interest Policy", href: `${OLD}/Policy/Conflict_of_Interest.pdf` },
  { label: "Internal Control Policy", href: `${OLD}/Policy/Internal_Control.pdf` },
  { label: "Policy on Limit Setting", href: `${OLD}/Policy/Policy_on_Limit_Setting.pdf` },
  { label: "Beneficial Ownership", href: `${OLD}/Policy/Guidelines_on_Identification_of_Beneficial_Ownership.pdf` },
  { label: "Voluntary Freezing of Account", href: `${OLD}/Policy/Policy_on_facility_of_voluntary_freezing.pdf` },
  { label: "Legal & Regulatory", href: `${OLD}/Legal_Regulatory.aspx` },
];

export const FOOT_AWARENESS: { label: string; href: string }[] = [
  { label: "Investor Awareness (Do's & Don'ts)", href: `${OLD}/Downloads/policies/Do%20and%20Donts.pdf` },
  { label: "Jago Grahak Jago", href: `${OLD}/Downloads/JagoGrahakJago.pdf` },
  { label: "SEBI Awareness", href: `${OLD}/Downloads/INSP45565.pdf` },
  { label: "Video Awareness", href: `${OLD}/videoAwareness.aspx` },
  { label: "Update KYC via KRA", href: `${OLD}/Policy/How_do_I_update_my_KYC_details_through_a_KRA.pdf` },
  { label: "Investor Alert (Impersonation)", href: `${OLD}/Policy/ImpersonationCautionNotice-INVESTOR%20ALERT.pdf` },
];

export const FOOT_EXTERNAL: { label: string; href: string }[] = [
  { label: "SEBI", href: "https://www.sebi.gov.in/sebiweb/" },
  { label: "NSE", href: "https://www.nseindia.com/" },
  { label: "BSE", href: "https://www.bseindia.com/" },
  { label: "CDSL", href: "https://www.cdslindia.com/index.html" },
  { label: "MCX", href: "https://www.mcxindia.com/" },
  { label: "NCDEX", href: "https://www.ncdex.com/" },
  { label: "RBI", href: "https://www.rbi.org.in/" },
  { label: "SEBI SCORES", href: "https://scores.sebi.gov.in/" },
  { label: "Smart ODR", href: "https://smartodr.in/login" },
  { label: "CDSL e-Voting", href: "https://evoting.cdslindia.com/Evoting/EvotingLogin" },
  { label: "Investor Protection — NSE", href: "https://www.nseindia.com/invest/content/investor_serv_cell.htm" },
  { label: "Investor Protection — BSE", href: "https://www.bseindia.com/static/investors/cac_tm.aspx" },
  { label: "CKYC", href: "https://ckycindia.in/ckyc/index.php" },
  { label: "NSE Investor Helpline", href: "https://investorhelpline.nseindia.com/" },
  { label: "NSE Client Registration", href: "https://www.nseindia.com/trade/members-client-registration-documents" },
  { label: "BSE Client Registration", href: "https://www.bseindia.com/static/investors/client_regislanguages.aspx" },
  { label: "MCX Vernacular", href: "https://www.mcxindia.com/membership/members-compliance/vernacular-language" },
];

// Compact disclosure links rendered in the footer's bottom strip (kept subtle — not full columns).
export const FOOT_COMPLIANCE: { label: string; href: string }[] = [
  { label: "KMP & Compliance Officer", href: `${OLD}/KMP_and_compliance_officer_details.aspx` },
  { label: "Authorized Persons", href: `${OLD}/ApDetails.aspx` },
  { label: "Cyber Security Incident", href: `${OLD}/Cyber_security_incident.aspx` },
  { label: "F&O Risk Disclosure", href: "https://www.sebi.gov.in/reports-and-statistics/research/jan-2023/study-analysis-of-profit-and-loss-of-individual-traders-dealing-in-equity-fando-segment_67525.html" },
];
