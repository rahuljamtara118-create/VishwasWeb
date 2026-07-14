# Legacy page content — captured from www.vishwasfincap.com, 14 July 2026

Harvested live from the old ASP.NET site before cutover. **This is the source of truth for rebuilding the six statutory pages as Next routes.** The old site disappears when DNS moves; this file does not.

⚠️ Data as-published on the old site. **Two errors found — see "Errors to fix" at the bottom. Do not copy them forward.**

---

## 1. KMP & Compliance Officer → `/kmp-compliance-officer`

*(SEBI requires this to be published and current.)*

| S.No | Name | Designation | Contact No. | Email |
|---|---|---|---|---|
| 01 | Naresh Kumar Rana | Director | 9810066130 | naresh@vishwasfincap.com |
| 02 | Ruchi Verma | Director | 9212187003 | rverma@vishwasfincap.com |
| 03 | Vibhanshu Rana | Compliance Officer | 9212187004 | vibhanshu@vishwasfincap.com |

> 🔴 **The old site publishes this last address as `vibhanshu@vishwasficap.com`** — missing the `n` in "fincap". A misspelled Compliance Officer contact on a SEBI-mandated disclosure page means investor grievances sent to it **bounce**. Corrected above. **Confirm the correct address before publishing.**

---

## 2. Authorized Persons → `/authorized-persons`

*(Exchange requirement. 8 active APs.)*

| # | Name | NSE AP | BSE AP | MCX AP | Constitution | Status | Address | City | PIN |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Naveen Kumar Sharma | AP2473000021 | AP0162350132216 | MCX/AP/56843 | Individual | Active | 456/4, Jacobpura, Near Khushal M Store | Gurgaon | 122001 |
| 2 | Dheeraj Kumar | AP2473000091 | — | — | Individual | Active | 6169/16741, Gali Mahadevi Pakki Gali, Bara Hindu Road, Bahadurgarh Road, Sadar Bazar | New Delhi | 110006 |
| 3 | Sumon Chandra Paul | AP2473000131 | — | — | Individual | Active | RNC Road, Vill+P.O. Subhasgram, P.S. Sonapur | 24 Parganas (S) | 700147 |
| 4 | Vimlesh Mohan Saini | AP2473000161 | — | — | Individual | Active | H.No. 579, Civil Lines | Unnao | 209801 |
| 5 | Anoop Mishra | AP2473000171 | — | — | Individual | Active | C-33, Opp. Kali Bari Temple, Sanjay Nagar, Sector-23 | Ghaziabad | 201001 |
| 6 | Shiv Kumar Tanwar | AP2473000201 | — | — | Individual | Active | RZ-18A/11, Gali No. 2, Main Sagarpur | Delhi | 110046 |
| 7 | Deepak Sharma | AP2473000191 | — | — | Individual | Active | 95/96 Top Floor, Gali No. 8, Radhu Palace, West Angad Nagar | Delhi | 110092 |
| 8 | Anil Gupta | — | — | MCX/AP/164233 | Individual | Active | H.No. 121, Diamond Square CGHS, Plot No. 13A, Sector 6 | South West Delhi | 110075 |

> Addresses on the old site were run together without separators (`456/4456/4JACOBPURANEAR KHUSHAL M STOREJACOBPURA`). I've de-duplicated and punctuated them. **Have someone who knows these APs check the addresses before publishing** — I reconstructed formatting, not facts.

---

## 3. Cyber Security Incident Reporting → `/cyber-security-incident`

| | |
|---|---|
| Email | it@vishwasfincap.com |
| Support No. | 9911345670 / 011-47115 (516) |
| Working hours | Monday to Friday, 9:00 AM – 6:00 PM |

> Old site renders the email as `It@vishwasfincap.com` (capital I). Cosmetic — email is case-insensitive on the local part in practice — but publish it lowercase.
>
> ⚠️ Note the working hours here say **Mon–Fri**, while the rest of the site (and the new lead SLA) says **Mon–Sat**. Someone should reconcile that; a cyber-incident line that's shut on Saturday is a deliberate choice, not a typo, but it should be one you actually made.

---

## 4. Investor Charter → `/investor-charter`

The old page is a content page whose substance is the PDF:
`/Downloads/Investor.Charter.in_.respect.of_.Stock_.Broking.pdf` (harvested).

**Rebuild as:** a page with the charter's key sections (vision, mission, services, investor rights, grievance-redressal timelines, DOs & DON'Ts) plus a prominent link to the PDF. There is a **separate** DP investor charter obligation — check whether one exists and is published.

Related harvested docs to surface on this page:
- `/Downloads/InvestorComplain.pdf` — investor complaints data (SEBI requires monthly disclosure)
- `/Downloads/RightandObligationforDP.pdf`
- `/Downloads/ICD01022022.pdf`

