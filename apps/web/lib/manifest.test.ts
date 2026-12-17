import { describe, expect, it } from 'vitest';

import { LOCALE_CODES } from '@/i18n/config.ts';

import { appManifest } from './manifest.ts';

const text = {
  description: 'd',
  wifi: 'w',
  link: 'l',
  reader: 'r',
  batch: 'b',
  phone: 'p',
  desktop: 'c',
};

describe('appManifest', () => {
  it('is the same app in every language, opened in its own', () => {
    const manifests = LOCALE_CODES.map((locale) => appManifest(locale, text));
    expect(new Set(manifests.map((m) => m.id))).toEqual(new Set(['/']));
    expect(new Set(manifests.map((m) => m.start_url)).size).toBe(LOCALE_CODES.length);
    expect(manifests.every((m) => m.scope === '/')).toBe(true);
  });

  it('keeps every address in the language', () => {
    const ar = appManifest('ar', text);
    expect(ar.dir).toBe('rtl');
    expect(ar.shortcuts?.map((s) => s.url)).toEqual([
      '/ar/wifi',
      '/ar',
      '/ar/qr-code-reader',
      '/ar/batch',
    ]);
    expect(ar.share_target?.action).toBe('/ar/share');
    expect(ar.file_handlers?.[0]?.action).toBe('/ar/qr-code-reader');
  });
});
