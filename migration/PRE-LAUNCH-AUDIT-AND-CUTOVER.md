# Vishwas Fincap — Pre-Launch Audit & Domain Cutover Plan

**Audited:** 14 July 2026, against live production `vishwas-fincap.vercel.app`
**Method:** live browser crawl (all 12 routes), API probing, header inspection, link resolution, crawler-view comparison
**Verdict:** **DO NOT CUT OVER YET.** Three blockers. Two are the kind that are invisible until they're catastrophic.

---

## The 30-second version

The site itself is in good shape. The lead pipeline works, validation is solid, rate limiting works, the stale-homepage problem is fixed, and the compliance copy fixes (pricing rate-card, "no mis-selling") are now genuinely live — I verified them in both the browser and the crawler view.

**What will break at cutover is not the site. It's everything the site points at.**

`vishwasfincap.com` today serves the *old* ASP.NET site. Roughly **50 links on the new site point back at that domain** — every statutory disclosure and every client account form. The moment DNS moves, the new site starts answering for those URLs, and it has none of those files. They all 404 simultaneously.

And separately: the site is currently telling Google **`noindex, nofollow`**. That header is set by host-matching logic. If it doesn't recognise the production host, a 30-year-old brand quietly disappears from search.

---

## BLOCKERS — do not cut over until these are closed

### 🔴 B1. ~50 statutory and operational links will 404 at cutover

**Verified:** 36 links in the footer + 12+ on `/downloads` resolve to `https://www.vishwasfincap.com/...`

**Footer — statutory disclosures (SEBI):**
Investor Charter · Risk Disclosures · PMLA Policy · RMS Policy · Inactive Accounts Policy · Conflict of Interest · Internal Control · Policy on Limit Setting · Beneficial Ownership · Voluntary Freezing · Legal & Regulatory · Do's & Don'ts · Jago Grahak Jago · SEBI Awareness · Video Awareness · Update KYC via KRA · Investor Alert (Impersonation) · KMP & Compliance Officer · Authorized Persons · Cyber Security Incident

**`/downloads` — client account forms:**
MasterForm · ModificationForm · Account Closure · Reactivation Form · Change of Individuals · (and more)

**Why this is the top item:** these are not marketing pages. A SEBI-registered broker is *required* to publish investor charter, risk disclosures, grievance and policy documents. A regulator or an investor clicking "Risk Disclosures" and getting a 404 on the firm's own website is a compliance failure, not a broken link. And it happens to *all of them at once*, at the exact moment of maximum attention.

**Fix — in preference order:**

1. **Host the assets yourself (recommended).** Copy the ~40 PDFs into `public/Downloads/...` and `public/Policy/...`, preserving the exact paths. Every existing URL then keeps working — including bookmarks, regulator records, and inbound links from NSE/BSE/SEBI pages. No dependency on a legacy server staying alive.
2. **Redirect** `/Policy/*` and `/Downloads/*` → `old.vishwasfincap.com/...` in `next.config.ts`. Faster, but your statutory disclosures now depend on a legacy box nobody maintains. If it dies, so do they.
3. ❌ **Do not** simply rewrite the links to point at `old.` — you'd be moving compliance documents off the registered domain and breaking every existing bookmark.

**Verify after fixing:** `curl -I https://www.vishwasfincap.com/Policy/PMLA_Updated.pdf` → expect `200`, not `404`.

---

### 🔴 B2. The site is serving `noindex, nofollow` — and may keep doing so after cutover

**Verified:** response header `X-Robots-Tag: noindex, nofollow` is present right now.

This is correct *today* — it's `proxy.ts` deliberately hiding the staging domain from Google. The danger is the flip.

The page's own canonical says **`https://www.vishwasfincap.com/`** (with `www`). If `proxy.ts` compares the request host against `"vishwasfincap.com"` **exactly**, then requests to `www.vishwasfincap.com` will *not* match, the `noindex` header will keep being served on the live site, and **Google will deindex the entire domain.**

