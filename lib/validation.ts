import { z } from "zod";

// Indian formats
export const MOBILE_RE = /^[6-9]\d{9}$/;          // 10-digit, starts 6-9
export const PAN_RE = /^[A-Z]{5}[0-9]{4}[A-Z]$/;  // ABCDE1234F
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Honeypot: a hidden field bots fill in but humans never see — must stay empty.
const honeypot = z.string().max(0).optional().or(z.literal(""));

export const callbackSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  mobile: z.string().trim().regex(MOBILE_RE, "Enter a valid 10-digit mobile number"),
  interest: z.string().trim().min(1, "Please choose an option"),
  company: honeypot, // honeypot
});
export type CallbackInput = z.infer<typeof callbackSchema>;

export const callbackBandSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  mobile: z.string().trim().regex(MOBILE_RE, "Enter a valid 10-digit mobile number"),
  email: z.string().trim().regex(EMAIL_RE, "Enter a valid email").max(120),
  interest: z.string().trim().min(1, "Please choose an option"),
  company: honeypot,
});

export const taxSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  mobile: z.string().trim().regex(MOBILE_RE, "Enter a valid 10-digit mobile number"),
  email: z.string().trim().regex(EMAIL_RE, "Enter a valid email").max(120),
  service: z.string().trim().min(1, "Choose a service"),
  company: honeypot,
});

export const insuranceSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  mobile: z.string().trim().regex(MOBILE_RE, "Enter a valid 10-digit mobile number"),
  email: z.string().trim().regex(EMAIL_RE, "Enter a valid email").max(120),
  type: z.string().trim().min(1, "Choose a cover type"),
  requirement: z.string().trim().max(1000).optional().or(z.literal("")),
  company: honeypot,
});

export const advantageSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  mobile: z.string().trim().regex(MOBILE_RE, "Enter a valid 10-digit mobile number"),
  email: z.string().trim().regex(EMAIL_RE, "Enter a valid email").max(120),
  turnover: z.string().trim().min(1, "Please select your approximate turnover"),
  segments: z.array(z.string()).min(1, "Select at least one segment"),
  plan_interest: z.literal("advantage"),
  company: honeypot,
});

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().regex(EMAIL_RE, "Enter a valid email").max(120),
  mobile: z.string().trim().regex(MOBILE_RE, "Enter a valid 10-digit mobile number"),
  subject: z.string().trim().min(2, "Add a subject").max(120),
  query: z.string().trim().min(5, "Tell us a little more").max(2000),
  company: honeypot,
});

// Account registration / login — step 1 collects the mobile number.
export const accountRegisterSchema = z.object({
  mobile: z.string().trim().regex(MOBILE_RE, "Enter a valid 10-digit mobile number"),
  company: honeypot,
});

export const loginSchema = z.object({
  mode: z.enum(["Email", "Code", "PAN"]),
  identifier: z.string().trim().min(1, "Required").max(120),
  password: z.string().min(1, "Enter your password").max(200),
});

/** Strip control characters + collapse whitespace to blunt injection and keep CRM data clean. */
export function sanitize(v: string): string {
  let out = "";
  for (const ch of v) {
    const code = ch.codePointAt(0) ?? 0;
    if (code >= 32 && code !== 127) out += ch; // drop ASCII control chars
  }
  return out.replace(/\s+/g, " ").trim();
}
