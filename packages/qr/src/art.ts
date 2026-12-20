import type { QrMatrix } from './encode.ts';
import { n, roundedRect, type Scene, type SceneItem } from './svg.ts';

/**
 * Art mode: a picture behind the code, with a dot on each module the picture gets wrong. Readers
 * look at how dark a module is on average, so a dot only needs to be large enough to bring that
 * average to the right side: where the picture is already dark or light as needed, it shows almost
 * untouched. The patterns readers measure the grid with are drawn in full, in black and white.
 */

type Rgb = [number, number, number];

/** RGBA pixels, 4 bytes per pixel, rows from the top. */
export interface Picture {
  width: number;
  height: number;
  data: Uint8ClampedArray;
}

export const MIN_ART_STRENGTH = 0;
export const MAX_ART_STRENGTH = 1;
export const DEFAULT_ART_STRENGTH = 0.4;

const QUIET = 4;
const DARK = '#111111';
const LIGHT = '#ffffff';

/** Perceived brightness, 0 to 255, as readers turn colors into grays. */
export const brightness = ([r, g, b]: Rgb): number => 0.2126 * r + 0.7152 * g + 0.0722 * b;

/** Average color of each module of a square picture laid over the code, row by row. */
export function sampleModules(picture: Picture, size: number): Rgb[][] {
  const { width, height, data } = picture;
  return Array.from({ length: size }, (_, y) =>
    Array.from({ length: size }, (_, x): Rgb => {
      const sum: Rgb = [0, 0, 0];
      let count = 0;
      const right = Math.max(
        Math.floor((x * width) / size) + 1,
        Math.floor(((x + 1) * width) / size),
      );
      const bottom = Math.max(
        Math.floor((y * height) / size) + 1,
        Math.floor(((y + 1) * height) / size),
      );
      for (let py = Math.floor((y * height) / size); py < bottom; py++) {
        for (let px = Math.floor((x * width) / size); px < right; px++) {
          const at = (py * width + px) * 4;
          for (let c = 0; c < 3; c++) sum[c as 0 | 1 | 2] += data[at + c] ?? 0;
          count++;
        }
      }
      return sum.map((value) => value / count) as Rgb;
    }),
  );
}

/** The color, moved toward black or white until its brightness is `target` or beyond it. */
export function tone(color: Rgb, dark: boolean, target: number): Rgb {
  const now = brightness(color);
  if (dark) {
    if (now <= target) return color;
    return color.map((c) => (c * target) / now) as Rgb;
  }
  if (now >= target) return color;
  const mix = (target - now) / (255 - now);
  return color.map((c) => c + (255 - c) * mix) as Rgb;
}

export interface ArtDot {
  /** Side of the dot, in modules: 0 when the picture is already right, 1 to cover the module. */
  side: number;
  color: Rgb;
}

/**
 * The dot a module needs over a picture whose average color there is `under`. `strength` goes from
 * 0 (the picture first) to 1 (the code first).
 */
export function dotFor(under: Rgb, dark: boolean, strength: number): ArtDot {
  // How far from mid-gray the module must be on average, and the dot itself.
  const gap = 28 + 72 * strength;
  const target = dark ? 128 - gap : 128 + gap;
  const color = tone(under, dark, dark ? 58 - 34 * strength : 206 + 40 * strength);
  const before = brightness(under);
  // Readers also sample the very center: always a small dot there, unless the margin is wide.
  const wide = dark ? before <= target - 25 : before >= target + 25;
  if (wide) return { side: 0, color };
  const after = brightness(color);
  const area = after === before ? 0 : (target - before) / (after - before);
  const side = Math.sqrt(Math.min(1, Math.max(0, area)));
  return { side: Math.min(1, Math.max(0.36 + 0.14 * strength, side)), color };
}

