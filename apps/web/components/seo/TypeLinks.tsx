import { CONTENT_TYPES, type QrContentType } from '@qrevermore/qr';

import { TYPE_ICONS } from '@/components/generator/typeIcons.ts';
import { typePages } from '@/content/types/index.ts';
import type { Locale } from '@/i18n/config.ts';
import { Link } from '@/i18n/navigation.ts';

/** Cards that link to every content type's page: internal linking that crawlers can follow. */
export function TypeLinks({
  locale,
  current,
  title,
}: {
  locale: Locale;
  current?: QrContentType;
  title: string;
}) {
  const { pages } = typePages(locale);
  return (
    <nav aria-labelledby="type-links" className="w-full">
      <h2 id="type-links" className="text-2xl font-semibold tracking-tight">
        {title}
      </h2>
      <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CONTENT_TYPES.filter((type) => type !== current).map((type) => {
          const Icon = TYPE_ICONS[type];
          return (
            <li key={type}>
              <Link
                href={`/${type}`}
                className="group flex h-full items-start gap-3 rounded-(--radius-card) border border-zinc-200 p-4 hover:border-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:border-zinc-800 dark:hover:border-accent-on-dark"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-(--radius-input) bg-accent-soft text-accent dark:bg-emerald-950 dark:text-accent-on-dark">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-medium group-hover:text-accent dark:group-hover:text-accent-on-dark">
                    {pages[type].name}
                  </span>
                  <span className="mt-0.5 block text-sm text-zinc-600 dark:text-zinc-400">
                    {pages[type].card}
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
