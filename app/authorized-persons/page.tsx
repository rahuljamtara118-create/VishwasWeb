import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import { AuthorizedPersonsPage } from "@/components/pages/StatutoryPages";

export const metadata: Metadata = {
  title: 'Authorized Persons',
  description: 'Authorized Persons registered with Vishwas Fincap Services Pvt. Ltd. across NSE, BSE and MCX, as required by the exchanges.',
  alternates: { canonical: "/authorized-persons" },
};

export default function Page() {
  return <SiteShell><AuthorizedPersonsPage /></SiteShell>;
}
