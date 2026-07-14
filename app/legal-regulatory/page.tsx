import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { LegalRegulatoryPage } from "@/components/pages/StatutoryPages";

export const metadata: Metadata = {
  title: 'Legal & Regulatory',
  description: 'All statutory policies, disclosures and investor-awareness documents published by Vishwas Fincap Services Pvt. Ltd., plus links to every client portal.',
  alternates: { canonical: "/legal-regulatory" },
};

export default function Page() {
  return <SiteShell><LegalRegulatoryPage /></SiteShell>;
}
