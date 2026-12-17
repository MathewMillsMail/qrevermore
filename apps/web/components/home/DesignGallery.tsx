import { getLocale, getTranslations } from 'next-intl/server';

import { GALLERY } from '@/lib/generator/gallery.ts';
import { TEMPLATE_PREFIX } from '@/lib/generator/templates.ts';

/**
 * Example codes made from the trade templates. The images are drawn at build time
 * (app/designs) and each card is a plain link to a fragment that the generator reads, so the
 * gallery adds no JavaScript.
 */
export async function DesignGallery() {
  const t = await getTranslations();
  const locale = await getLocale();
  return (
    <section aria-labelledby="designs" className="w-full">
      <h2 id="designs" className="text-2xl font-semibold tracking-tight">
        {t('home.gallery.title')}
      </h2>
      <p className="mt-2 max-w-3xl text-pretty text-zinc-600 dark:text-zinc-400">
        {t('home.gallery.intro')}
      </p>
      <ul className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {GALLERY.map(({ id }) => {
          const name = t(`generator.customize.templates.${id}`);
          return (
            <li key={id}>
              <a
                href={`${TEMPLATE_PREFIX}${id}`}
                aria-label={t('home.gallery.use', { name })}
                className="group flex h-full flex-col items-center gap-2 rounded-(--radius-card) border border-zinc-200 p-3 text-sm font-medium hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:border-zinc-800 dark:hover:border-accent-on-dark dark:hover:text-accent-on-dark"
              >
                {/* eslint-disable-next-line @next/next/no-img-element -- a static SVG, nothing to optimize */}
                <img
                  src={`/designs/${locale}-${id}.svg`}
                  alt=""
                  width={160}
                  height={190}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/19] w-full rounded-lg object-contain transition-transform group-hover:scale-[1.03] motion-reduce:transition-none"
                />
                {name}
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
