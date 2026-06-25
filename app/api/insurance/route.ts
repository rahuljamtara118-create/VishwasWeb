import { NextRequest } from "next/server";
import { handleLead } from "@/lib/api";
import { insuranceSchema } from "@/lib/validation";

export async function POST(req: NextRequest) {
  return handleLead(req, insuranceSchema, "insurance");
}
