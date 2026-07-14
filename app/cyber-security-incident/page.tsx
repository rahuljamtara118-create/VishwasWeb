import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { CyberSecurityPage } from "@/components/pages/StatutoryPages";

export const metadata: Metadata = {
  title: 'Report a Cyber-Security Incident',
  description: 'How to report a cyber-security incident, suspicious activity or impersonation attempt to Vishwas Fincap — email and phone contacts for the IT security desk.',
  alternates: { canonical: "/cyber-security-incident" },
};

export default function Page() {
  return <SiteShell><CyberSecurityPage /></SiteShell>;
}
