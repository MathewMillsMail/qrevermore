import { describe, expect, it } from 'vitest';

import { readContent, webAddress } from './content.ts';

describe('readContent', () => {
  it('reads links, and keeps them as they are', () => {
    for (const url of [
      'https://example.com/a?b=c#d',
      'http://localhost:3000/',
      'mailto:hello@example.com',
      'tel:+33123456789',
    ]) {
      expect(readContent(` ${url}\n`)).toEqual({ content: { type: 'url', url }, payload: url });
    }
  });

  it('encodes an address without a domain name as text, with the same payload', () => {
    const url = 'http://intranet/page';
    expect(readContent(url)).toEqual({ content: { type: 'text', text: url }, payload: url });
  });

  it('reads everything else as text', () => {
    for (const text of ['Hello world', 'Note: call back', 'javascript:alert(1)', 'مرحبا']) {
      expect(readContent(text)).toEqual({ content: { type: 'text', text }, payload: text });
    }
  });

  it('refuses an empty field', () => {
    expect(() => readContent('  \n')).toThrow(expect.objectContaining({ code: 'EMPTY_CONTENT' }));
  });
});

describe('webAddress', () => {
  it('only takes web pages', () => {
    expect(webAddress('https://example.com/')).toBe('https://example.com/');
    for (const url of [undefined, '', 'chrome://newtab/', 'about:blank', 'file:///a.pdf']) {
      expect(webAddress(url)).toBe('');
    }
  });
});