---

## 5. Legal & Regulatory → `/legal-regulatory`

This page is a **hub**, not prose — a directory of every policy document plus the client portals. The new site's footer already reproduces most of it. Rebuild as a single index page listing all harvested policy PDFs under headings (Policies & Disclosures / Investor Awareness / Forms), each linking to the now-self-hosted `/Policy/*` and `/Downloads/*` files.

**Client portals discovered on this page — all on subdomains, so all survive cutover untouched:**

| Portal | URL |
|---|---|
| My Account | `https://myaccount.vishwasfincap.com/` |
| Online Trading | `https://trade.vishwasonline.com/` |
| UPI Payment / Fund transfer | `https://fund.vishwasfincap.com:90/` |
| IPO Online | `https://ipo.vishwasfincap.com:82/` |
| Mutual Fund | `https://vishwasfincap.wealthmagic.in/` |
| Reactivation (KYC) | `https://kyc.vishwasfincap.com:97/` |
| Modification (KYC) | `https://kyc.vishwasfincap.com:2027/` |
| Back Office | `https://bo.vishwasfincap.com:8443/CAP/` |

> Worth checking the new site's Resources dropdown against this list — **IPO Online, Mutual Fund, Reactivation, Modification and UPI Payment may not be represented on the new site at all.** Clients using them today would lose their route in.

---

## 6. Video Awareness → `/investor-awareness` (or `/video-awareness`)

Investor-awareness landing page. Content is links to:
- `/Downloads/policies/Do and Donts.pdf`
- `/Downloads/JagoGrahakJago.pdf`
- `/Downloads/INSP45565.pdf` (SEBI awareness)
- SEBI/exchange investor-education video material

Rebuild as a simple awareness index. Low complexity.

---

## Errors to fix (do not carry these forward)

1. 🔴 **`vibhanshu@vishwasficap.com`** on the KMP page — misspelled domain. Grievance mail to the Compliance Officer bounces. Verify and publish the correct address.
2. 🟠 **`/Downloads/software/BOW1.zip` returns 404** on the old site already. Pre-existing breakage. Drop the link rather than migrating it.
3. 🟠 **Cyber-security support hours (Mon–Fri)** conflict with the rest of the site (Mon–Sat). Reconcile deliberately.
4. 🟠 **AP addresses are unpunctuated run-ons** in the source. I reformatted; someone should verify the facts.

---

## Full asset inventory — 55 found, 54 downloadable

**Policy/ (19):** PMLA_Updated · RMS_POLICY · Inactive_Client_Policy · Conflict_of_Interest · Internal_Control · Policy_on_Limit_Setting · Guidelines_on_Identification_of_Beneficial_Ownership · Policy_on_facility_of_voluntary_freezing · How_do_I_update_my_KYC_details_through_a_KRA · ImpersonationCautionNotice-INVESTOR ALERT · Pre_funded_Instrument_Policy · Precautions-for-Clients-Dealing-in-Options · Survillance_policy · Survillance_policy_DP · blog_chat_Policy · client_code_modification_new · irra · BankDetails · INSP49434

**Downloads/ (13):** RISKDISCLOSURES · JagoGrahakJago · INSP45565 · Investor.Charter.in_.respect.of_.Stock_.Broking · InvestorComplain · RightandObligationforDP · ICD01022022 · Vishwas_Acc_Closure_form · policies/Do and Donts · policies/INACTIVE_CLIENT_POLICY · policies/KRA Policy.doc · policies/POLICY (Internal Controls).docx · policies/Policy on Dister Management.docx · policies/RMS Policy Revised.docx

**Downloads/form/ (20):** MasterForm · ModificationForm · ACCOUNT_OPENING_PROCESS · ANNEX_A-SARAL_AOF · CDSLFREEZE · Change Individuals Form · FATCCA · MCX · NOMINEE · NSEBSE · OFF-MARKET-ANNEXURE-A · PLEDGE-REQUEST-FORM-CDSL · REACTIVATION FORM VFSPL · DRF.doc · ISSUANCE OF DIS BOOK.docx · RE-ISSUANCE OF BOOK_MISSED.doc · RE-ISSUANCE OF BOOK_NOT RECIEVED.doc · transmission request form (death of sole holder).doc · transposition request form.doc

**Downloads/margin-file/ (2):** REPORT.xls · SymbolMargin.xls

**Dead (1):** Downloads/software/BOW1.zip — 404 on the old site already.

> **The new site currently links to only ~36 of these 55.** Documents like the Surveillance Policy, Pre-funded Instrument Policy, Options Precautions, IRRA and Client Code Modification policy exist on the old site and are **not referenced anywhere on the new one.** Some are SEBI-required disclosures. Have compliance confirm which must be published before the new site becomes the site of record.
