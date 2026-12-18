import type { QrContentType } from '@qrevermore/qr';
import { getTranslations } from 'next-intl/server';

import { type GuideSlug, guides } from '@/content/guides/index.ts';
import { typePages } from '@/content/types/index.ts';
import type { Locale } from '@/i18n/config.ts';
import { Link } from '@/i18n/navigation.ts';

/** A page that texts can send readers to. */
export type PagePath =
  '/' | '/batch' | '/privacy' | '/qr-code-reader' | `/${QrContentType}` | `/guides/${GuideSlug}`;

const NAMES = {
  '/': 'footer.generator',
  '/batch': 'footer.batch',
  '/privacy': 'footer.privacy',
  '/qr-code-reader': 'footer.reader',
} as const;

/** A link named after the page it opens, so the name can't drift from the page. */
export async function PageLink({ locale, href }: { locale: Locale; href: PagePath }) {
  const t = await getTranslations();
  const name =
    href in NAMES
      ? t(NAMES[href as keyof typeof NAMES])
      : href.startsWith('/guides/')
        ? guides(locale).guides[href.slice('/guides/'.length) as GuideSlug].h1
        : typePages(locale).pages[href.slice(1) as QrContentType].h1;
  return (
    <Link
      href={href}
      className="inline-flex min-h-11 items-center font-medium text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:text-accent-on-dark"
    >
      {name}
    </Link>
  );
}
