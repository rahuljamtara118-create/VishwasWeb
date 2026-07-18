import { NextRequest, NextResponse } from "next/server";
import { getBlogIndex } from "@/lib/blog";

// Upstream archive fetch is cached 10 minutes (see lib/blog.ts).
export const revalidate = 600;
// Cold archive fetch can take ~10s; don't let the function die under it.
export const maxDuration = 30;

export async function GET(req: NextRequest) {
  const p = req.nextUrl.searchParams;
  const index = await getBlogIndex({
    limit: Number(p.get("limit")) || undefined,
    offset: Number(p.get("offset")) || undefined,
    q: p.get("q") ?? undefined,
    tag: p.get("tag") ?? undefined,
    month: p.get("month") ?? undefined,
  });
  // Back-compat: homepage's useLivePosts reads `posts`; the blog page reads the rest.
  return NextResponse.json(index);
}
