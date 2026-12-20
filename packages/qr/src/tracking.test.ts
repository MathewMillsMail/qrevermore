import { describe, expect, it } from 'vitest';

import { stripTracking } from './tracking.ts';

describe('stripTracking', () => {
  it.each([
    ['https://shop.example/p?id=3&utm_source=flyer&fbclid=abc', 'https://shop.example/p?id=3'],
    ['shop.example/?utm_campaign=x', 'shop.example/'],
    ['shop.example?gclid=1', 'shop.example'],
    ['HTTPS://example.com/a?si=xyz#top', 'https://example.com/a#top'],
  ])('cleans %s', (input, output) => {
    expect(stripTracking(input)).toBe(output);
  });

  it('leaves links without tracking alone', () => {
    expect(stripTracking('https://example.com/?page=2')).toBeNull();
    expect(stripTracking('not a link')).toBeNull();
  });
});
