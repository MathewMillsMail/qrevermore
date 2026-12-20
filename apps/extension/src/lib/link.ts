import type { Preset } from '@qrevermore/qr';

import type { ExtensionContent } from './content.ts';

const SITE = 'https://qrevermore.com';

const toBase64Url = (text: string) => {
  let binary = '';
  for (const byte of new TextEncoder().encode(text)) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
};

/**
 * The generator of the site with this content and style filled in, as a design link
 * (apps/web/lib/generator/link.ts reads it). Everything is after the `#`, a part browsers never
 * send to a server.
 */
export function designerLink(
  lang: string,
  preset: Preset,
  content: ExtensionContent | null,
): string {
  const page = lang === 'en' ? `${SITE}/` : `${SITE}/${lang}`;
  if (!content) return page;
  const { type, ...form } = content;
  const { id, ...look } = preset;
  const shared = { v: 1, t: type, f: form, d: { preset: id, ...look } };
  return `${page}#d=${toBase64Url(JSON.stringify(shared))}`;
}
