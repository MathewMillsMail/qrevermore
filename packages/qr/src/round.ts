/** Geometry of the round frame: a disc around the code, in modules. */

/** Blank modules kept around the code inside the disc: the minimum of the standard. */
const CLEAR = 4;

export interface RoundLayout {
  /** Blank modules around the code; the filler starts after them. */
  clear: number;
  /** Radius of the disc the code and the filler sit on. */
  inner: number;
  /** Thickness of the colored ring around it. */
  ring: number;
  /** Width and height of the drawing. */
  width: number;
}

/** The smallest disc that holds a code of `size` modules and its quiet zone, corners included. */
export function roundLayout(size: number, quiet: number, texts: boolean): RoundLayout {
  const clear = Math.max(CLEAR, quiet);
  const inner = (size / 2 + clear) * Math.SQRT2;
  const wanted = 2 * (inner + (texts ? Math.max(5, inner * 0.22) : 1.5));
  // Codes have an odd number of modules: with an odd width too, the code sits on whole modules, so
  // its edges fall on whole pixels in images. Off by half a pixel, small codes stop scanning.
  const width = 2 * Math.ceil((wanted - 1) / 2) + 1;
  return { clear, inner, ring: width / 2 - inner, width };
}

/**
 * Decorative modules between the quiet zone and the ring: whether the one at (x, y), counted from
 * the code's top-left module, is dark. They hold no data. The pattern is fixed, so the same code
 * always looks the same.
 */
export function isFiller(x: number, y: number, size: number, { clear, inner }: RoundLayout) {
  const outside = x < -clear || y < -clear || x >= size + clear || y >= size + clear;
  if (!outside) return false;
  const far = (v: number) => Math.max(Math.abs(v - size / 2), Math.abs(v + 1 - size / 2));
  if (Math.hypot(far(x), far(y)) > inner - 0.5) return false;
  const hash = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return hash - Math.floor(hash) < 0.5;
}
