import type { QrContentType, QrMatrix, Scene } from '@qrevermore/qr';
import { sceneToSvg } from '@qrevermore/qr';
import { type ArtOptions, drawArt, MAX_ART_STRENGTH } from '@qrevermore/qr/art';

import { LogoFileError, rasterizeLogo } from './logo.ts';
import { type RobustnessEnv, testScene, type Trial, TRIALS } from './robustness.ts';

/** What an art code must pass before it can be saved: a plain reading, then every trial. */
export type ArtTrial = 'normal' | Trial;

/** Payment codes whose standard sets their look and error correction. */
const FIXED: ReadonlySet<QrContentType> = new Set(['swiss-qr-bill', 'sepa']);
export const hasArt = (type: QrContentType) => !FIXED.has(type);

/** Pixels across for the plain reading: a phone's view of the code, then a closer one. */
const READ_AT = [400, 800];
/** How much the one-click fix adds at a time. */
const STEP = 0.1;

/** The readings the code fails: empty when it can be saved. */
export async function failedTrials(
  scene: Scene,
  matrix: QrMatrix,
  payload: string,
  env: RobustnessEnv,
): Promise<ArtTrial[]> {
  const svg = sceneToSvg(scene);
  const failed: ArtTrial[] = [];
  for (const width of READ_AT) {
    if (env.decode(await env.rasterize(svg, width)) !== payload) {
      failed.push('normal');
      break;
    }
  }
  const report = await testScene(scene, matrix.size, payload, env);
  return [...failed, ...TRIALS.filter((trial) => !report[trial])];
}

/** The smallest stronger contrast that passes everything, or null when none does. */
export async function strongerThatReads(
  strength: number,
  matrix: QrMatrix,
  payload: string,
  picture: Pick<ArtOptions, 'src' | 'picture'>,
  env: RobustnessEnv,
): Promise<number | null> {
  for (let step = 1; strength + (step - 1) * STEP < MAX_ART_STRENGTH; step++) {
    const next = Math.min(MAX_ART_STRENGTH, Math.round((strength + step * STEP) * 100) / 100);
    const scene = drawArt(matrix, { ...picture, strength: next });
    if ((await failedTrials(scene, matrix, payload, env)).length === 0) return next;
  }
  return null;
}

/** Side of the square picture kept: sharp in print, and light enough for an SVG. */
const SIDE = 1024;

/**
 * An image file cropped to its central square on white, on the device: as a data URL for the files,
 * and as pixels to choose the dots. Throws LogoFileError when it can't be read.
 */
export async function readPicture(file: Blob): Promise<Pick<ArtOptions, 'src' | 'picture'>> {
  const image = new Image();
  image.src = await rasterizeLogo(file);
  await image.decode();
  const { naturalWidth: width, naturalHeight: height } = image;
  const side = Math.min(width, height);
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = SIDE;
  const context = canvas.getContext('2d', { willReadFrequently: true });
  if (!context) throw new LogoFileError('unreadable');
  context.fillStyle = '#ffffff';
  context.fillRect(0, 0, SIDE, SIDE);
  context.drawImage(image, (width - side) / 2, (height - side) / 2, side, side, 0, 0, SIDE, SIDE);
  return {
    src: canvas.toDataURL('image/jpeg', 0.88),
    picture: { width: SIDE, height: SIDE, data: context.getImageData(0, 0, SIDE, SIDE).data },
  };
}
