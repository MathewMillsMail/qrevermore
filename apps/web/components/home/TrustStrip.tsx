import { BadgeCheck, CodeXml, UserRoundX, WifiOff } from 'lucide-react';
import { getTranslations } from 'next-intl/server';

import { BRAND } from '@/lib/brand.ts';

const itemClass = 'flex min-h-14 items-center justify-center gap-2 px-3 py-2 text-center';

/** Four facts under the tool, the last one a link to the source code. */
export async function TrustStrip() {
  const t = await getTranslations();
  return (
    <section aria-label={t('home.trust.label')} className="w-full">
      <ul className="grid grid-cols-2 gap-px overflow-hidden rounded-(--radius-card) border border-zinc-200 bg-zinc-200 text-sm font-medium *:bg-white md:grid-cols-4 dark:border-zinc-800 dark:bg-zinc-800 dark:*:bg-zinc-950">
        {(
          [
            ['free', BadgeCheck],
            ['account', UserRoundX],
            ['offline', WifiOff],
            ['source', CodeXml],
          ] as const
        ).map(([key, Icon]) => {
          const content = (
            <>
              <Icon
                className="size-5 shrink-0 text-accent dark:text-accent-on-dark"
                aria-hidden="true"
              />
              {t(`home.trust.${key}`)}
            </>
          );
          return (
            <li key={key}>
              {key === 'source' ? (
                <a
                  href={BRAND.repository}
                  className={`${itemClass} underline underline-offset-2 hover:text-accent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent dark:hover:text-accent-on-dark`}
                >
                  {content}
                </a>
              ) : (
                <span className={itemClass}>{content}</span>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
