import { NextRequest } from "next/server";
import { handleLead } from "@/lib/api";
import { taxSchema } from "@/lib/validation";

export async function POST(req: NextRequest) {
  return handleLead(req, taxSchema, "tax");
}
