import { NextRequest } from "next/server";
import { handleLead } from "@/lib/api";
import { contactSchema } from "@/lib/validation";

export async function POST(req: NextRequest) {
  return handleLead(req, contactSchema, "contact");
}
