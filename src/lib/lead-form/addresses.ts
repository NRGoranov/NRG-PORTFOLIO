/**
 * Server-side recipients. Defaults are the public nrgtrw.com mailboxes.
 * For testing, point LEAD_TO_EMAIL at a private inbox in the Vercel env;
 * never hardcode a private address here.
 */
export function leadRecipient(): string {
  return process.env.LEAD_TO_EMAIL?.trim() || 'info@nrgtrw.com'
}

/** Where replies to the confirmation email go. */
export function leadReplyTo(): string {
  return process.env.LEAD_REPLY_TO_EMAIL?.trim() || 'nrgoranov@nrgtrw.com'
}
