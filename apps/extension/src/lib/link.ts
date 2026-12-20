import type { Preset } from '@qrevermore/qr';

import type { ExtensionContent } from './content.ts';

const SITE = 'https://qrevermore.com';
/** Tells the site's own statistics where the visit comes from. Nothing about the content. */
const CAMPAIGN = '?utm_source=extension&utm_medium=referral';

const toBase64Url = (text: string) => {
  let binary = '';
  for (const byte of new TextEncoder().encode(text)) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

/**
 * The generator of the site with this content and style filled in, as a design link
 * (apps/web/lib/generator/link.ts reads it). The content is all after the `#`, a part browsers never
 * send to a server.
 */
export function designerLink(
  lang: string,
  preset: Preset,
  content: ExtensionContent | null,
): string {
  const page = `${SITE}/${lang === 'en' ? '' : lang}${CAMPAIGN}`;
  if (!content) return page;
  const { type, ...form } = content;
  const { id, ...look } = preset;
  const shared = { v: 1, t: type, f: form, d: { preset: id, ...look } };
  return `${page}#d=${toBase64Url(JSON.stringify(shared))}`;
}

/** The reader of the site, for what a popup does badly: photos and the camera. */
export const readerLink = (lang: string): string =>
  `${SITE}/${lang === 'en' ? '' : `${lang}/`}qr-code-reader${CAMPAIGN}`;
