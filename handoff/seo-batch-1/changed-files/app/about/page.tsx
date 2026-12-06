import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { JsonLd, breadcrumbLd } from "@/lib/seo";
import AboutPage from "@/components/pages/AboutPage";

export const metadata: Metadata = {
  alternates: { canonical: "/about" },
  title: "Our Story — Delhi Stock Broker since 1996",
  description: "Vishwas Fincap — a boutique broker founded by Chartered Accountants in 1996. Our journey, group entities, core values and what sets us apart.",
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbLd("Our Story", "/about")} />
      <SiteShell><AboutPage /></SiteShell>
    </>
  );
}
