import type { Metadata } from "next";
import SiteShell from "@/components/SiteShell";
import LegalPage from "@/components/pages/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Vishwas Fincap collects, uses, protects and shares the personal information you provide through this website.",
  alternates: { canonical: "/privacy" },
};

export default function Page() {
  return (
    <SiteShell>
      <LegalPage
        breadcrumb="Home › Privacy Policy"
        title="Privacy Policy"
        updated="2 July 2026"
        intro="Vishwas Fincap Services Pvt. Ltd. (“Vishwas Fincap”, “we”, “us”) is committed to protecting the privacy of visitors and clients. This policy explains what personal information we collect through this website, why we collect it, how we use and safeguard it, and the choices available to you."
        sections={[
          { h: "Information we collect", body: <>When you submit an enquiry, request a callback, ask for a quote, or register an account, we may collect your name, mobile number, email address, and the details you choose to share (such as your area of interest or approximate trading turnover). We also collect standard technical data such as your IP address, browser type, and pages visited, through cookies and similar technologies.</> },
          { h: "How we use your information", body: <>We use the information to respond to your enquiry, arrange a callback from a relationship manager, provide the products and services you request, meet our regulatory and KYC obligations, and improve our website. We do not sell your personal information to third parties.</> },
          { h: "Sharing and disclosure", body: <>We may share information with group entities (including our IRDAI-registered insurance marketing firm), our service providers under confidentiality obligations, and regulators, exchanges, depositories or authorities where required by law. Where we integrate third-party portals (trading, KYC, mutual funds, payments), your use of those portals is governed by their own privacy terms.</> },
          { h: "Data security", body: <>Form submissions are transmitted over encrypted (TLS) connections, and we apply reasonable technical and organisational measures to protect your information. No method of transmission or storage is completely secure, and we cannot guarantee absolute security.</> },
          { h: "Cookies", body: <>The site uses cookies to keep it functioning, remember your preferences (such as theme and accessibility mode), and understand usage. You can control cookies through your browser settings; disabling them may affect some features.</> },
          { h: "Data retention", body: <>We retain personal information for as long as needed to fulfil the purposes described here and to comply with legal, regulatory, tax and accounting requirements applicable to SEBI-registered intermediaries.</> },
          { h: "Your rights", body: <>You may request access to, correction of, or deletion of your personal information, subject to legal and regulatory record-keeping obligations. To exercise these rights, contact us using the details below.</> },
          { h: "Grievances & contact", body: <>For any privacy question or grievance, email <a href="mailto:grievance@vishwasfincap.com" style={{ color: "inherit", fontWeight: 600 }}>grievance@vishwasfincap.com</a> or our compliance team at <a href="mailto:compliance@vishwasfincap.com" style={{ color: "inherit", fontWeight: 600 }}>compliance@vishwasfincap.com</a>. Unresolved grievances relating to securities market services may also be escalated via SEBI SCORES and the Smart ODR portal.</> },
          { h: "Changes to this policy", body: <>We may update this policy from time to time. The “last updated” date above reflects the most recent revision. Material changes will be posted on this page.</> },
        ]}
      />
    </SiteShell>
  );
}
