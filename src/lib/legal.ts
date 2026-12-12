/**
 * Facts already published on the site. Do not invent a street address,
 * company number, or VAT ID here.
 */
export const controller = {
  name: "Nikolay Goranov",
  brand: "NRG Portfolio",
  site: "https://www.nrgtrw.com",
  email: "info@nrgtrw.com",
  phone: "+359 89 733 8635",
  location: "Sofia, Bulgaria",
  /**
   * Geographic address required before distance contracts (Bulgarian Electronic
   * Commerce Act / Directive 2000/31/EC Art. 5). Empty until you put the real one.
   */
  postalAddress: "",
  /** Commercial / public register entry (legal name and number). Empty until the owner confirms it. */
  registration: "",
  /** VAT registration statement. Empty until the owner confirms it. */
  vat: "",
} as const;

/**
 * Months that business-outreach records are kept after the last contact.
 * null keeps the "Business contacts" section off the public notice: publishing it is a commitment,
 * so the owner has to choose the period (and keep to it) first.
 */
export const outreachRetentionMonths: number | null = null;

export const privacyUpdated = { en: "12 December 2026", bg: "12 декември 2026 г." };

/** Shown next to the checkbox and required by the API. Not a mailing list. */
export const WISHLIST_CONSENT_TEXT =
  "Email me only about this piece: whether it goes into production, and when the drop is ready. I can withdraw at any time.";

export const ANALYTICS_OBJECTION_KEY = "nrg-analytics-objection";
export const ANALYTICS_OBJECTION_EVENT = "nrg-analytics-objection";
