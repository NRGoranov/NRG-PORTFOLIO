/** Shared by the browser form and the server. Keep free of server-only imports. */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const PHONE_RE = /^\+?[0-9 ()\-.]{6,24}$/

export function isValidEmail(value: string): boolean {
  return EMAIL_RE.test(value.trim()) && value.trim().length <= 254
}

export function isValidPhone(value: string): boolean {
  const trimmed = value.trim()
  const digits = trimmed.replace(/\D/g, '')
  return PHONE_RE.test(trimmed) && digits.length >= 6 && digits.length <= 15
}
