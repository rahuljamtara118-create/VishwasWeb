# Vishwas Fincap — pre-cutover migration pack

## 🛑 Read `MASTER-BRIEF.md` first. Do not switch the domain.

This pack prepares the new Next.js site to take over `vishwasfincap.com`. **It does not switch it.** DNS cutover is a human action requiring written approval from Vishwas, after every box in the pre-flight checklist is ticked.

---

## What to tell Claude Code on the other Mac

> Read `migration/MASTER-BRIEF.md` and execute Tasks 1–8. **Do not touch DNS, the registrar, or Vercel domain settings under any circumstances** — you are preparing the site for cutover, not performing it. Start with Task 1; it is irreversible and time-sensitive. Report back on the numbered items in §6.

---

## Why this exists, in one paragraph

The new site is in good shape. **Everything it points at is not.** ~36 links — every statutory disclosure and account form — point back at `www.vishwasfincap.com`, which is served by the **old** site. The moment the domain moves, the new site answers for those URLs and has none of the files, so **every SEBI-mandated disclosure link 404s simultaneously.** There is no fallback: `old.vishwasfincap.com` returns 503. The fix is to bring the assets onto this site at their existing URLs — then nothing breaks, and the disclosures stop depending on a legacy server nobody maintains.

---

## Files

| File | What it is |
|---|---|
| **`MASTER-BRIEF.md`** | 🟢 **Start here.** The 9 tasks, the prerequisites, the pre-flight checklist, and the approval gate. |
| `download-old-site-assets.sh` | ⚠️ **Run first, today.** Harvests all 54 assets from the old site into `public/`, paths preserved. The old site is the only copy and it disappears at cutover. |
| `legacy-content.md` | The captured content of the six statutory pages — KMP, all 8 Authorized Persons, cyber-security contacts, full 55-asset inventory. **Irreplaceable once the old site is gone.** |
| `routes/lib/legal-data.ts` | KMP + escalation matrix + Authorized Persons + policy docs, typed. Drop into `lib/`. |
| `routes/lib/rating.ts` | Live Google rating via Places API (kills the false "4.8★"; seeds to the verified 4.6/80). Drop into `lib/`. |
| `routes/REDIRECTS-AND-ROUTES.md` | Route map, `next.config.ts` redirects, per-page build specs. |
| **`MOBILE-FIXES.md`** | 🔴 Text is clipped off-screen on two cards. Root cause + one-line fixes. |
| `DOCUMENT-DIFF.md` | The 25 old-site documents the new site doesn't reference — sorted for a Compliance Officer's ruling. |
| `REVIEWS-AUDIT.md` | 📌 The record. Rating fix is in scope; the fabricated testimonials are an **accepted risk, left in place by decision**. |
| `PRE-LAUNCH-AUDIT-AND-CUTOVER.md` | The full audit, and the cutover runbook. **Phases 1–3 are gated — reference only.** |
| `MIGRATION-BRIEF.md` | ⚠️ Superseded stub. Ignore; it points at `MASTER-BRIEF.md`. |

---

## The four things most likely to go wrong

1. **Running the harvest too late.** The old site is the only copy of ~54 statutory documents. After cutover they exist nowhere.
2. **The `noindex` header surviving cutover.** The site currently tells Google `noindex, nofollow`. If `proxy.ts` doesn't recognise `www.vishwasfincap.com`, a 30-year-old brand silently disappears from search. Months to recover.
3. **Verifying from a local build.** Three separate issues in this project looked fine locally and were broken in production. **Fetch the live HTML over the network. Always.**
4. **Assuming this brief is correct.** It has already been wrong once (it claimed client portals were missing; they weren't). Check it.
