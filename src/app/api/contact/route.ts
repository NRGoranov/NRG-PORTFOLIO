import { NextResponse } from "next/server";
import { isSmtpConfigured, sendLeadEmails } from "@/lib/mail";
import { LeadBotError, LeadValidationError, parseLeadRequest } from "@/lib/lead-form/validate";
import { clientIp, rateLimit } from "@/lib/lead-form/rate-limit";
import { verifyTurnstile } from "@/lib/lead-form/turnstile";

export const dynamic = "force-dynamic";

const fail = (message: string, status: number, headers?: HeadersInit) =>
  NextResponse.json({ ok: false, message }, { status, headers });

export async function POST(req: Request) {
  const ip = clientIp(req);
  const limit = rateLimit(ip);
  if (!limit.ok) {
    return fail("Too many requests. Please try again in a few minutes.", 429, {
      "Retry-After": String(limit.retryAfterSeconds)
    });
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return fail("Invalid request.", 400);
  }

  try {
    const { lead, turnstileToken } = parseLeadRequest(body);

    if (!(await verifyTurnstile(turnstileToken, ip))) {
      return fail("We could not verify you are human. Please refresh the page and try again.", 400);
    }

    if (!isSmtpConfigured()) {
      return fail("The form is not connected to email yet. Please use the email or phone on this page.", 503);
    }

    const { receiptSent } = await sendLeadEmails(lead);
    return NextResponse.json({ ok: true, receiptSent, message: "Thanks! I will get back to you within 24 hours." });
  } catch (error) {
    if (error instanceof LeadBotError) {
      // Look like success to bots so they do not adapt; nothing is sent.
      return NextResponse.json({ ok: true, message: "Thanks! I will get back to you within 24 hours." });
    }
    if (error instanceof LeadValidationError) {
      return fail(error.message, 400);
    }
    console.error("Lead form failed", error instanceof Error ? error.message : error);
    return fail("The message could not be sent. Please try again or use the email or phone on this page.", 500);
  }
}
