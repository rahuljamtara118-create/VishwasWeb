// Company bank accounts for client fund transfer (NEFT/IMPS/RTGS) + UPI portal.
// Source: legacy "USCNB Bank Accounts & UPI Payment" page.
//
// 🔴 UNRESOLVED DISCREPANCY vs the statutory /Policy/BankDetails.pdf (migration
// Task 7 reconciliation, 15 Jul 2026) — MUST be resolved by the business
// before cutover; wrong published bank details is how clients get defrauded:
//   • Account 57500000480276: this file says IFSC HDFC0000003, the PDF says
//     HDFC0000060. One is wrong. Confirm with the bank; fix BOTH sources.
//   • The PDF lists 4 accounts this page omits: HDFC 00030340046828,
//     00030340055738, 00030340058874 (all HDFC0000003) and 13752020005891
//     (HDFC0001375). Confirm whether they should be published here.

export type BankAccount = { bank: string; account: string; ifsc: string; type: string; branch: string };

export const BANK_ACCOUNTS: BankAccount[] = [
  // ⚠️ IFSC disputed — see header note. Verify before cutover.
  { bank: "HDFC Bank", account: "57500000480276", ifsc: "HDFC0000003", type: "Current", branch: "KG Marg, Delhi" },
  { bank: "HDFC Bank", account: "00030340055745", ifsc: "HDFC0000003", type: "Current", branch: "KG Marg, Delhi" },
  { bank: "HDFC Bank", account: "00030340055728", ifsc: "HDFC0000003", type: "Current", branch: "KG Marg, Delhi" },
  { bank: "Axis Bank", account: "913020034514552", ifsc: "UTIB0001602", type: "Current", branch: "Janak Puri, Delhi" },
  { bank: "ICICI Bank", account: "000705042750", ifsc: "ICIC0000007", type: "Current", branch: "Connaught Place, Delhi" },
];

export const UPI_PORTAL_URL =
  process.env.NEXT_PUBLIC_UPI_PORTAL_URL || "https://fund.vishwasfincap.com:90/";
