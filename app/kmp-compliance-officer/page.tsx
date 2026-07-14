import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { KmpCompliancePage } from "@/components/pages/StatutoryPages";

export const metadata: Metadata = {
  title: 'KMP & Compliance Officer',
  description: 'Key Managerial Personnel and Compliance Officer details of Vishwas Fincap Services Pvt. Ltd., with the investor grievance escalation matrix — published as required under SEBI regulations.',
  alternates: { canonical: "/kmp-compliance-officer" },
};

export default function Page() {
  return <SiteShell><KmpCompliancePage /></SiteShell>;
}
