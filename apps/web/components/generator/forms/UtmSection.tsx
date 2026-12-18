import { ChevronDown } from 'lucide-react';
import dynamic from 'next/dynamic';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import { hasUtm, type UtmTags } from '@/lib/generator/utm.ts';

const UtmFields = dynamic(() => import('./UtmFields.tsx'), {
  ssr: false,
  loading: () => <div className="h-96" aria-hidden="true" />,
});

/** "Track scans in your analytics": closed, unless the link already has tags. */
export function UtmSection(props: {
  values: UtmTags;
  onChange: (patch: Partial<UtmTags>) => void;
  link?: string | null;
}) {
  const t = useTranslations();
  const [choice, setChoice] = useState<boolean | null>(null);
  const open = choice ?? hasUtm(props.values);
  return (
    <div className="rounded-(--radius-input) border border-zinc-200 px-3 py-1 dark:border-zinc-800">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setChoice(!open)}
        className="flex min-h-11 w-full items-center justify-between gap-2 rounded-lg text-start text-sm font-medium focus-visible:outline-2 focus-visible:outline-accent"
      >
        {t('generator.utm.title')}
        <ChevronDown
          className={`size-4 shrink-0 transition-transform motion-reduce:transition-none ${open ? 'rotate-180' : ''}`}
          aria-hidden="true"
        />
      </button>
      {open && <UtmFields {...props} />}
    </div>
  );
}
