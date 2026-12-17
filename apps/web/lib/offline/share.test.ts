import { describe, expect, it } from 'vitest';

import { decodeDesign } from '../generator/link.ts';
import { sharedFragment } from './share.ts';

const opened = (title: string, text: string, url: string) => {
  const state = decodeDesign(sharedFragment(title, text, url) ?? '');
  return state && [state.type, state.type === 'url' ? state.url.url : state.text.text];
};

describe('sharedFragment', () => {
  it.each([
    ['', '', 'https://a.com/b?c=1#d', ['url', 'https://a.com/b?c=1#d']],
    // Android puts the link in the text, often in a sentence.
    ['Menu', 'Our menu: https://a.com/menu.', '', ['url', 'https://a.com/menu']],
    ['', 'See "https://a.com/x"', '', ['url', 'https://a.com/x']],
    ['A title', 'Café, 你好 🎉\nline 2', '', ['text', 'Café, 你好 🎉\nline 2']],
    ['Only a title', ' ', '', ['text', 'Only a title']],
  ])('%j %j %j', (title, text, url, expected) => {
    expect(opened(title, text, url)).toEqual(expected);
  });

  it('gives nothing for an empty share', () => {
    expect(sharedFragment('', ' ', '')).toBeNull();
  });
});
