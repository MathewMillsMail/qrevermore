import { Resvg } from '@resvg/resvg-js';
import jsqr, { type QRCode } from 'jsqr';

// jsQR is a CommonJS module: Node gives its exports, bundlers its default export.
const jsQR = ((jsqr as unknown as { default?: typeof jsqr }).default ?? jsqr) as typeof jsqr;

/** An SVG from the engine as a PNG, `width` pixels wide. */
export const svgToPng = (svg: string, width: number): Buffer =>
  new Resvg(svg, { fitTo: { mode: 'width', value: width } }).render().asPng();

/** Largest file read, and longest sides tried: photos are large, codes are not. */
export const MAX_BYTES = 25 * 1024 * 1024;
const SIDES = [1600, 800, 400];

/** The format from the first bytes; the file name can be wrong. */
function mimeOf(data: Uint8Array): string | null {
  const start = Buffer.from(data.subarray(0, 4)).toString('latin1');
  if (start === '\x89PNG') return 'image/png';
  if (start.startsWith('\xff\xd8\xff')) return 'image/jpeg';
  if (start === 'GIF8') return 'image/gif';
  return null;
}

/** A problem to explain to the person, not a bug. */
export class ImageError extends Error {}

/**
 * The text of the QR code in a PNG, JPEG or GIF image, or null when there is none. The SVG
 * renderer also decodes the image: it needs no other library.
 */
export function decodeImage(data: Uint8Array): string | null {
  if (data.length > MAX_BYTES) throw new ImageError('The image is larger than 25 MB.');
  const mime = mimeOf(data);
  if (!mime) throw new ImageError('Not a PNG, JPEG or GIF image. Convert it to PNG first.');
  const href = `data:${mime};base64,${Buffer.from(data).toString('base64')}`;
  const draw = (attributes: string, image: string) =>
    new Resvg(
      `<svg xmlns="http://www.w3.org/2000/svg" ${attributes}><image ${image} href="${href}"/></svg>`,
      {
        background: '#ffffff',
        font: { loadSystemFonts: false },
      },
    );
  const box = draw('width="1" height="1"', '').getBBox();
  if (!box) throw new ImageError('The image is damaged and can’t be opened.');
  const longest = Math.max(box.width, box.height);
  const sizes = [...new Set(SIDES.map((side) => Math.min(side, longest)))];
  for (const size of sizes) {
    const w = Math.max(1, Math.round((box.width * size) / longest));
    const h = Math.max(1, Math.round((box.height * size) / longest));
    const view = `width="${w}" height="${h}"`;
    const { pixels, width, height } = draw(view, `${view} preserveAspectRatio="none"`).render();
    const code: QRCode | null = jsQR(new Uint8ClampedArray(pixels), width, height, {
      inversionAttempts: 'attemptBoth',
    });
    if (code?.data) return code.data;
  }
  return null;
}
