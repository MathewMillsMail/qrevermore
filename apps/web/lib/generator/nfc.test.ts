import { afterEach, describe, expect, it, vi } from 'vitest';

import { canWriteNfc, nfcFailure, nfcRecord, writeNfc } from './nfc.ts';

describe('nfcRecord', () => {
  it('writes an address for links and the types made of one', () => {
    for (const [type, payload] of [
      ['url', 'https://example.com/menu'],
      ['whatsapp', 'https://wa.me/41791234567'],
      ['gs1-digital-link', 'https://id.gs1.org/01/09520123456788'],
      ['email', 'mailto:hi@example.com'],
      ['phone', 'tel:+41791234567'],
      ['location', 'geo:46.2,6.1'],
    ] as const)
      expect(nfcRecord(type, payload, 'en')).toEqual({ recordType: 'url', data: payload });
  });

  it('turns an SMS code into a standard address', () => {
    expect(nfcRecord('sms', 'SMSTO:+41791234567:Hello: you & me', 'en')).toEqual({
      recordType: 'url',
      data: 'sms:+41791234567?body=Hello%3A%20you%20%26%20me',
    });
    expect(nfcRecord('sms', 'SMSTO:+41791234567:', 'en')?.data).toBe('sms:+41791234567');
    expect(nfcRecord('sms', 'SMSTO:', 'en')).toBeNull();
  });

  it('writes text with its language, and a contact as a vCard', () => {
    expect(nfcRecord('text', 'Bonjour', 'fr')).toEqual({
      recordType: 'text',
      data: 'Bonjour',
      lang: 'fr',
    });
    const card = nfcRecord('vcard', 'BEGIN:VCARD\r\nFN:Zoé', 'fr');
    expect(card?.mediaType).toBe('text/vcard');
    expect(new TextDecoder().decode(card?.data as Uint8Array)).toBe('BEGIN:VCARD\r\nFN:Zoé');
  });

  it('leaves out the types that phones do not read from a tag', () => {
    for (const type of ['wifi', 'event', 'sepa', 'swiss-qr-bill', 'pix', 'upi'] as const)
      expect(nfcRecord(type, 'x', 'en')).toBeNull();
  });
});

describe('writeNfc', () => {
  const signal = new AbortController().signal;
  const reader = (write: (...args: unknown[]) => Promise<void>, state = 'granted') => {
    vi.stubGlobal('window', {
      NDEFReader: class {
        write = write;
      },
    });
    vi.stubGlobal('navigator', { permissions: { query: async () => ({ state }) } });
  };
  afterEach(() => vi.unstubAllGlobals());
  const record = { recordType: 'url', data: 'https://example.com' } as const;

  it('never replaces the content of a tag unless asked', async () => {
    const write = vi.fn(async () => undefined);
    reader(write);
    expect(canWriteNfc()).toBe(true);
    expect(await writeNfc(record, { overwrite: false, signal })).toBeNull();
    expect(write).toHaveBeenCalledWith({ records: [record] }, { overwrite: false, signal });
  });

  it('tells a tag with content from a refused permission', async () => {
    const refuse = async () => Promise.reject(new DOMException('', 'NotAllowedError'));
    reader(refuse);
    expect(await writeNfc(record, { overwrite: false, signal })).toBe('taken');
    reader(refuse, 'denied');
    expect(await writeNfc(record, { overwrite: false, signal })).toBe('denied');
  });

  it('stops quietly when cancelled', async () => {
    const stop = new AbortController();
    reader(async () => {
      stop.abort();
      throw new DOMException('', 'AbortError');
    });
    expect(await writeNfc(record, { overwrite: false, signal: stop.signal })).toBe('cancelled');
  });

  it('names the other reasons', () => {
    expect(nfcFailure('NotReadableError', null)).toBe('off');
    expect(nfcFailure('NotSupportedError', null)).toBe('off');
    expect(nfcFailure('NetworkError', null)).toBe('lost');
    expect(nfcFailure('TypeError', null)).toBe('failed');
  });

  it('is off where the browser has no NFC', () => {
    vi.stubGlobal('window', {});
    expect(canWriteNfc()).toBe(false);
  });
});
