import type { Raster, RobustnessEnv } from './robustness.ts';

/** Draws an SVG on a white canvas and returns its pixels. */
async function rasterize(svg: string, width: number): Promise<Raster> {
  const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const height = Math.round((width * (image.naturalHeight || 1)) / (image.naturalWidth || 1));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) throw new Error('Canvas 2D is not available.');
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, width, height);
    context.drawImage(image, 0, 0, width, height);
    return { width, height, data: context.getImageData(0, 0, width, height).data };
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Draws and reads codes in the browser; the decoder loads on first use. */
export async function browserTestEnv(): Promise<RobustnessEnv> {
  const { default: jsQR } = await import('jsqr');
  return {
    rasterize,
    // Printed codes are dark on light: skipping the inverted pass halves the work.
    decode: (r) =>
      jsQR(r.data, r.width, r.height, { inversionAttempts: 'dontInvert' })?.data ?? null,
  };
}
