import { type QrContentType, type QrMatrix, type Scene, drawQr } from '@qrevermore/qr';
import {
  businessCard,
  codeSheet,
  type Kit,
  type SheetSize,
  type StickerPaper,
  type StickerSize,
  stickerSheet,
  tableTent,
  wifiCard,
} from '@qrevermore/qr/kits';

import { type Design, svgOptionsOf } from './design.ts';
import type { GeneratorState } from './state.ts';

/** The kits that make sense for a content type: the Wi-Fi card and business card need theirs. */
export function kitsFor(type: QrContentType): Kit[] {
  return [
    ...(type === 'wifi' ? (['wifi-card'] as const) : []),
    ...(type === 'vcard' ? (['business-card'] as const) : []),
    'table-tent',
    'sheet',
    'stickers',
  ];
}

export interface KitSettings {
  kit: Kit;
  /** Table tent: big line next to the code, and the small one under it. */
  headline: string;
  subline: string;
  /** Wi-Fi card: print the password under the code. */
  showPassword: boolean;
  /** Sheet: width of each code in millimeters. */
  sheetSize: SheetSize;
  /** Sticker sheet: width of each sticker in millimeters, its shape, the paper and the bleed. */
  stickerSize: StickerSize;
  stickerShape: 'round' | 'square';
  paper: StickerPaper;
  bleed: boolean;
}

/** Fixed words of the kits, translated by the caller. */
export interface KitWords {
  wifiTitle: string;
  wifiSubtitle: string;
  network: string;
  password: string;
}

/** The kit's main color: the frame's, or the eyes'. */
export const accentOf = (design: Design) => design.frame?.color ?? design.eyeColor;

/** Width of the code on the printed kit, in millimeters (for the print guidance). */
export function kitCodeWidth(scene: Scene, settings: KitSettings): number {
  switch (settings.kit) {
    case 'sheet':
      return settings.sheetSize;
    case 'stickers':
      return settings.stickerSize * Math.min(1, scene.width / scene.height);
    case 'wifi-card':
      return Math.min(62, (62 * scene.width) / scene.height);
    case 'table-tent':
      return Math.min(76, (76 * scene.width) / scene.height);
    case 'business-card':
      return Math.min(34, (40 * scene.width) / scene.height);
  }
}

/** The printable page for the current code, design and form. */
export function kitScene(
  state: GeneratorState,
  matrix: QrMatrix,
  caption: string,
  settings: KitSettings,
  words: KitWords,
): { page: Scene; code: Scene } {
  const { design } = state;
  const round = settings.kit === 'stickers' && settings.stickerShape === 'round';
  // A round sticker is the round frame, with the design's call to action when it has one.
  const shown: Design = round
    ? { ...design, frame: { text: '', color: null, ...design.frame, shape: 'round' } }
    : design;
  const code = drawQr(matrix, svgOptionsOf(shown, caption));
  const accent = accentOf(state.design);
  switch (settings.kit) {
    case 'wifi-card':
      return {
        code,
        page: wifiCard(
          code,
          {
            title: words.wifiTitle,
            subtitle: words.wifiSubtitle,
            lines: [
              { label: words.network, value: state.wifi.ssid },
              ...(settings.showPassword && state.wifi.security !== 'nopass'
                ? [{ label: words.password, value: state.wifi.password }]
                : []),
            ],
          },
          accent,
        ),
      };
    case 'business-card': {
      const v = state.vcard;
      const name = [v.firstName, v.lastName]
        .map((s) => s.trim())
        .filter(Boolean)
        .join(' ');
      return {
        code,
        page: businessCard(
          code,
          {
            name: name || v.organization,
            lines: [
              v.title,
              name ? v.organization : '',
              v.mobile,
              v.workPhone,
              v.email,
              v.website.replace(/^https?:\/\//i, ''),
            ],
          },
          accent,
        ),
      };
    }
    case 'table-tent':
      return {
        code,
        page: tableTent(code, { headline: settings.headline, subline: settings.subline }, accent),
      };
    case 'sheet':
      return { code, page: codeSheet(code, settings.sheetSize) };
    case 'stickers': {
      const ring = design.frame?.color ?? design.foreground;
      const background = design.transparent ? '#ffffff' : design.background;
      const framed = design.frame !== null && design.frame.shape !== 'round';
      return {
        code,
        page: stickerSheet(code, {
          size: settings.stickerSize,
          shape: settings.stickerShape,
          paper: settings.paper,
          bleed: settings.bleed,
          edge: round || framed ? ring : background,
        }),
      };
    }
  }
}
