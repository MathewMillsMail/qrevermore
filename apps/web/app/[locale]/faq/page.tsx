import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';

import { JsonLd } from '@/components/JsonLd.tsx';
import { PageLink } from '@/components/seo/PageLink.tsx';
import { TypeLinks } from '@/components/seo/TypeLinks.tsx';
import { FAQ_PATH, faqGroups, faqUi } from '@/content/faq/index.ts';
import { typePages } from '@/content/types/index.ts';
import type { Locale } from '@/i18n/config.ts';
import { alternatesFor } from '@/lib/alternates.ts';
import { breadcrumbs, faqPage } from '@/lib/seo/jsonld.ts';

export async function generateMetadata({ params }: PageProps<'/[locale]/faq'>): Promise<Metadata> {
  const locale = (await params).locale as Locale;
  const { title, description } = faqUi(locale);
  return { title, description, alternates: alternatesFor(locale, FAQ_PATH) };
}

/** `/faq`: every question in groups, each with its own anchor, a short answer and one link. */
export default async function FaqHubPage({ params }: PageProps<'/[locale]/faq'>) {
  const locale = (await params).locale as Locale;
  setRequestLocale(locale);
  const ui = faqUi(locale);
  const groups = faqGroups(locale);

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-10 px-4 py-8 sm:py-12">
      <JsonLd
        data={[
          faqPage(
            groups.flatMap((group) => group.items),
            locale,
          ),
          breadcrumbs(locale, [
            { name: typePages(locale).ui.home, path: '/' },
            { name: ui.h1, path: FAQ_PATH },
          ]),
        ]}
      />
      <header className="flex flex-col gap-4">
        <h1 className="text-3xl font-bold tracking-tight text-balance">{ui.h1}</h1>
        <p className="text-lg text-pretty text-zinc-700 dark:text-zinc-300">{ui.intro}</p>
        <nav aria-label={ui.h1}>
          <ul className="flex flex-wrap gap-2">
            {groups.map((group) => (
              <li key={group.id}>
                <a
                  href={`#${group.id}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-zinc-300 px-4 text-sm font-medium hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:border-zinc-700 dark:hover:text-accent-on-dark"
                >
                  {group.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>
      {groups.map((group) => (
        <section key={group.id} aria-labelledby={group.id}>
          <h2 id={group.id} className="scroll-mt-24 text-2xl font-semibold tracking-tight">
            {group.title}
          </h2>
          <div className="mt-2 divide-y divide-zinc-200 dark:divide-zinc-800">
            {group.items.map(({ id, href, q, a }) => (
              <article key={id} id={id} className="scroll-mt-24 py-5">
                <h3 className="text-lg font-semibold">
                  <a
                    href={`#${id}`}
                    className="hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {q}
                  </a>
                </h3>
                <p className="mt-1 text-pretty text-zinc-700 dark:text-zinc-300">{a}</p>
                <PageLink locale={locale} href={href} />
              </article>
            ))}
          </div>
        </section>
      ))}
      <TypeLinks locale={locale} title={typePages(locale).ui.otherTypes} />
    </div>
  );
}
