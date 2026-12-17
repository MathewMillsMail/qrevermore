import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { isPngSize, svgToImage, svgToPng, UnsupportedImageError } from './png.ts';

const drawn: unknown[][] = [];
const filled: unknown[][] = [];
let asked: unknown[] = [];
let blob: Blob | null;
let context: object | null;

class FakeImage {
  src = '';
  decoding = '';
  constructor(
    readonly width: number,
    readonly height: number,
  ) {}
  decode = vi.fn(() => Promise.resolve());
}

beforeEach(() => {
  drawn.length = 0;
  filled.length = 0;
  blob = new Blob(['png'], { type: 'image/png' });
  context = {
    imageSmoothingEnabled: true,
    fillRect: (...args: unknown[]) => filled.push(args),
    drawImage: (...args: unknown[]) => drawn.push(args),
  };
  const canvas = {
    width: 0,
    height: 0,
    getContext: () => context,
    toBlob: (done: (b: Blob | null) => void, ...rest: unknown[]) => {
      asked = rest;
      done(blob);
    },
  };
  vi.stubGlobal('Image', FakeImage);
  vi.stubGlobal('document', { createElement: () => canvas });
  vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:qr');
  vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => undefined);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe('svgToPng', () => {
  it('draws the SVG on a square canvas without smoothing', async () => {
    await expect(svgToPng('<svg/>', 1024)).resolves.toBe(blob);
    expect(asked).toEqual(['image/png', undefined]);
    // Transparent designs stay transparent.
    expect(filled).toEqual([]);
    expect(drawn).toHaveLength(1);
    expect(drawn[0]?.slice(1)).toEqual([0, 0, 1024, 1024]);
    expect(context).toMatchObject({ imageSmoothingEnabled: false });
    expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:qr');
  });

  it.each([0, 127, 4097, 512.5])('refuses the size %d', async (size) => {
    await expect(svgToPng('<svg/>', size)).rejects.toThrow(RangeError);
  });

  it('fails when the canvas gives no PNG', async () => {
    blob = null;
    await expect(svgToPng('<svg/>', 512)).rejects.toThrow('could not be created');
    expect(URL.revokeObjectURL).toHaveBeenCalled();
  });

  it('fails without a 2D context', async () => {
    context = null;
    await expect(svgToPng('<svg/>', 512)).rejects.toThrow('Canvas 2D');
  });
});

describe('svgToImage', () => {
  it('puts a JPEG on white and compresses it lightly', async () => {
    blob = new Blob(['jpeg'], { type: 'image/jpeg' });
    await expect(svgToImage('<svg viewBox="0 0 10 20"/>', 300, 'jpeg')).resolves.toBe(blob);
    expect(filled).toEqual([[0, 0, 300, 600]]);
    expect(context).toMatchObject({ fillStyle: '#ffffff' });
    expect(asked).toEqual(['image/jpeg', 0.95]);
  });

  it('keeps the transparency of a WebP', async () => {
    blob = new Blob(['webp'], { type: 'image/webp' });
    await expect(svgToImage('<svg/>', 128, 'webp')).resolves.toBe(blob);
    expect(filled).toEqual([]);
  });

  it('refuses the PNG some browsers give instead of a WebP', async () => {
    await expect(svgToImage('<svg/>', 512, 'webp')).rejects.toThrow(UnsupportedImageError);
  });

  it('knows the sizes that can be exported', () => {
    expect([128, 1500, 4096].every(isPngSize)).toBe(true);
    expect([127, 4097, 200.5, Number.NaN, '512', null].some(isPngSize)).toBe(false);
  });
});
