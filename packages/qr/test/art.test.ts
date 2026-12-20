import { Resvg } from '@resvg/resvg-js';
import jsQR from 'jsqr';
import { describe, expect, it } from 'vitest';

import {
  type ArtDot,
  brightness,
  dotFor,
  drawArt,
  isInfoModule,
  type Picture,
  sampleModules,
  tone,
} from '../src/art.ts';
import { encodeMatrix, sceneToSvg } from '../src/index.ts';

const PAYLOAD = 'https://qrevermore.com/menu';
const matrix = encodeMatrix(PAYLOAD, { errorCorrection: 'H' });

/** A picture drawn from a formula, and the same one as a data URL. */
function pictureOf(svg: string, side = 320) {
  const image = new Resvg(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${svg}</svg>`,
    { fitTo: { mode: 'width', value: side } },
  ).render();
  const picture: Picture = {
    width: image.width,
    height: image.height,
    data: new Uint8ClampedArray(image.pixels),
  };
  return { picture, src: `data:image/png;base64,${image.asPng().toString('base64')}` };
}

const PICTURES = {
  white: '<rect width="100" height="100" fill="#fff"/>',
  black: '<rect width="100" height="100" fill="#000"/>',
  gray: '<rect width="100" height="100" fill="#808080"/>',
  red: '<rect width="100" height="100" fill="#e11d48"/>',
  stripes: Array.from(
    { length: 20 },
    (_, i) => `<rect x="${i * 5}" width="5" height="100" fill="${i % 2 ? '#0b1f4d' : '#fde68a'}"/>`,
  ).join(''),
  scene:
    '<rect width="100" height="100" fill="#38bdf8"/><circle cx="50" cy="50" r="32" fill="#facc15"/><rect y="75" width="100" height="25" fill="#14532d"/>',
};

const read = (svg: string, width: number) => {
  const image = new Resvg(svg, {
    fitTo: { mode: 'width', value: width },
    background: '#ffffff',
  }).render();
  return jsQR(new Uint8ClampedArray(image.pixels), image.width, image.height)?.data;
};

/** Average brightness of a module once its dot is over the picture. */
const average = (under: [number, number, number], dot: ArtDot) =>
  brightness(under) * (1 - dot.side ** 2) + brightness(dot.color) * dot.side ** 2;

describe('sampleModules', () => {
  it('averages the picture under each module', () => {
    const data = new Uint8ClampedArray(4 * 4 * 4).fill(255);
    // The left half is black, except one white pixel.
    for (let y = 0; y < 4; y++)
      for (let x = 0; x < 2; x++) data.fill(0, (y * 4 + x) * 4, (y * 4 + x) * 4 + 3);
    data.fill(255, 0, 3);
    const colors = sampleModules({ width: 4, height: 4, data }, 2);
    expect(colors[0]?.[0]).toEqual([63.75, 63.75, 63.75]);
    expect(colors[0]?.[1]).toEqual([255, 255, 255]);
    expect(colors[1]?.[0]).toEqual([0, 0, 0]);
  });

  it('works with fewer pixels than modules', () => {
    const colors = sampleModules(
      { width: 1, height: 1, data: new Uint8ClampedArray([10, 20, 30, 255]) },
      21,
    );
    expect(colors.flat().every((c) => c.join() === '10,20,30')).toBe(true);
  });
});

describe('tone', () => {
  it('reaches the brightness asked for and keeps the hue', () => {
    const red: [number, number, number] = [225, 29, 72];
    const darker = tone(red, true, 40);
    expect(brightness(darker)).toBeCloseTo(40);
    expect(darker[0]).toBeGreaterThan(darker[2]);
    const lighter = tone(red, false, 220);
    expect(brightness(lighter)).toBeCloseTo(220);
    expect(lighter[0]).toBeGreaterThan(lighter[1]);
  });

  it('leaves a color already past it alone', () => {
    expect(tone([5, 5, 5], true, 40)).toEqual([5, 5, 5]);
    expect(tone([250, 250, 250], false, 220)).toEqual([250, 250, 250]);
  });
});

describe('dotFor', () => {
  const grays = [0, 32, 64, 96, 128, 160, 192, 224, 255];
  it.each([0, 0.25, 0.5, 0.75, 1])('puts every module on its side at strength %s', (strength) => {
    for (const g of grays) {
      const under: [number, number, number] = [g, g, g];
      const gap = 28 + 72 * strength;
      expect(average(under, dotFor(under, true, strength))).toBeLessThanOrEqual(128 - gap + 0.5);
      expect(average(under, dotFor(under, false, strength))).toBeGreaterThanOrEqual(
        128 + gap - 0.5,
      );
    }
  });

  it('draws nothing where the picture is already right', () => {
    expect(dotFor([0, 0, 0], true, 0.5).side).toBe(0);
    expect(dotFor([255, 255, 255], false, 0.5).side).toBe(0);
  });

  it('draws bigger dots with more strength', () => {
    const sides = [0, 0.25, 0.5, 0.75, 1].map((s) => dotFor([128, 128, 128], true, s).side);
    expect(sides).toEqual([...sides].sort((a, b) => a - b));
    expect(new Set(sides).size).toBe(sides.length);
  });
});

it('finds the format and version information', () => {
  const count = (size: number, version: number) => {
    let n = 0;
    for (let y = 0; y < size; y++)
      for (let x = 0; x < size; x++) if (isInfoModule(size, version, x, y)) n++;
    return n;
  };
  // Two copies of 15 bits, the dark module and the two timing modules of row and column 8; then two
  // blocks of 18 from version 7.
  expect(count(21, 1)).toBe(33);
  expect(count(45, 7)).toBe(33 + 36);
});

describe('drawArt', () => {
  it('keeps the eyes, the timing and the alignment patterns in plain black and white', () => {
    const svg = sceneToSvg(drawArt(matrix, pictureOf(PICTURES.scene)));
    const width = (matrix.size + 8) * 10;
    const pixels = new Resvg(svg, { fitTo: { mode: 'width', value: width } }).render().pixels;
    const { size } = matrix;
    const eye = (x: number, y: number) =>
      (x < 8 && y < 8) || (x >= size - 8 && y < 8) || (x < 8 && y >= size - 8);
    let checked = 0;
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if (!eye(x, y) && !matrix.pattern[y]?.[x]) continue;
        const at = (((y + 4) * 10 + 5) * width + (x + 4) * 10 + 5) * 4;
        expect([...pixels.subarray(at, at + 3)]).toEqual(
          matrix.modules[y]?.[x] ? [17, 17, 17] : [255, 255, 255],
        );
        checked++;
      }
    }
    expect(checked).toBeGreaterThan(200);
  });

  it.each(Object.entries(PICTURES))('reads back over a %s picture', (_name, svg) => {
    const picture = pictureOf(svg);
    for (const strength of [undefined, 1]) {
      const art = sceneToSvg(drawArt(matrix, { ...picture, ...(strength && { strength }) }));
      expect(read(art, 300)).toBe(PAYLOAD);
      expect(read(art, 900)).toBe(PAYLOAD);
    }
  });

  it('refuses anything but a PNG or JPEG data URL', () => {
    const { picture } = pictureOf(PICTURES.white);
    for (const src of ['https://example.com/a.png', 'data:image/svg+xml;base64,AAAA', 'x"/><a'])
      expect(() => drawArt(matrix, { src, picture })).toThrow(TypeError);
  });
});