That is the single worst outcome available in this whole project, it is silent, and by the time you notice it in Search Console you've lost weeks of ranking on a brand that has existed since 1996.

**Fix:** read `proxy.ts` and make the host check accept **both** the apex and the `www` host (and whichever one you actually serve). Then:

**Verify immediately after cutover:**
```bash
curl -sI https://www.vishwasfincap.com/ | grep -i x-robots-tag
curl -sI https://vishwasfincap.com/    | grep -i x-robots-tag
```
**Both must return nothing.** If either still says `noindex`, roll back or hotfix within minutes — not hours.

---

### 🔴 B3. `old.vishwasfincap.com` IS DEAD — verified, HTTP 503

**Independently verified:** `https://old.vishwasfincap.com` resolves in DNS but returns **HTTP 503**. It serves nothing.

Two consequences, and the second one is live right now:

1. **The fallback for B1 does not exist.** Every "we'll just redirect the PDFs to the classic site" plan assumes a classic site. There isn't one. If you cut over today, the old ASP.NET site — and its ~40 statutory PDFs — ceases to exist *anywhere*, because the only place it lives is the domain you're taking away.

2. **The new site already ships a broken link.** The footer's **"Visit our classic site ↗"** points at `old.vishwasfincap.com` — a 503 in production, today, independent of any cutover. Either stand the classic site up at that subdomain, or remove the link.

**This makes option 1 under B1 (host the PDFs yourself) not just preferable but effectively mandatory** — there is no legacy host to fall back to.

**Verified state of the old site (as of 14 Jul 2026):** `www.vishwasfincap.com` is live and serving all the statutory PDFs with HTTP 200 — `Policy/PMLA_Updated.pdf` ✅, `Downloads/RISKDISCLOSURES.pdf` ✅, `investor-charter.aspx` ✅, `Legal_Regulatory.aspx` ✅, `Cyber_security_incident.aspx` ✅. So the assets exist and can be harvested **right now**. That window closes at cutover.

> ⚠️ **Methodology warning for whoever re-checks this:** `www.vishwasfincap.com` **blocks bot user-agents.** `curl` and automated fetchers return an empty body even for pages that are provably HTTP 200. If you verify these URLs with a script, you will wrongly conclude they are dead. **Check them in a real browser.**

---

## HIGH — fix before launch, or knowingly accept

### 🟠 H1. The market ticker renders fabricated prices before the live feed loads

**Verified:** the server-rendered HTML shows `NIFTY 23,847 ▲0.84%`, `SENSEX 78,492`, etc. — identical across fetches hours apart. The live API (`/api/ticker`) returns *different, real* values (`NIFTY 24,052.05`). So the hardcoded seed is displayed first, then swapped client-side.

Consequences: **Googlebot indexes the fake numbers.** Users on slow connections see fake index levels on a stockbroker's homepage. The direction arrows even flip (seed says ▲, live says ▼).

A broker publishing invented index levels — even for 400ms, even unintentionally — is a credibility and compliance problem, not a cosmetic one.

**Fix:** render a skeleton/em-dash until real data arrives, or serve the ticker server-side from the live feed. Never ship placeholder market data that looks live.

### 🟠 H2. Testimonials and marketing claims need substantiation

On the homepage: **₹110 Cr+ assets invested · 10,000+ clients served · 5,000+ investors · 4.8★ Google rating · 25+ yrs**.

Two problems:
- **Internal inconsistency:** "5,000+ Investors" and "10,000+ Clients served" sit in the *same* four-item strip. Which is it?
- **SEBI advertisement norms require every claim to be substantiable.** Someone must be able to produce the number behind each of these.

Also: two testimonials are attributed to real Google reviews (Mukul Gupta, Rahul Kumar). **Four are not** — "Rohan Mehta, Software engineer, Pune", "Anjali Verma, Doctor, Jaipur", "Suresh Iyer, Business owner, Chennai", "Neha Kapoor, Active trader, Gurgaon" — complete with specific claims about outcomes ("my advisor moved my SIP allocation before the correction").

