import { Check, Copy } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

import { useShareSupport } from '@/lib/generator/share.ts';
import { DEFAULT_MEDIUM, UTM_PRESETS, type UtmTags } from '@/lib/generator/utm.ts';

import { TextField } from './Field.tsx';

const PRESET_IDS = Object.keys(UTM_PRESETS) as Array<keyof typeof UTM_PRESETS>;

/** A campaign tag: free text, with nothing for the browser to complete or correct. */
const plain = {
  autoComplete: 'off',
  autoCapitalize: 'none',
  autoCorrect: 'off',
  spellCheck: false,
};

/**
 * Campaign tags for a link: ready-made choices, then the fields, then the link they give. Loaded
 * when its section is first opened, in the link form and in the bulk tool.
 */
export default function UtmFields({
  values,
  onChange,
  link,
}: {
  values: UtmTags;
  onChange: (patch: Partial<UtmTags>) => void;
  /** The link with its tags, to show and copy; null when there is none yet. */
  link?: string | null;
}) {
  const t = useTranslations();
  const support = useShareSupport();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  return (
    <div className="flex flex-col gap-4 pt-2" data-testid="utm-fields">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">{t('generator.utm.help')}</p>
      <div
        role="group"
        aria-label={t('generator.utm.presetsLabel')}
        className="flex flex-wrap gap-2"
      >
        {PRESET_IDS.map((id) => {
          const pressed = values.utmSource === UTM_PRESETS[id];
          return (
            <button
              key={id}
              type="button"
              aria-pressed={pressed}
              onClick={() => onChange({ utmSource: UTM_PRESETS[id], utmMedium: DEFAULT_MEDIUM })}
              className="min-h-11 rounded-full border border-zinc-300 bg-white px-4 text-sm font-medium hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-pressed:border-accent aria-pressed:ring-2 aria-pressed:ring-accent dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800 dark:aria-pressed:border-accent-on-dark dark:aria-pressed:ring-accent-on-dark"
            >
              {t(`generator.utm.presets.${id}`)}
            </button>
          );
        })}
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextField
          label={t('generator.utm.source')}
          hint={t('generator.utm.sourceHint')}
          value={values.utmSource}
          onValue={(utmSource) => onChange({ utmSource })}
          placeholder="flyer"
          {...plain}
        />
        <TextField
          label={t('generator.utm.medium')}
          hint={t('generator.utm.mediumHint')}
          value={values.utmMedium}
          onValue={(utmMedium) => onChange({ utmMedium })}
          placeholder={DEFAULT_MEDIUM}
          {...plain}
        />
        <TextField
          label={t('generator.utm.campaign')}
          hint={t('generator.utm.campaignHint')}
          value={values.utmCampaign}
          onValue={(utmCampaign) => onChange({ utmCampaign })}
          placeholder="spring-2027"
          className="sm:col-span-2"
          {...plain}
        />
        <TextField
          label={t('generator.utm.term')}
          value={values.utmTerm}
          onValue={(utmTerm) => onChange({ utmTerm })}
          {...plain}
        />
        <TextField
          label={t('generator.utm.content')}
          value={values.utmContent}
          onValue={(utmContent) => onChange({ utmContent })}
          {...plain}
        />
      </div>
      {link && (
        <div className="flex flex-col gap-1 rounded-(--radius-input) bg-zinc-50 p-3 text-sm dark:bg-zinc-800/60">
          <p className="font-medium">{t('generator.utm.result')}</p>
          <p dir="ltr" data-testid="utm-link" className="font-mono text-xs break-all">
            {link}
          </p>
          {support.link && (
            <button
              type="button"
              onClick={() =>
                void navigator.clipboard.writeText(link).then(
                  () => setCopied(true),
                  () => undefined,
                )
              }
              className="inline-flex min-h-11 items-center gap-2 self-start rounded-(--radius-input) font-semibold text-accent hover:underline focus-visible:outline-2 focus-visible:outline-accent dark:text-accent-on-dark"
            >
              {copied ? (
                <Check className="size-4" aria-hidden="true" />
              ) : (
                <Copy className="size-4" aria-hidden="true" />
              )}
              <span aria-live="polite">
                {copied ? t('generator.utm.copied') : t('generator.utm.copy')}
              </span>
            </button>
          )}
        </div>
      )}
    </div>
  );
}
