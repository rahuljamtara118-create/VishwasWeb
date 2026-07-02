import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import AboutPage from "@/components/pages/AboutPage";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "Our Story",
  description: "Vishwas Fincap — a boutique broker founded by Chartered Accountants in 1996. Our journey, group entities, core values and what sets us apart.",
};

export default function Page() {
  return <SiteShell><AboutPage /></SiteShell>;
}
