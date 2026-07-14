import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { InvestorAwarenessPage } from "@/components/pages/StatutoryPages";

export const metadata: Metadata = {
  title: 'Investor Awareness',
  description: "Investor education and awareness material from Vishwas Fincap, SEBI and the exchanges — Do's & Don'ts, Jago Grahak Jago, and official investor-protection resources.",
  alternates: { canonical: "/investor-awareness" },
};

export default function Page() {
  return <SiteShell><InvestorAwarenessPage /></SiteShell>;
}
