import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import Analytics from "@/components/Analytics";

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-grotesk",
  display: "swap",
});
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-inter",
  display: "swap",
});

const SITE = "https://www.vishwasfincap.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  alternates: { canonical: "/" },
  title: {
    default: "Vishwas Fincap — The trust of a local broker. The tools of a modern one.",
    template: "%s · Vishwas Fincap",
  },
  description:
    "SEBI-registered stock broking & wealth management since 1996. Stocks, mutual funds, insurance and taxes in one place — backed by AI updates and a dedicated account manager.",
  keywords: [
    "Vishwas Fincap", "stock broker India", "demat account", "SIP", "mutual funds",
    "insurance", "tax filing", "wealth management", "SEBI registered broker",
  ],
  openGraph: {
    type: "website",
    siteName: "Vishwas Fincap",
    url: SITE,
    title: "Vishwas Fincap — The trust of a local broker. The tools of a modern one.",
    description:
      "Investing, insurance and taxes in one place. AI updates on the companies you own + a dedicated account manager. SEBI-registered since 1996.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vishwas Fincap",
    description: "The trust of a local broker. The tools of a modern one.",
  },
  robots: { index: true, follow: true },
};

const ORG_JSONLD = {
  "@context": "https://schema.org",
  "@type": "FinancialService",
  name: "Vishwas Fincap Services Pvt. Ltd.",
  url: SITE,
  foundingDate: "1996",
  email: "info@vishwasfincap.com",
  telephone: "+91-11-47115555",
  address: {
    "@type": "PostalAddress",
    streetAddress: "WZ-310, Nangal Raya, Delhi Cantt",
    addressLocality: "New Delhi",
    postalCode: "110046",
    addressCountry: "IN",
  },
  aggregateRating: { "@type": "AggregateRating", ratingValue: "4.8", bestRating: "5" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${grotesk.variable} ${inter.variable}`}>
      <body>
        {/* Pre-paint: enable the hero entrance only in a live, motion-OK tab, so
            it animates with no flash — and never blanks in a frozen/hidden tab. */}
        <script dangerouslySetInnerHTML={{ __html: "try{if(document.visibilityState==='visible'&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&localStorage.getItem('vf-a11y')!=='1'){document.documentElement.classList.add('vf-anim')}}catch(e){}" }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ORG_JSONLD) }} />
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
