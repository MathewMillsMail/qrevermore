import { type Template, TEMPLATES } from '@qrevermore/qr';

import type { DesignPatch } from './design.ts';

/** The URL fragment that loads a trade template: `#template=restaurant` (the home gallery). */
export const TEMPLATE_PREFIX = '#template=';

/** The template a fragment names, if any. */
export const templateFromHash = (hash: string): Template | undefined =>
  hash.startsWith(TEMPLATE_PREFIX)
    ? TEMPLATES.find(({ id }) => id === hash.slice(TEMPLATE_PREFIX.length))
    : undefined;

/** The design patch a template applies: its look and a frame with its call to action. */
export function templatePatch(template: Template, cta: string): DesignPatch {
  return {
    foreground: template.foreground,
    background: template.background,
    transparent: false,
    gradient: null,
    eyeColor: template.eyeColor,
    eyeInnerColor: template.eyeColor,
    dotStyle: template.dotStyle,
    eyeStyle: template.eyeStyle,
    eyeInnerStyle: template.eyeStyle,
    frame: { text: cta, color: template.eyeColor },
  };
}
