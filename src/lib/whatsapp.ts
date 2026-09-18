import { WHATSAPP_DEFAULT_MESSAGE, WHATSAPP_NUMBER } from '@/data/company';

/**
 * Builds a WhatsApp click-to-chat URL.
 *
 * https://wa.me/<number>?text=<url-encoded message>
 *
 * The number must be the full international number in digits only — no '+',
 * no spaces, no dashes. `sanitiseNumber` enforces that even if a formatted
 * value is passed in by mistake.
 *
 * wa.me is WhatsApp's own universal handler: it opens the installed app on
 * mobile and WhatsApp Web / Desktop on a computer, so a single URL covers
 * every platform.
 */

const sanitiseNumber = (value: string): string => value.replace(/\D/g, '');

export function whatsappUrl(message: string = WHATSAPP_DEFAULT_MESSAGE, number: string = WHATSAPP_NUMBER): string {
  const digits = sanitiseNumber(number);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

/** Props every WhatsApp anchor needs, so nothing is forgotten at a call site. */
export const whatsappLinkProps = (message?: string, number?: string) => ({
  href: whatsappUrl(message, number),
  target: '_blank' as const,
  rel: 'noopener noreferrer' as const,
});

/** tel: link from a display or digit-only phone number. */
export const telUrl = (number: string): string => `tel:+${sanitiseNumber(number)}`;
