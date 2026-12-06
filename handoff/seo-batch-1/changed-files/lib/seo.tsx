// Structured-data helpers (schema.org JSON-LD). Server-safe: no hooks.
import { CONTACT, SOCIAL } from "./content";

export const SITE = "https://www.vishwasfincap.com";
export const ORG_ID = `${SITE}/#organization`;

/** Renders one JSON-LD block. `<` is escaped so a value can never close the tag. */
export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** Home › <name> breadcrumb for a top-level page. */
export function breadcrumbLd(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE },
      { "@type": "ListItem", position: 2, name, item: `${SITE}${path}` },
    ],
  };
}

/** FAQPage from {q, a} pairs that are visibly on the page. */
export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/**
 * The business entity, on every page. Kept consistent with the Contact page and
 * footer (name, address, phone) — mismatched details across the web are a
 * local-ranking negative. No aggregateRating: Google ignores review stars a
 * business publishes about itself, so it only risked showing a stale number.
 */
export function orgLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FinancialService",
    "@id": ORG_ID,
    name: "Vishwas Fincap Services Pvt. Ltd.",
    alternateName: "Vishwas Fincap",
    url: SITE,
    logo: `${SITE}/assets/vishwas-logo.png`,
    image: `${SITE}/assets/office-team.jpg`,
    description:
      "SEBI-registered stock broker in New Delhi since 1996 — demat and trading accounts, mutual funds, insurance and CA tax filing with a dedicated account manager.",
    foundingDate: "1996",
    email: CONTACT.emailInfo,
    telephone: "+91-11-47115555",
    address: {
      "@type": "PostalAddress",
      streetAddress: "WZ-310, Nangal Raya, Delhi Cantt",
      addressLocality: "New Delhi",
      addressRegion: "Delhi",
      postalCode: "110046",
      addressCountry: "IN",
    },
    // From the Google Maps listing embedded on /contact.
    geo: { "@type": "GeoCoordinates", latitude: 28.6132146, longitude: 77.1095805 },
    hasMap: "https://maps.google.com/?cid=6208685237882750740",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        opens: "09:30",
        closes: "18:30",
      },
    ],
    areaServed: [
      { "@type": "City", name: "New Delhi" },
      { "@type": "AdministrativeArea", name: "Delhi NCR" },
    ],
    sameAs: SOCIAL.map((s) => s.href),
    knowsAbout: ["Stock broking", "Demat account", "Mutual funds", "Life insurance", "Health insurance", "Income tax filing", "GST filing"],
    slogan: "The trust of a local broker. The tools of a modern one.",
  };
}
