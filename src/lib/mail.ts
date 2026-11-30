import nodemailer from "nodemailer";

import type { Lead } from "@/lib/lead-form/validate";

const SMTP_VARS = ["SMTP_HOST", "SMTP_PORT", "SMTP_USER", "SMTP_PASS", "TO_EMAIL"] as const;

function usesLegacyGmailEnv(): boolean {
  return Boolean(process.env.EMAIL_USER?.trim() && process.env.EMAIL_PASSWORD?.trim());
}

export function isSmtpConfigured(): boolean {
  if (usesLegacyGmailEnv()) return true;
  return SMTP_VARS.every((name) => Boolean(process.env[name]?.trim()));
}

function getRecipientEmail(senderEmail: string): string {
  return process.env.TO_EMAIL?.trim() || senderEmail;
}

function createTransporter() {
  if (usesLegacyGmailEnv()) {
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
  if (usesLegacyGmailEnv()) {
    return process.env.EMAIL_USER!.trim();
  }
  return process.env.SMTP_USER!.trim();
}

export async function sendLeadMail(lead: Lead): Promise<void> {
  if (!isSmtpConfigured()) {
    throw new Error("Email is not configured on the server.");
  }

  const senderEmail = getSenderEmail();
  const toEmail = getRecipientEmail(senderEmail);
  const transporter = createTransporter();
  const oneLine = (value: string) => value.replace(/[\r\n]+/g, " ").slice(0, 180);

  const contactLines = [
    `Name: ${lead.name}`,
    `Email: ${lead.email ?? "—"}`,
    `Phone: ${lead.phone ?? "—"}`
  ];
  const answerLines = lead.answers.map((a) => `${a.question} ${a.answer}`);

  const text = [
    "New lead from nrgtrw.com",
    "",
    ...contactLines,
    "",
    "Answers:",
    ...answerLines,
    ...(lead.note ? ["", "Note:", lead.note] : [])
  ].join("\n");

  const row = (label: string, value: string) =>
    `<tr><td style="padding:4px 12px 4px 0;color:#64748b;vertical-align:top">${escapeHtml(label)}</td><td style="padding:4px 0"><strong>${escapeHtml(value)}</strong></td></tr>`;

  const html = `
    <h2>New lead — nrgtrw.com</h2>
    <table>
      ${row("Name", lead.name)}
      ${row("Email", lead.email ?? "—")}
      ${row("Phone", lead.phone ?? "—")}
    </table>
    <h3>Answers</h3>
    <table>${lead.answers.map((a) => row(a.question, a.answer)).join("")}</table>
    ${lead.note ? `<h3>Note</h3><p>${escapeHtml(lead.note).replace(/\n/g, "<br/>")}</p>` : ""}
  `;

  const summary = lead.answers.map((a) => a.answer).join(" · ");

  await transporter.sendMail({
    from: `"NRG Portfolio Leads" <${senderEmail}>`,
    to: toEmail,
    subject: oneLine(`[Portfolio lead] ${lead.name} — ${summary}`),
    text,
    html,
    ...(lead.email ? { replyTo: oneLine(lead.email) } : {})
  });
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
