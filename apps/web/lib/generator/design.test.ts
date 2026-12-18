import { describe, expect, it } from 'vitest';

import {
  applyPreset,
  DEFAULT_DESIGN,
  designFor,
  errorCorrectionOf,
  newLogo,
  svgOptionsOf,
  updateDesign,
} from './design.ts';

const LOGO = newLogo('data:image/png;base64,AAAA', 'logo.png');

describe('design', () => {
  it('is fixed by the standard for a Swiss QR-bill, but for the image size', () => {
    const mine = { ...DEFAULT_DESIGN, foreground: '#a21caf', frame: { text: 'Pay', color: null } };
    expect(designFor('url', mine)).toBe(mine);
    const options = svgOptionsOf(designFor('swiss-qr-bill', { ...mine, pngSize: 2048 }));
    expect(options).toMatchObject({
      foreground: '#000000',
      background: '#ffffff',
      emblem: 'swiss-cross',
      logo: null,
      frame: null,
      gradient: null,
    });
    expect(designFor('swiss-qr-bill', { ...mine, pngSize: 2048 }).pngSize).toBe(2048);
  });

  it('starts from the first preset, without a logo', () => {
    expect(DEFAULT_DESIGN).toMatchObject({ preset: 'soft', dotStyle: 'rounded', logo: null });
  });

  it('leaves the preset when a color or a shape changes', () => {
    expect(updateDesign(DEFAULT_DESIGN, { foreground: '#123456' }).preset).toBeNull();
    expect(updateDesign(DEFAULT_DESIGN, { dotStyle: 'dots' }).preset).toBeNull();
  });

  it('keeps the preset for other changes, or the same value', () => {
    expect(updateDesign(DEFAULT_DESIGN, { pngSize: 2048 }).preset).toBe('soft');
    expect(updateDesign(DEFAULT_DESIGN, { foreground: DEFAULT_DESIGN.foreground }).preset).toBe(
      'soft',
    );
  });

  it('clamps the margin and the logo size', () => {
    const design = updateDesign(DEFAULT_DESIGN, { quietZone: 20, logo: { ...LOGO, size: 0.9 } });
    expect(design.quietZone).toBe(8);
    expect(design.logo?.size).toBe(0.3);
  });

  it('applies a preset and turns transparency off', () => {
    const design = applyPreset({ ...DEFAULT_DESIGN, transparent: true, preset: null }, 'ocean');
    expect(design).toMatchObject({
      preset: 'ocean',
      dotStyle: 'dots',
      eyeStyle: 'circle',
      transparent: false,
    });
    expect(applyPreset(DEFAULT_DESIGN, 'nope')).toBe(DEFAULT_DESIGN);
  });

  it('uses error correction H automatically with a logo', () => {
    expect(errorCorrectionOf(DEFAULT_DESIGN)).toBe('M');
    expect(errorCorrectionOf({ ...DEFAULT_DESIGN, logo: LOGO })).toBe('H');
    expect(errorCorrectionOf({ ...DEFAULT_DESIGN, logo: LOGO, errorCorrection: 'Q' })).toBe('Q');
  });

  it('turns the design into engine options', () => {
    expect(svgOptionsOf({ ...DEFAULT_DESIGN, transparent: true, logo: LOGO })).toMatchObject({
      background: null,
      dotStyle: 'rounded',
      logo: { src: LOGO.src, size: 0.22, plate: true },
    });
  });
});
