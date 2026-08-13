# Update the live site — `www.vishwasfincap.com`

**For:** whoever maintains the Next.js deployment on the IIS/Windows server (`103.218.127.98`).
**You do NOT need to re-download the project.** Only 7 source files changed, and **no npm packages changed** — so no `npm install` is required.

Current state of the live server: build from commit **`1165f8d`**.
Target: commit **`bf873a7`** (3 commits ahead).

---

## 🔴 PART 1 — DO THIS FIRST: leads are being lost right now

This is independent of the code update and is the more urgent problem.

**Symptom (verified 18 Jul 2026):** a valid enquiry POSTed to `https://www.vishwasfincap.com/api/contact` returns **HTTP 503**. The identical request to the reference deployment returns **200**. Visitors submitting the contact / callback / insurance / tax forms are being shown an error, and **no lead is reaching the Google Sheet, Zoho CRM, Tippi or email.**

**Cause:** the app on this server has **no environment variables configured**. Proof: `GET /api/blog` on the live domain returns six placeholder "seed" posts instead of the real feed — the blog API credentials aren't set either.

**Fix:** create a `.env.production` (or `.env.local`) file in the app root on the server, with the variables below, then restart the Node process.

### Variables required

Values are already stored in the Vercel project (`vishwas5 / vishwas-fincap` → **Settings → Environment Variables**). Ask Vibhanshu to export them. **Do not commit this file to git.**

| Variable | Purpose | Notes |
|---|---|---|
| `LEAD_SINK_URL` | Google Apps Script endpoint — the durable lead store | **Load-bearing.** Without it every lead 503s. |
| `LEAD_SINK_SECRET` | Shared secret for the above | sensitive |
| `ZOHO_CLIENT_ID` | Zoho CRM OAuth | sensitive |
| `ZOHO_CLIENT_SECRET` | Zoho CRM OAuth | sensitive |
| `ZOHO_REFRESH_TOKEN` | Zoho CRM OAuth | sensitive |
| `ZOHO_ACCOUNTS_HOST` | `https://accounts.zoho.in` | India DC |
| `ZOHO_API_HOST` | `https://www.zohoapis.in` | India DC |
| `ZOHO_EXPECTED_ZGID` | `60077568765` | org guard |
| `ZOHO_OWNER_ID` | `1370473000000537002` | leads owned by Nipun Rana |
| `BLOG_API_URL` | Legacy blogs feed | without it the blog shows placeholder posts |
| `BLOG_API_AUTH` | `Basic …` for the above | sensitive |
| `GOOGLE_PLACES_API_KEY` | Live Google rating | sensitive; without it the rating shows a static seed |
| `GOOGLE_PLACE_ID` | `ChIJq-xhNFMDDTkRFIc2LlSuKVY` | not sensitive |
| `SMTP_HOST` | `smtp.zoho.com` | ⚠️ `.com`, not `.in` — `.in` fails auth |
| `SMTP_PORT` | `587` | |
| `SMTP_USER` | `noreply@vishwasonline.com` | |
| `SMTP_PASSWORD` | Zoho **app-specific** password | sensitive |
| `LEAD_FROM_EMAIL` | `Vishwas Fincap <noreply@vishwasonline.com>` | |
| `LEAD_MANAGER_EMAIL` | `nipunr1@gmail.com` | where lead alerts go |
| `LEAD_MANAGER_NAME` | `Nipun Rana` | |
| `LEAD_CONTACT_PHONE` | `+91 92121 87004` | shown if capture fails |
| `LEAD_RESPONSE_PROMISE` | `within 1 working day (Mon–Sat, 9:30 AM – 6:30 PM)` | must match site copy |
| `TIPPI_API_TOKEN` | Tippi ticketing JWT | sensitive |
| `ALERT_TELEGRAM_TOKEN` | Failure alerts (optional but recommended) | sensitive |
| `ALERT_TELEGRAM_CHAT_ID` | Telegram group id (negative number) | |
| `NEXT_PUBLIC_GA_ID` | `G-Q895H0LCD4` | Google Analytics |

`NEXT_PUBLIC_*` values are baked in **at build time** — set them *before* running `npm run build`.

### Verify the fix

```bash
curl -s -o /dev/null -w "%{http_code}\n" -X POST https://www.vishwasfincap.com/api/contact \
  -H "Content-Type: application/json" \
  --data-raw '{"name":"Deploy Test","email":"test@vishwasfincap.com","mobile":"9876500999","subject":"deploy check","query":"Verifying lead capture after the env fix. Please close.","consent":true,"company":""}'
```
**Expect `200`.** `503` means the sink is still unreachable. `400` means the JSON body was malformed.

---

## PART 2 — The code update (3 commits, 7 files)

### What changes for users
1. **Market Insights page rebuilt** — the blog was capped at the last 30 days; it now serves the **full 1,300-post archive** with company search, category filters, a month archive and load-more paging.
2. **Google rating goes live** — was a stale hardcoded number; now reads the real rating from the Google Places API and refreshes itself daily.

### Option A — you have the git repo on the server (fastest)

```bash
git pull origin feat/marketing-site
npm run build
```
Then restart the Node process (see Part 3).

### Option B — apply the patch (no full download)

Copy `vishwas-update-1165f8d-to-HEAD.patch` (sent with this doc) to the project root:

