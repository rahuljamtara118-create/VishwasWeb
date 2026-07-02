import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import LegalPage from "@/components/pages/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms governing your use of the Vishwas Fincap website and the information and services offered through it.",
  alternates: { canonical: "/terms" },
};

export default function Page() {
  return (
    <SiteShell>
      <LegalPage
        breadcrumb="Home › Terms of Use"
        title="Terms of Use"
        updated="2 July 2026"
        intro="These Terms of Use govern your access to and use of this website operated by Vishwas Fincap Services Pvt. Ltd. By using the site, you agree to these terms. If you do not agree, please do not use the site."
        sections={[
          { h: "About us", body: <>Vishwas Fincap is a SEBI-registered stock broker and depository participant, and a member of NSE, BSE and MCX. Insurance products are solicited through our IRDAI-registered group entity, Vishwas Financial and Insurance Marketing Pvt. Ltd. Registration and member codes are displayed in the site footer.</> },
          { h: "No investment advice or offer", body: <>Content on this site is for general information only and does not constitute investment, legal or tax advice, a research report, or an offer or solicitation to buy or sell any security or product. Any illustrations (such as the SIP calculator) are indicative, are not a promise of returns, and should not be relied upon for investment decisions.</> },
          { h: "Market risk", body: <>Investments in the securities market are subject to market risks. Read all the related documents carefully before investing. Past performance is not indicative of future results.</> },
          { h: "Accuracy of information", body: <>We take reasonable care to keep information current and accurate, but we do not warrant that it is complete, error-free or up to date. Rates, features and links may change without notice.</> },
          { h: "Third-party links & portals", body: <>The site links to third-party portals (trading, KYC, IPO, mutual funds, payments) and external regulator websites. We are not responsible for the content, security or practices of third-party sites, and your use of them is at your own risk and subject to their terms.</> },
          { h: "Account & security", body: <>If you register or transact through linked portals, you are responsible for maintaining the confidentiality of your credentials and for all activity under your account. Notify us immediately of any unauthorised use.</> },
          { h: "Intellectual property", body: <>The site’s content, branding, and design are owned by or licensed to Vishwas Fincap and may not be copied or reused without permission.</> },
          { h: "Limitation of liability", body: <>To the extent permitted by law, Vishwas Fincap is not liable for any indirect or consequential loss arising from your use of, or inability to use, this website.</> },
          { h: "Governing law", body: <>These terms are governed by the laws of India, and the courts at Delhi shall have exclusive jurisdiction, without prejudice to applicable SEBI/exchange grievance-redressal mechanisms including SCORES and Smart ODR.</> },
          { h: "Contact", body: <>Questions about these terms? Email <a href="mailto:info@vishwasfincap.com" style={{ color: "inherit", fontWeight: 600 }}>info@vishwasfincap.com</a>.</> },
        ]}
      />
    </SiteShell>
  );
}
