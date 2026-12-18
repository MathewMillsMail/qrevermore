/** Where the worker leaves a shared image for the reader, on the device. */
export const SHARE_CACHE = 'qrevermore-shared';
export const SHARED_IMAGE = '/shared-image';
/** Fragment that tells the reader an image is waiting. */
export const SHARED_HASH = '#shared';

/**
 * What another app shared, as the fragment of a design link (lib/generator/link.ts): a link code
 * when there is a link in it, else a text code. Apps often put the link inside the text.
 * Null when there is nothing. Copied into the worker: it must stand alone.
 */
export function sharedFragment(title: string, text: string, url: string): string | null {
  const found = /https?:\/\/\S+/i.exec(`${url} ${text}`);
  // The punctuation of the sentence around the link is not part of it.
  const link = found ? found[0].replace(/[.,;:!?'"»”’>]+$/, '') : '';
  const content = text.trim() || title.trim();
  if (!link && !content) return null;
  const shared = link
    ? { v: 1, t: 'url', f: { url: link }, d: {} }
    : { v: 1, t: 'text', f: { text: content }, d: {} };
  let binary = '';
  for (const byte of new TextEncoder().encode(JSON.stringify(shared)))
    binary += String.fromCharCode(byte);
  return `#d=${btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')}`;
}

/** Takes the image the worker left, once. */
export async function takeSharedImage(): Promise<Blob | null> {
  const cache = await caches.open(SHARE_CACHE);
  const response = await cache.match(SHARED_IMAGE);
  await cache.delete(SHARED_IMAGE);
  return response ? response.blob() : null;
}
