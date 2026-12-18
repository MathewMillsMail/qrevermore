import type { QrContentType } from '@qrevermore/qr';

/** The parts of Web NFC used here (Chrome on Android): TypeScript does not know it. */
export interface NfcRecord {
  recordType: 'url' | 'text' | 'mime';
  data: string | Uint8Array;
  lang?: string;
  mediaType?: string;
}

interface NfcWriter {
  write(
    message: { records: NfcRecord[] },
    options: { overwrite: boolean; signal: AbortSignal },
  ): Promise<void>;
}

/** Why a tag was not written, as shown to the visitor. */
export type NfcFailure = 'taken' | 'denied' | 'off' | 'lost' | 'failed';

/** Types whose payload is an address that a phone opens from a tag. */
const ADDRESSES: ReadonlySet<QrContentType> = new Set<QrContentType>([
  'url',
  'email',
  'phone',
  'whatsapp',
  'location',
  'social',
  'review',
  'gs1-digital-link',
]);

/**
 * What to write on a tag for a code, or null when phones would not act on it: Wi-Fi, events and
 * payments have formats made for QR codes only.
 */
export function nfcRecord(type: QrContentType, payload: string, lang: string): NfcRecord | null {
  if (ADDRESSES.has(type)) return { recordType: 'url', data: payload };
  if (type === 'sms') {
    // "SMSTO:number:message" is a QR code habit; a tag takes the standard address.
    const [, number, message] = /^SMSTO:([^:]*):([\s\S]*)$/.exec(payload) ?? [];
    if (!number) return null;
    const body = message ? `?body=${encodeURIComponent(message)}` : '';
    return { recordType: 'url', data: `sms:${number}${body}` };
  }
  if (type === 'text') return { recordType: 'text', data: payload, lang };
  if (type === 'vcard')
    return {
      recordType: 'mime',
      mediaType: 'text/vcard',
      data: new TextEncoder().encode(payload),
    };
  return null;
}

/** True when the browser can write tags. */
export function canWriteNfc(): boolean {
  return typeof window !== 'undefined' && 'NDEFReader' in window;
}

/** The reason behind an error of the browser; `permission` is the state of the NFC permission. */
export function nfcFailure(name: string, permission: string | null): NfcFailure {
  switch (name) {
    case 'NotAllowedError':
      // Also what the browser answers when the tag is not empty and may not be replaced.
      return permission === 'granted' ? 'taken' : 'denied';
    case 'NotSupportedError':
    case 'NotReadableError':
      return 'off';
    case 'NetworkError':
      return 'lost';
    default:
      return 'failed';
  }
}

async function permissionState(): Promise<string | null> {
  try {
    return (await navigator.permissions.query({ name: 'nfc' as PermissionName })).state;
  } catch {
    return null;
  }
}

/**
 * Waits for a tag and writes the record on it. A tag that already has content is left alone
 * unless `overwrite` is set. Resolves with null when written, "cancelled" when the signal stops it.
 */
export async function writeNfc(
  record: NfcRecord,
  { overwrite, signal }: { overwrite: boolean; signal: AbortSignal },
): Promise<NfcFailure | 'cancelled' | null> {
  try {
    const Reader = (window as unknown as { NDEFReader: new () => NfcWriter }).NDEFReader;
    await new Reader().write({ records: [record] }, { overwrite, signal });
    return null;
  } catch (error) {
    if (signal.aborted) return 'cancelled';
    const name = error instanceof Error || error instanceof DOMException ? error.name : '';
    return nfcFailure(name, name === 'NotAllowedError' ? await permissionState() : null);
  }
}
