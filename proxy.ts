import { NextResponse, type NextRequest } from "next/server";

/**
 * Host-based headers (migration Task 4):
 *
 * 1. noindex — keep search engines off any host that isn't the live domain
 *    (e.g. *.vercel.app previews), so Google never indexes a duplicate.
 *    ⚠️ THE CANONICAL IS https://www.vishwasfincap.com — WITH www. The check
 *    below explicitly allows BOTH the apex and www. If this ever fails to
 *    match the live host after cutover, Google deindexes the whole site
 *    silently. Test with: curl -sI https://www.vishwasfincap.com | grep -i robots
 *    (must return nothing).
 *
 * 2. HSTS — only on the production hosts. Deliberately NO includeSubDomains:
 *    legacy client portals (e.g. kyc.vishwasfincap.com on odd ports) still
 *    serve plain HTTP and must not be locked out of browsers.
 */
const PRODUCTION_HOSTS = new Set(["vishwasfincap.com", "www.vishwasfincap.com"]);

export function proxy(req: NextRequest) {
  const res = NextResponse.next();
  const host = (req.headers.get("host") ?? "").split(":")[0].toLowerCase();

  if (PRODUCTION_HOSTS.has(host)) {
    // 1 year; no includeSubDomains (see note above), no preload until verified.
    res.headers.set("Strict-Transport-Security", "max-age=31536000");
  } else {
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return res;
}

export const config = {
  // Run on pages, skip Next internals and static assets.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|assets|certificates).*)"],
};
