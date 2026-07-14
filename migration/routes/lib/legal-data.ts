/**
 * Statutory disclosure data, migrated from the legacy ASP.NET site
 * (www.vishwasfincap.com) on 14 July 2026, before the domain cutover.
 *
 * These are SEBI / exchange mandated disclosures. They must be published, current,
 * and reachable. Treat this file as compliance content, not marketing copy —
 * changes should go through the Compliance Officer.
 *
 * ⚠️ CORRECTION APPLIED: the legacy site published the Compliance Officer's email as
 * `vibhanshu@vishwasficap.com` (missing the "n" in fincap), which means grievance mail
 * sent to it BOUNCES. Corrected below. Verify before publishing.
 */

export interface KmpEntry {
  sno: string;
  name: string;
  designation: string;
  phone: string;
  email: string;
}

export const KMP: KmpEntry[] = [
  { sno: "01", name: "Naresh Kumar Rana", designation: "Director", phone: "9810066130", email: "naresh@vishwasfincap.com" },
  { sno: "02", name: "Ruchi Verma", designation: "Director", phone: "9212187003", email: "rverma@vishwasfincap.com" },
  // ✅ CONFIRMED BY THE BUSINESS: correct address is @vishwasfincap.com.
  // The legacy site published `vibhanshu@vishwasficap.com` (typo). Do not reintroduce it.
  { sno: "03", name: "Vibhanshu Rana", designation: "Compliance Officer", phone: "9212187004", email: "vibhanshu@vishwasfincap.com" },
];

/**
 * Investor grievance escalation matrix.
 *
 * SEBI expects an escalation PATH, not merely a list of names — so the KMP page carries
 * this too, rather than making a regulator or an aggrieved investor go hunting on /contact.
 * This is the same matrix already published on the contact page; keep the two in sync by
 * importing from here rather than duplicating the values.
 */
export interface EscalationLevel {
  level: string;
  person: string;
  email: string;
  hours: string;
}

export const ESCALATION_MATRIX: EscalationLevel[] = [
  { level: "Customer Care", person: "Mr Shriram Singh", email: "grievance@vishwasfincap.com", hours: "9:00 AM – 6:00 PM" },
  { level: "Head of Customer Care", person: "Mr Manish Kumar", email: "it@vishwasfincap.com", hours: "9:00 AM – 6:00 PM" },
  { level: "Compliance Officer", person: "Mr Vibhanshu Rana", email: "vibhanshu@vishwasfincap.com", hours: "10:00 AM – 7:00 PM" },
  { level: "CEO", person: "Mr Naresh Kumar Rana", email: "naresh@vishwasfincap.com", hours: "10:00 AM – 7:00 PM" },
];

/** Where a complaint starts, and where it can go if we don't resolve it. */
export const GRIEVANCE = {
  email: "grievance@vishwasfincap.com",
  note: "To register a complaint, email grievance@vishwasfincap.com. Status can be enquired on the same email.",
  sebiScores: "https://scores.sebi.gov.in/",
  smartOdr: "https://smartodr.in/login",
};

export interface AuthorizedPerson {
  sno: number;
  name: string;
  nseAp?: string;
  bseAp?: string;
  mcxAp?: string;
  constitution: string;
  status: string;
  address: string;
  city: string;
  pincode: string;
}

export const AUTHORIZED_PERSONS: AuthorizedPerson[] = [
  { sno: 1, name: "Naveen Kumar Sharma", nseAp: "AP2473000021", bseAp: "AP0162350132216", mcxAp: "MCX/AP/56843", constitution: "Individual", status: "Active", address: "456/4, Jacobpura, Near Khushal M Store", city: "Gurgaon", pincode: "122001" },
  { sno: 2, name: "Dheeraj Kumar", nseAp: "AP2473000091", constitution: "Individual", status: "Active", address: "6169/16741, Gali Mahadevi Pakki Gali, Bara Hindu Road, Bahadurgarh Road, Sadar Bazar", city: "New Delhi", pincode: "110006" },
  { sno: 3, name: "Sumon Chandra Paul", nseAp: "AP2473000131", constitution: "Individual", status: "Active", address: "RNC Road, Vill + P.O. Subhasgram, P.S. Sonapur", city: "24 Parganas (S)", pincode: "700147" },
  { sno: 4, name: "Vimlesh Mohan Saini", nseAp: "AP2473000161", constitution: "Individual", status: "Active", address: "H. No. 579, Civil Lines", city: "Unnao", pincode: "209801" },
  { sno: 5, name: "Anoop Mishra", nseAp: "AP2473000171", constitution: "Individual", status: "Active", address: "C-33, Opp. Kali Bari Temple, Sanjay Nagar, Sector-23", city: "Ghaziabad", pincode: "201001" },
  { sno: 6, name: "Shiv Kumar Tanwar", nseAp: "AP2473000201", constitution: "Individual", status: "Active", address: "RZ-18A/11, Gali No. 2, Main Sagarpur", city: "Delhi", pincode: "110046" },
  { sno: 7, name: "Deepak Sharma", nseAp: "AP2473000191", constitution: "Individual", status: "Active", address: "95/96 Top Floor, Gali No. 8, Radhu Palace, West Angad Nagar", city: "Delhi", pincode: "110092" },
  { sno: 8, name: "Anil Gupta", mcxAp: "MCX/AP/164233", constitution: "Individual", status: "Active", address: "H. No. 121, Diamond Square CGHS, Plot No. 13A, Sector 6", city: "South West Delhi", pincode: "110075" },
];