/** Format and version information: short, and read before anything else. */
export function isInfoModule(size: number, version: number, x: number, y: number): boolean {
  const near = (a: number, b: number) => a === 8 && (b < 9 || b >= size - 8);
  if (near(x, y) || near(y, x)) return true;
  if (version < 7) return false;
  const block = (a: number, b: number) => a < 6 && b >= size - 11 && b < size - 8;
  return block(x, y) || block(y, x);
}

const hex = (color: Rgb) =>
  // Rounded to 64 levels per channel: the eye sees no difference, and dots of the same color share
  // one path.
  `#${color.map((c) => (Math.min(63, Math.round(c / 4)) * 4 + 3).toString(16).padStart(2, '0')).join('')}`;

export interface ArtOptions {
  /** The picture as a square PNG or JPEG data URL, laid over the code. */
  src: string;
  /** The same picture as pixels, to choose the dots. */
  picture: Picture;
  /** 0 (the picture first) to 1 (the code first). */
  strength?: number;
}

const DATA_URL = /^data:image\/(?:png|jpeg);base64,[A-Za-z0-9+/]+={0,2}$/;

/** The code over the picture, as a scene: SVG, PDF and images are all written from it. */
export function drawArt(matrix: QrMatrix, { src, picture, strength }: ArtOptions): Scene {
  if (!DATA_URL.test(src)) throw new TypeError('The picture must be a PNG or JPEG data URL.');
  const force = Math.min(
    MAX_ART_STRENGTH,
    Math.max(MIN_ART_STRENGTH, strength ?? DEFAULT_ART_STRENGTH),
  );
  const { size, version, modules, pattern } = matrix;
  const total = size + QUIET * 2;
  const colors = sampleModules(picture, size);
  const paths = new Map<string, string>();
  const add = (fill: string, d: string) => paths.set(fill, (paths.get(fill) ?? '') + d);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // The eyes and their white border are drawn apart.
      if ((x < 8 && y < 8) || (x >= size - 8 && y < 8) || (x < 8 && y >= size - 8)) continue;
      const dark = Boolean(modules[y]?.[x]);
      if (pattern[y]?.[x]) {
        add(dark ? DARK : LIGHT, `M${x + QUIET} ${y + QUIET}h1v1h-1z`);
        continue;
      }
      const info = isInfoModule(size, version, x, y);
      const dot = dotFor(colors[y]?.[x] ?? [255, 255, 255], dark, info ? 1 : force);
      if (!dot.side) continue;
      const at = (1 - dot.side) / 2;
      // Small dots are round; they turn into squares as they fill their module.
      const radius = dot.side >= 1 ? 0 : (dot.side / 2) * Math.min(1, (1 - dot.side) * 2);
      add(
        hex(dot.color),
        roundedRect(x + QUIET + at, y + QUIET + at, dot.side, dot.side, Number(n(radius))),
      );
    }
  }

  let borders = '';
  let eyes = '';
  for (const [x, y] of [
    [0, 0],
    [size - 7, 0],
    [0, size - 7],
  ] as const) {
    borders += `M${QUIET + (x ? x - 1 : 0)} ${QUIET + (y ? y - 1 : 0)}h8v8h-8z`;
    eyes +=
      roundedRect(QUIET + x, QUIET + y, 7, 7, 0) +
      roundedRect(QUIET + x + 1, QUIET + y + 1, 5, 5, 0, true);
    eyes += roundedRect(QUIET + x + 2, QUIET + y + 2, 3, 3, 0);
  }

  const items: SceneItem[] = [
    { kind: 'rect', width: total, height: total, fill: LIGHT },
    { kind: 'image', x: QUIET, y: QUIET, width: size, height: size, src },
    ...[...paths].map(([fill, d]): SceneItem => ({ kind: 'path', fill, d })),
    { kind: 'path', fill: LIGHT, d: borders },
    { kind: 'path', fill: DARK, d: eyes },
  ];
  return { width: total, height: total, items, crisp: false, code: { x: QUIET, y: QUIET, size } };
}
