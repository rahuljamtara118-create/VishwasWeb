import Script from "next/script";

// GA4 measurement ID (public — embedded in client HTML). Override via env if needed.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-Q895H0LCD4";

/**
 * Google Analytics 4. Loaded only in production builds so local dev and
 * previews don't pollute the analytics data.
 */
export default function Analytics() {
  if (process.env.NODE_ENV !== "production" || !GA_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script
        id="ga4-init"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${GA_ID}');`,
        }}
      />
    </>
  );
}
