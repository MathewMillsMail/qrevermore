import { encodeMatrix } from '@qrevermore/qr';
import { describe, expect, it } from 'vitest';

import { blobOf, decodeAll, type Pixels } from './decode.ts';

/** A white page with codes drawn at some places, 4 px per module. */
function page(width: number, height: number, codes: [text: string, left: number, top: number][]) {
  const data = new Uint8ClampedArray(width * height * 4).fill(255);
  for (const [text, left, top] of codes) {
    const matrix = encodeMatrix(text);
    const size = matrix.size;
    for (let y = 0; y < size * 4; y++) {
      for (let x = 0; x < size * 4; x++) {
        if (!matrix.modules[Math.floor(y / 4)]?.[Math.floor(x / 4)]) continue;
        const at = ((top + y) * width + left + x) * 4;
        data.fill(0, at, at + 3);
      }
    }
  }
  return { data, width, height } satisfies Pixels;
}

describe('decodeAll', () => {
  it('finds nothing on a page without a code', () => {
    expect(decodeAll(page(600, 400, []))).toEqual([]);
  });

  it('reads one code', () => {
    expect(decodeAll(page(600, 400, [['https://example.com', 300, 150]]))).toEqual([
      'https://example.com',
    ]);
  });

  it('reads several codes, each once', () => {
    const codes = decodeAll(
      page(1200, 800, [
        ['https://example.com/a', 40, 40],
        ['https://example.com/b', 560, 60],
        ['https://example.com/c', 1000, 600],
        ['https://example.com/a', 60, 600],
      ]),
    );
    expect(codes.sort()).toEqual([
      'https://example.com/a',
      'https://example.com/b',
      'https://example.com/c',
    ]);
  });

  it('reads codes side by side, close together', () => {
    const texts = Array.from({ length: 8 }, (_, i) => `https://example.com/code-${i}`);
    const place = (text: string, i: number): [string, number, number] => [
      text,
      40 + (i % 4) * 170,
      40 + Math.floor(i / 4) * 170,
    ];
    expect(decodeAll(page(760, 420, texts.map(place))).sort()).toEqual(texts);
  });
});

it('turns a data address into its bytes', async () => {
  const blob = blobOf('data:image/png;base64,AQID');
  expect(blob.type).toBe('image/png');
  expect([...new Uint8Array(await blob.arrayBuffer())]).toEqual([1, 2, 3]);
});
