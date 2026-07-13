import { NextRequest } from "next/server";
import { z } from "zod";
import { handleLead } from "@/lib/api";
import { MOBILE_RE, EMAIL_RE } from "@/lib/validation";

// Accepts both the header/CTA modal (name, mobile, interest) and the
// Broking callback band (also includes email).
const schema = z.object({
  name: z.string().trim().min(2).max(80),
  mobile: z.string().trim().regex(MOBILE_RE),
  interest: z.string().trim().min(1).max(60),
  email: z.string().trim().regex(EMAIL_RE).max(120).optional().or(z.literal("")),
  consent: z.literal(true), // DPDP: required before anyone dials the number
  company: z.string().max(0).optional().or(z.literal("")),
});

export async function POST(req: NextRequest) {
  return handleLead(req, schema, "callback");
}
