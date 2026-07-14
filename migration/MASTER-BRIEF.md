# MASTER BRIEF — Vishwas Fincap: prepare for domain cutover

**Read this file first. It supersedes and sequences everything else in this folder.**

---

# 🛑 HARD STOP — DO NOT SWITCH THE DOMAIN

**You are NOT authorised to cut over DNS, attach the domain in Vercel, or change any registrar record.**

Nothing in this folder — including the runbook in `PRE-LAUNCH-AUDIT-AND-CUTOVER.md` — is a licence to switch. That runbook is **reference material for a human, later.**

Your job is to make the site **ready** to be switched. A human throws the switch, after explicit sign-off.

**Specifically, you must NOT:**
- Add `vishwasfincap.com` or `www.vishwasfincap.com` to the Vercel project
- Change any DNS record at the registrar
- Change TTLs
- Do anything that causes traffic on `vishwasfincap.com` to reach the new site

If a step seems to require this, **stop and ask.** The old site is live and serving real clients. Switching prematurely takes down a SEBI-registered broker's statutory disclosures and account forms with no rollback path (`old.vishwasfincap.com` is dead — verified 503).

**Approval to proceed to cutover comes from Vishwas, in writing, and only after every box in §4 is ticked.**

---

## 1. Where things stand

The lead pipeline is **live and working** (commit `823801b`): website → Google Sheet (durable) → Zoho CRM (owned by Nipun Rana) → manager + client emails. Validation, honeypot, rate limiting, DPDP consent all verified. The old silent-lead-loss bug is structurally dead.

A live pre-launch audit then found that **the site is fine but everything it points at is not.** ~36 links point back at `www.vishwasfincap.com` — every statutory disclosure and account form. Those are served by the **old** site. The moment the domain moves, the new site answers for them and has none of the files: **every statutory link 404s at once.** There is no fallback host.

That is what this work fixes.

## 2. Prerequisites — confirm before you start

These are on the **human** side. Ask; don't assume.

| # | Item | Owner | Status |
|---|---|---|---|
| P1 | Telegram alerting env vars (`ALERT_TELEGRAM_TOKEN`, `ALERT_TELEGRAM_CHAT_ID`) set in Vercel **and a test alert seen in the group** | Vishwas | ☐ |
| P2 | Zoho test leads deleted (10 samples + `Zohotest…` fixtures), Sheet test rows deleted, Tippi test tickets closed | Vishwas | ☐ |
| P3 | 2FA confirmed on `vibhanshu@vishwasfincap.com` (Zoho admin) | Vishwas | ☐ |
| P4 | Old Zoho SMTP + blog API credentials **in git history** rotated | Vishwas / dev | ☐ |
| P5 | Compliance Officer has ruled on the 26 unpublished documents (`DOCUMENT-DIFF.md`) | Compliance | ☐ |
| P6 | Marketing claims substantiated: **₹110 Cr**, **10,000+ clients**, **25+ yrs** — and the "5,000+ Investors" vs "10,000+ Clients" contradiction resolved | Vishwas | ☐ |

**P5 and P6 do not block you from starting.** Build the plumbing; publish on their verdict.

---

## 3. The work — in order

### 🔴 TASK 1 — IRREVERSIBLE. DO THIS FIRST, TODAY.

Harvest the old site **while it still exists.** It is the only copy.

```bash
cd ~/vishwas-redesign
bash migration/download-old-site-assets.sh
```

54 assets → `./public/` (paths preserved exactly). 21 legacy pages → `./legacy-archive/`.

⚠️ **The old server blocks bot user-agents.** The script sends a real browser UA. If everything fails, do **not** conclude the files are gone — open one URL in a real browser first. A naive `curl` gets an empty body from pages that are provably HTTP 200. This has already fooled one automated check.

Verify:
```bash
find public/Policy public/Downloads -type f | wc -l     # expect ~54
npm run dev
# http://localhost:3000/Policy/PMLA_Updated.pdf → must render
```
Commit the binaries. That is intended.

### TASK 2 — Rebuild the six legacy pages as Next routes

Data: `migration/routes/lib/legal-data.ts` → drop into `lib/`.
Specs + redirects: `migration/routes/REDIRECTS-AND-ROUTES.md`.
Captured source content: `migration/legacy-content.md`.