export const CYBER_SECURITY = {
  email: "it@vishwasfincap.com",
  phone: "9911345670 / 011-47115 (516)",
  // NOTE: the legacy site says Mon–Fri here, while the rest of the site says Mon–Sat.
  // Reconcile deliberately — don't just copy.
  hours: "Monday to Friday, 9:00 AM – 6:00 PM",
};

/** Every statutory document, now self-hosted under /public. Paths match the legacy URLs exactly. */
export interface PolicyDoc {
  label: string;
  href: string;
  group: "policies" | "awareness" | "forms" | "charter";
}

export const POLICY_DOCS: PolicyDoc[] = [
  // Policies & Disclosures
  { label: "Prevention of Money Laundering (PMLA) Policy", href: "/Policy/PMLA_Updated.pdf", group: "policies" },
  { label: "Risk Management System (RMS) Policy", href: "/Policy/RMS_POLICY.pdf", group: "policies" },
  { label: "Inactive / Dormant Accounts Policy", href: "/Policy/Inactive_Client_Policy.pdf", group: "policies" },
  { label: "Conflict of Interest Policy", href: "/Policy/Conflict_of_Interest.pdf", group: "policies" },
  { label: "Internal Control Policy", href: "/Policy/Internal_Control.pdf", group: "policies" },
  { label: "Policy on Limit Setting", href: "/Policy/Policy_on_Limit_Setting.pdf", group: "policies" },
  { label: "Guidelines on Identification of Beneficial Ownership", href: "/Policy/Guidelines_on_Identification_of_Beneficial_Ownership.pdf", group: "policies" },
  { label: "Policy on Voluntary Freezing of Accounts", href: "/Policy/Policy_on_facility_of_voluntary_freezing.pdf", group: "policies" },
  { label: "Pre-funded Instrument Policy", href: "/Policy/Pre_funded_Instrument_Policy.pdf", group: "policies" },
  { label: "Surveillance Policy", href: "/Policy/Survillance_policy.pdf", group: "policies" },
  { label: "Surveillance Policy (Depository Participant)", href: "/Policy/Survillance_policy_DP.pdf", group: "policies" },
  { label: "Client Code Modification Policy", href: "/Policy/client_code_modification_new.pdf", group: "policies" },
  { label: "Investor Risk Reduction Access (IRRA)", href: "/Policy/irra.pdf", group: "policies" },
  { label: "Blog & Chat Policy", href: "/Policy/blog_chat_Policy.pdf", group: "policies" },
  { label: "Risk Disclosures", href: "/Downloads/RISKDISCLOSURES.pdf", group: "policies" },

  // Investor awareness
  { label: "Investor Awareness — Do's & Don'ts", href: "/Downloads/policies/Do and Donts.pdf", group: "awareness" },
  { label: "Jago Grahak Jago", href: "/Downloads/JagoGrahakJago.pdf", group: "awareness" },
  { label: "SEBI Investor Awareness", href: "/Downloads/INSP45565.pdf", group: "awareness" },
  { label: "How to update KYC through a KRA", href: "/Policy/How_do_I_update_my_KYC_details_through_a_KRA.pdf", group: "awareness" },
  { label: "Investor Alert — Impersonation Caution Notice", href: "/Policy/ImpersonationCautionNotice-INVESTOR ALERT.pdf", group: "awareness" },
  { label: "Precautions for Clients Dealing in Options", href: "/Policy/Precautions-for-Clients-Dealing-in-Options.pdf", group: "awareness" },

  // Investor charter
  { label: "Investor Charter — Stock Broking", href: "/Downloads/Investor.Charter.in_.respect.of_.Stock_.Broking.pdf", group: "charter" },
  { label: "Investor Complaints Data", href: "/Downloads/InvestorComplain.pdf", group: "charter" },
  { label: "Rights & Obligations — Depository Participant", href: "/Downloads/RightandObligationforDP.pdf", group: "charter" },
];

/**
 * Client portals. All on SUBDOMAINS, so they are unaffected by the apex/www cutover.
 * Several of these are NOT currently surfaced on the new site — clients who use them
 * today would lose their way in. Check against lib/resources.ts.
 */
export const CLIENT_PORTALS = [
  { label: "My Account", href: "https://myaccount.vishwasfincap.com/" },
  { label: "Online Trading", href: "https://trade.vishwasonline.com/" },
  { label: "Back Office", href: "https://bo.vishwasfincap.com:8443/CAP/" },
  { label: "Fund Transfer / UPI", href: "https://fund.vishwasfincap.com:90/" },
  { label: "IPO Online", href: "https://ipo.vishwasfincap.com:82/" },
  { label: "Mutual Funds", href: "https://vishwasfincap.wealthmagic.in/" },
  { label: "Account Reactivation (KYC)", href: "https://kyc.vishwasfincap.com:97/" },
  { label: "Account Modification (KYC)", href: "https://kyc.vishwasfincap.com:2027/" },
];
