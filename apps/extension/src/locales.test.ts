import { readdirSync, readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

import en from '../locales/en.json';

const file = (name: string) => readFileSync(new URL(name, import.meta.url), 'utf8');
const langs = readdirSync(new URL('../locales', import.meta.url)).map((f) => f.slice(0, -5));
const tokens = (text: string) => (text.match(/\{\w+\}/g) ?? []).sort();

describe('texts of the extension', () => {
  it('exist in the nine languages of the site', () => {
    expect(langs.sort()).toEqual(['ar', 'de', 'en', 'es', 'fr', 'it', 'nl', 'pt', 'tr']);
  });

  it.each(langs)('are complete in %s', (lang) => {
    const texts = JSON.parse(file(`../locales/${lang}.json`)) as Record<string, string>;
    expect(Object.keys(texts)).toEqual(Object.keys(en));
    for (const [key, text] of Object.entries(texts)) {
      expect(text.trim(), key).not.toBe('');
      expect(tokens(text), key).toEqual(tokens(en[key as keyof typeof en]));
      // `$` starts a placeholder in the browsers' message files.
      expect(text, key).not.toContain('$');
    }
    // Limits of the stores: 45 characters in Firefox for the name, 132 in Chrome for the summary.
    expect(texts.appName?.length).toBeLessThanOrEqual(45);
    expect(texts.appDescription?.length).toBeLessThanOrEqual(132);
  });

  it('are all used, and the page asks for no other', () => {
    const html = file('popup.html');
    const code = ['popup.ts', 'background.ts', 'manifest.ts'].map(file).join('\n') + html;
    for (const key of Object.keys(en)) {
      const used = key.startsWith('preset_') ? `'${key.slice(7)}'` : key;
      expect(code, key).toContain(used);
    }
    for (const [, key] of html.matchAll(/data-i18n="(\w+)"/g)) expect(en).toHaveProperty(key ?? '');
  });
});
