import { drawQr, normalizeSwissBill, qrFileName, sceneToSvg } from '@qrevermore/qr';
import { mmToPt } from '@qrevermore/qr/kits';
import {
  SWISS_BILL_LANGUAGES,
  SWISS_PART_PAGES,
  type SwissBillLanguage,
  swissPaymentPart,
  type SwissPartPage,
} from '@qrevermore/qr/swiss';
import { useLocale, useTranslations } from 'next-intl';
import { useId, useMemo, useState } from 'react';

import { track } from '@/lib/analytics.ts';
import { DEFAULT_DESIGN, designFor, svgOptionsOf } from '@/lib/generator/design.ts';
import { saveFile } from '@/lib/generator/download.ts';
import type { GenerateResult } from '@/lib/generator/result.ts';

import { ChoiceGroup } from './customize/ChoiceGroup.tsx';
import { Field, inputClass } from './forms/Field.tsx';
import { PrintDialog } from './PrintDialog.tsx';

/** The languages a bill can be printed in, each in its own words. */
const LANGUAGE_NAMES: Record<SwissBillLanguage, string> = {
  de: 'Deutsch',
  fr: 'Français',
  it: 'Italiano',
  rm: 'Rumantsch',
  en: 'English',
};

/**
 * "Payment part with receipt" and its dialog: the bottom of a Swiss QR-bill, laid out as the
 * standard asks, on an A4 sheet or alone, in one of the five languages it may be printed in.
 */
export default function PaymentPart({ result }: { result: GenerateResult }) {
  const t = useTranslations();
  const locale = useLocale();
  const uid = useId();
  const [language, setLanguage] = useState<SwissBillLanguage>(
    SWISS_BILL_LANGUAGES.find((code) => code === locale) ?? 'en',
  );
  const [page, setPage] = useState<SwissPartPage>('a4');
  const ready =
    result.status === 'ready' && result.content.type === 'swiss-qr-bill' ? result : null;
  const scene = useMemo(() => {
    if (!ready || ready.content.type !== 'swiss-qr-bill') return null;
    const options = svgOptionsOf(designFor('swiss-qr-bill', DEFAULT_DESIGN));
    return swissPaymentPart(
      normalizeSwissBill(ready.content),
      { scene: drawQr(ready.matrix, options), quietZone: options.quietZone ?? 0 },
      language,
      page,
    );
  }, [ready, language, page]);

  async function download() {
    if (!scene || !ready) return;
    const { renderScenePdf } = await import('@qrevermore/qr/print');
    const bytes = await renderScenePdf(
      scene,
      mmToPt(SWISS_PART_PAGES[page].width),
      t('generator.swissBill.part.title'),
    );
    saveFile(
      new Blob([bytes as BlobPart], { type: 'application/pdf' }),
      qrFileName(ready.content, 'pdf').replace('.pdf', `-${page}.pdf`),
    );
    track({ name: 'kit_downloaded', props: { kit: `swiss-${page}`, type: 'swiss-qr-bill' } });
  }

  return (
    <PrintDialog
      open={t('generator.swissBill.part.open')}
      title={t('generator.swissBill.part.title')}
      ready={ready !== null}
      preview={scene && sceneToSvg(scene)}
      previewLabel={t('generator.swissBill.part.prev')}
      onDownload={download}
    >
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        {t('generator.swissBill.part.about')}
      </p>
      <Field label={t('generator.swissBill.part.lang')}>
        {({ id }) => (
          <select
            id={id}
            value={language}
            onChange={(event) => setLanguage(event.target.value as SwissBillLanguage)}
            className={inputClass}
          >
            {SWISS_BILL_LANGUAGES.map((code) => (
              <option key={code} value={code} lang={code}>
                {LANGUAGE_NAMES[code]}
              </option>
            ))}
          </select>
        )}
      </Field>
      <ChoiceGroup<SwissPartPage>
        legend={t('generator.swissBill.part.page')}
        name={`${uid}-page`}
        value={page}
        onChange={setPage}
        options={[
          { value: 'a4', label: t('generator.swissBill.part.a4') },
          { value: 'part', label: t('generator.swissBill.part.part') },
        ]}
      />
      <p className="rounded-(--radius-input) bg-zinc-50 p-3 text-sm dark:bg-zinc-800/60">
        {t('generator.swissBill.part.tip')}
      </p>
    </PrintDialog>
  );
}
