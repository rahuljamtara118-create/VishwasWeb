import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import ContactPage from "@/components/pages/ContactPage";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact Us",
  description: "Reach Vishwas Fincap directly — head office, branch network across Delhi NCR, inquiry form and grievance escalation matrix.",
};

export default function Page() {
  return <SiteShell><ContactPage /></SiteShell>;
}
