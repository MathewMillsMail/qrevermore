import { describe, expect, it } from 'vitest';

import { addUtm, hasUtm, NO_UTM, UTM_PRESETS, withoutUtm } from './utm.ts';

const flyer = { ...NO_UTM, utmSource: 'flyer', utmMedium: 'qr', utmCampaign: 'spring' };
const TAGS = 'utm_source=flyer&utm_medium=qr&utm_campaign=spring';

describe('addUtm', () => {
  it.each([
    ['https://example.com/menu', `https://example.com/menu?${TAGS}`],
    ['example.com/menu', `example.com/menu?${TAGS}`],
    ['example.com', `example.com/?${TAGS}`],
    ['https://example.com', `https://example.com/?${TAGS}`],
    ['https://example.com/', `https://example.com/?${TAGS}`],
    ['localhost:3000/a', `localhost:3000/a?${TAGS}`],
    // The query and the fragment stay as typed, the tags go between them.
    ['https://example.com/p?id=3&b=a%20b', `https://example.com/p?id=3&b=a%20b&${TAGS}`],
    ['https://example.com/p#top', `https://example.com/p?${TAGS}#top`],
    ['https://example.com/p?id=3#/a?b=c', `https://example.com/p?id=3&${TAGS}#/a?b=c`],
    ['https://example.com/p?', `https://example.com/p?${TAGS}`],
    // Same tag already there: replaced, not doubled. Others are kept.
    ['https://example.com/?UTM_Source=old&utm_id=7&x', `https://example.com/?utm_id=7&x&${TAGS}`],
    ['  example.com/menu ', `example.com/menu?${TAGS}`],
  ])('tags %s', (input, output) => {
    expect(addUtm(input, flyer)).toBe(output);
  });

  it('encodes the values and trims them', () => {
    expect(
      addUtm('example.com/a', {
        ...NO_UTM,
        utmSource: ' café & co ',
        utmTerm: 'a=b#c?',
        utmContent: 'قائمة',
      }),
    ).toBe(
      'example.com/a?utm_source=caf%C3%A9%20%26%20co&utm_medium=qr&utm_term=a%3Db%23c%3F&utm_content=%D9%82%D8%A7%D8%A6%D9%85%D8%A9',
    );
  });

  it('uses "qr" as the medium, unless another one is given', () => {
    expect(addUtm('a.com/b', { ...NO_UTM, utmCampaign: 'x' })).toBe(
      'a.com/b?utm_medium=qr&utm_campaign=x',
    );
    expect(addUtm('a.com/b', { ...NO_UTM, utmSource: 'x', utmMedium: 'print' })).toBe(
      'a.com/b?utm_source=x&utm_medium=print',
    );
  });

  it('changes nothing without tags, without a link, or for links that are not web pages', () => {
    expect(addUtm(' example.com?a=1 ', { ...NO_UTM, utmSource: '  ' })).toBe(' example.com?a=1 ');
    for (const link of ['', '  ', 'mailto:a@b.com', 'tel:+331', 'geo:1,2'])
      expect(addUtm(link, flyer)).toBe(link);
  });
});

describe('withoutUtm', () => {
  it('gives back the link to show to people', () => {
    expect(withoutUtm(`https://example.com/menu?${TAGS}`)).toBe('https://example.com/menu');
    expect(withoutUtm(`example.com/p?utm_id=1&id=3&${TAGS}#top`)).toBe('example.com/p?id=3#top');
    expect(withoutUtm('example.com/p?id=3')).toBe('example.com/p?id=3');
  });
});

describe('presets and state', () => {
  it('need no encoding', () => {
    for (const source of Object.values(UTM_PRESETS)) expect(source).toMatch(/^[a-z-]+$/);
  });

  it('knows when there is a tag', () => {
    expect(hasUtm(NO_UTM)).toBe(false);
    expect(hasUtm({ ...NO_UTM, utmTerm: ' ' })).toBe(false);
    expect(hasUtm(flyer)).toBe(true);
  });
});
