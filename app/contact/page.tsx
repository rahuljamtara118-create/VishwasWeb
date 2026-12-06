import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { JsonLd, breadcrumbLd } from "@/lib/seo";
import ContactPage from "@/components/pages/ContactPage";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact Us — Nangal Raya, New Delhi",
  description: "Visit or call Vishwas Fincap at WZ-310, Nangal Raya, Delhi Cantt, New Delhi. Head office, Delhi NCR branches, enquiry form and grievance escalation.",
};

export default function Page() {
  return (
    <>
      <JsonLd data={breadcrumbLd("Contact Us", "/contact")} />
      <SiteShell><ContactPage /></SiteShell>
    </>
  );
}
