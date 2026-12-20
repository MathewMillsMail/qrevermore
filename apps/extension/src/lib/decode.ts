import jsQR from 'jsqr';

export interface Pixels {
  data: Uint8ClampedArray;
  width: number;
  height: number;
}

/** More codes than anyone has on one screen: stops a picture that keeps giving results. */
const MAX_CODES = 12;

/** A part of a picture, copied. */
function crop(pixels: Pixels, left: number, top: number, width: number, height: number): Pixels {
  const data = new Uint8ClampedArray(width * height * 4);
  for (let y = 0; y < height; y++) {
    const start = ((top + y) * pixels.width + left) * 4;
    data.set(pixels.data.subarray(start, start + width * 4), y * width * 4);
  }
  return { data, width, height };
}

/** Paints a code over, so that the next look finds another one. */
function erase(pixels: Pixels, corners: { x: number; y: number }[], left: number, top: number) {
  const xs = corners.map((corner) => corner.x + left);
  const ys = corners.map((corner) => corner.y + top);
  const from = Math.max(0, Math.floor(Math.min(...xs)));
  const to = Math.min(pixels.width, Math.ceil(Math.max(...xs)));
  const last = Math.min(pixels.height, Math.ceil(Math.max(...ys)));
  for (let y = Math.max(0, Math.floor(Math.min(...ys))); y < last; y++) {
    pixels.data.fill(255, (y * pixels.width + from) * 4, (y * pixels.width + to) * 4);
  }
}

/**
 * Every QR code in a picture, without duplicates. jsQR only gives one code and several confuse it,
 * so this looks at the whole picture, then at nine overlapping quarters, and paints over each code
 * found. The pixels are changed.
 */
export function decodeAll(pixels: Pixels): string[] {
  const found = new Set<string>();
  const look = (left: number, top: number, width: number, height: number) => {
    for (let i = 0; i < MAX_CODES; i++) {
      const part = crop(pixels, left, top, width, height);
      const code = jsQR(part.data, width, height, { inversionAttempts: 'attemptBoth' });
      if (!code) return;
      if (code.data) found.add(code.data);
      const { topLeftCorner, topRightCorner, bottomLeftCorner, bottomRightCorner } = code.location;
      erase(
        pixels,
        [topLeftCorner, topRightCorner, bottomLeftCorner, bottomRightCorner],
        left,
        top,
      );
    }
  };

  look(0, 0, pixels.width, pixels.height);
  const width = Math.floor(pixels.width / 2);
  const height = Math.floor(pixels.height / 2);
  // Too small to hold several codes.
  if (Math.min(width, height) < 100) return [...found];
  for (const y of [0, 0.5, 1]) {
    for (const x of [0, 0.5, 1]) look(Math.floor(width * x), Math.floor(height * y), width, height);
  }
  return [...found];
}

/** Longest side a picture is read at: enough for a small code on a sharp screen. */
const MAX_SIDE = 2400;

/** Every QR code in an image, read on the device. */
export async function decodeImage(image: Blob): Promise<string[]> {
  const bitmap = await createImageBitmap(image);
  try {
    for (const side of [MAX_SIDE, 800]) {
      const scale = Math.min(1, side / Math.max(bitmap.width, bitmap.height));
      const width = Math.max(1, Math.round(bitmap.width * scale));
      const height = Math.max(1, Math.round(bitmap.height * scale));
      const context = new OffscreenCanvas(width, height).getContext('2d');
      if (!context) throw new Error('Canvas 2D is not available.');
      context.fillStyle = '#ffffff';
      context.fillRect(0, 0, width, height);
      context.drawImage(bitmap, 0, 0, width, height);
      const codes = decodeAll(context.getImageData(0, 0, width, height));
      if (codes.length) return codes;
    }
    return [];
  } finally {
    bitmap.close();
  }
}

/** The bytes of a `data:` address. `fetch` would do it, but the extension may not connect at all. */
export function blobOf(dataUrl: string): Blob {
  const [head = '', body = ''] = dataUrl.split(',', 2);
  const binary = atob(body);
  const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
  return new Blob([bytes], { type: /^data:([^;]+)/.exec(head)?.[1] ?? '' });
}
