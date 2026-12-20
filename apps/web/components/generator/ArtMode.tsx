import {
  encodeMatrix,
  isQrError,
  qrFileName,
  type QrErrorCode,
  type QrMatrix,
  sceneToSvg,
  svgToPng,
} from '@qrevermore/qr';
import { type ArtOptions, DEFAULT_ART_STRENGTH, drawArt } from '@qrevermore/qr/art';
import { AlertTriangle, Brush, CheckCircle2, Download, ImagePlus, Wand2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { type DragEvent, useEffect, useMemo, useRef, useState } from 'react';

import { track } from '@/lib/analytics.ts';
import {
  type ArtTrial,
  failedTrials,
  hasArt,
  readPicture,
  strongerThatReads,
} from '@/lib/generator/art.ts';
import { saveFile } from '@/lib/generator/download.ts';
import { LOGO_TYPES, type LogoError, LogoFileError } from '@/lib/generator/logo.ts';
import type { GenerateResult } from '@/lib/generator/result.ts';
import { browserTestEnv } from '@/lib/generator/testEnv.ts';

import { PrintDialog } from './PrintDialog.tsx';

const FORMATS = ['png', 'svg', 'pdf'] as const;
type Format = (typeof FORMATS)[number];

/** The check runs after this pause, so moving the slider stays smooth. */
const CHECK_DELAY_MS = 200;

const button =
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-(--radius-input) border border-zinc-300 bg-white px-4 font-medium hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800';

interface ArtModeProps {
  /** The code shown in the preview. */
  result: GenerateResult;
  /** Width of the PNG, in pixels. */
  size: number;
}

/**
 * "Art mode" button and its dialog: the current code with a picture showing through it. The files
 * can be saved only once the code has been read back, plainly and in every robustness trial.
 */
export default function ArtMode({ result, size }: ArtModeProps) {
  const t = useTranslations();
  const input = useRef<HTMLInputElement>(null);
  const [picture, setPicture] = useState<Pick<ArtOptions, 'src' | 'picture'> | null>(null);
  const [strength, setStrength] = useState(DEFAULT_ART_STRENGTH);
  const [error, setError] = useState<LogoError | null>(null);
  const [saving, setSaving] = useState<'idle' | 'busy' | 'error'>('idle');

  // Always the strongest error correction, whatever the design options say.
  const code = useMemo((): { matrix: QrMatrix } | { error: QrErrorCode } | null => {
    if (!picture || result.status !== 'ready') return null;
    try {
      return { matrix: encodeMatrix(result.payload, { errorCorrection: 'H' }) };
    } catch (failure) {
      if (isQrError(failure)) return { error: failure.code };
      throw failure;
    }
  }, [picture, result]);
  const matrix = code && 'matrix' in code ? code.matrix : null;
  const scene = useMemo(
    () => (matrix && picture ? drawArt(matrix, { ...picture, strength }) : null),
    [matrix, picture, strength],
  );
  const payload = result.status === 'ready' ? result.payload : null;

  const [check, setCheck] = useState<{
    for: unknown;
    failed: ArtTrial[];
    /** A contrast that passes; undefined while it is looked for. */
    fix?: number | null;
  } | null>(null);
  useEffect(() => {
    if (!scene || !matrix || !picture || payload === null) return;
    let current = true;
    const timer = setTimeout(async () => {
      try {
        const env = await browserTestEnv();
        const failed = await failedTrials(scene, matrix, payload, env);
        if (!current) return;
        setCheck({ for: scene, failed });
        if (failed.length === 0) return;
        const fix = await strongerThatReads(strength, matrix, payload, picture, env);
        if (current) setCheck({ for: scene, failed, fix });
      } catch {
        // Not checked means not saved.
        if (current) setCheck({ for: scene, failed: ['normal'], fix: null });
      }
    }, CHECK_DELAY_MS);
    return () => {
      current = false;
      clearTimeout(timer);
    };
  }, [scene, matrix, picture, payload, strength]);
  const report = scene && check?.for === scene ? check : null;
  const passed = report?.failed.length === 0;

  async function take(file: Blob) {
    setError(null);
    try {
      setPicture(await readPicture(file));
      if (result.status === 'ready')
        track({ name: 'art_picture_added', props: { type: result.content.type } });
    } catch (failure) {
      setError(failure instanceof LogoFileError ? failure.reason : 'unreadable');
    }
  }

  function drop(event: DragEvent) {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file) void take(file);
  }

  async function download(format: Format) {
    if (!scene || !passed || result.status !== 'ready') return;
    setSaving('busy');
    try {
      const label = t('generator.preview.static');
      let blob: Blob;
      if (format === 'pdf') {
        const { renderScenePdf } = await import('@qrevermore/qr/print');
        const bytes = await renderScenePdf(scene, undefined, 'QR code');
        blob = new Blob([bytes as BlobPart], { type: 'application/pdf' });
      } else {
        const svg = sceneToSvg(scene, { size, label });
        blob =
          format === 'svg' ? new Blob([svg], { type: 'image/svg+xml' }) : await svgToPng(svg, size);
      }
      saveFile(blob, qrFileName(result.content, format));
      track({
        name: 'qr_downloaded',
        props: { type: result.content.type, format, has_logo: false, preset: 'art' },
      });
      setSaving('idle');
    } catch {
      setSaving('error');
    }
  }

  if (result.status === 'ready' && !hasArt(result.content.type)) return null;

  return (
    <PrintDialog
      open={t('generator.art.open')}
      title={t('generator.art.open')}
      icon={Brush}
      ready={result.status === 'ready'}
      preview={scene && sceneToSvg(scene)}
      previewLabel={t('generator.art.preview')}
      empty={t('generator.art.empty')}
    >
      <p className="text-sm text-zinc-600 dark:text-zinc-400">{t('generator.art.intro')}</p>
      <div
        onDragOver={(event) => event.preventDefault()}
        onDrop={drop}
        className="flex flex-col items-center gap-2 rounded-(--radius-input) border-2 border-dashed border-zinc-300 p-4 text-center dark:border-zinc-700"
      >
        <button type="button" onClick={() => input.current?.click()} className={button}>
          <ImagePlus className="size-5" aria-hidden="true" />
          {picture ? t('generator.art.change') : t('generator.art.add')}
        </button>
        <input
          ref={input}
          type="file"
          accept={LOGO_TYPES.join(',')}
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) void take(file);
            event.target.value = '';
          }}
          data-testid="art-file"
        />
        <p className="text-sm text-zinc-600 dark:text-zinc-400">
          {t('generator.art.drop')}
          <span className="block text-xs">{t('generator.art.formats')}</span>
        </p>
      </div>
      {(error || (code && 'error' in code)) && (
        <p role="alert" className="text-sm font-medium text-red-700 dark:text-red-300">
          {error
            ? t(`generator.customize.logo.errors.${error}`)
            : code && 'error' in code && t(`generator.errors.${code.error}`)}
        </p>
      )}
      {scene && (
        <>
          <label className="flex flex-col gap-1 text-sm font-medium">
            <span className="flex justify-between">
              {t('generator.art.strength')}
              <span className="font-normal text-zinc-600 tabular-nums dark:text-zinc-400">
                {Math.round(strength * 100)} %
              </span>
            </span>
            <input
              type="range"
              min={0}
              max={100}
              step={5}
              value={Math.round(strength * 100)}
              onChange={(event) => setStrength(Number(event.target.value) / 100)}
              className="h-11 accent-accent"
            />
            <span
              aria-hidden="true"
              className="flex justify-between text-xs font-normal text-zinc-600 dark:text-zinc-400"
            >
              <span>{t('generator.art.picture')}</span>
              <span>{t('generator.art.code')}</span>
            </span>
          </label>
          <div aria-live="polite" data-testid="art-check" className="min-h-11 text-sm">
            {!report ? (
              <p className="text-zinc-600 dark:text-zinc-400">{t('generator.art.checking')}</p>
            ) : passed ? (
              <p className="flex items-start gap-2 font-medium text-accent dark:text-accent-on-dark">
                <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {t('generator.art.ok')}
              </p>
            ) : (
              <div className="flex flex-col gap-2 rounded-(--radius-input) border border-amber-300 bg-amber-50 p-3 text-amber-950 dark:border-amber-800 dark:bg-amber-950 dark:text-amber-50">
                <p className="flex items-start gap-2 font-medium">
                  <AlertTriangle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  {t('generator.art.blocked', {
                    trials: report.failed
                      .map((trial) =>
                        trial === 'normal'
                          ? t('generator.art.normal')
                          : t(`generator.health.trials.${trial}`),
                      )
                      .join(', '),
                  })}
                </p>
                {typeof report.fix === 'number' && (
                  <button
                    type="button"
                    onClick={() => setStrength(report.fix as number)}
                    className={button}
                  >
                    <Wand2 className="size-4" aria-hidden="true" />
                    {t('generator.art.fix')}
                  </button>
                )}
                {report.fix === null && <p className="text-xs">{t('generator.art.noFix')}</p>}
              </div>
            )}
          </div>
          <div className="grid grid-cols-3 gap-2">
            {FORMATS.map((format) => (
              <button
                key={format}
                type="button"
                onClick={() => void download(format)}
                disabled={!passed || saving === 'busy'}
                aria-label={t(`generator.download.${format}`)}
                className={button}
              >
                <Download className="size-4" aria-hidden="true" />
                {format.toUpperCase()}
              </button>
            ))}
          </div>
          <p aria-live="polite" className="text-center text-xs text-zinc-600 dark:text-zinc-400">
            {saving === 'error' ? (
              <span className="font-medium text-red-700 dark:text-red-300">
                {t('generator.download.error')}
              </span>
            ) : (
              t('generator.download.local')
            )}
          </p>
        </>
      )}
    </PrintDialog>
  );
}
