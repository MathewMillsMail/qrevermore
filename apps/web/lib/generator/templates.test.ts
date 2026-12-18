import { TEMPLATES } from '@qrevermore/qr';
import { describe, expect, it } from 'vitest';

import { DEFAULT_DESIGN, updateDesign } from './design.ts';
import { GALLERY } from './gallery.ts';
import { TEMPLATE_PREFIX, templateFromHash, templatePatch } from './templates.ts';

describe('templates', () => {
  it('finds the template named in a fragment', () => {
    for (const template of TEMPLATES) {
      expect(templateFromHash(`${TEMPLATE_PREFIX}${template.id}`)).toBe(template);
    }
    for (const hash of ['', '#faq', '#template=', '#template=nope', '#d=abc']) {
      expect(templateFromHash(hash), hash).toBeUndefined();
    }
  });

  it('applies its look and its call to action, and keeps the rest', () => {
    const [template] = TEMPLATES;
    if (!template) throw new Error('no template');
    const design = updateDesign(
      { ...DEFAULT_DESIGN, transparent: true, quietZone: 6 },
      templatePatch(template, 'Scan me'),
    );
    expect(design).toMatchObject({
      preset: null,
      transparent: false,
      quietZone: 6,
      foreground: template.foreground,
      eyeInnerColor: template.eyeColor,
      frame: { text: 'Scan me', color: template.eyeColor },
    });
  });

  it('shows six different templates in the home gallery', () => {
    expect(new Set(GALLERY.map(({ id }) => id)).size).toBe(6);
  });
});
