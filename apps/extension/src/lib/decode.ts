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

interface Box {
  left: number;
  top: number;
  width: number;
  height: number;
}

/** Gap between the darkest and the lightest pixel that makes a cell part of a drawing. */
const CONTRAST = 60;

/**
 * The square-looking drawings of a picture: groups of touching cells that hold contrast. The quiet
 * zone around a code keeps it apart from its neighbors.
 */
function squares({ data, width, height }: Pixels, cell: number): Box[] {
  const columns = Math.floor(width / cell);
  const rows = Math.floor(height / cell);
  const busy = new Uint8Array(columns * rows);
  for (let row = 0; row < rows; row++) {
    for (let column = 0; column < columns; column++) {
      let low = 255;
      let high = 0;
      for (let y = row * cell; y < (row + 1) * cell; y += 2) {
        for (let x = column * cell; x < (column + 1) * cell; x += 2) {
          const at = (y * width + x) * 4;
          const light = ((data[at] ?? 0) * 3 + (data[at + 1] ?? 0) * 6 + (data[at + 2] ?? 0)) / 10;
          if (light < low) low = light;
          if (light > high) high = light;
        }
      }
      if (high - low > CONTRAST) busy[row * columns + column] = 1;
    }
  }

  const boxes: Box[] = [];
  for (let start = 0; start < busy.length; start++) {
    if (!busy[start]) continue;
    busy[start] = 0;
    const stack = [start];
    let [left, right, top, bottom] = [columns, 0, rows, 0];
    for (let at = stack.pop(); at !== undefined; at = stack.pop()) {
      const x = at % columns;
      const y = Math.floor(at / columns);
      left = Math.min(left, x);
      right = Math.max(right, x);
      top = Math.min(top, y);
      bottom = Math.max(bottom, y);
      for (let ny = Math.max(0, y - 1); ny <= Math.min(rows - 1, y + 1); ny++) {
        for (let nx = Math.max(0, x - 1); nx <= Math.min(columns - 1, x + 1); nx++) {
          const next = ny * columns + nx;
          if (!busy[next]) continue;
          busy[next] = 0;
          stack.push(next);
        }
      }
    }
    const w = right - left + 1;
    const h = bottom - top + 1;
    // A code is square, and more than a few cells wide.
    if (Math.min(w, h) * cell < 40 || Math.max(w, h) > Math.min(w, h) * 1.35) continue;
    // One more cell around: the quiet zone.
    const x = Math.max(0, (left - 1) * cell);
    const y = Math.max(0, (top - 1) * cell);
    boxes.push({
      left: x,
      top: y,
      width: Math.min(width - x, (w + 2) * cell),
      height: Math.min(height - y, (h + 2) * cell),
    });
  }
  return boxes;
}

/**
 * Every QR code in a picture, without duplicates. jsQR gives one code at most, and several confuse
 * it: this reads each square drawing alone, then the whole picture and nine overlapping quarters for
 * the codes that touch something else. Each code found is painted over. The pixels are changed.
 */
export function decodeAll(pixels: Pixels): string[] {
  const found = new Set<string>();
  const look = ({ left, top, width, height }: Box) => {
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

  const side = Math.max(pixels.width, pixels.height);
  for (const parts of [200, 100]) {
    for (const box of squares(pixels, Math.max(4, Math.round(side / parts)))) look(box);
  }
  look({ left: 0, top: 0, width: pixels.width, height: pixels.height });
  const width = Math.floor(pixels.width / 2);
  const height = Math.floor(pixels.height / 2);
  // Too small to hold several codes.
  if (Math.min(width, height) < 100) return [...found];
  for (const y of [0, 0.5, 1]) {
    for (const x of [0, 0.5, 1]) {
      look({ left: Math.floor(width * x), top: Math.floor(height * y), width, height });
    }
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
