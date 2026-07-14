# Documents on the OLD site not referenced on the NEW site

**Re-verified 14 July 2026** — second pass, after being told `/downloads` is the merged compliance page.

## Correction to the first pass

My first diff matched on **URL path**. That undercounted what `/downloads` already carries. Re-run matching on **filename**, and `/downloads` turns out to be doing most of the job: it already carries the account forms, Demat & DP forms, margin files and the inactive-client policy, under **Account Forms / Demat & DP Forms / Margin Files / Trading Software**.

- Old site: **55 documents**
- Referenced on the new site: **30** (footer + `/downloads`)
- **Not referenced anywhere: 25**

**The composition changed, and it matters:** the gap is *not* client forms — those are largely covered. **The gap is statutory policy documents.**

> ⚠️ There is **no** `/compliance`, `/legal`, `/policies` or `/disclosures` route — I probed all of them, every one 404s. The compliance material lives in the **footer** (Policies & Disclosures / Investor Awareness) and on **`/downloads`**. Neither is in the sitemap as a dedicated page. That's fine, but it means anything not in the footer or on `/downloads` is genuinely unpublished.

---

## A. Policy documents — none of these are published anywhere on the new site

**This is the real gap. 9 documents.**

| Document | Path | Read |
|---|---|---|
| **Investor Risk Reduction Access (IRRA)** | `/Policy/irra.pdf` | 🔴 SEBI-mandated. And note: **your homepage actively markets this exact benefit** ("An outage should never lock you out of your own money") while the disclosure itself isn't published. Awkward combination. |
| **Surveillance Policy** | `/Policy/Survillance_policy.pdf` | 🔴 Exchange-mandated. |
| **Surveillance Policy (Depository Participant)** | `/Policy/Survillance_policy_DP.pdf` | 🔴 Depository-side equivalent. |
| **Client Code Modification Policy** | `/Policy/client_code_modification_new.pdf` | 🔴 SEBI-mandated. |
| **Pre-funded Instrument Policy** | `/Policy/Pre_funded_Instrument_Policy.pdf` | 🔴 SEBI/exchange requirement (DDs, pay orders). |
| **Precautions for Clients Dealing in Options** | `/Policy/Precautions-for-Clients-Dealing-in-Options.pdf` | 🟠 F&O investor-protection notice. |
| **Blog & Chat Policy** | `/Policy/blog_chat_Policy.pdf` | 🟠 You run a blog. A registered intermediary publishing market content probably needs this. Lean publish. |
| **Bank Details** | `/Policy/BankDetails.pdf` | 🟠 The new `/fund-transfer` page already publishes bank details. **Two sources of truth for account numbers is how clients get defrauded.** Reconcile, then publish one — or neither. |
| **SEBI circular/notice** | `/Policy/INSP49434.pdf` | 🟠 Identify it first. |

## B. Investor-facing disclosures — not published

**4 documents.**

| Document | Path | Read |
|---|---|---|
| **Investor Charter — Stock Broking** | `/Downloads/Investor.Charter.in_.respect.of_.Stock_.Broking.pdf` | 🔴 The charter itself. The footer links the old `.aspx` *page*; the actual PDF is unpublished. SEBI mandates it. |
| **Investor Complaints Data** | `/Downloads/InvestorComplain.pdf` | 🔴 SEBI requires **monthly** disclosure. **Check the date inside** — if it's stale, that's a separate and live compliance problem, cutover or not. |
| **Rights & Obligations — Depository Participant** | `/Downloads/RightandObligationforDP.pdf` | 🔴 DP-side mandatory disclosure. |
| **SEBI circular/notice** | `/Downloads/ICD01022022.pdf` | 🟠 Identify it first. |

## C. Client forms still missing from `/downloads`

**8 documents.** `/downloads` covers most forms, but not these.

| Form | Path | Read |
|---|---|---|
| **Transmission Request (death of sole holder)** | `/Downloads/form/transmission request form (death of sole holder).doc` | 🔴 **Publish this.** It's the form a bereaved family needs. Losing it silently is a poor way to meet someone. |
| Transposition Request | `/Downloads/form/transposition request form.doc` | 🟠 |
| Account Opening Process (guide) | `/Downloads/form/ACCOUNT_OPENING_PROCESS.pdf` | 🟠 |
| SARAL Account Opening Form (Annex A) | `/Downloads/form/ANNEX_A-SARAL_AOF.pdf` | 🟠 SEBI's simplified AOF. |
| NSE / BSE segment form | `/Downloads/form/NSEBSE.pdf` | 🟠 |
| MCX segment form | `/Downloads/form/MCX.pdf` | 🟠 |
| Off-Market Transfer (Annexure A) | `/Downloads/form/OFF-MARKET-ANNEXURE-A.pdf` | 🟠 |
| DIS Book Re-issuance (not received) | `/Downloads/form/RE-ISSUANCE OF BOOK_NOT RECIEVED.doc` | 🟢 The "_MISSED" variant *is* published; this is the twin. Publish both or neither. |

## D. Superseded duplicates — probably leave behind

**4 documents.** These look like older copies of policies already published under `/Policy/`.

| Document | Superseded by |
|---|---|
| `/Downloads/policies/RMS Policy Revised.docx` | `/Policy/RMS_POLICY.pdf` ✅ published |
| `/Downloads/policies/POLICY (Internal Controls).docx` | `/Policy/Internal_Control.pdf` ✅ published |
| `/Downloads/policies/KRA Policy.doc` | `/Policy/How_do_I_update_my_KYC_details_through_a_KRA.pdf` ✅ published — but they may be **different documents**. Check. |
| `/Downloads/policies/Policy on Dister Management.docx` | **Nothing.** "Dister" = **Disaster** Management, misspelt. 🟠 **A business-continuity / DR policy is an exchange requirement.** Don't drop this without checking — and fix the filename. |

> ⚠️ All four are `.doc`/`.docx`. **Never publish editable Word files as statutory policy documents.** Convert to PDF if any of them ship.
>
> ⚠️ **Don't publish two versions of the same policy.** Conflicting policy documents are worse than one.

---

## 🔴 Live broken link found on `/downloads`

The **Trading Software** section links `/Downloads/software/BOW1.zip` — which **404s on the old site already.** So `/downloads` is currently offering clients a download that has never worked. Pre-existing, not a cutover regression. **Remove the link or the section.**

---

## Summary for the Compliance Officer

**The forms are largely fine. The policies are not.**

Nine statutory policy documents and four investor disclosures exist on the old site and are **published nowhere on the new one**. That is a gap **today** — it does not require the cutover to become a problem.

If you look at only five, look at these:

1. **IRRA disclosure** — mandated, and you market the benefit on the homepage without publishing the disclosure.
2. **Investor Charter PDF** — mandated; only the old page is linked, not the document.
3. **Investor Complaints Data** — mandated *monthly*. Check when it was last refreshed.
4. **Surveillance Policy (×2)** and **Client Code Modification Policy** — the standard mandated set.
5. **Disaster Management Policy** — business continuity, likely required, and nobody has noticed the filename is misspelt.

## What I need back

For each of the 25: **publish / leave behind / identify first**.

All 25 get **downloaded** regardless — the old site is the only copy and it disappears at cutover. This list decides only what gets *linked*.
