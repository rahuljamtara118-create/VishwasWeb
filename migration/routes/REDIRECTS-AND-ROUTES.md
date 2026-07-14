# The six legacy pages → Next routes + redirects

## Route map

| Legacy URL (must keep working) | New route | Content source |
|---|---|---|
| `/KMP_and_compliance_officer_details.aspx` | `/kmp-compliance-officer` | `KMP` in `lib/legal-data.ts` |
| `/ApDetails.aspx` | `/authorized-persons` | `AUTHORIZED_PERSONS` |
| `/Cyber_security_incident.aspx` | `/cyber-security-incident` | `CYBER_SECURITY` |
| `/investor-charter.aspx` | `/investor-charter` | `POLICY_DOCS` (group: charter) + PDF |
| `/Legal_Regulatory.aspx` | `/legal-regulatory` | `POLICY_DOCS` (all) + `CLIENT_PORTALS` |
| `/videoAwareness.aspx` | `/investor-awareness` | `POLICY_DOCS` (group: awareness) |

## Redirects — add to `next.config.ts`

There is already a legacy `.aspx` redirect block from an earlier session. **Extend it — don't replace it**, and check for conflicts with the existing entries.

```ts
async redirects() {
  return [
    // ...existing legacy .aspx redirects...

    { source: "/KMP_and_compliance_officer_details.aspx", destination: "/kmp-compliance-officer", permanent: true },
    { source: "/ApDetails.aspx",                          destination: "/authorized-persons",      permanent: true },
    { source: "/Cyber_security_incident.aspx",            destination: "/cyber-security-incident", permanent: true },
    { source: "/investor-charter.aspx",                   destination: "/investor-charter",        permanent: true },
    { source: "/Legal_Regulatory.aspx",                   destination: "/legal-regulatory",        permanent: true },
    { source: "/videoAwareness.aspx",                     destination: "/investor-awareness",      permanent: true },
  ];
}
```

`permanent: true` = 308. Correct here: these URLs are moving for good, and we want search engines and any regulator's bookmark to follow.

⚠️ **Do NOT add redirects for `/Policy/*` or `/Downloads/*`.** Those files are now served directly from `public/` at their original paths. A redirect there would be wrong *and* would break the URLs we're trying to preserve.

## Building the pages

Six pages, all simple. **Use the existing `components/pages/LegalPage.tsx` + `PageHero` pattern** so they inherit `SiteShell`, the header/footer, theming and the a11y mode — do not hand-roll new layouts.

Each page needs: `PageHero` with title, a short intro line, the table or document list, and a self-referencing `alternates.canonical` in its metadata (the rest of the site does this).

**Add all six to `app/sitemap.ts`.** They are statutory pages; they should be indexable and findable.

### `/kmp-compliance-officer`
Table of `KMP` — Name, Designation, Contact, Email (as `mailto:` links). Add a line: *"For investor grievances, please write to grievance@vishwasfincap.com. If unresolved, escalate to the Compliance Officer above."*

### `/authorized-persons`
Table of `AUTHORIZED_PERSONS` — 8 rows, 10 columns. **Make it responsive** — on mobile this must not become a horizontal-scroll nightmare; use a card layout below `md` (the site already has a `.vf-compare-mobile` accordion pattern for exactly this).

### `/cyber-security-incident`
Short page: how to report a cyber-security incident, with `CYBER_SECURITY` contact details. Note the Mon–Fri vs Mon–Sat discrepancy flagged in `legacy-content.md` — confirm which is right before shipping.

### `/investor-charter`
Sections: Vision, Mission, Services provided, Investor rights, Grievance-redressal mechanism with timelines, DOs & DON'Ts. Prominent link to the charter PDF (`/Downloads/Investor.Charter.in_.respect.of_.Stock_.Broking.pdf`), plus Investor Complaints Data and DP Rights & Obligations. Content is in the PDF — read it and render the substance on the page, don't just link to it.

### `/legal-regulatory`
Index of everything: all `POLICY_DOCS` grouped by heading, plus `CLIENT_PORTALS`. This replaces the old hub page.

### `/investor-awareness`
The `awareness` group of `POLICY_DOCS`, plus SEBI/exchange investor-education links.

## Then update the footer

`components/Footer.tsx` currently points these at `www.vishwasfincap.com/...`. Repoint every one of them:

- **Policy/Downloads PDFs** → same paths, but relative (`/Policy/PMLA_Updated.pdf`) so they resolve on our own site.
- **The six `.aspx` links** → the new routes above.
- **Remove** the "Visit our classic site ↗" link to `old.vishwasfincap.com` — it's a 503 right now.
- **Remove** the `/Downloads/software/BOW1.zip` link if present — 404 on the old site already.

**After this change, grep the repo for `vishwasfincap.com/` and confirm the only remaining hits are legitimate subdomain links** (`myaccount.`, `bo.`, `trade.`, `fund.`, `ipo.`, `kyc.`) — those are separate DNS records and survive the cutover. Any remaining `www.vishwasfincap.com/path` link is a live 404 waiting for launch day.
