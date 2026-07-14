import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { InvestorCharterPage } from "@/components/pages/StatutoryPages";

export const metadata: Metadata = {
  title: 'Investor Charter — Stock Broking',
  description: 'The SEBI Investor Charter for stock broking as adopted by Vishwas Fincap — vision, services, investor rights, service timelines, grievance redressal and investor complaints data.',
  alternates: { canonical: "/investor-charter" },
};

export default function Page() {
  return <SiteShell><InvestorCharterPage /></SiteShell>;
}
