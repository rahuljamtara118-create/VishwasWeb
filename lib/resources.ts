// ============================================================================
//  Client "Resources" — systematic integration layer
// ----------------------------------------------------------------------------
//  TODAY: each resource links out to its existing standalone portal.
//  LATER: when the post-login dashboard source exists, set
//         NEXT_PUBLIC_RESOURCE_MODE=dashboard and fill in `dashboardPath`s —
//         the header/menu then route INTERNALLY into the unified account, with
//         no per-task login. Nothing in the UI components needs to change.
//
//  Portal hosts are read from env (with safe defaults) so they can move
//  without code edits — see .env.example.
// ============================================================================

export type ResourceCategory = "Account" | "Trading" | "Transact" | "KYC & Profile";

export type Resource = {
  id: string;
  label: string;
  category: ResourceCategory;
  /** Existing standalone portal (used in "portal" mode). */
  portalUrl: string;
  /** Future route inside the unified dashboard (used in "dashboard" mode). */
  dashboardPath: string;
  /** Whether the destination requires the client to be signed in. */
  requiresAuth: boolean;
};

const env = (k: string, fallback: string) =>
  (process.env[k] && String(process.env[k])) || fallback;

// Portal hosts — override any of these via env without touching code.
const HOST = {
  account: env("NEXT_PUBLIC_PORTAL_ACCOUNT", "https://myaccount.vishwasfincap.com"),
  site: env("NEXT_PUBLIC_SITE_ORIGIN", "https://www.vishwasfincap.com"),
  trade: env("NEXT_PUBLIC_PORTAL_TRADE", "https://trade.vishwasonline.com"),
  ipo: env("NEXT_PUBLIC_PORTAL_IPO", "https://ipo.vishwasfincap.com:82"),
  mf: env("NEXT_PUBLIC_PORTAL_MF", "https://vishwasfincap.wealthmagic.in"),
  kyc: env("NEXT_PUBLIC_PORTAL_KYC", "https://kyc.vishwasfincap.com"),
};

export const RESOURCES: Resource[] = [
  { id: "my-account",        label: "My Account",        category: "Account",       portalUrl: `${HOST.account}/`,            dashboardPath: "/account/overview",     requiresAuth: true },
  { id: "download",          label: "Download",          category: "Account",       portalUrl: `${HOST.site}/download`,       dashboardPath: "/account/downloads",    requiresAuth: false },
  { id: "online-trading",    label: "Online Trading",    category: "Trading",       portalUrl: `${HOST.trade}/`,              dashboardPath: "/account/trade",        requiresAuth: true },
  { id: "ipo-online",        label: "IPO Online",        category: "Trading",       portalUrl: `${HOST.ipo}/`,                dashboardPath: "/account/ipo",          requiresAuth: true },
  { id: "mutual-fund",       label: "Mutual Fund",       category: "Trading",       portalUrl: `${HOST.mf}/`,                 dashboardPath: "/account/mutual-funds", requiresAuth: true },
  { id: "start-sip",         label: "Start SIP",         category: "Trading",       portalUrl: `${HOST.kyc}:89/`,             dashboardPath: "/account/sip",          requiresAuth: true },
  { id: "fund-transfer",     label: "Fund Transfer",     category: "Transact",      portalUrl: `${HOST.site}/bankdetails`,    dashboardPath: "/account/funds",        requiresAuth: true },
  { id: "dp-transfer",       label: "DP Transfer",       category: "Transact",      portalUrl: `${HOST.kyc}:94/`,             dashboardPath: "/account/dp-transfer",  requiresAuth: true },
  { id: "pledge-request",    label: "Pledge Request",    category: "Transact",      portalUrl: `${HOST.kyc}:106/login.aspx`,  dashboardPath: "/account/pledge",       requiresAuth: true },
  { id: "reactivation",      label: "Reactivation",      category: "KYC & Profile", portalUrl: `${HOST.kyc}:97/`,             dashboardPath: "/account/reactivation", requiresAuth: true },
  { id: "modification",      label: "Modification",      category: "KYC & Profile", portalUrl: `${HOST.kyc}:2027/`,           dashboardPath: "/account/modification", requiresAuth: true },
  { id: "segment-additions", label: "Segment Additions", category: "KYC & Profile", portalUrl: `${HOST.kyc}:98/`,             dashboardPath: "/account/segments",     requiresAuth: true },
  { id: "close-kyc",         label: "Close KYC",         category: "KYC & Profile", portalUrl: `${HOST.kyc}:96/`,             dashboardPath: "/account/close-kyc",    requiresAuth: true },
  { id: "ddpi-poa",          label: "DDPI/POA",          category: "KYC & Profile", portalUrl: `${HOST.kyc}:108/`,            dashboardPath: "/account/ddpi",         requiresAuth: true },
];

// "portal" = open the existing standalone portals (today).
// "dashboard" = route into the unified post-login dashboard (when its source ships).
export const RESOURCE_MODE: "portal" | "dashboard" =
  env("NEXT_PUBLIC_RESOURCE_MODE", "portal") === "dashboard" ? "dashboard" : "portal";

/** The href to use for a resource, given the current mode. */
export function resourceHref(r: Resource): string {
  return RESOURCE_MODE === "dashboard" ? r.dashboardPath : r.portalUrl;
}

/** External (new tab) in portal mode; internal (same-tab routing) in dashboard mode. */
export function resourceIsExternal(): boolean {
  return RESOURCE_MODE === "portal";
}

export const RESOURCE_CATEGORIES: ResourceCategory[] = ["Account", "Trading", "Transact", "KYC & Profile"];

/** Resources grouped by category — for the dropdown and a future dashboard sidebar. */
export function resourcesByCategory() {
  return RESOURCE_CATEGORIES
    .map((category) => ({ category, items: RESOURCES.filter((r) => r.category === category) }))
    .filter((g) => g.items.length > 0);
}
