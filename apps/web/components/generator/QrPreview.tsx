import { renderSvg, type QrMatrix, type SvgOptions } from '@qrevermore/qr';
import { QrCode } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useMemo } from 'react';

import type { GenerateResult } from '@/lib/generator/result.ts';

interface QrPreviewProps {
  result: GenerateResult;
  /** Accessible description of the code ("QR code for the Wi-Fi network Home"). */
  label: string;
  /** Colors, shapes, logo and margin of the design. */
  options: SvgOptions;
  /** The code shown, labelled as an example, until something is typed. */
  sample: QrMatrix;
}

/**
 * The live code, on a white card in both themes so it looks like the printed object. Shown as an
 * <img> of the SVG (data URL): crisp at any size, with a real text alternative.
 */
export function QrPreview({ result, label, options, sample }: QrPreviewProps) {
  const t = useTranslations();
  const example = result.status === 'blank';
  const matrix = result.status === 'ready' ? result.matrix : example ? sample : null;
  const src = useMemo(
    () =>
      matrix
        ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(renderSvg(matrix, options))}`
        : null,
    [matrix, options],
  );

  let status: string;
  if (result.status === 'ready') status = t('generator.preview.static');
  else if (result.status === 'error') status = t(`generator.errors.${result.code}`);
  else status = t('generator.preview.blank');

  return (
    <figure className="flex items-center gap-4 lg:flex-col lg:gap-3">
      <div className="relative aspect-square w-28 shrink-0 rounded-(--radius-card) bg-white p-1.5 shadow-(--shadow-card) ring-1 ring-zinc-900/5 sm:w-36 lg:w-full lg:p-3 dark:ring-white/10">
        {example && (
          <span className="absolute inset-x-0 -top-2.5 mx-auto w-fit rounded-full bg-zinc-900 px-2.5 py-0.5 text-xs font-semibold text-white ring-2 ring-white dark:bg-zinc-100 dark:text-zinc-900 dark:ring-zinc-950">
            {t('generator.preview.example')}
          </span>
        )}
        {src ? (
          // eslint-disable-next-line @next/next/no-img-element -- a generated data URL, nothing to optimize
          <img
            src={src}
            alt={example ? t('generator.preview.exampleAlt') : label}
            width={512}
            height={512}
            className="size-full object-contain"
            data-testid={example ? 'qr-example' : 'qr-preview'}
          />
        ) : (
          <div className="flex size-full items-center justify-center rounded-(--radius-input) border-2 border-dashed border-amber-400">
            <QrCode className="size-10 text-zinc-300 lg:size-16" aria-hidden="true" />
          </div>
        )}
      </div>
      <figcaption
        aria-live="polite"
        className={`text-sm lg:text-center ${
          result.status === 'error'
            ? 'font-medium text-amber-900 dark:text-amber-200'
            : 'text-zinc-600 dark:text-zinc-400'
        }`}
        data-testid="qr-status"
      >
        {status}
        {matrix && !example && (
          <span className="block text-xs text-zinc-500 dark:text-zinc-400">
            {t('generator.preview.size', { size: matrix.size })}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