| Legacy URL | New route |
|---|---|
| `/KMP_and_compliance_officer_details.aspx` | `/kmp-compliance-officer` |
| `/ApDetails.aspx` | `/authorized-persons` |
| `/Cyber_security_incident.aspx` | `/cyber-security-incident` |
| `/investor-charter.aspx` | `/investor-charter` |
| `/Legal_Regulatory.aspx` | `/legal-regulatory` |
| `/videoAwareness.aspx` | `/investor-awareness` |

308 redirects from each `.aspx`. All six into `app/sitemap.ts`. Use the existing `LegalPage` / `PageHero` / `SiteShell` pattern.

🔴 **The `/kmp-compliance-officer` page carries BOTH the KMP table AND the escalation matrix** (confirmed by the business). Import both from `legal-data.ts` on that page *and* on `/contact`, so the two cannot drift.

🔴 **The legacy site publishes the Compliance Officer's email as `vibhanshu@vishwasficap.com`** — missing the `n`. Grievance mail bounces. **Confirmed correct: `vibhanshu@vishwasfincap.com`.** Already fixed in `legal-data.ts`. Do not reintroduce it.

### TASK 3 — Repoint the footer, then prove nothing points at the old site

- PDFs → relative paths (`/Policy/PMLA_Updated.pdf`) — now self-hosted
- The six `.aspx` links → the new routes
- **Remove** "Visit our classic site ↗" → `old.vishwasfincap.com` is **503 in production right now**
- **Remove** `/Downloads/software/BOW1.zip` → already 404 on the old site
- Check `lib/downloads.ts` too — it links account forms on the old domain

Acceptance test:
```bash
grep -rn "www.vishwasfincap.com" --include=*.ts --include=*.tsx .
```
**Every remaining hit must be a subdomain** (`myaccount.` `bo.` `trade.` `fund.` `ipo.` `kyc.`) — those are separate DNS records and survive cutover. **Any surviving `www.vishwasfincap.com/<path>` link is a 404 waiting for launch day.**

### 🔴 TASK 4 — The `noindex` trap (this one can delete the business from Google)

The site currently serves `X-Robots-Tag: noindex, nofollow`, set by `proxy.ts` to hide the staging domain. Correct today. **Catastrophic if it survives cutover.**

The canonical is `https://www.vishwasfincap.com/` (**with `www`**). If `proxy.ts` compares the host against the bare apex `"vishwasfincap.com"`, requests to `www.vishwasfincap.com` **will not match**, `noindex` keeps being served on the live site, and Google deindexes a brand that has existed since 1996. Silent. Months to recover.

Fix the host check to accept **both** apex and `www`. **Report the exact condition and which hosts it now allows.**

Also: **`Strict-Transport-Security` is absent.** Add HSTS for the production host.

*(This is a code change to `proxy.ts` / `next.config.ts`. It is **not** a DNS change. It is in scope.)*

### ~~TASK 5 — market ticker~~ — CLOSED BY THE BUSINESS. NO ACTION.

The audit flagged that the server-rendered HTML appeared to ship seed values differing from the live feed. **Vishwas has checked the live site and confirms the ticker is serving correct, current data.** Dropped. Do not touch the ticker.

### 🔴 TASK 6 — Make the Google rating live (it is currently a false claim)

**Do this. It is a published, checkable, wrong number.**

The site hardcodes **4.8★**. The real Google rating is **4.6★ from 80 reviews** (verified live, 14 Jul 2026; Justdial separately shows 4.1/41). Anyone can disprove 4.8 in ten seconds, on a SEBI-registered broker's website.

**The business wants it wired to the live rating so it self-corrects and never goes stale again.** Implementation is written and ready: **`migration/routes/lib/rating.ts`** → drop into `lib/`.

- Reads `rating` + `userRatingCount` from the **Google Places API (New)**, cached 24h (~30 calls/month — inside the free tier).
- Falls back to a **seed of 4.6 / 80** — the *last verified truth*, never an aspirational number.
- Replace **both** hardcoded instances (homepage stats strip + testimonials header) with the live value, rendered as `4.6★ · 80 Google reviews` and linked to the Google profile.

**Human setup required (ask for these):**
```
GOOGLE_PLACES_API_KEY   (sensitive — restrict the key to the Places API)
GOOGLE_PLACE_ID         (find via Google's Place ID Finder)
```
Until they're set, the seed renders 4.6/80 — which is still **correct**, just not self-updating. So ship it either way; 4.8 must not survive.

> ⚠️ **Seed rule:** the fallback must always be the last *verified* value. Never seed a number you'd like to be true. That is exactly the pattern that made the ticker look fabricated.

