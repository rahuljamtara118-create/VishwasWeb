import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { JsonLd, breadcrumbLd } from "@/lib/seo";
import BrokingPage from "@/components/pages/BrokingPage";

export const metadata: Metadata = {
  alternates: { canonical: "/broking" },
  title: "Stock Broking & Demat Account in Delhi",
  description: "Open a demat & trading account with a SEBI-registered stock broker in Delhi since 1996. Equity, F&O and commodities with a dedicated account manager.",
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbLd("Stock Broking", "/broking")} />
      <SiteShell><BrokingPage /></SiteShell>
    </>
  );
}