**If those four people are not real clients who said those words, they must come off the site before launch.** Fabricated client testimonials on a SEBI-registered broker's website is a materially different category of risk from marketing puffery. I can't verify them from outside; someone internally must.

### 🟠 H3. SIP calculator defaults to "Expected return 12% p.a."

A prominent, interactive projection showing "₹75.69 L" from a 12% default. SEBI prohibits indicative/assured return representations. This is almost certainly fine *if* clearly labelled illustrative — but it needs an explicit, visible disclaimer adjacent to the output ("Illustrative only. Not a projection or assurance of returns. Market investments are subject to risk."). Confirm one is there; I could not see one in the rendered text.

### 🟠 H4. Blog posts are unbranded raw S3 pages

`/blog` "Read more" → `https://vishwash-blog.s3.ap-south-1.amazonaws.com/blogs/.../blog.html`. A SEBI-registered broker publishing market commentary on a bare S3 HTML page with **no site chrome, no disclaimer, no compliance footer** is a gap. Also: in the server-rendered HTML those links are `href="#"` — so crawlers can't follow them and JS-off users hit a dead button.

### 🟠 H5. Email authentication is failing (`vishwasonline.com`)

Gmail is showing *"This message isn't authenticated and the sender can't be verified"* on the acknowledgement emails your leads receive. SPF points at the wrong Zoho DC, no DKIM, no DMARC. A regulated firm's first email to a new customer being flagged as unverified reads as phishing. (Full fix steps were provided separately — three DNS records.)

---

## MEDIUM

- **M1. No HSTS header.** `Strict-Transport-Security` is absent. For a financial site handling PII this should be present. Verify it's set on the production host after cutover.
- **M2. CSP allows `script-src 'unsafe-inline'`.** Weakens XSS defence. Common in Next.js; move to nonces when convenient.
- **M3. Rate limit is 1 request / ~20s per IP** (confirmed: `Retry-After: 20`). Reasonable — but Indian mobile carriers use CGNAT, so **two genuine customers on the same carrier IP within 20 seconds** means one gets a 429. Confirm the UI shows an honest "please try again in a moment" and *not* a fake success. (Given the sink-first architecture it should be honest, but verify.)
- **M4. GA4 is live (`G-Q895H0LCD4`) with no cookie/consent banner.** DPDP exposure is lower than GDPR, but worth a decision rather than an accident.
- **M5. Validation errors leak the schema** (field names, zod messages). Minor information disclosure; acceptable.
- **M6. Leaked credentials remain in git history** (old Zoho SMTP + blog API basic auth). Rotate.

---

## What I verified as GOOD (no action needed)

- **Lead API security is solid.** Empty body → 400. Missing consent → 400. Honeypot filled → 400. Bad mobile/email → 400. Rate limit → 429 with `Retry-After`. **No malformed payload created a lead.**
- **Method safety:** `GET` on every lead endpoint → 405. The deleted diagnostics route → 404 (confirmed gone).
- **Headers:** CSP present, `X-Frame-Options: SAMEORIGIN`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`.
- **Stale homepage: RESOLVED.** New two-plan pricing (Nidhi / Advantage, no per-segment rate leakage), "transparent, needs-first advice" (not "no mis-selling"), `≤1 day · Callback (Mon–Sat)` chip, correct footer with registered office + IRDAI registration. Verified in *both* the browser and the crawler view.
- **DPDP consent** renders correctly on every form, with the Privacy Policy link.
- **Every nav link, CTA and button resolves** to a real destination. "Open free account" → `myaccount.vishwasfincap.com/onboarding`. "Login" / `/account` → `myaccount.vishwasfincap.com/sign-in`. Back Office → `bo.vishwasfincap.com`. No dead ends found outside the blog `#` issue.
- **Subdomains survive cutover.** `myaccount.`, `bo.`, `old.` are separate DNS records and are unaffected by moving the apex/www. Only apex/www paths break — which is exactly where B1 lives.

---

## THE CUTOVER RUNBOOK

