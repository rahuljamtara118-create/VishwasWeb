import { NextRequest } from "next/server";
import { handleLead } from "@/lib/api";
import { accountRegisterSchema } from "@/lib/validation";

// Step 1 of account registration: capture the mobile number into the same
// lead pipeline. OTP verification / full registration is wired in a later phase.
export async function POST(req: NextRequest) {
  return handleLead(req, accountRegisterSchema, "account-register");
}
