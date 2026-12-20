import type { PagePath } from '@/components/seo/PageLink.tsx';
import type { Locale } from '@/i18n/config.ts';

import { ar } from './ar.ts';
import { de } from './de.ts';
import { en } from './en.ts';
import { es } from './es.ts';
import { fr } from './fr.ts';
import { it } from './it.ts';
import { nl } from './nl.ts';
import { pt } from './pt.ts';
import { tr } from './tr.ts';
import { FAQ_GROUPS, type FaqContent, type FaqGroup } from './types.ts';

export const FAQ_PATH = '/faq';

/** Last change to the questions: sitemap lastmod. */
export const FAQ_UPDATED = '2026-12-18';

const CONTENT: Record<Locale, FaqContent> = { en, fr, es, de, pt, it, nl, tr, ar };

export const faqUi = (locale: Locale) => CONTENT[locale].ui;

/** The groups of `/faq` in a language, in order. Server-only, like the guides. */
export const faqGroups = (locale: Locale) =>
  (Object.keys(FAQ_GROUPS) as FaqGroup[]).map((group) => {
    const { title, items } = CONTENT[locale].groups[group];
    const texts = items as Record<string, readonly [string, string]>;
    return {
      id: group,
      title,
      items: Object.entries<PagePath>(FAQ_GROUPS[group]).map(([id, href]) => {
        const [q, a] = texts[id] ?? ['', ''];
        return { id, href, q, a };
      }),
    };
  });
