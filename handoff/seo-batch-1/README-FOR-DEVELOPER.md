# SEO update (batch 1) — for the developer of `www.vishwasfincap.com`

**Branch:** `feat/seo-batch-1` (in `rahuljamtara118-create/VishwasWeb`)
**Built on:** `feat/marketing-site` @ `21d42af`
**Code commit:** `36f7cbe`
**New npm packages:** none (`package.json` / `package-lock.json` unchanged — no `npm install` needed if `node_modules` is already current)
**New environment variables:** none

---

## ⚠️ Read this first: what the live server is running

The live site at `www.vishwasfincap.com` (IIS, `103.218.127.98`) **is not running any commit on GitHub**.
Checked on 6 Dec 2026:

- `GET /api/blog?limit=48` returns a fixed **24 posts** and ignores `offset`, `q`, `tag` and `month`
- the summaries are reworded as *"Latest official corporate announcement: AGM for …"*
- `/blog` has no search box
- the Google rating in the page data is `4.6 / 80`

Neither `1165f8d` (the build named in the last handoff) nor `21d42af` behaves like this.
So the server has **local edits that are not in git**.

**Before you deploy, please:**
1. Back up the current app folder on the server.
2. If the server folder is a git checkout, run `git status` and `git diff`, and send us anything that isn't on GitHub so we don't lose it.

---

## What changes for visitors

| # | Change | Where you'll see it |
|---|---|---|
| 1 | **Every blog post gets its own page on our domain**: `/blog/<company>-<type>-<id>`, e.g. `/blog/india-finsec-ltd-agm-1baf149691`. Until now "Read more" opened a bare S3 page. | `/blog`, then click any card |
| 2 | Blog cards on the homepage and `/blog` now link to those pages, in the same tab. | Home "Market Insights" strip, `/blog` |
| 3 | `sitemap.xml` now lists every blog post (1,822 today, updated automatically). | `/sitemap.xml` |
| 4 | Keyword-led page titles, meta descriptions and H1s on home, broking, insurance, tax, about, contact and blog. Page design is unchanged. | Browser tab titles |
| 5 | Structured data (JSON-LD): business details on every page, FAQ on home, breadcrumbs on inner pages, a NewsArticle on every post. | View source |

---

## Files — every change, marked

**Legend:** 🆕 new file · ✏️ changed file

### Blog article pages (change 1)
| | File | What it does |
|---|---|---|
| 🆕 | `app/blog/[slug]/page.tsx` | The article route:<br>• looks up the post by the id at the end of the slug<br>• fetches its body from S3<br>• sets per-post `<title>`, description, canonical, Open Graph / X card tags<br>• adds NewsArticle + BreadcrumbList JSON-LD<br>• unknown slug → 404; old wording with the right id → 308 to the correct slug |
| 🆕 | `components/pages/BlogPostPage.tsx` | The article layout:<br>• breadcrumb, headline, byline and dates<br>• share buttons (X / WhatsApp / LinkedIn / copy link)<br>• body, SEBI disclaimer, "Open a free account" CTA, related posts |
| ✏️ | `lib/blog.ts` | Adds:<br>• `slug` to every post<br>• `findPostBySlug()`, `fetchArticle()` (S3 fetch + parse), `getRelatedPosts()`, `getArchivePosts()`, `clip()`<br>• **only fetches article HTML from `vishwash-blog.s3.ap-south-1.amazonaws.com`**<br>• renders text only, never raw HTML |
| ✏️ | `lib/blog-types.ts` | Adds `slug` to `BlogPost`, plus a `postHref()` helper |

### Cards and sitemap (changes 2–3)
| | File | What it does |
|---|---|---|
| ✏️ | `components/BlogCard.tsx` | Links to `/blog/<slug>` (same tab). Exports `PostLink`. |
| ✏️ | `components/pages/BlogPage.tsx` | The 3 featured cards use `PostLink` (one import + one tag change) |
| ✏️ | `app/sitemap.ts` | Now `async`. Appends all article URLs. Revalidates hourly. If the blog API is down, it still returns the core pages. |

### Titles, descriptions, H1s (change 4)
| | File | What changed |
|---|---|---|
| ✏️ | `app/layout.tsx` | Default title → "Stock Broker in Delhi since 1996 \| Vishwas Fincap", new default description, business JSON-LD now comes from `lib/seo.tsx` |
| ✏️ | `app/broking/page.tsx`, `app/insurance/page.tsx`, `app/tax/page.tsx`, `app/about/page.tsx`, `app/contact/page.tsx`, `app/blog/page.tsx` | New `title` / `description`, plus a breadcrumb JSON-LD |
| ✏️ | `components/home/HomePage.tsx` | The small label above the slogan is now the `<h1>`. The big slogan is now a `<p>` with identical styling. |
| ✏️ | `components/pages/BrokingPage.tsx` | Same pattern as the homepage |
| ✏️ | `components/pages/InsurancePage.tsx` | Same pattern as the homepage |
| ✏️ | `components/pages/TaxPage.tsx` | Hero title text → "Expert CA & income tax filing services in Delhi" |

