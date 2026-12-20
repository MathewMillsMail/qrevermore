'use client';

import { Download } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useId, useState, useSyncExternalStore } from 'react';

import { track } from '@/lib/analytics.ts';
import { installWay, promptInstall, subscribeInstall } from '@/lib/install.ts';

/**
 * "Install the app", only where it can work: the browser's dialog, or the steps on an iPhone,
 * which has none. `compact` is the header's version, with a short label and the tip under it.
 */
export function InstallApp({ compact = false }: { compact?: boolean }) {
  const t = useTranslations();
  const tipId = useId();
  const way = useSyncExternalStore(subscribeInstall, installWay, () => null);
  const [tip, setTip] = useState(false);
  if (!way) return null;

  async function install() {
    if (await promptInstall()) track({ name: 'app_installed', props: {} });
  }

  return (
    <div className={compact ? 'relative hidden lg:block' : 'flex flex-col gap-2 pt-2'}>
      <button
        type="button"
        onClick={() => (way === 'ios' ? setTip(!tip) : void install())}
        aria-expanded={way === 'ios' ? tip : undefined}
        aria-controls={way === 'ios' && tip ? tipId : undefined}
        className={`flex min-h-11 items-center justify-center gap-2 rounded-lg px-3 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
          compact
            ? 'text-sm whitespace-nowrap text-accent hover:bg-zinc-100 dark:text-accent-on-dark dark:hover:bg-zinc-800'
            : 'bg-accent text-white hover:bg-accent-hover'
        }`}
      >
        <Download className="size-5" aria-hidden="true" />
        {compact ? t('install.short') : t('install.button')}
      </button>
      {tip && (
        <p
          id={tipId}
          role="status"
          className={`rounded-lg bg-zinc-100 p-3 text-sm dark:bg-zinc-800 ${
            compact ? 'absolute end-0 top-full z-20 mt-1 w-64 shadow-lg' : ''
          }`}
        >
          {t('install.ios')}
        </p>
      )}
    </div>
  );
}
