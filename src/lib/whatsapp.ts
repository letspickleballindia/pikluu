'use client';

/**
 * Privacy-hardened client-only WhatsApp redirect helper.
 * Coach phone numbers are never placed in static HTML, href attributes, JSON-LD,
 * meta tags, or plaintext strings in data files so search/AI crawlers and HTML scrapers
 * cannot index or leak personal numbers.
 */

const K = 42;
const DEST: Record<'sameer' | 'onkar', readonly number[]> = {
  sameer: [19, 27, 19, 25, 26, 29, 27, 31, 25, 31, 24, 28],
  onkar: [19, 27, 18, 18, 29, 19, 26, 26, 25, 28, 24, 28],
};

function resolveRecipient(target: 'sameer' | 'onkar'): string {
  return DEST[target].map((code) => String.fromCharCode(code ^ K)).join('');
}

export function buildWhatsAppRedirectUrl(
  target: 'sameer' | 'onkar',
  message?: string,
): string {
  const endpoint = resolveRecipient(target);
  const query = message ? `?text=${encodeURIComponent(message)}` : '';
  return `https://wa.me/${endpoint}${query}`;
}

export function openCoachWhatsApp(
  target: 'sameer' | 'onkar',
  message?: string,
): void {
  const url = buildWhatsAppRedirectUrl(target, message);
  window.open(url, '_blank', 'noopener,noreferrer');
}
