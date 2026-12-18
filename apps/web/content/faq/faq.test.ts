import { readFileSync } from 'node:fs';

import { describe, expect, it } from 'vitest';

import { typePages } from '@/content/types/index.ts';
import { LOCALE_CODES } from '@/i18n/config.ts';
import { BRAND } from '@/lib/brand.ts';

import { faqGroups, faqUi } from './index.ts';

const items = (locale: (typeof LOCALE_CODES)[number]) =>
  faqGroups(locale).flatMap((group) => group.items);

describe.each(LOCALE_CODES)('questions in %s', (locale) => {
  it('fit the search snippet lengths', () => {
    const ui = faqUi(locale);
    expect(`${ui.title} | ${BRAND.name}`.length).toBeLessThanOrEqual(60);
    expect(ui.description.length).toBeLessThanOrEqual(155);
    expect(ui.description.length).toBeGreaterThanOrEqual(90);
  });

  it('have short answers and unique anchors', () => {
    const all = items(locale);
    expect(all).toHaveLength(30);
    const ids = [...faqGroups(locale).map((group) => group.id), ...all.map(({ id }) => id)];
    expect(new Set(ids).size).toBe(ids.length);
    for (const { q, a } of all) {
      expect(q, q).toMatch(/[?؟]$/);
      expect(a.length, q).toBeGreaterThan(80);
      expect(a.length, q).toBeLessThanOrEqual(340);
    }
  });

  it('never repeat an answer of the type pages or the home page', () => {
    const messages = JSON.parse(
      readFileSync(new URL(`../../messages/${locale}.json`, import.meta.url), 'utf8'),
    ) as { home: { faq: Record<string, string> } };
    const elsewhere = new Set([
      ...Object.values(messages.home.faq),
      ...Object.values(typePages(locale).pages).flatMap((page) => page.faq.map(({ a }) => a)),
    ]);
    for (const { q, a } of items(locale)) expect(elsewhere.has(a), q).toBe(false);
  });

  it('are translated', () => {
    if (locale === 'en') return;
    const english = new Set(items('en').map(({ a }) => a));
    for (const { q, a } of items(locale)) expect(english.has(a), q).toBe(false);
  });
});