### TASK 6b — Testimonials: ACCEPTED RISK, NO ACTION

`migration/REVIEWS-AUDIT.md` establishes that four homepage testimonials ("Rohan Mehta", "Anjali Verma", "Suresh Iyer", "Neha Kapoor") do not exist in the Google reviews, and that "Rahul Kumar" is real but paraphrased in a way that upgrades *"got more profit"* into *"earned solid profits"*.

**The business has decided to leave them in place for now.** That is their call, it is recorded, and it is not yours to reverse. **Do not remove or alter them.**

The finding stays documented in `REVIEWS-AUDIT.md` so it is not lost, and so the decision was made with the facts rather than without them.

### TASK 7 — Missing statutory documents (plumbing only)

`migration/DOCUMENT-DIFF.md` — **re-verified on a second pass.** `/downloads` is the merged compliance page and already carries the account forms, Demat/DP forms and margin files. **25 of the old site's 55 documents are referenced nowhere on the new site — and the gap is almost entirely statutory POLICY documents, not forms.**

All 25 are downloaded by Task 1 regardless. **Do not decide what to publish** — the Compliance Officer is ruling (P5). Build so that publishing any of them is a one-line change to `POLICY_DOCS` in `legal-data.ts`, then wait.

Three things to raise:
- 🔴 **`/downloads` has a live broken link:** the *Trading Software* section links `/Downloads/software/BOW1.zip`, which **404s on the old site already**. Clients are being offered a download that has never worked. Remove the link or the section.
- Several legacy policies are `.doc`/`.docx`. **Convert to PDF before publishing** — editable Word files are not acceptable statutory documents.
- `/Policy/BankDetails.pdf` and the new `/fund-transfer` page are **two sources of truth for bank account numbers.** Reconcile. Mismatched published bank details is how clients get defrauded.

### 🔴 TASK 8 — Mobile: text is being clipped off-screen

Full diagnosis and fixes: **`migration/MOBILE-FIXES.md`**.

**Two cards clip their own content on a phone — users can never read the end of the sentence, and there is no scrollbar to reveal it.**

- **Homepage, "INVESTOR-FIRST" card** — child has `flex:1; min-width:280px` inside a parent with `padding:34px 40px; overflow:hidden`. At 390px only 246px is available, so it overflows 34px and is **clipped**.
- **`/fund-transfer`, "Pay instantly via UPI" card** — identical bug, `min-width:260px`. **Nobody had noticed this one.**

**Root cause:** the site uses ~904 inline styles on the homepage alone, ported 1:1 from the design. **Inline styles cannot respond to media queries** — a fixed `padding:34px 40px` is identical on a 1710px desktop and a 390px phone.

**You do not need to rewrite the architecture.** `clamp()` and `min()` are CSS *functions*, work inside inline styles, and are fluid by nature. The fixes are in-place one-liners:

```diff
- flex:1; min-width:280px
+ flex:1; min-width:min(280px, 100%)

- max-width:1240px; margin:0 auto; padding:0 32px
+ max-width:1240px; margin:0 auto; padding:0 clamp(16px, 4vw, 32px)
```

Also in `MOBILE-FIXES.md`: fixed hero font sizes, the two floating buttons occluding content, and — **the hero stat counters animate through negative values** (`₹-2 Cr+`, `-176+`, `-0+ yrs`) before settling. Visible on mid-range Android. Not a good first impression on a stockbroker's homepage.

**Keep `overflow:hidden` on those cards** — it clips the decorative gradient glow. Fix the `min-width`, not the `overflow`.

⚠️ **Verify in Chrome DevTools device emulation (375px and 360px), on every page.** You cannot see this bug from a desktop window — that is exactly how it reached production. `MOBILE-FIXES.md` has a console snippet that detects content clipped inside an `overflow:hidden` parent; **run it on every route.** It produces no scrollbar and no visible symptom, which is why it went unnoticed.

### TASK 9 — SPF / DKIM / DMARC on `vishwasonline.com`

Gmail flags the acknowledgement emails your leads receive as *"not authenticated, sender can't be verified."* SPF points at the wrong Zoho DC; no DKIM; no DMARC. **A regulated firm's first email to a new customer reading as phishing.**

This is a **DNS change on `vishwasonline.com`** — a *different* domain from the one being cut over, so it is in scope and safe. It does not touch `vishwasfincap.com`.

Fix steps are in the earlier email guidance. Start early — propagation takes time.

