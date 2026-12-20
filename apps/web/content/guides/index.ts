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
import type { GuidesContent } from './types.ts';

export { GUIDE_SLUGS, type Guide, type GuideSlug, type GuidesContent } from './types.ts';

const CONTENT: Record<Locale, GuidesContent> = { en, fr, es, de, pt, it, nl, tr, ar };

/** The guides in a language. Server-only: they never ship in the page's JavaScript. */
export const guides = (locale: Locale): GuidesContent => CONTENT[locale];

/** Last change to the guides' text: sitemap lastmod and Article dateModified. */
export const GUIDES_UPDATED = '2026-12-18';
