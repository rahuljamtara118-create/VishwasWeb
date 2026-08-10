# Message to send with the handoff bundle

Two versions — use whichever channel suits. Attach `DEPLOY-UPDATE.md` and
`vishwas-update-1165f8d-to-HEAD.patch` to the email version.

---

## EMAIL

**Subject:** Urgent — website enquiry forms are not capturing leads + pending update (7 files, no reinstall)

Hi <name>,

Two things on the website — the first is urgent, the second can follow.

**1. Enquiry forms are not capturing leads (needs attention today)**

Any enquiry submitted on www.vishwasfincap.com is currently failing. A test submission to the contact form returns HTTP 503, so nothing is reaching our Google Sheet, Zoho CRM or email. Visitors are shown an error message with our phone number, so it isn't silent — but we are losing enquiries.

The cause is that the application on the server has no environment variables configured. The blog confirms it: the site is serving six placeholder posts instead of our live feed, which only happens when the API credentials are absent.

The fix is to create a `.env.production` file in the application root with the variables listed in the attached document, then restart the Node process. The values are all stored in our Vercel project — I can export and send them securely, just tell me how you'd like to receive them.

To confirm it's fixed, the test command in Part 1 of the attached doc should return **200** instead of 503.

**2. Pending code update — 7 files, no reinstall needed**

The server is running the build from commit `1165f8d`; we're now 3 commits ahead. This adds:
- the rebuilt Market Insights page — the blog was limited to the last 30 days and now serves the full ~1,300-post archive with search, category filters, month archive and paging
- the live Google rating, which now updates itself daily instead of showing a fixed number

Only 7 source files changed and **no npm packages changed**, so there's no need to re-download the project or run `npm install`. The attached document gives three ways to apply it — `git pull`, the attached `.patch` file, or copying the 7 files — followed by `npm run build` and a restart.

**3. Two server-side items (in Part 4 of the doc)**

- HTML pages are being sent with a one-year cache header, so updates can stay invisible to visitors long after deployment. Could you cap that to a few minutes, or clear the cache after each deploy?
- IIS is replacing the application's error responses with its own generic page. The forms read the application's JSON response to show the correct fallback phone number, so please set `<httpErrors existingResponse="PassThrough" />` in `web.config`.

Everything is documented in the attached **DEPLOY-UPDATE.md**, including verification commands for each step. A reference deployment with all of this working is at https://vishwas-fincap.vercel.app — useful to compare any page against.

Happy to get on a call if that's quicker.

Thanks,
Vibhanshu

---

## WHATSAPP / SHORT

Hi <name> — two website items.

**Urgent:** enquiry forms on www.vishwasfincap.com are not capturing leads. A test submission returns a 503 error, so nothing is reaching the Sheet, Zoho or email. The app on the server has no environment variables configured (the blog is also showing placeholder posts, which confirms it). Fix is to add a `.env.production` file and restart — full list is in the doc I'm sending. I have all the values ready to share securely.

**Second:** there's a pending update — the rebuilt blog page (full archive with search and filters) and the live Google rating. Only 7 files changed and no npm packages, so no need to re-download the project. Doc has a patch file and step-by-step.

Sending the document + patch now. Please start with Part 1 — that's the one costing us enquiries.
