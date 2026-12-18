import { sceneToSvg } from '@qrevermore/qr';
import {
  type Kit,
  mmToPt,
  printGuide,
  SHEET_SIZES,
  type SheetSize,
  STICKER_PAPERS,
  STICKER_SIZES,
  type StickerPaper,
  type StickerSize,
} from '@qrevermore/qr/kits';
import { AlertTriangle } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useId, useMemo, useState } from 'react';

import { track } from '@/lib/analytics.ts';
import { saveFile } from '@/lib/generator/download.ts';
import { kitCodeWidth, kitScene, kitsFor, type KitSettings } from '@/lib/generator/kit.ts';
import type { GenerateResult } from '@/lib/generator/result.ts';
import type { GeneratorState } from '@/lib/generator/state.ts';
import { captionOf } from '@/lib/generator/subject.ts';

import { Field, inputClass, TextField } from './forms/Field.tsx';
import { ChoiceGroup } from './customize/ChoiceGroup.tsx';
import { PrintDialog } from './PrintDialog.tsx';

interface PrintKitProps {
  /** The code shown in the preview. */
  result: GenerateResult;
  state: GeneratorState;
}

/**
 * "Print kit" button and its dialog: the current code laid out on a Wi-Fi card, a table tent, a
 * business card, an A4 sheet or a sheet of stickers, previewed and downloaded as a vector PDF made on the device.
 */
