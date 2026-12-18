import { describe, expect, it } from 'vitest';

import { encodeMatrix } from './encode.ts';
import { isFiller, roundLayout } from './round.ts';
import { drawQr, renderSvg } from './svg.ts';

describe('round frame', () => {
  it('keeps the quiet zone blank, fills around it and stays inside the disc', () => {
    for (const size of [21, 25, 57, 105])
      for (const quiet of [2, 4, 8]) {
        const layout = roundLayout(size, quiet, true);
        const clear = Math.max(4, quiet);
        let count = 0;
        for (let y = -size; y < 2 * size; y++)
          for (let x = -size; x < 2 * size; x++) {
            if (!isFiller(x, y, size, layout)) continue;
            count++;
            const inQuietZone = x >= -clear && y >= -clear && x < size + clear && y < size + clear;
            expect(inQuietZone).toBe(false);
            for (const [cx, cy] of [
              [x, y],
              [x + 1, y],
              [x, y + 1],
              [x + 1, y + 1],
            ] as const)
              expect(Math.hypot(cx - size / 2, cy - size / 2)).toBeLessThan(layout.inner);
          }
        expect(count).toBeGreaterThan(20);
      }
  });

  it('puts the code on whole modules, in the middle', () => {
    for (const texts of [true, false])
      for (const size of [21, 25, 29, 57, 105, 177]) {
        const { width, ring } = roundLayout(size, 4, texts);
        expect(Number.isInteger((width - size) / 2)).toBe(true);
        expect(ring).toBeGreaterThanOrEqual(texts ? 5 : 1.5);
      }
  });

  it('writes the call to action along the bottom and the caption along the top', () => {
    const matrix = encodeMatrix('https://qrevermore.com');
    const frame = { text: 'Menu & more', shape: 'round' as const };
    const svg = renderSvg(matrix, { frame, caption: 'qrevermore.com' });
    expect(svg).toContain('>Menu &amp; more</textPath>');
    expect(svg).toContain('>qrevermore.com</textPath>');
    const arcs = drawQr(matrix, { frame, caption: 'qrevermore.com' }).items.filter(
      (item) => item.kind === 'arc',
    );
    expect(arcs.map((arc) => arc.top)).toEqual([false, true]);
    expect(renderSvg(matrix, { frame: { ...frame, text: '' } })).not.toContain('textPath');
  });

  it('shrinks a long text so it stays on its half of the ring', () => {
    const matrix = encodeMatrix('https://qrevermore.com');
    for (const text of ['A', 'M'.repeat(40)]) {
      const scene = drawQr(matrix, { frame: { text, shape: 'round' }, caption: 'M'.repeat(80) });
      for (const arc of scene.items)
        if (arc.kind === 'arc')
          expect([...arc.text].length * 0.62 * arc.size).toBeLessThan(Math.PI * arc.r);
    }
  });
});
