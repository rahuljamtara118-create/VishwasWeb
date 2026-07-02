import type { LineKey } from "@/components/LineIcon";

// ─────────── ABOUT / OUR STORY ───────────
export const ABOUT_STATS = [
  { v: "₹110 Cr+", l: "Assets invested" },
  { v: "5,000+", l: "Investors" },
  { v: "10,000+", l: "Clients served" },
  { v: "1996", l: "Established" },
];
export const JOURNEY = [
  { y: "1996", t: "Founded in Delhi by Chartered Accountants" },
  { y: "2001", t: "Direct NSE membership acquired" },
  { y: "2005", t: "BSE membership & CDSL DP empanelment" },
  { y: "2012", t: "Crossed 1,000 active investors" },
  { y: "2020", t: "5,000+ investors milestone" },
  { y: "2026", t: "Mobile app & AI Portfolio Pulse" },
];
export const ENTITIES: { icon: LineKey; n: string; d: string }[] = [
  { icon: "trend", n: "Vishwas Fincap Services Pvt. Ltd.", d: "Member of NSE, BSE & CDSL" },
  { icon: "coins", n: "Vishwas Commodities Pvt. Ltd.", d: "Member of MCX & NCDEX" },
  { icon: "file", n: "Vishwas Associates Pvt. Ltd.", d: "Financial, taxation & legal consulting" },
  { icon: "monitor", n: "Vishwas Online Pvt. Ltd.", d: "Online marketing & research services" },
];
export const VALUES: { icon: LineKey; n: string; d: string }[] = [
  { icon: "users", n: "Integrity & Transparency", d: "No hidden charges, needs-first advice" },
  { icon: "heart", n: "Customer First Approach", d: "Your trust before our growth" },
  { icon: "zap", n: "Innovation & Technology", d: "AI-led updates and tooling" },
  { icon: "award", n: "Commitment to Excellence", d: "Disciplined, research-backed advice" },
  { icon: "shield", n: "Trust & Accountability", d: "SEBI-registered, fully compliant" },
];
export const ABOUT_USPS: { no: string; icon: LineKey; yellow: boolean; t: string; d: string }[] = [
  { no: "01", icon: "mail", yellow: false, t: "AI updates on every stock you own", d: "A plain-English brief in your inbox the moment a holding makes news." },
  { no: "02", icon: "bars", yellow: true, t: "One personalised SIP, all assets", d: "Stocks, mutual funds, debt and commodities tuned to your goals." },
  { no: "03", icon: "shield", yellow: false, t: "Investing, insurance & taxes in one place", d: "Your whole financial life, coordinated by one advisor." },
  { no: "04", icon: "users", yellow: true, t: "Account managers with decades of experience", d: "A dedicated broker who has seen every market cycle." },
  { no: "05", icon: "phone", yellow: false, t: "Phone execution during outages", d: "We trade for you over the phone so a glitch never locks you out." },
];

// ─────────── BROKING ───────────
export const BROKING_SERVICES: { icon: LineKey; hue: string; t: string; d: string; tags: string[] }[] = [
  { icon: "trend", hue: "accent", t: "Equity Trading", d: "Buy and sell shares on NSE & BSE with real-time execution and advanced charting.", tags: ["Intraday & Delivery", "Live Market Updates", "Research & Analysis"] },
  { icon: "refresh", hue: "#7C3AED", t: "Derivative Trading", d: "Trade Futures & Options with powerful risk-management tools and an expert desk.", tags: ["F&O Platform", "Margin Benefits", "Risk Management"] },
  { icon: "lock", hue: "#0E9F6E", t: "Demat Account", d: "Hold your shares and investments digitally with easy, paperless portfolio access.", tags: ["Paperless Opening", "Safe & Secure", "Easy Tracking"] },
  { icon: "coins", hue: "yellow", t: "Commodity Trading", d: "Trade gold, silver, crude and more on trusted commodity exchanges (MCX & NCDEX).", tags: ["MCX & NCDEX", "Commodity Insights", "Advanced Tools"] },
];
export const WHY_CHOOSE: { icon: LineKey; t: string; d: string }[] = [
  { icon: "shield", t: "Safe & Secure", d: "Your investments and data are protected with enterprise-grade security systems." },
  { icon: "zap", t: "Fast Execution", d: "Lightning-fast order execution on reliable trading infrastructure." },
  { icon: "headset", t: "Expert Support", d: "A dedicated relationship manager and professional investment assistance." },
];

