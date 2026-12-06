import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import Analytics from "@/components/Analytics";
import { JsonLd, orgLd } from "@/lib/seo";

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
    default: "Stock Broker in Delhi since 1996 | Vishwas Fincap",
    template: "%s · Vishwas Fincap",
  },
  description:
    "SEBI-registered stock broker in New Delhi since 1996. Demat & trading accounts, mutual funds, insurance and CA tax filing, with a dedicated account manager.",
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

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${grotesk.variable} ${inter.variable}`}>
      <body>
        <JsonLd data={orgLd()} />
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}
