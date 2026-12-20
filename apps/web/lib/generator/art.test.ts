import { encodeMatrix } from '@qrevermore/qr';
import { drawArt } from '@qrevermore/qr/art';
import { Resvg } from '@resvg/resvg-js';
import jsQR from 'jsqr';
import { describe, expect, it } from 'vitest';

import { failedTrials, hasArt, strongerThatReads } from './art.ts';
import type { RobustnessEnv } from './robustness.ts';

const env: RobustnessEnv = {
  async rasterize(svg, width) {
    const image = new Resvg(svg, {
      fitTo: { mode: 'width', value: width },
      background: '#ffffff',
    }).render();
    return { width: image.width, height: image.height, data: new Uint8ClampedArray(image.pixels) };
  },
  decode: (r) => jsQR(r.data, r.width, r.height)?.data ?? null,
};

const PAYLOAD = 'https://qrevermore.com/menu';
const matrix = encodeMatrix(PAYLOAD, { errorCorrection: 'H' });
const image = new Resvg(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><rect width="10" height="10" fill="#64748b"/><circle cx="5" cy="5" r="3" fill="#f59e0b"/></svg>',
  { fitTo: { mode: 'width', value: 200 } },
).render();
const picture = {
  src: `data:image/png;base64,${image.asPng().toString('base64')}`,
  picture: { width: image.width, height: image.height, data: new Uint8ClampedArray(image.pixels) },
};

describe('failedTrials', () => {
  it('is empty for a code that reads everywhere', async () => {
    expect(await failedTrials(drawArt(matrix, picture), matrix, PAYLOAD, env)).toEqual([]);
  });

  it('names every reading that fails', async () => {
    const blind = { ...env, decode: () => null };
    expect(await failedTrials(drawArt(matrix, picture), matrix, PAYLOAD, blind)).toEqual([
      'normal',
      'small',
      'blur',
      'dim',
      'damage',
    ]);
  });

  it('fails a code that reads as something else', async () => {
    expect(await failedTrials(drawArt(matrix, picture), matrix, 'other', env)).toContain('normal');
  });
});

describe('strongerThatReads', () => {
  it('gives the first stronger contrast that passes', async () => {
    expect(await strongerThatReads(0, matrix, PAYLOAD, picture, env)).toBeLessThanOrEqual(0.5);
    expect(await strongerThatReads(0.95, matrix, PAYLOAD, picture, env)).toBe(1);
  });

  it('gives null when nothing passes, or nothing is left to try', async () => {
    const blind = { ...env, decode: () => null };
    expect(await strongerThatReads(0.8, matrix, PAYLOAD, picture, blind)).toBeNull();
    expect(await strongerThatReads(1, matrix, PAYLOAD, picture, env)).toBeNull();
  });
});

it('is not offered for payment codes with a fixed look', () => {
  expect(hasArt('url')).toBe(true);
  expect(hasArt('sepa')).toBe(false);
  expect(hasArt('swiss-qr-bill')).toBe(false);
});
