import { mkdir, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import path from 'node:path';

import {
  buildPayload,
  DEFAULT_PRESET,
  encodeMatrix,
  type Preset,
  PRESETS,
  type QrContent,
  renderSvg,
  type SvgOptions,
} from '@qrevermore/qr';

import { decodeImage, svgToPng } from './image.ts';

export const FORMATS = ['png', 'svg'] as const;
export type Format = (typeof FORMATS)[number];

/** A Swiss QR-bill is black on white with the Swiss cross, whatever the preset: banks require it. */
const SWISS_BILL: SvgOptions = {
  foreground: '#000000',
  background: '#ffffff',
  dotStyle: 'square',
  eyeStyle: 'square',
  quietZone: 8,
  emblem: 'swiss-cross',
};

const lookOf = ({ foreground, background, eyeColor, dotStyle, eyeStyle }: Preset): SvgOptions => ({
  foreground,
  background,
  eyeColor,
  dotStyle,
  eyeStyle,
});

/** Draws a code, and reads it back before handing it over. Throws a `QrError` on bad content. */
export function createCode(
  content: QrContent,
  { preset = DEFAULT_PRESET.id, size = 1024 }: { preset?: string; size?: number } = {},
): { svg: string; png: Buffer } {
  const payload = buildPayload(content);
  const look = PRESETS.find((p) => p.id === preset) ?? DEFAULT_PRESET;
  const svg = renderSvg(encodeMatrix(payload), {
    ...(content.type === 'swiss-qr-bill' ? SWISS_BILL : lookOf(look)),
    size,
  });
  const png = svgToPng(svg, size);
  if (decodeImage(png) === null) {
    throw new Error('The code does not read back at this size. Choose a larger one.');
  }
  return { svg, png };
}

/** Writes a new file and returns its full path. Never replaces a file, and says so. */
export async function saveFile(
  file: string,
  format: Format,
  data: string | Buffer,
): Promise<string> {
  const target = path.resolve(file.replace(/^~(?=$|[\\/])/, homedir()));
  if (path.extname(target).toLowerCase() !== `.${format}`) {
    throw new Error(`The file name must end with .${format}.`);
  }
  await mkdir(path.dirname(target), { recursive: true });
  try {
    await writeFile(target, data, { flag: 'wx' });
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'EEXIST') {
      throw new Error(`${target} already exists. Choose another name.`, { cause: error });
    }
    throw error;
  }
  return target;
}