> # 🛑 NOT AN INSTRUCTION TO PROCEED
>
> **This runbook is reference material for a human, to be executed only after explicit written approval from Vishwas, and only once every box in `migration/MASTER-BRIEF.md` §4 is ticked.**
>
> **No agent, and no engineer, should touch DNS, the registrar, or Vercel domain settings on the strength of this document.** Phase 0 is preparation work and is safe to do now. **Phases 1–3 are gated.**
>
> The old site is live and serving real clients. Switching early takes a SEBI-registered broker's statutory disclosures and account forms offline with no rollback path — `old.vishwasfincap.com` is dead (verified 503).

### Phase 0 — Before you touch DNS *(safe to do now)*

1. ☐ **HARVEST THE OLD SITE NOW, WHILE IT STILL EXISTS.** Crawl and download every PDF and page from `www.vishwasfincap.com` **today**. This is irreversible: after cutover the old site is gone and there is no `old.` fallback (B3, verified 503). Do this before anything else on this list.
2. ☐ **Migrate the ~40 PDFs** into `public/`, preserving paths exactly. (B1)
2b. ☐ Either stand up `old.vishwasfincap.com` properly, or **remove the "Visit our classic site" footer link** — it's a 503 in production right now.
3. ☐ **Fix the `proxy.ts` host check** to accept apex *and* `www`. (B2)
4. ☐ Fix the ticker seed (H1); resolve testimonials (H2); add SIP disclaimer (H3).
5. ☐ Fix SPF / DKIM / DMARC on `vishwasonline.com` (H5) — DNS propagation takes time, start early.
6. ☐ Decide: does `www.vishwasfincap.com` or `vishwasfincap.com` serve, and the other 301s to it? **Pick one; the canonical currently says `www`.**
7. ☐ Take a full inventory of the OLD site's URLs (crawl it now, while it's still up). You cannot recover this after cutover.

### Phase 1 — Attach the domain

> ## ⛔ GATED — REQUIRES WRITTEN APPROVAL FROM VISHWAS
> Everything below this line is irreversible-in-practice and must be performed by a human, deliberately, after sign-off. **Do not execute any of it as part of the preparation work.**

8. ☐ Add `vishwasfincap.com` + `www.vishwasfincap.com` in Vercel → Project → Domains.
9. ☐ **Lower the DNS TTL to 300s at least 24h beforehand.** This is your rollback speed. Do not skip it.
10. ☐ Update DNS records at the registrar. **Do not touch the `myaccount`, `bo`, `old` subdomain records.**
11. ☐ Wait for Vercel to issue the SSL certificate. Confirm it's valid before announcing anything.

### Phase 2 — Verify from outside (not from a local build)

```bash
# The header that decides whether Google can see you at all
curl -sI https://www.vishwasfincap.com/ | grep -i x-robots-tag   # MUST be empty
curl -sI https://vishwasfincap.com/     | grep -i x-robots-tag   # MUST be empty

# Statutory disclosures must not 404
curl -sI https://www.vishwasfincap.com/Policy/PMLA_Updated.pdf
curl -sI https://www.vishwasfincap.com/Downloads/RISKDISCLOSURES.pdf

# Security + redirect
curl -sI https://www.vishwasfincap.com/ | grep -iE "strict-transport|content-security"
curl -sI http://vishwasfincap.com/       # should 301 → https + chosen host
```

12. ☐ Submit a **real lead** on the production domain. Confirm: row in Sheet → lead in Zoho owned by Nipun → manager email → acknowledgement email (now SPF/DKIM-passing).
13. ☐ Check the acknowledgement email no longer shows Gmail's "unverified sender" banner.

### Phase 3 — Search & analytics

14. ☐ Google Search Console: add both hosts, verify, **submit the sitemap**.
15. ☐ Confirm `sitemap.xml` now emits `www.vishwasfincap.com` URLs, not `vercel.app`.
16. ☐ Confirm GA4 is receiving traffic on the production host.
17. ☐ Watch Search Console coverage for the first two weeks. **A sudden drop to zero indexed pages means B2 wasn't fixed.**

