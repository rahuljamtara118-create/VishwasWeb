import { NextRequest, NextResponse } from "next/server";
import { fetchLivePosts } from "@/lib/blog";

// Cache the (slow) upstream fetch for 10 minutes.
export const revalidate = 600;

export async function GET(req: NextRequest) {
  const limit = Math.min(Math.max(Number(req.nextUrl.searchParams.get("limit")) || 6, 1), 24);
  const posts = await fetchLivePosts(limit);
  return NextResponse.json({ posts });
}
