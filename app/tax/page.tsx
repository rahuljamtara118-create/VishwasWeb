import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { JsonLd, breadcrumbLd } from "@/lib/seo";
import TaxPage from "@/components/pages/TaxPage";

export const metadata: Metadata = {
  alternates: { canonical: "/tax" },
  title: "CA & Income Tax Filing Services in Delhi",
  description: "ITR filing, GST returns, business registration and accounting by Chartered Accountants in Delhi — joined up with your investments and insurance.",
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbLd("Tax & CA Services", "/tax")} />
      <SiteShell><TaxPage /></SiteShell>
    </>
  );
}
