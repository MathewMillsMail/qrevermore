import { describe, expect, it } from 'vitest';

import { homeOf, pageKey, serviceWorkerSource } from './sw.ts';

describe('pageKey', () => {
  it.each([
    ['/', '/'],
    ['/fr', '/fr'],
    ['/fr/', '/fr'],
    ['/fr/batch?utm_source=x#top', '/fr/batch'],
    ['/qr-code-reader.html', '/qr-code-reader'],
    ['https://qrevermore.com/de/batch', '/de/batch'],
  ])('%s → %s', (href, key) => {
    expect(pageKey(href, 'https://qrevermore.com')).toBe(key);
  });
});

describe('homeOf', () => {
  const locales = ['fr', 'es', 'ar'];
  it.each([
    ['/fr/batch', '/fr'],
    ['/ar', '/ar'],
    ['/batch', '/'],
    ['/', '/'],
    ['/francais', '/'],
  ])('%s → %s', (path, home) => {
    expect(homeOf(path, locales)).toBe(home);
  });
});

describe('serviceWorkerSource', () => {
  const source = serviceWorkerSource({
    version: 'abc123',
    precache: ['/_next/static/chunks/a.js', '/_next/static/chunks/b.css'],
    locales: ['fr', 'ar'],
  });

  it('is a valid script carrying the build version and the files to keep', () => {
    expect(() => new Function(source)).not.toThrow();
    expect(source).toContain('"abc123"');
    expect(source).toContain('"/_next/static/chunks/a.js"');
  });

  it('runs its helpers the same way as here', () => {
    // The worker's globals, stubbed: only its helpers run.
    const fakeSelf = { addEventListener: () => undefined, location: { origin: 'https://x.y' } };
    const result = new Function(
      'self',
      'caches',
      `${source}; return [pageKey('/fr/batch/', 'https://x.y'), homeOf('/ar/x', LOCALES)];`,
    )(fakeSelf, {}) as string[];
    expect(result).toEqual(['/fr/batch', '/ar']);
  });

  it('answers a share on the device, in the language of the app', async () => {
    const stored = new Map<string, Response>();
    const listeners: Record<string, (event: unknown) => void> = {};
    new Function('self', 'caches', source)(
      {
        location: { origin: 'https://x.y' },
        addEventListener: (name: string, listener: (event: unknown) => void) => {
          listeners[name] = listener;
        },
      },
      {
        open: async () => ({ put: async (key: string, r: Response) => stored.set(key, r) }),
      },
    );
    const share = async (path: string, fields: Record<string, string | Blob>) => {
      const body = new FormData();
      for (const [name, value] of Object.entries(fields)) body.append(name, value);
      let answer: Promise<Response> | undefined;
      listeners.fetch?.({
        request: new Request(`https://x.y${path}`, { method: 'POST', body }),
        respondWith: (response: Promise<Response>) => {
          answer = response;
        },
      });
      return (await answer)?.headers.get('location');
    };

    const link = await share('/fr/share', { text: 'https://a.com/b' });
    expect(link).toMatch(/^https:\/\/x\.y\/fr#d=/);
    expect(await share('/share', { text: 'Hello' })).toMatch(/^https:\/\/x\.y\/#d=/);
    expect(await share('/share', { text: '' })).toBe('https://x.y/');
    const image = new Blob(['png'], { type: 'image/png' });
    expect(await share('/ar/share', { image })).toBe('https://x.y/ar/qr-code-reader#shared');
    expect(stored.get('/shared-image')?.headers.get('content-type')).toBe('image/png');
    // Any other POST goes to the network.
    expect(await share('/contact', { text: 'Hello' })).toBeUndefined();
  });
});