export default function PrintKit({ result, state }: PrintKitProps) {
  const t = useTranslations();
  // The kit button is on the page twice (desktop and phone layouts): ids must stay unique.
  const uid = useId();
  const kits = kitsFor(state.type);
  const [settings, setSettings] = useState<KitSettings>(() => ({
    kit: kits[0] as Kit,
    headline: state.design.frame?.text || t('generator.print.defaultHeadline'),
    subline: '',
    showPassword: true,
    sheetSize: 40,
    stickerSize: 50,
    stickerShape: 'round',
    paper: 'a4',
    bleed: false,
  }));
  // The type changed while the dialog was closed: fall back to a kit it offers.
  const kit = kits.includes(settings.kit) ? settings.kit : (kits[0] as Kit);
  const current = { ...settings, kit };
  const ready = result.status === 'ready';

  const scenes = useMemo(
    () =>
      result.status === 'ready'
        ? kitScene(state, result.matrix, captionOf(result), current, {
            wifiTitle: t('generator.print.wifiTitle'),
            wifiSubtitle: t('generator.print.wifiSubtitle'),
            network: t('generator.print.network'),
            password: t('generator.print.password'),
          })
        : null,
    // eslint-disable-next-line react-hooks/exhaustive-deps -- `current` is rebuilt from these
    [result, state, kit, settings, t],
  );
  const width = scenes ? kitCodeWidth(scenes.code, current) : 0;
  const guide = scenes
    ? printGuide(width, scenes.code.width, (scenes.code.code?.size ?? Infinity) + 8)
    : null;

  async function download() {
    if (!scenes) return;
    const { renderScenePdf } = await import('@qrevermore/qr/print');
    const bytes = await renderScenePdf(
      scenes.page,
      mmToPt(scenes.page.width),
      t(`generator.print.kits.${kit}`),
    );
    saveFile(new Blob([bytes as BlobPart], { type: 'application/pdf' }), `qrevermore-${kit}.pdf`);
    track({ name: 'kit_downloaded', props: { kit, type: state.type } });
  }

  const set = (patch: Partial<KitSettings>) => setSettings((s) => ({ ...s, ...patch }));

  return (
    <PrintDialog
      open={t('generator.print.open')}
      title={t('generator.print.title')}
      ready={ready}
      preview={scenes && sceneToSvg(scenes.page)}
      previewLabel={t('generator.print.preview', { kit: t(`generator.print.kits.${kit}`) })}
      onDownload={download}
    >
      <ChoiceGroup<Kit>
        legend={t('generator.print.kit')}
        name={`${uid}-kit`}
        value={kit}
        onChange={(value) => set({ kit: value })}
        options={kits.map((value) => ({
          value,
          label: t(`generator.print.kits.${value}`),
        }))}
      />
      <p className="text-sm text-zinc-600 dark:text-zinc-400">
        {t(`generator.print.about.${kit}`)}
      </p>
      {kit === 'table-tent' && (
        <>
          <TextField
            label={t('generator.print.headline')}
            value={settings.headline}
            onValue={(headline) => set({ headline })}
            maxLength={40}
          />
          <TextField
            label={t('generator.print.subline')}
            value={settings.subline}
            onValue={(subline) => set({ subline })}
            maxLength={60}
          />
        </>
      )}
      {kit === 'wifi-card' && state.wifi.security !== 'nopass' && (
        <label className="inline-flex min-h-11 cursor-pointer items-center gap-3 self-start text-sm font-medium">
          <input
            type="checkbox"
            checked={settings.showPassword}
            onChange={(event) => set({ showPassword: event.target.checked })}
            className="size-5 accent-accent"
          />
          {t('generator.print.showPassword')}
        </label>
      )}
      {kit === 'sheet' && (
        <Field label={t('generator.print.sheetSize')}>
          {({ id }) => (
            <select
              id={id}
              value={settings.sheetSize}
              onChange={(event) => set({ sheetSize: Number(event.target.value) as SheetSize })}
              className={inputClass}
            >
              {SHEET_SIZES.map((size) => (
                <option key={size} value={size}>
                  {t('generator.print.sheetSizeValue', { cm: size / 10 })}
                </option>
              ))}
            </select>
          )}
        </Field>
      )}
      {kit === 'stickers' && (
        <>
          <ChoiceGroup<'round' | 'square'>
            legend={t('generator.print.stickers.shape')}
            name={`${uid}-sticker`}
            value={settings.stickerShape}
            onChange={(stickerShape) => set({ stickerShape })}
            options={[
              { value: 'round', label: t('generator.print.stickers.round') },
              { value: 'square', label: t('generator.print.stickers.square') },
            ]}
          />
          <div className="grid grid-cols-2 gap-3">
            <Field label={t('generator.print.stickers.size')}>
              {({ id }) => (
                <select
                  id={id}
                  value={settings.stickerSize}
                  onChange={(event) =>
                    set({ stickerSize: Number(event.target.value) as StickerSize })
                  }
                  className={inputClass}
                >
                  {STICKER_SIZES.map((size) => (
                    <option key={size} value={size}>
                      {t('generator.print.sheetSizeValue', { cm: size / 10 })}
                    </option>
                  ))}
                </select>
              )}
            </Field>
            <Field label={t('generator.print.stickers.paper')}>
              {({ id }) => (
                <select
                  id={id}
                  value={settings.paper}
                  onChange={(event) => set({ paper: event.target.value as StickerPaper })}
                  className={inputClass}
                >
                  {(Object.keys(STICKER_PAPERS) as StickerPaper[]).map((paper) => (
                    <option key={paper} value={paper}>
                      {t(`generator.print.stickers.papers.${paper}`)}
                    </option>
                  ))}
                </select>
              )}
            </Field>
          </div>
          <label className="inline-flex min-h-11 cursor-pointer items-center gap-3 self-start text-sm font-medium">
            <input
              type="checkbox"
              checked={settings.bleed}
              onChange={(event) => set({ bleed: event.target.checked })}
              className="size-5 shrink-0 accent-accent"
            />
            {t('generator.print.stickers.bleed')}
          </label>
        </>
      )}
      {guide && (
        <div
          data-testid="print-guide"
          className="flex flex-col gap-1 rounded-(--radius-input) bg-zinc-50 p-3 text-sm dark:bg-zinc-800/60"
        >
          <p className="font-semibold">{t('generator.print.guideTitle')}</p>
          <p>
            {t('generator.print.guide', {
              cm: Math.round(width) / 10,
              meters: guide.distanceM,
              pixels: guide.pixels300,
            })}
          </p>
          {guide.tooSmall && (
            <p className="flex items-start gap-2 font-medium text-amber-900 dark:text-amber-200">
              <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
              {t('generator.print.tooSmall', { mm: guide.moduleMm })}
            </p>
          )}
        </div>
      )}
    </PrintDialog>
  );
}
