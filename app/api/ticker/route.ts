import { NextResponse } from "next/server";
import { fetchLiveTicker } from "@/lib/ticker";

// Cache the upstream quotes for 60s.
export const revalidate = 60;

export async function GET() {
  const items = await fetchLiveTicker();
  return NextResponse.json({ items });
}
