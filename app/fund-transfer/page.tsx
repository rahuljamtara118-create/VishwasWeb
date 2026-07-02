import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import FundTransferPage from "@/components/pages/FundTransferPage";

export const metadata: Metadata = {
  alternates: { canonical: "/fund-transfer" },
  title: "Fund Transfer",
  description: "Vishwas Fincap bank accounts (HDFC, Axis, ICICI) for NEFT/IMPS/RTGS fund transfer, plus the UPI payment portal.",
};

export default function Page() {
  return (
    <SiteShell>
      <FundTransferPage />
    </SiteShell>
  );
}
