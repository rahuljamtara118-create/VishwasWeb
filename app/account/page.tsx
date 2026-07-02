import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import AccountPage from "@/components/pages/AccountPage";

export const metadata: Metadata = {
  alternates: { canonical: "/account" },
  title: "My Account — Sign in",
  description: "Sign in to your Vishwas Fincap account to view your portfolio, AI Portfolio Pulse and dedicated advisor.",
  robots: { index: false, follow: true },
};

export default function Page() {
  return <SiteShell><AccountPage /></SiteShell>;
}