---

## 4. PRE-FLIGHT CHECKLIST — every box before anyone discusses cutover

### Assets & content
- ☐ 54 assets downloaded and committed to `public/`, original paths preserved
- ☐ `/Policy/PMLA_Updated.pdf` renders from the new site locally
- ☐ Legacy archive (21 pages) saved and committed
- ☐ Six `.aspx` pages rebuilt as Next routes, with 308 redirects, in the sitemap
- ☐ KMP page carries **both** the KMP table and the escalation matrix
- ☐ Compliance Officer email is `vibhanshu@vishwasfincap.com` everywhere
- ☐ Footer repointed; **`grep` for `www.vishwasfincap.com` returns only subdomains**
- ☐ `lib/downloads.ts` repointed
- ☐ "Visit our classic site" link removed; `BOW1.zip` link removed

### Truthfulness
- ☐ **4.8★ is gone.** Rating is wired live via `lib/rating.ts`, renders **4.6★ · 80 Google reviews**, linked to the profile
- ☐ `GOOGLE_PLACES_API_KEY` + `GOOGLE_PLACE_ID` set (or, if not, confirmed the 4.6/80 seed is rendering)
- ☐ Testimonials — **no action; accepted risk, recorded in `REVIEWS-AUDIT.md`**
- ☑ ~~Market ticker~~ — closed by the business; ticker confirmed serving live data
- ☐ SIP calculator carries a visible "illustrative only, not a projection" disclaimer
- ☐ Marketing claims substantiated (₹110 Cr, 10,000 clients, 25+ yrs); investors/clients contradiction resolved
- ☐ `/downloads` no longer links the dead `BOW1.zip`

### Mobile
- ☐ Homepage "INVESTOR-FIRST" card no longer clips its text at 375px
- ☐ `/fund-transfer` UPI card no longer clips its text at 375px
- ☐ Page gutter is fluid (`clamp(16px, 4vw, 32px)`)
- ☐ Hero stat counters never render a negative number
- ☐ Floating buttons don't occlude content at the bottom of sections
- ☐ **Every route** checked in DevTools device emulation at **375px and 360px**
- ☐ The "clipped inside overflow:hidden" console snippet returns empty on every route

### Technical
- ☐ `proxy.ts` host check accepts **apex and `www`** — reported explicitly
- ☐ HSTS header set
- ☐ `npm run build` passes
- ☐ Deployed to production on the **Vercel URL**, and re-verified **by fetching the live HTML over the network** (not from a local build — that is how the last three issues were missed)

### Operations
- ☐ P1–P4 above all ticked
- ☐ Compliance ruling received on the 26 documents (P5)
- ☐ SPF / DKIM / DMARC passing on `vishwasonline.com` — verified via mail-tester or Gmail "Show original"
- ☐ Acknowledgement email no longer shows Gmail's "unverified sender" banner

---

## 5. THE GATE

When — and only when — every box in §4 is ticked:

1. **Report to Vishwas** with the completed checklist and the items from §6 below.
2. **Wait for explicit written approval.**
3. Cutover is then performed by a human, following `PRE-LAUNCH-AUDIT-AND-CUTOVER.md` §Phase 1–3.

**Do not proceed past this gate on your own judgement, however ready things look.**

---

## 6. Report back

1. Asset count downloaded; confirmation a PDF renders from the new site.
2. `grep` output for `www.vishwasfincap.com` after the footer fix.
3. The exact host condition in `proxy.ts`, and which hosts now receive `noindex`.
4. Whether HSTS is set.
5. The six routes, redirects, sitemap entries.
6. Confirmation `4.8★` no longer appears anywhere, and what the rating renders as (live vs seed).
7. **Anything that contradicts this brief.** Track record so far: the audit found three things everyone believed were fixed and weren't — and the brief itself has already been wrong **twice** (it claimed client portals were missing; they weren't. It miscounted the document gap by matching on path instead of filename). **Assume it is still wrong somewhere and check.**

## 7. Do NOT

- ❌ **Do not touch DNS, the registrar, or Vercel domain settings.**
- ❌ Do not add redirects for `/Policy/*` or `/Downloads/*` — those serve from `public/` at their original paths.
- ❌ Do not publish the misspelled Compliance Officer email.
- ❌ Do not delete the legacy archive — it is the only copy of the old site.
- ❌ Do not decide which statutory documents to publish — that is the Compliance Officer's call.
- ❌ Do not "improve" any customer review.