### Structured data (change 5)
| | File | What it does |
|---|---|---|
| 🆕 | `lib/seo.tsx` | `JsonLd` component, `orgLd()`, `breadcrumbLd()`, `faqLd()`.<br>• The business block gains geo, opening hours, areas served, social profiles and logo.<br>• **The self-published `aggregateRating` is removed** (Google ignores it, and it showed a stale number). |
| ✏️ | `app/page.tsx` | Adds FAQPage JSON-LD built from the homepage FAQ |

### Build fix
| | File | Why |
|---|---|---|
| ✏️ | `tsconfig.json` | Excludes `handoff/`, `migration/`, `legacy-archive/` from type-checking. **On `21d42af`, `npm run build` fails** because of the copied files in `handoff/changed-files/`. This fixes that. |

---

## How to deploy — pick one

### Option A (recommended): deploy the branch
```bash
# on the server, in the app folder, AFTER backing it up
git fetch origin
git checkout feat/seo-batch-1
npm ci            # only if node_modules is missing or out of date
npm run build
# restart the Node process / IIS app pool
```
This also brings in the earlier update (full blog archive with search and filters, live Google rating), which never reached the server.

### Option B: apply the patch
Only if the server code is **exactly** `21d42af`:
```bash
git apply handoff/seo-batch-1/seo-batch-1-21d42af-to-36f7cbe.patch
npm run build
```
If the server is still on `1165f8d`, apply `handoff/vishwas-update-1165f8d-to-HEAD.patch` first.

### Option C: copy files
Every changed or new file is in `handoff/seo-batch-1/changed-files/`, at its real path. Copy them over the project, then run `npm run build`.

---

## Server requirements

1. **Outbound HTTPS** from the server to `vishwash-blog.s3.ap-south-1.amazonaws.com` and `api.vishwasfincap.com`. The article pages fetch from both on first render.
2. `BLOG_API_URL` and `BLOG_API_AUTH` must be set. The live blog already shows real posts, so they look set already.
3. **Caching.** Article pages are cached by Next.js itself: built on first visit, then served from cache.
   - Next sends `Cache-Control: s-maxage=600` for them. **Please don't let IIS override this with a one-year cache**, as it does today for other pages.
   - New posts must be able to appear in `/blog` and `/sitemap.xml`.

---

## Check it worked (run after deploying)

```bash
# 1. An article page exists on our domain → expect 200
curl -s -o /dev/null -w "%{http_code}\n" https://www.vishwasfincap.com/blog/india-finsec-ltd-agm-1baf149691

# 2. It has an X / social preview card → expect "summary_large_image" and an og:image line
curl -s https://www.vishwasfincap.com/blog/india-finsec-ltd-agm-1baf149691 | grep -o 'twitter:card" content="[^"]*"\|og:image" content="[^"]*"'

# 3. Sitemap lists the articles → expect a number near 1822
curl -s https://www.vishwasfincap.com/sitemap.xml | grep -c "/blog/"

# 4. Blog cards link on-site → expect lines like href="/blog/...-1baf149691"
curl -s https://www.vishwasfincap.com/blog | grep -o 'href="/blog/[a-z0-9-]*"' | head -3

# 5. New homepage title → expect "Stock Broker in Delhi since 1996 | Vishwas Fincap"
curl -s https://www.vishwasfincap.com/ | grep -o '<title>[^<]*'

# 6. Unknown article → expect 404
curl -s -o /dev/null -w "%{http_code}\n" https://www.vishwasfincap.com/blog/does-not-exist-0000000000
```

In a browser, open any post from `/blog`. You should see:
- the site header and footer
- a large headline, and "By Vishwas Fincap Research Desk · Published … · Filing dated …"
- the share buttons
- the article text
- a grey disclaimer box
- a blue "Hold <company>? …" box
- three related posts

---

## Business-side follow-ups (not for the developer)
- Compliance to approve the disclaimer text and the "Hold <company>? Get updates like this automatically" CTA (`components/pages/BlogPostPage.tsx`).
- After deploy: submit `https://www.vishwasfincap.com/sitemap.xml` in Google Search Console.
- Blog generation has been stopped since 15 Oct 2026. No new posts will appear until that is fixed (separate issue, not in this branch).
