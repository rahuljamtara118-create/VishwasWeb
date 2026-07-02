import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import InsurancePage from "@/components/pages/InsurancePage";

export const metadata: Metadata = {
  alternates: { canonical: "/insurance" },
  title: "Insurance",
  description: "Life, health, vehicle and term cover from Vishwas Fincap — matched to your goals by the same advisor who manages your investments. Transparent, needs-first advice.",
};

export default function Page() {
  return <SiteShell><InsurancePage /></SiteShell>;
}
