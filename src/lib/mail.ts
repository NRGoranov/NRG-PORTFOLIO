import nodemailer from "nodemailer";

import { leadBrand } from "@/config/lead-form";
import { leadRecipient, leadReplyTo } from "@/lib/lead-form/addresses";
import { buildOwnerEmail, buildReceiptEmail } from "@/lib/lead-form/emails";
import type { Lead } from "@/lib/lead-form/validate";

/**
 * Mail transport: Gmail via EMAIL_USER + EMAIL_PASSWORD (app password), or any
 * SMTP server via SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS.
 */
const SMTP_VARS = ["SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASS"] as const;

function usesGmailEnv(): boolean {
  return Boolean(process.env.EMAIL_USER?.trim() && process.env.EMAIL_PASSWORD?.trim());
}

export function isSmtpConfigured(): boolean {
  if (usesGmailEnv()) return true;
  return SMTP_VARS.every((name) => Boolean(process.env[name]?.trim()));
}

function createTransporter() {
  if (usesGmailEnv()) {
    return nodemailer.createTransport({
      service: "Gmail",
      auth: {
        user: process.env.EMAIL_USER!.trim(),
        pass: process.env.EMAIL_PASSWORD!.trim()
      }
    });
  }

  const port = Number(process.env.SMTP_PORT);
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST!.trim(),
    port,
    secure: port === 465,
    auth: {
      user: process.env.SMTP_USER!.trim(),
      pass: process.env.SMTP_PASS!.trim()
    }
  });
}

function getSenderEmail(): string {
  return usesGmailEnv() ? process.env.EMAIL_USER!.trim() : process.env.SMTP_USER!.trim();
}

/** A plain message to the owner inbox, nowhere else. */
export async function sendOwnerEmail(message: { subject: string; text: string; replyTo: string }): Promise<void> {
  if (!isSmtpConfigured()) throw new Error("Email is not configured on the server.");
  await createTransporter().sendMail({ from: `"${leadBrand.site} Leads" <${getSenderEmail()}>`, to: leadRecipient(), ...message });
}

/**
 * Sends the owner notification (must succeed) and, when the lead left an
 * email, a confirmation copy to them (best effort).
 * Returns whether the receipt was sent.
 */
export async function sendLeadEmails(lead: Lead): Promise<{ receiptSent: boolean }> {
  if (!isSmtpConfigured()) {
    throw new Error("Email is not configured on the server.");
  }

  const sender = getSenderEmail();
  const transporter = createTransporter();

  const owner = buildOwnerEmail(lead);
  await transporter.sendMail({
    from: `"${leadBrand.site} Leads" <${sender}>`,
    to: leadRecipient(),
    subject: owner.subject,
    text: owner.text,
    html: owner.html,
    ...(lead.email ? { replyTo: lead.email } : {})
  });

  if (!lead.email) return { receiptSent: false };

  const replyTo = leadReplyTo();
  const receipt = buildReceiptEmail(lead, replyTo);
  try {
    await transporter.sendMail({
      from: `"${leadBrand.senderName}" <${sender}>`,
      to: lead.email,
      replyTo,
      subject: receipt.subject,
      text: receipt.text,
      html: receipt.html
    });
    return { receiptSent: true };
  } catch (error) {
    console.error("Lead receipt failed", error instanceof Error ? error.message : error);
    return { receiptSent: false };
  }
}
