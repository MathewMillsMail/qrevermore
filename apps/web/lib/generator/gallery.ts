import { type Template, TEMPLATES } from '@qrevermore/qr';

/** The trade templates shown on the home page, in order. */
const GALLERY_IDS = ['restaurant', 'hotel', 'shop', 'event', 'salon', 'reviews'];

export const GALLERY: readonly Template[] = GALLERY_IDS.flatMap(
  (id) => TEMPLATES.find((template) => template.id === id) ?? [],
);
