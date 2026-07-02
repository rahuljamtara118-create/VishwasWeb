import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import DownloadsPage from "@/components/pages/DownloadsPage";

export const metadata: Metadata = {
  alternates: { canonical: "/downloads" },
  title: "Downloads",
  description: "Download Vishwas Fincap account forms, demat & DP forms, margin files and trading software.",
};

export default function Page() {
  return (
    <SiteShell>
      <DownloadsPage />
    </SiteShell>
  );
}
