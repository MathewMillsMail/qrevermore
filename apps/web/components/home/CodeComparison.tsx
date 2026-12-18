import { Check, X } from 'lucide-react';
import { getTranslations } from 'next-intl/server';

const ROWS = ['expires', 'account', 'watermark', 'data'] as const;

/** "Static code or trial code?": what differs, side by side. */
export async function CodeComparison() {
  const t = await getTranslations();
  return (
    <section aria-labelledby="compare" className="w-full">
      <h2 id="compare" className="text-2xl font-semibold tracking-tight">
        {t('home.compare.title')}
      </h2>
      <p className="mt-2 max-w-3xl text-pretty text-zinc-600 dark:text-zinc-400">
        {t('home.compare.intro')}
      </p>
      <div className="mt-5 overflow-hidden rounded-(--radius-card) border border-zinc-200 dark:border-zinc-800">
        <table className="w-full table-fixed text-start text-sm sm:text-base">
          <thead>
            <tr className="align-bottom">
              <th scope="col" className="p-3 text-start font-medium sm:p-4">
                <span className="sr-only">{t('home.compare.criterion')}</span>
              </th>
              <th
                scope="col"
                className="bg-accent-soft p-3 text-start font-semibold text-accent sm:p-4 dark:bg-emerald-950 dark:text-accent-on-dark"
              >
                {t('home.compare.ours')}
              </th>
              <th
                scope="col"
                className="p-3 text-start font-semibold text-zinc-600 sm:p-4 dark:text-zinc-400"
              >
                {t('home.compare.trial')}
              </th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr key={row} className="border-t border-zinc-200 align-top dark:border-zinc-800">
                <th
                  scope="row"
                  className="p-3 text-start font-medium break-words hyphens-auto sm:p-4"
                >
                  {t(`home.compare.${row}Label`)}
                </th>
                <td className="bg-accent-soft p-3 sm:p-4 dark:bg-emerald-950">
                  <span className="flex flex-col gap-1 sm:flex-row sm:gap-2">
                    <Check
                      className="size-5 shrink-0 text-accent sm:mt-0.5 dark:text-accent-on-dark"
                      aria-hidden="true"
                    />
                    {t(`home.compare.${row}Ours`)}
                  </span>
                </td>
                <td className="p-3 text-zinc-600 sm:p-4 dark:text-zinc-400">
                  <span className="flex flex-col gap-1 sm:flex-row sm:gap-2">
                    <X
                      className="size-5 shrink-0 text-red-700 sm:mt-0.5 dark:text-red-400"
                      aria-hidden="true"
                    />
                    {t(`home.compare.${row}Trial`)}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
