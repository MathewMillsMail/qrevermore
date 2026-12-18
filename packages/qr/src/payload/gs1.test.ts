import { describe, expect, it } from 'vitest';

import { isQrError } from '../errors.ts';
import { buildGs1, type Gs1Content, normalizeGtin } from './gs1.ts';

const GTIN = '9520123456788';

const errorOf = (content: Partial<Gs1Content>) => {
  try {
    buildGs1({ gtin: GTIN, ...content });
  } catch (error) {
    if (isQrError(error)) return [error.code, error.field];
  }
  return null;
};

describe('normalizeGtin', () => {
  it.each([
    ['9520123456788', '09520123456788'],
    ['3 017620 422003', '03017620422003'],
    ['036000291452', '00036000291452'],
    ['96385074', '00000096385074'],
    ['10012345678902', '10012345678902'],
    ['9520123456789', null],
    ['36000291452', null],
    ['00000000', null],
    ['ABCDEFGH', null],
  ])('%s', (input, gtin) => {
    expect(normalizeGtin(input)).toBe(gtin);
  });
});

describe('buildGs1', () => {
  // Sections 5.1 to 5.5 of the standard.
  it.each<[Partial<Gs1Content>, string]>([
    [{}, 'https://id.gs1.org/01/09520123456788'],
    [{ domain: 'brand.example.com' }, 'https://brand.example.com/01/09520123456788'],
    [
      { domain: 'https://brand.example.com/some-extra/pathinfo/' },
      'https://brand.example.com/some-extra/pathinfo/01/09520123456788',
    ],
    [{ lot: 'ABC123' }, 'https://id.gs1.org/01/09520123456788/10/ABC123'],
    [{ serial: '12345' }, 'https://id.gs1.org/01/09520123456788/21/12345'],
    [
      { serial: '12345', lot: 'ABC1', expiry: '2018-04-26' },
      'https://id.gs1.org/01/09520123456788/10/ABC1/21/12345?17=180426',
    ],
  ])('writes the official example %#', (content, url) => {
    expect(buildGs1({ gtin: GTIN, ...content })).toBe(url);
  });

  it('encodes every reserved character', () => {
    expect(buildGs1({ gtin: GTIN, lot: '32a/b' })).toContain('/10/32a%2Fb');
    expect(buildGs1({ gtin: GTIN, lot: `!%&+,*()';:<>=?"-._` })).toContain(
      '/10/%21%25%26%2B%2C%2A%28%29%27%3B%3A%3C%3E%3D%3F%22-._',
    );
  });

  it('reads dates as GS1 writes them', () => {
    expect(buildGs1({ gtin: GTIN, expiry: '270300' })).toContain('?17=270300');
    expect(buildGs1({ gtin: GTIN, expiry: '2028-02-29' })).toContain('?17=280229');
  });

  it('says which field is wrong', () => {
    expect(errorOf({ gtin: '' })).toEqual(['EMPTY_CONTENT', undefined]);
    expect(errorOf({ gtin: '9520123456789' })).toEqual(['INVALID_GTIN', 'gtin']);
    expect(errorOf({ lot: 'été' })).toEqual(['INVALID_GS1_VALUE', 'lot']);
    expect(errorOf({ serial: 'A 1' })).toEqual(['INVALID_GS1_VALUE', 'serial']);
    expect(errorOf({ serial: 'A'.repeat(21) })).toEqual(['INVALID_GS1_VALUE', 'serial']);
    for (const expiry of ['2027-02-29', '2027-13-01', '31/03/2027'])
      expect(errorOf({ expiry })).toEqual(['INVALID_EXPIRY', 'expiry']);
    for (const domain of ['brand', 'brand.com?a=1', 'brand.com/#x', 'mailto:a@b.co', 'a b.com'])
      expect(errorOf({ domain }), domain).toEqual(['INVALID_URL', 'domain']);
  });
});