```bash
git apply vishwas-update-1165f8d-to-HEAD.patch
npm run build
```

### Option C — copy the 7 files manually

Overwrite these with the versions supplied. Paths are relative to the project root:

```
lib/blog.ts                      ← rewritten: full-archive fetch + filtering/facets
lib/rating.ts                    ← rating seed updated to the verified 4.7 / 96
components/pages/BlogPage.tsx    ← rewritten: search, filters, load-more UI
components/home/HomePage.tsx     ← one line: rating fallback value
app/blog/page.tsx                ← server-renders the real archive + facets
app/api/blog/route.ts            ← passes through q / tag / month / offset
app/page.tsx                     ← daily revalidate for the rating
```

Then:
```bash
npm run build
```

> ℹ️ **No `npm install` needed** — `package.json` and `package-lock.json` are unchanged in this update.

---

## PART 2b — Blog (Market Insights): exact actions

The blog is the biggest visible change, so here it is as a standalone checklist.

### What's wrong today
`https://www.vishwasfincap.com/blog` shows **6 placeholder posts**. Two separate causes, both need fixing:

| Cause | Fix |
|---|---|
| Old code — the page only ever requested the **last 30 days**, capped at 24 posts | the code update (Part 2) |
| `BLOG_API_URL` / `BLOG_API_AUTH` not set, so it falls back to placeholders | the env vars (Part 1) |

Fixing only one of the two is not enough — you need both.

### Steps

1. **Set the two blog variables** in `.env.production` (alongside the rest from Part 1):
   ```
   BLOG_API_URL=https://api.vishwasfincap.com/get_blogs
   BLOG_API_AUTH=<Basic ... — ask Vibhanshu, this one is a credential>
   ```

2. **Apply the code update** — 4 of the 7 changed files are the blog:
   ```
   lib/blog.ts                    ← fetches the whole archive, filters, builds categories
   components/pages/BlogPage.tsx  ← the new page UI
   app/blog/page.tsx              ← server-renders the first page + filter options
   app/api/blog/route.ts          ← accepts q / tag / month / offset
   ```

3. **Rebuild and restart:**
   ```bash
   npm run build
   # then restart the Node process / app pool
   ```

4. **Verify — all three should pass:**
   ```bash
   # a) the feed reaches the real archive (expect a 4-digit archiveTotal)
   curl -s "https://www.vishwasfincap.com/api/blog?limit=1"
   #    ✅ long hash ids + "archiveTotal": 1300-ish
   #    ❌ ids "s1","s2" = BLOG_API_URL / BLOG_API_AUTH still missing

   # b) filters work server-side
   curl -s "https://www.vishwasfincap.com/api/blog?q=Tata&limit=1"
   #    ✅ "total" is a small number and headings contain Tata

   # c) the page has the new controls
   curl -s https://www.vishwasfincap.com/blog | grep -c "Search a company"
   #    ✅ 1    ❌ 0 = old build still being served (check the cache, Part 4)
   ```

5. **Open the page in a browser** and confirm: a large featured story at the top, a search box, category pills with counts (Order Wins, AGM, Dividend…), a month dropdown, and a "Load 24 more" button at the bottom.

### Publishing new posts — nothing to do

New posts are picked up **automatically**. The site reads the same `get_blogs` API and caches for 10 minutes, so anything published appears on the website within ~10 minutes with no deploy, no rebuild and no manual step. The archive, the category counts and the month list all update themselves.

---

## PART 3 — Restart & verify

Restart however this app is run on the server (`pm2 restart <name>`, IIS site restart, or the Windows service).

### Confirm it worked — all four should pass

```bash
# 1. Blog now serves the real archive (expect a number in the thousands, not 6)
curl -s https://www.vishwasfincap.com/api/blog?limit=1 | head -c 200
#    ✅ post ids are long hashes    ❌ ids "s1","s2" = env still missing

# 2. Blog page has the new controls
curl -s https://www.vishwasfincap.com/blog | grep -c "Search a company"
#    ✅ 1    ❌ 0 = old build still being served

# 3. Live Google rating
curl -s https://www.vishwasfincap.com/ | grep -o '"ratingValue":"[0-9.]*","ratingCount":"[0-9]*"'
#    ✅ 4.7 / 120-ish    ❌ 4.6 / 80 = old build or missing API key

# 4. Lead capture (the important one)
#    → run the POST from Part 1. Expect 200.
```

---

## PART 4 — Please also fix these two server-side issues

1. **Aggressive HTML caching.** The server sends `cache-control: s-maxage=31536000` (one year) on HTML pages. Combined with IIS caching, updates can stay invisible to visitors long after deploy. Please cap HTML at a few minutes, or purge the cache after each deploy.

2. **IIS is replacing error bodies.** A 503 from the app returns IIS's generic *"The service is unavailable."* page instead of the app's JSON (`{"ok":false,"error":"capture_failed","fallbackPhone":"+91 92121 87004"}`). The front-end reads that JSON to show visitors the correct fallback phone number. In `web.config`, set:
   ```xml
   <httpErrors existingResponse="PassThrough" />
   ```

---

## Reference

- Commits included: `dc70347`, `15da6d7`, `bf873a7` (on branch `feat/marketing-site`)
- A working reference deployment with all of this live: `https://vishwas-fincap.vercel.app`
  Compare any page against it to confirm the server matches.
