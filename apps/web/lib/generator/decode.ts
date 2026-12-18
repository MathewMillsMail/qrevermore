/** Width used when the SVG has no size of its own. */
const SIZE = 400;

/**
 * Reads a code in an image, on the device: it is drawn on a white canvas through an <img>, then
 * decoded with jsQR, which is loaded on first use (it stays out of the page's JavaScript).
 */
async function decodeImage(source: Blob, maxWidth = Infinity): Promise<string | null> {
  const { default: jsQR } = await import('jsqr');
  const url = URL.createObjectURL(source);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    // An SVG carries its pixel size (taller than wide with a frame).
    const naturalWidth = image.naturalWidth || SIZE;
    const width = Math.min(naturalWidth, maxWidth);
    const height = Math.round(((image.naturalHeight || SIZE) * width) / naturalWidth);
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    if (!context) return null;
    context.fillStyle = '#ffffff';
    context.fillRect(0, 0, width, height);
    context.drawImage(image, 0, 0, width, height);
    const { data } = context.getImageData(0, 0, width, height);
    return jsQR(data, width, height)?.data ?? null;
  } catch {
    return null;
  } finally {
    URL.revokeObjectURL(url);
  }
}

/** Reads a code drawn as SVG, at the pixel size the SVG carries. */
export const decodeSvg = (svg: string) => decodeImage(new Blob([svg], { type: 'image/svg+xml' }));

/**
 * Whether an exported image reads back as `payload`. Big images are read smaller, as a phone
 * camera does: it is faster, and small images are the ones that can fail.
 */
export async function imageReads(image: Blob, payload: string): Promise<boolean> {
  for (const width of [1000, SIZE]) if ((await decodeImage(image, width)) === payload) return true;
  return false;
}
