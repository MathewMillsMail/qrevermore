/** Image widths offered for download, in pixels. */
export const PNG_SIZES = [512, 1024, 2048, 4096] as const;

export const MIN_PNG_SIZE = 128;
export const MAX_PNG_SIZE = 4096;

/** Whether a width typed by the visitor can be exported. */
export const isPngSize = (size: unknown): size is number =>
  Number.isInteger(size) && (size as number) >= MIN_PNG_SIZE && (size as number) <= MAX_PNG_SIZE;

/** Pixel formats a browser canvas can write. */
export const RASTER_FORMATS = ['png', 'jpeg', 'webp'] as const;
export type RasterFormat = (typeof RASTER_FORMATS)[number];

/** Thrown when this browser's canvas can't write the format (WebP in some versions of Safari). */
export class UnsupportedImageError extends Error {
  override name = 'UnsupportedImageError';
}

/** Light compression keeps the edges clean; WebP at 1 is lossless where browsers support it. */
const QUALITY: Record<RasterFormat, number | undefined> = { png: undefined, jpeg: 0.95, webp: 1 };

/** Height for a given width, from the SVG's viewBox (taller than wide with a frame). */
export function heightFor(svg: string, width: number): number {
  const box = /viewBox="0 0 ([\d.]+) ([\d.]+)"/.exec(svg);
  const ratio = box ? Number(box[2]) / Number(box[1]) : 1;
  return Math.round(width * (Number.isFinite(ratio) && ratio > 0 ? ratio : 1));
}

/**
 * Rasterizes an SVG from `renderSvg` into an image `size` pixels wide, in the browser (image +
 * canvas, nothing leaves the device). Smoothing is off so module edges stay sharp at every size.
 * A transparent background stays transparent, but in JPEG, which has none: it becomes white.
 */
export async function svgToImage(svg: string, size: number, format: RasterFormat): Promise<Blob> {
  if (!isPngSize(size)) {
    throw new RangeError(`Image size must be an integer from ${MIN_PNG_SIZE} to ${MAX_PNG_SIZE}.`);
  }
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  try {
    const height = heightFor(svg, size);
    const image = new Image(size, height);
    image.decoding = 'async';
    image.src = url;
    await image.decode();

    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = height;
    const context = canvas.getContext('2d');
    if (!context) throw new Error('Canvas 2D is not available.');
    if (format === 'jpeg') {
      context.fillStyle = '#ffffff';
      context.fillRect(0, 0, size, height);
    }
    context.imageSmoothingEnabled = false;
    context.drawImage(image, 0, 0, size, height);

    const type = `image/${format}`;
    const blob = await new Promise<Blob | null>((resolve) =>
      canvas.toBlob(resolve, type, QUALITY[format]),
    );
    if (!blob) throw new Error('The image could not be created.');
    // A browser that can't write a format gives a PNG instead, without an error.
    if (blob.type !== type) throw new UnsupportedImageError(`This browser can't write ${type}.`);
    return blob;
  } finally {
    URL.revokeObjectURL(url);
  }
}

export const svgToPng = (svg: string, size: number) => svgToImage(svg, size, 'png');
