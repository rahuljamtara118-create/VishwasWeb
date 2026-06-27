// Company bank accounts for client fund transfer (NEFT/IMPS/RTGS) + UPI portal.
// Source: legacy "USCNB Bank Accounts & UPI Payment" page.

export type BankAccount = { bank: string; account: string; ifsc: string; type: string; branch: string };

export const BANK_ACCOUNTS: BankAccount[] = [
  { bank: "HDFC Bank", account: "57500000480276", ifsc: "HDFC0000003", type: "Current", branch: "KG Marg, Delhi" },
  { bank: "HDFC Bank", account: "00030340055745", ifsc: "HDFC0000003", type: "Current", branch: "KG Marg, Delhi" },
  { bank: "HDFC Bank", account: "00030340055728", ifsc: "HDFC0000003", type: "Current", branch: "KG Marg, Delhi" },
  { bank: "Axis Bank", account: "913020034514552", ifsc: "UTIB0001602", type: "Current", branch: "Janak Puri, Delhi" },
  { bank: "ICICI Bank", account: "000705042750", ifsc: "ICIC0000007", type: "Current", branch: "Connaught Place, Delhi" },
];

export const UPI_PORTAL_URL =
  process.env.NEXT_PUBLIC_UPI_PORTAL_URL || "https://fund.vishwasfincap.com:90/";
