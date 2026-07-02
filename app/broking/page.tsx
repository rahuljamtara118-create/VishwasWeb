import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import BrokingPage from "@/components/pages/BrokingPage";

export const metadata: Metadata = {
  alternates: { canonical: "/broking" },
  title: "Broking — Share Market Services",
  description: "Equity, derivatives, demat and commodity trading with Vishwas Fincap. Secure platforms, AI Portfolio Pulse, phone execution and transparent pricing.",
};

export default function Page() {
  return <SiteShell><BrokingPage /></SiteShell>;
}
