import { getTranslations } from 'next-intl/server';

import { LOCALE_CODES, type Locale } from '@/i18n/config.ts';
import { appManifest } from '@/lib/manifest.ts';

// One file per language, written at build time (static export, Cloudflare Pages).
export const dynamic = 'force-static';
export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALE_CODES.map((locale) => ({ locale }));
}

export async function GET(
  _request: Request,
  { params }: RouteContext<'/[locale]/manifest.webmanifest'>,
) {
  const locale = (await params).locale as Locale;
  const t = await getTranslations({ locale });
  return Response.json(
    appManifest(locale, {
      description: t('metadata.description'),
      wifi: t('install.shortcuts.wifi'),
      link: t('install.shortcuts.link'),
      reader: t('install.shortcuts.reader'),
      batch: t('install.shortcuts.batch'),
      phone: t('install.screenshots.phone'),
      desktop: t('install.screenshots.desktop'),
    }),
    { headers: { 'content-type': 'application/manifest+json' } },
  );
}
