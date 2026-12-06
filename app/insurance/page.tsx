import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { JsonLd, breadcrumbLd } from "@/lib/seo";
import InsurancePage from "@/components/pages/InsurancePage";

export const metadata: Metadata = {
  alternates: { canonical: "/insurance" },
  title: "Life & Health Insurance Advisor in Delhi",
  description: "Life, health, term and motor insurance from an IRDAI-registered advisor in Delhi — needs-first advice and help at claim time.",
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbLd("Insurance", "/insurance")} />
      <SiteShell><InsurancePage /></SiteShell>
    </>
  );
}