// ─────────── INSURANCE ───────────
export const INSURANCE_POINTS = ["Life & health insurance coverage", "Affordable premium plans", "Fast claim assistance support", "Matched to your investment goals"];
export const INS_STATS = [{ v: "10K+", l: "Happy clients" }, { v: "24/7", l: "Support" }, { v: "99%", l: "Claim assistance" }];
export const INSURANCE_TYPES: { icon: LineKey; hue: string; t: string; d: string }[] = [
  { icon: "heart", hue: "#E02424", t: "Life Insurance", d: "Secure your family's future with the right term and whole-life cover." },
  { icon: "hospital", hue: "accent", t: "Health Insurance", d: "Comprehensive medical cover for you and your loved ones." },
  { icon: "car", hue: "#0E9F6E", t: "Vehicle Insurance", d: "Hassle-free motor cover with quick claim settlement." },
  { icon: "scroll", hue: "yellow", t: "Term Plans", d: "High cover, low premium — pure protection for peace of mind." },
];
export const INSURANCE_COVER_OPTS = ["Life Insurance", "Health Insurance", "Vehicle Insurance", "Term Plan"];

// ─────────── TAX & CA ───────────
export const TAX_SERVICES: { icon: LineKey; t: string; d: string }[] = [
  { icon: "file", t: "GST & Tax Filing", d: "Hassle-free GST registration and income-tax return filing." },
  { icon: "building", t: "Business Registration", d: "Company, LLP, MSME and startup registration support." },
  { icon: "bars", t: "Financial Advisory", d: "Expert guidance for taxation, compliance and business growth." },
  { icon: "folder", t: "Accounting & Bookkeeping", d: "Clean books, capital-gains-aware reporting, year-round." },
];

// ─────────── CONTACT ───────────
export const HO_LINES: { icon: LineKey; k: string; v: string }[] = [
  { icon: "pin", k: "Address", v: "WZ-310, Nangal Raya, Delhi Cantt, New Delhi - 110046" },
  { icon: "mail", k: "Email", v: "info@vishwasfincap.com" },
  { icon: "phone", k: "Phone", v: "011 47115555-75 · IVR 9911345670" },
  { icon: "smartphone", k: "Mobile", v: "+91-9212187004 / 05 / 06" },
];
export const BRANCHES = [
  { city: "Rohini", addr: "419, S.G. Shopping Mall, D.C Chowk, Sector-9, Rohini, New Delhi - 110085", phone: "011-47354741", person: "U.S Aggarwal" },
  { city: "Karol Bagh", addr: "1626/33 Second Floor Naiwala, Karol Bagh, New Delhi", phone: "9868466270", person: "Sunil Sharma" },
  { city: "Dwarka", addr: "102 Best Arcade KM Chowk, Sec-12 Dwarka, New Delhi - 110075", phone: "011-45730380 · 9899619218", person: "Ankur Verma" },
  { city: "Gurgaon", addr: "456/4 New Railway Road, Jacobpura, Near Khushal Medical Store, Gurgaon - 122001", phone: "9582200953 · 0124-4229748", person: "Naveen Sharma" },
  { city: "Bhikaji Cama Place", addr: "B-15 & 16 Somdatt Chamber 29, Bhikaji Cama Place, New Delhi - 110066", phone: "011-45581533", person: "Deepak Gupta" },
];
export const ESCALATION = [
  { level: "Customer Care", person: "Mr Shriram Singh", email: "grievance@vishwasfincap.com", hours: "9 AM – 6 PM" },
  { level: "Head of Customer Care", person: "Mr Manish Kumar", email: "it@vishwasfincap.com", hours: "9 AM – 6 PM" },
  { level: "Compliance Officer", person: "Mr Vibhanshu Rana", email: "vibhanshu@vishwasfincap.com", hours: "10 AM – 7 PM" },
  { level: "CEO", person: "Mr Naresh Kumar Rana", email: "naresh@vishwasfincap.com", hours: "10 AM – 7 PM" },
];
