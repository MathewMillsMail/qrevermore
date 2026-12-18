import { CONTENT_TYPES } from '@qrevermore/qr';
import { getLocale, getTranslations } from 'next-intl/server';
import type { ReactNode } from 'react';

import { FAQ_PATH, faqUi } from '@/content/faq/index.ts';
import { GUIDE_SLUGS, guides } from '@/content/guides/index.ts';
import { typePages } from '@/content/types/index.ts';
import type { Locale } from '@/i18n/config.ts';
import { Link } from '@/i18n/navigation.ts';
import { analyticsEnabled } from '@/lib/analytics.ts';
import { BRAND } from '@/lib/brand.ts';

import { ConsentSettings } from './ConsentSettings.tsx';
import { LanguageSwitcher } from './LanguageSwitcher.tsx';

const linkClass =
  'inline-flex min-h-11 max-w-full items-center rounded-lg text-start break-words hyphens-auto hover:text-zinc-900 hover:underline focus-visible:outline-2 focus-visible:outline-accent lg:min-h-8 dark:hover:text-zinc-100';

function Column({
  id,
  title,
  className = '',
  listClass = 'flex flex-col',
  children,
}: {
  id: string;
  title: string;
  className?: string;
  listClass?: string;
  children: ReactNode;
}) {
  return (
    <nav aria-labelledby={id} className={className}>
      <h2 id={id} className="mb-1 font-semibold text-zinc-900 dark:text-zinc-100">
        {title}
      </h2>
      <ul className={listClass}>{children}</ul>
    </nav>
  );
}

/** Every part of the site, in columns: tools, QR code types, guides, legal. */
export async function Footer() {
  const t = await getTranslations();
  const locale = (await getLocale()) as Locale;
  const { pages } = typePages(locale);
  const guideContent = guides(locale);
  const link = (href: string, label: string) => (
    <li key={href}>
      <Link href={href} className={linkClass}>
        {label}
      </Link>
    </li>
  );
  return (
    <footer className="mt-auto border-t border-zinc-200 text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-4 py-8">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-[1fr_2.2fr_2fr_1.1fr]">
          <Column id="footer-tools" title={t('footer.toolsTitle')}>
            {link('/', t('footer.generator'))}
            {link('/batch', t('footer.batch'))}
            {link('/qr-code-reader', t('footer.reader'))}
          </Column>
          <Column
            id="footer-types"
            title={t('footer.typesTitle')}
            className="order-first col-span-2 lg:order-none lg:col-span-1"
            listClass="grid grid-cols-2 gap-x-4"
          >
            {CONTENT_TYPES.map((type) => link(`/${type}`, pages[type].name))}
          </Column>
          <Column
            id="footer-guides"
            title={t('footer.guides')}
            className="col-span-2 max-lg:order-last lg:col-span-1"
          >
            {link(FAQ_PATH, faqUi(locale).h1)}
            {link('/guides', guideContent.ui.title)}
            {GUIDE_SLUGS.map((slug) => link(`/guides/${slug}`, guideContent.guides[slug].h1))}
          </Column>
          <Column id="footer-legal" title={t('footer.legalNav')}>
            {link('/privacy', t('footer.privacy'))}
            {link('/terms', t('footer.terms'))}
            {link('/legal', t('footer.legal'))}
            {analyticsEnabled() && (
              <li>
                <ConsentSettings label={t('footer.cookies')} className={linkClass} />
              </li>
            )}
            {link('/contact', t('footer.contact'))}
            <li>
              <a href={BRAND.repository} className={linkClass}>
                {t('footer.github')}
              </a>
            </li>
          </Column>
        </div>
        <div className="flex flex-col gap-2 border-t border-zinc-200 pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-zinc-800">
          <p>{t('footer.tagline', { name: BRAND.name })}</p>
          <div className="-ms-3 sm:ms-0">
            <LanguageSwitcher placement="up" />
          </div>
        </div>
      </div>
    </footer>
  );
}
