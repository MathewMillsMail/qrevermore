import { encodeMatrix, renderSvg } from '@qrevermore/qr';
import { getTranslations } from 'next-intl/server';

import { LOCALE_CODES, type Locale } from '@/i18n/config.ts';
import { GALLERY } from '@/lib/generator/gallery.ts';
import { absoluteUrl } from '@/lib/seo/jsonld.ts';

export const dynamic = 'force-static';
export const dynamicParams = false;

/** `/designs/fr-restaurant.svg`…: the home gallery's codes, drawn at build time. */
export function generateStaticParams() {
  return LOCALE_CODES.flatMap((locale) =>
    GALLERY.map(({ id }) => ({ file: `${locale}-${id}.svg` })),
  );
}

export async function GET(_request: Request, { params }: RouteContext<'/designs/[file]'>) {
  const [locale, id] = (await params).file.replace(/\.svg$/, '').split('-') as [Locale, string];
  const template = GALLERY.find((t) => t.id === id);
  if (!template) return new Response(null, { status: 404 });
  const t = await getTranslations({ locale });
  const svg = renderSvg(encodeMatrix(absoluteUrl(locale, '/')), {
    foreground: template.foreground,
    background: template.background,
    eyeColor: template.eyeColor,
    dotStyle: template.dotStyle,
    eyeStyle: template.eyeStyle,
    quietZone: 3,
    frame: { text: t(`generator.customize.frame.cta.${template.cta}`), color: template.eyeColor },
  });
  return new Response(svg, { headers: { 'content-type': 'image/svg+xml' } });
}