### Rollback

Point DNS back to the old host. With a 300s TTL you're recovered in ~5 minutes — which is *the entire reason* step 9 exists. Without it you're waiting out whatever TTL was set months ago.

---

## The single most important thing on this page

**Verify from the outside, always.** The stale-homepage bug in this project was invisible in a local build and obvious in a live fetch. Two of the three blockers above (`noindex`, the 404s) are exactly the same species: they look perfect in staging and only bite on the production host.

After DNS moves, `curl` the real domain before you tell anyone the site is live.

---

## MIGRATION PACK — ready to hand to the other Mac

Everything needed to close B1, B2, B3 and H1 is prepared in **`migration/`**:

| File | What it does |
|---|---|
| **`MIGRATION-BRIEF.md`** | The single prompt for Claude Code. Six tasks, in order, with acceptance tests. |
| **`download-old-site-assets.sh`** | Harvests all 54 assets from the old site into `public/`, paths preserved. Sends a real browser UA (the old server blocks bots). Also archives the 21 legacy HTML pages. |
| **`legacy-content.md`** | The captured content of the six statutory pages — KMP table, all 8 Authorized Persons, cyber-security contacts, the full 55-asset inventory. **This is the only copy once the old site is gone.** |
| **`routes/lib/legal-data.ts`** | The same data, structured and typed, ready to drop into `lib/`. |
| **`routes/REDIRECTS-AND-ROUTES.md`** | Route map, `next.config.ts` 308 redirects, per-page build specs. |

**Instruction to give the other Mac:** *"Read `migration/MIGRATION-BRIEF.md` and execute it end to end. Report on the numbered items at the bottom."*

### Findings surfaced during the harvest (new)

- 🔴 **The KMP page publishes a misspelled Compliance Officer email:** `vibhanshu@vishwasficap.com` — missing the `n` in "fincap". This is the SEBI-mandated grievance-escalation contact. **Mail sent to it bounces.** Corrected in `legal-data.ts`; confirm the right address before publishing.
- 🟠 **The old site has 55 assets; the new site links to only ~36.** Documents that exist and are *not referenced anywhere* on the new site include the **Surveillance Policy**, **Surveillance Policy (DP)**, **Pre-funded Instrument Policy**, **Precautions for Clients Dealing in Options**, **IRRA**, and **Client Code Modification Policy**. Several are SEBI-required disclosures. **Compliance needs to confirm which must be published** before the new site becomes the site of record.
- ~~Client portals missing from the new site~~ — **RETRACTED.** The Resources dropdown carries all of them (and more: DP Transfer, Pledge Request, Segment Additions, Close KYC, DDPI/POA). The audit only saw the server-rendered footer, not the client-rendered dropdown. No action.
- 🟠 **Cyber-security support hours say Mon–Fri**, while the rest of the site says Mon–Sat. Reconcile deliberately.
- 🟠 **`/Downloads/software/BOW1.zip` is already 404** on the old site. Pre-existing; drop the link.

---

## Open questions for you

1. **`www` or apex?** Canonical says `www`. Confirm, so the redirect goes the right way — and so the `proxy.ts` `noindex` check matches the host you actually serve.
2. **Are those four testimonials real?** ("Rohan Mehta", "Anjali Verma", "Suresh Iyer", "Neha Kapoor" — with specific outcome claims.) I can't verify them from outside. If they aren't real clients who said those words, they come off before launch.
3. **Who substantiates ₹110 Cr / 10,000 clients / 4.8★ / 25+ yrs?** And is it "5,000+ Investors" or "10,000+ Clients"? Both appear in the same strip.
4. **Which of the 19 unreferenced policy documents must be published?** Compliance call, not an engineering one.
5. **Is the Compliance Officer's email `vibhanshu@vishwasfincap.com`?** (The old site says otherwise, and it's almost certainly a typo — but it's the grievance contact, so confirm.)
