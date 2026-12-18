import { Files, Printer, ScanLine, WifiOff } from 'lucide-react';
import type { Metadata } from 'next';
import { getFormatter, getTranslations, setRequestLocale } from 'next-intl/server';

import { CloudNotice } from '@/components/CloudNotice.tsx';
import { Generator } from '@/components/generator/Generator.tsx';
import { CodeComparison } from '@/components/home/CodeComparison.tsx';
import { DesignGallery } from '@/components/home/DesignGallery.tsx';
import { TrustStrip } from '@/components/home/TrustStrip.tsx';
import { JsonLd } from '@/components/JsonLd.tsx';
import { Faq } from '@/components/seo/Faq.tsx';
import { TypeLinks } from '@/components/seo/TypeLinks.tsx';
import { GuideLinks } from '@/components/seo/GuideLinks.tsx';
import { Link } from '@/i18n/navigation.ts';
import { FAQ_PATH, faqUi } from '@/content/faq/index.ts';
import { typePages } from '@/content/types/index.ts';
import type { Locale } from '@/i18n/config.ts';
import { alternatesFor } from '@/lib/alternates.ts';
import { BRAND } from '@/lib/brand.ts';
import { faqPage, webApplication } from '@/lib/seo/jsonld.ts';

export async function generateMetadata({ params }: PageProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;
  return { alternates: alternatesFor(locale as Locale, '/') };
}

const TOOLS = [
  { key: 'batch', Icon: Files, href: '/batch' },
  { key: 'reader', Icon: ScanLine, href: '/qr-code-reader' },
  { key: 'print', Icon: Printer, href: null },
  { key: 'offline', Icon: WifiOff, href: null },
] as const;

const headingClass = 'text-2xl font-semibold tracking-tight';
const cardClass =
  'flex flex-col gap-3 rounded-(--radius-card) border border-zinc-200 p-5 text-zinc-700 dark:border-zinc-800 dark:text-zinc-300';
const linkClass =
  'font-medium text-accent underline underline-offset-2 hover:no-underline dark:text-accent-on-dark';

/**
 * The home page is the tool: headline, the tool, then example designs and short answer-first content that search
 * engines and AI answers can quote (how it works, FAQ), crawlable without JavaScript.
 */
export default async function HomePage({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const t = await getTranslations();
  const format = await getFormatter();
  const steps = [t('home.how.step1'), t('home.how.step2'), t('home.how.step3')];
  const faq = [1, 2, 3, 4].map((n) => ({ q: t(`home.faq.q${n}`), a: t(`home.faq.a${n}`) }));

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-6 px-4 py-6 sm:py-10">
      <JsonLd
        data={[
          webApplication(locale as Locale, '/', BRAND.name, t('metadata.description')),
          faqPage(faq, locale as Locale),
        ]}
      />
      <div className="flex flex-col items-center gap-2 text-center">
        <h1 className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          {t('home.hero.title')}
        </h1>
        <p className="text-pretty text-zinc-600 dark:text-zinc-400">{t('home.hero.subtitle')}</p>
        <p className="text-sm font-medium text-accent dark:text-accent-on-dark">
          {t('home.hero.free')}
        </p>
      </div>
      <Generator />
      <TrustStrip />
      <div className="mt-8 flex w-full flex-col gap-14">
        <DesignGallery />
        <section aria-labelledby="how-it-works">
          <h2 id="how-it-works" className={headingClass}>
            {t('home.how.title')}
          </h2>
          <ol className="mt-5 grid gap-4 md:grid-cols-3">
            {steps.map((step, i) => (
              <li key={step} className={cardClass}>
                <span
                  aria-hidden="true"
                  className="flex size-9 items-center justify-center rounded-full bg-accent font-semibold text-white"
                >
                  {format.number(i + 1)}
                </span>
                {step}
              </li>
            ))}
          </ol>
        </section>
        <CodeComparison />
        <TypeLinks
          locale={locale as Locale}
          current="url"
          title={typePages(locale as Locale).ui.otherTypes}
        />
        <section aria-labelledby="tools">
          <h2 id="tools" className={headingClass}>
            {t('home.tools.title')}
          </h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {TOOLS.map(({ key, Icon, href }) => (
              <li key={key} className={cardClass}>
                <Icon className="size-6 text-accent dark:text-accent-on-dark" aria-hidden="true" />
                <p>
                  {href
                    ? t.rich(`home.tools.${key}`, {
                        link: (chunks) => (
                          <Link href={href} className={linkClass}>
                            {chunks}
                          </Link>
                        ),
                      })
                    : t(`home.tools.${key}`)}
                </p>
              </li>
            ))}
          </ul>
        </section>
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-10">
          <Faq
            title={t('home.faq.title')}
            items={faq}
            more={{ href: FAQ_PATH, label: faqUi(locale as Locale).h1 }}
          />
          <GuideLinks locale={locale as Locale} />
        </div>
        <CloudNotice />
      </div>
    </div>
  );
}
