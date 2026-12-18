import type { QrContentType } from '@qrevermore/qr';

/**
 * The types always visible in the picker, in order. This is the one place to change when the
 * `qr_type_selected` statistics say other types are used more.
 */
export const FEATURED_TYPES: readonly QrContentType[] = [
  'url',
  'wifi',
  'vcard',
  'text',
  'whatsapp',
  'review',
];

/** Every type, by theme. "More types" shows the ones that aren't featured. */
export const TYPE_GROUPS = [
  { id: 'basics', types: ['url', 'text', 'wifi', 'vcard'] },
  { id: 'messages', types: ['email', 'sms', 'phone', 'whatsapp'] },
  { id: 'places', types: ['location', 'event', 'review'] },
  { id: 'social', types: ['social'] },
  { id: 'payments', types: ['sepa', 'swiss-qr-bill', 'pix', 'upi'] },
  { id: 'products', types: ['gs1-digital-link'] },
] as const satisfies ReadonlyArray<{ id: string; types: readonly QrContentType[] }>;

/** The groups behind "More types", without the featured types and without empty groups. */
export const MORE_GROUPS = TYPE_GROUPS.map(({ id, types }) => ({
  id,
  types: types.filter((type) => !FEATURED_TYPES.includes(type)) as QrContentType[],
})).filter(({ types }) => types.length > 0);
