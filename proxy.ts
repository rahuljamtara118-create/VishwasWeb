import { NextResponse, type NextRequest } from "next/server";

/**
 * Keep search engines off any host that isn't the live domain (e.g. the
 * *.vercel.app preview deployment), so Google never indexes a duplicate of
 * the production site. The real domain (vishwasfincap.com) is left indexable.
 */
const CANONICAL_HOST = "vishwasfincap.com";

export function proxy(req: NextRequest) {
  const res = NextResponse.next();
  const host = req.headers.get("host") ?? "";
  const isCanonical = host === CANONICAL_HOST || host.endsWith(`.${CANONICAL_HOST}`);
  if (!isCanonical) {
    res.headers.set("X-Robots-Tag", "noindex, nofollow");
  }
  return res;
}

export const config = {
  // Run on pages, skip Next internals and static assets.
  matcher: ["/((?!_next/static|_next/image|favicon.ico|assets|certificates).*)"],
};
