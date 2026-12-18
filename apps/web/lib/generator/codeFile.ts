import {
  type QrFileFormat,
  qrFileName,
  renderSvg,
  svgToImage,
  UnsupportedImageError,
} from '@qrevermore/qr';

import { type Design, svgOptionsOf } from './design.ts';
import { saveFile } from './download.ts';
import type { GenerateResult } from './result.ts';
import { captionOf } from './subject.ts';

const MIME: Record<QrFileFormat, string> = {
  png: 'image/png',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  svg: 'image/svg+xml',
  pdf: 'application/pdf',
  eps: 'application/postscript',
};

/**
 * Makes the file of a code on the device and saves it. Loaded by the download buttons, so it stays
 * out of the landing page's JavaScript; the printers' formats load their own writer.
 */
export async function saveCode(
  format: QrFileFormat,
  current: Extract<GenerateResult, { status: 'ready' }>,
  design: Design,
  label: string,
): Promise<'unsupported' | Blob> {
  const size = design.pngSize;
  const options = { ...svgOptionsOf(design, captionOf(current)), label };
  let blob: Blob;
  if (format === 'pdf' || format === 'eps') {
    const { renderPdf, renderEps } = await import('@qrevermore/qr/print');
    const bytes = await (format === 'pdf' ? renderPdf : renderEps)(current.matrix, options);
    blob = new Blob([bytes as BlobPart], { type: MIME[format] });
  } else {
    const svg = renderSvg(current.matrix, { ...options, size });
    if (format === 'svg') blob = new Blob([svg], { type: MIME.svg });
    else {
      try {
        blob = await svgToImage(svg, size, format);
      } catch (cause) {
        if (cause instanceof UnsupportedImageError) return 'unsupported';
        throw cause;
      }
    }
  }
  saveFile(blob, qrFileName(current.content, format));
  return blob;
}
