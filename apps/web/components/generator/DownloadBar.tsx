import {
  type QrFileFormat,
  qrFileName,
  type QrMatrix,
  renderSvg,
  type SvgOptions,
  svgToImage,
  UnsupportedImageError,
} from '@qrevermore/qr';
import { Check, Download } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useEffect, useState } from 'react';

import { track } from '@/lib/analytics.ts';
import { type Design, svgOptionsOf } from '@/lib/generator/design.ts';
import { saveFile } from '@/lib/generator/download.ts';
import type { GenerateResult } from '@/lib/generator/result.ts';
import { captionOf } from '@/lib/generator/subject.ts';

type Format = QrFileFormat;
/** `unread`: saved, but the code in the image didn't read back. */
type Status = 'busy' | 'done' | 'unread' | 'error' | 'unsupported';

const MIME: Record<Format, string> = {
  png: 'image/png',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  svg: 'image/svg+xml',
  pdf: 'application/pdf',
  eps: 'application/postscript',
};

/** Vector formats for printers, written on demand: their code stays out of the landing page. */
async function printFile(format: 'pdf' | 'eps', matrix: QrMatrix, options: SvgOptions) {
  const { renderPdf, renderEps } = await import('@qrevermore/qr/print');
  const { size: _size, ...print } = options;
  return (format === 'pdf' ? renderPdf : renderEps)(matrix, print);
}

const OTHER_FORMATS = ['svg', 'pdf', 'eps', 'jpeg', 'webp'] as const;

interface DownloadBarProps {
  /** The (debounced) result shown in the preview: enables the buttons. */
  result: GenerateResult;
  /**
   * The code for what is typed right now, with its accessible description. Downloads use it, so
   * a click within the preview delay never saves the previous content.
   */
  latest: () => { result: GenerateResult; label: string; design: Design; saved?: () => void };
  /** The design has no background: JPEG can't, and says so. */
  transparent: boolean;
}

/** PNG (primary), then SVG, PDF, EPS, JPEG and WebP downloads of the current code, made on the device. */
export function DownloadBar({ result, latest, transparent }: DownloadBarProps) {
  const t = useTranslations();
  const [state, setState] = useState<{ format: Format; status: Status } | null>(null);
  const ready = result.status === 'ready';
  const names = {
    svg: t('generator.download.svg'),
    pdf: t('generator.download.pdf'),
    eps: t('generator.download.eps'),
    jpeg: t('generator.download.jpeg'),
    webp: t('generator.download.webp'),
  };

  useEffect(() => {
    if (state?.status !== 'done') return;
    const timer = setTimeout(() => setState(null), 2000);
    return () => clearTimeout(timer);
  }, [state]);

  async function download(format: Format) {
    const { result: current, label, design, saved } = latest();
    if (current.status !== 'ready') return;
    setState({ format, status: 'busy' });
    try {
      const size = design.pngSize;
      const options = { ...svgOptionsOf(design, captionOf(current)), size, label };
      let blob: Blob;
      if (format === 'pdf' || format === 'eps') {
        const bytes = await printFile(format, current.matrix, options);
        blob = new Blob([bytes as BlobPart], { type: MIME[format] });
      } else {
        const svg = renderSvg(current.matrix, options);
        blob =
          format === 'svg'
            ? new Blob([svg], { type: MIME.svg })
            : await svgToImage(svg, size, format);
      }
      saveFile(blob, qrFileName(current.content, format));
      setState({ format, status: 'done' });
      saved?.();
      track({
        name: 'qr_downloaded',
        props: {
          type: current.content.type,
          format,
          has_logo: design.logo !== null,
          preset: design.preset ?? 'custom',
        },
      });
      if (format !== 'svg' && format !== 'pdf' && format !== 'eps') {
        const { imageReads } = await import('@/lib/generator/decode.ts');
        // Nothing to say when it reads, or when another download has started since.
        if (!(await imageReads(blob, current.payload)))
          setState((now) =>
            now && (now.format !== format || now.status !== 'done')
              ? now
              : { format, status: 'unread' },
          );
      }
    } catch (cause) {
      setState({
        format,
        status: cause instanceof UnsupportedImageError ? 'unsupported' : 'error',
      });
    }
  }

  const icon = (format: Format) =>
    state?.format === format && state.status === 'done' ? (
      <Check className="size-5 motion-safe:animate-pop" aria-hidden="true" />
    ) : (
      <Download className="size-5" aria-hidden="true" />
    );

  return (
    <div className="flex flex-col gap-2">
      <div className="flex gap-2 lg:flex-col">
        <button
          type="button"
          onClick={() => download('png')}
          disabled={!ready || state?.status === 'busy'}
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-(--radius-input) bg-accent px-4 font-semibold whitespace-nowrap text-white shadow-sm hover:bg-accent-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50"
        >
          {icon('png')}
          {state?.format === 'png' && state.status === 'done'
            ? t('generator.download.done')
            : t('generator.download.png')}
        </button>
      </div>
      <div
        className="grid grid-cols-5 gap-1.5"
        role="group"
        aria-label={t('generator.download.more')}
      >
        {OTHER_FORMATS.map((format) => (
          <button
            key={format}
            type="button"
            onClick={() => download(format)}
            disabled={!ready || state?.status === 'busy'}
            aria-label={names[format]}
            title={names[format]}
            className="inline-flex min-h-11 items-center justify-center rounded-(--radius-input) border border-zinc-300 bg-white px-1 text-sm font-semibold whitespace-nowrap hover:bg-zinc-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:cursor-not-allowed disabled:opacity-50 dark:border-zinc-700 dark:bg-zinc-900 dark:hover:bg-zinc-800"
          >
            {state?.format === format && state.status === 'done'
              ? icon(format)
              : format === 'webp'
                ? 'WebP'
                : format.toUpperCase()}
          </button>
        ))}
      </div>
      <p aria-live="polite" className="text-center text-xs text-zinc-600 dark:text-zinc-400">
        {state?.status === 'error' || state?.status === 'unsupported' ? (
          <span className="font-medium text-red-700 dark:text-red-300">
            {t(`generator.download.${state.status}`)}
          </span>
        ) : state?.status === 'unread' ? (
          <span className="font-medium text-amber-900 dark:text-amber-200">
            {t('generator.download.unread')}
          </span>
        ) : (
          t('generator.download.local')
        )}
        {transparent && <span className="block">{t('generator.download.jpegWhite')}</span>}
      </p>
    </div>
  );
}
