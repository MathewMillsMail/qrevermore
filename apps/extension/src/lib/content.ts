import { buildText, buildUrl, isQrError, type QrContent } from '@qrevermore/qr';

/** The kinds of content the popup makes: it tells links from text by itself. */
export type ExtensionContent = Extract<QrContent, { type: 'url' | 'text' }>;

/** Links with a scheme phones act on. Anything else is encoded as text, unchanged. */
const LINK = /^(https?|mailto|tel|sms|geo):\S+$/i;

/**
 * What the field holds, as engine content with its exact payload. Throws `EMPTY_CONTENT` when
 * there is nothing to encode.
 */
export function readContent(value: string): { content: ExtensionContent; payload: string } {
  const trimmed = value.trim();
  if (LINK.test(trimmed)) {
    try {
      return { content: { type: 'url', url: trimmed }, payload: buildUrl(trimmed) };
    } catch (error) {
      // A company address such as http://intranet/page: the engine wants a full domain name in a
      // link, but the code works on that network. As text, the payload is the same.
      if (!isQrError(error)) throw error;
    }
  }
  return { content: { type: 'text', text: trimmed }, payload: buildText(trimmed) };
}

/** The address of a tab when it is worth a code: not a browser page, a local file or a new tab. */
export const webAddress = (url: string | undefined): string =>
  url && /^https?:\/\//i.test(url) ? url : '';
