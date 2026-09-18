/**
 * ============================================================================
 * VALUE GREENS IMPEX — CENTRAL BUSINESS DETAILS
 * ============================================================================
 * This is the single place to update company facts. Everything on the site
 * reads from here, so changing a phone number or an address updates every
 * page at once.
 *
 * Entries tagged NEEDS_CONFIRMATION are placeholders. They are intentionally
 * neutral and make no factual claim. Replace them with verified information
 * before the site goes live. See CONTENT-TODO.md in the project root.
 * ============================================================================
 */

/** Production domain. Used for canonical URLs, sitemap and Open Graph tags. */
// NEEDS_CONFIRMATION: replace with the live domain once it is registered.
export const SITE_URL = 'https://www.valuegreensimpex.com';

export const COMPANY = {
  name: 'Value Greens Impex',
  shortName: 'Value Greens',
  legalLine: 'Value Greens Impex',
  /** The tagline printed on the official logo. */
  tagline: 'Clothing & Spices · From India · To Every Corner',
  businessType: 'Indian Export & Import Company',
  intro:
    'Value Greens Impex is an Indian export and import business working across two product lines — spices and garments. We coordinate sourcing, order confirmation and shipment documentation so that buyers abroad have a single, responsive point of contact in India.',
  // NEEDS_CONFIRMATION: full registered address.
  address: {
    city: 'Tamil Nadu',
    country: 'India',
    full: 'Tamil Nadu, India',
  },
  email: 'info@valuegreensimpex.com', // NEEDS_CONFIRMATION
  hours: 'Monday – Saturday, 9:30 AM – 7:00 PM IST',
} as const;

/* -------------------------------------------------------------------------- */
/*  Partners                                                                   */
/* -------------------------------------------------------------------------- */

export type Partner = {
  name: string;
  role: string;
  /** International format, used for display. */
  phoneDisplay: string;
  /** Digits only with country code — used for tel: and wa.me links. */
  phoneDigits: string;
  whatsapp: boolean;
};

export const PARTNERS: Partner[] = [
  {
    name: 'M. Sirajudeen',
    role: 'Partner',
    phoneDisplay: '+91 98430 96445',
    phoneDigits: '919843096445',
    whatsapp: true,
  },
  {
    name: 'S. Mohamed Fazil',
    role: 'Partner',
    phoneDisplay: '+91 94438 59591',
    phoneDigits: '919443859591',
    whatsapp: false,
  },
];

/* -------------------------------------------------------------------------- */
/*  WhatsApp                                                                   */
/* -------------------------------------------------------------------------- */

/**
 * Primary WhatsApp number in wa.me format: country code + number, digits
 * only — no spaces, no '+', no dashes.
 */
export const WHATSAPP_NUMBER = '919843096445';

/** Default prefilled message. Required by the brief to be the company name. */
export const WHATSAPP_DEFAULT_MESSAGE = 'Value Greens Impex';
