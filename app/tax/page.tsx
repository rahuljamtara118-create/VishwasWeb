import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import TaxPage from "@/components/pages/TaxPage";

export const metadata: Metadata = {
  alternates: { canonical: "/tax" },
  title: "Tax & CA Advisory",
  description: "GST & tax filing, business registration, financial advisory and accounting from Vishwas Fincap's Chartered Accountants — joined up with your investments.",
};

export default function Page() {
  return <SiteShell><TaxPage /></SiteShell>;
}
