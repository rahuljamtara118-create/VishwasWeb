import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

// Pragmatic CSP: the site uses inline styles + a Google Maps embed.
// 'unsafe-eval' is only needed for the dev server (HMR); dropped in prod.
const csp = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline' https://www.googletagmanager.com${isProd ? "" : " 'unsafe-eval'"}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https:",
  "font-src 'self' data:",
  "connect-src 'self' https://www.googletagmanager.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com",
  "frame-src https://www.google.com",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "form-action 'self'",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  // HSTS is set HOST-SCOPED in proxy.ts (production hosts only, deliberately
  // WITHOUT includeSubDomains/preload — legacy client portals on kyc.* still
  // serve plain HTTP and preload is near-irreversible). Do not re-add here:
  // next.config headers are host-blind.
];

// 301s from the legacy ASP.NET URLs to the new routes, so old bookmarks and
// search-engine link equity survive the cut-over to this site on the same domain.
const legacyRedirects = [
  { source: "/index.aspx", destination: "/" },
  { source: "/about.aspx", destination: "/about" },
  { source: "/blog.aspx", destination: "/blog" },
  { source: "/contact.aspx", destination: "/contact" },
  { source: "/Equity_Trading.aspx", destination: "/broking" },
  { source: "/Derivatives_Trading.aspx", destination: "/broking" },
  { source: "/Depository-Services.aspx", destination: "/broking" },
  { source: "/Other-Services.aspx", destination: "/broking" },
  { source: "/download.aspx", destination: "/downloads" },
  { source: "/bankdetails.aspx", destination: "/fund-transfer" },
  { source: "/sipcalculator.aspx", destination: "/#top" },
  { source: "/incometaxcalculator.aspx", destination: "/tax" },
  { source: "/gallery.aspx", destination: "/about" },
  // The six statutory pages rebuilt as Next routes (migration Task 2).
  { source: "/KMP_and_compliance_officer_details.aspx", destination: "/kmp-compliance-officer" },
  { source: "/ApDetails.aspx", destination: "/authorized-persons" },
  { source: "/Cyber_security_incident.aspx", destination: "/cyber-security-incident" },
  { source: "/investor-charter.aspx", destination: "/investor-charter" },
  { source: "/Legal_Regulatory.aspx", destination: "/legal-regulatory" },
  { source: "/videoAwareness.aspx", destination: "/investor-awareness" },
  // Retired the in-app /account OTP stub — send old links to the real client sign-in.
  { source: "/account", destination: "https://myaccount.vishwasfincap.com/sign-in" },
].map((r) => ({ ...r, permanent: true }));

const nextConfig: NextConfig = {
  experimental: {
    // React <ViewTransition> integration — animates route navigations
    // (whole-screen page transitions). Graceful no-op in older browsers.
    viewTransition: true,
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
  async redirects() {
    return legacyRedirects;
  },
};

export default nextConfig;
