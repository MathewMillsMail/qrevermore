import { circle, circleReversed, roundedRect, type Scene, type SceneItem } from './svg.ts';

/**
 * Printable kits: a page laid out around a code (Wi-Fi card, table tent, business card, sheets of
 * codes and of stickers). Pages are scenes in millimeters, so the SVG preview and the vector PDF come from the
 * same drawing (`sceneToSvg`, `renderScenePdf`).
 */

export const KITS = ['wifi-card', 'table-tent', 'business-card', 'sheet', 'stickers'] as const;
export type Kit = (typeof KITS)[number];

/** Page sizes in millimeters (width, height). */
export const KIT_PAGES: Record<Kit, { width: number; height: number }> = {
  'wifi-card': { width: 105, height: 148 }, // A6
  'table-tent': { width: 297, height: 210 }, // A4 landscape, folded in two
  'business-card': { width: 85, height: 55 },
  sheet: { width: 210, height: 297 }, // A4
  stickers: { width: 210, height: 297 }, // or US Letter, see STICKER_PAPERS
};

/** Paper of the sticker sheet, in millimeters. */
export const STICKER_PAPERS = {
  a4: { width: 210, height: 297 },
  letter: { width: 215.9, height: 279.4 },
} as const;
export type StickerPaper = keyof typeof STICKER_PAPERS;

/** Widths of a sticker, in millimeters. */
export const STICKER_SIZES = [30, 40, 50] as const;
export type StickerSize = (typeof STICKER_SIZES)[number];

/** How far the color runs past the cut with the bleed on, in millimeters. */
export const STICKER_BLEED = 2;

/** Code widths offered on the sheet, in millimeters. */
export const SHEET_SIZES = [25, 30, 40, 50, 60, 80] as const;
export type SheetSize = (typeof SHEET_SIZES)[number];

/** Millimeters to PDF points. */
export const mmToPt = (mm: number) => (mm * 72) / 25.4;

/** About 0.6 em per character in a bold sans: the size at which a text fits `width`. */
const fit = (text: string, width: number, max: number) =>
  Math.min(max, width / (Math.max(1, [...text].length) * 0.6));

const text = (x: number, y: number, size: number, value: string, fill: string): SceneItem => ({
  kind: 'text',
  x,
  y,
  size,
  text: value,
  fill,
});

/** A filled rectangle (lines and cut marks are thin rectangles). */
const box = (x: number, y: number, w: number, h: number, fill: string): SceneItem => ({
  kind: 'path',
  d: roundedRect(x, y, w, h, 0),
  fill,
});

/** A rounded outline `stroke` thick, drawn inside the box. */
const outline = (w: number, h: number, inset: number, stroke: number, r: number, fill: string) => ({
  kind: 'path' as const,
  d:
    roundedRect(inset, inset, w - 2 * inset, h - 2 * inset, r) +
    roundedRect(
      inset + stroke,
      inset + stroke,
      w - 2 * (inset + stroke),
      h - 2 * (inset + stroke),
      Math.max(0, r - stroke),
      true,
    ),
  fill,
});

/** A dashed line from (x, y), horizontal or vertical. */
function dashes(x: number, y: number, length: number, vertical: boolean, fill: string) {
  const items: SceneItem[] = [];
  for (let at = 0; at < length; at += 4) {
    const dash = Math.min(2, length - at);
    items.push(
      vertical ? box(x - 0.1, y + at, 0.2, dash, fill) : box(x + at, y - 0.1, dash, 0.2, fill),
    );
  }
  return items;
}

/** The code scaled to `width` millimeters with its top-left corner at (x, y). */
function place(code: Scene, x: number, y: number, width: number) {
  const scale = width / code.width;
  const item: SceneItem = { kind: 'group', dx: x, dy: y, scale, items: code.items };
  return { item, height: code.height * scale };
}

const page = (kit: Kit, items: SceneItem[], crisp = false): Scene => ({
  ...KIT_PAGES[kit],
  items: [{ kind: 'rect', ...KIT_PAGES[kit], fill: '#ffffff' }, ...items],
  crisp,
});

const INK = '#111827';
const MUTED = '#4b5563';
const GUIDE = '#9ca3af';

export interface WifiCardText {
  /** "Wi-Fi" */
  title: string;
  /** "Scan to connect" */
  subtitle: string;
  /** Label and value lines under the code: network, password. */
  lines: Array<{ label: string; value: string }>;
}

/** An A6 card for the fridge or the reception desk: title, the code, network and password. */
export function wifiCard(code: Scene, copy: WifiCardText, accent: string): Scene {
  const { width } = KIT_PAGES['wifi-card'];
  const items: SceneItem[] = [
    outline(width, KIT_PAGES['wifi-card'].height, 6, 1, 5, accent),
    text(width / 2, 22, fit(copy.title, 80, 12), copy.title, accent),
    text(width / 2, 32, fit(copy.subtitle, 80, 5), copy.subtitle, MUTED),
  ];
  const codeWidth = Math.min(62, (62 * code.width) / code.height);
  const placed = place(code, (width - codeWidth) / 2, 38, codeWidth);
  items.push(placed.item);
  let y = 38 + placed.height + 8;
  for (const line of copy.lines.filter((l) => l.value.trim())) {
    items.push(text(width / 2, y, fit(line.label, 80, 3.6), line.label, MUTED));
    items.push(text(width / 2, y + 6, fit(line.value, 85, 5.5), line.value, INK));
    y += 14;
  }
  return page('wifi-card', items);
}

export interface TableTentText {
  /** Big line next to the code: "Scan for the menu". */
  headline: string;
  /** Smaller line under it (optional). */
  subline: string;
}

/**
 * An A4 landscape sheet folded in the middle into a tent: the same panel on both halves, the top
 * one upside down so each side reads upright once folded.
 */
export function tableTent(code: Scene, copy: TableTentText, accent: string): Scene {
  const { width, height } = KIT_PAGES['table-tent'];
  const half = height / 2;
  const codeHeight = 76;
  const codeWidth = Math.min(codeHeight * (code.width / code.height), 76);
  const placed = place(code, 24, (half - codeWidth * (code.height / code.width)) / 2, codeWidth);
  const column = { x: 24 + codeWidth + 14, width: width - (24 + codeWidth + 14) - 18 };
  const center = column.x + column.width / 2;
  const panel: SceneItem[] = [
    placed.item,
    text(center, half / 2 - 6, fit(copy.headline, column.width, 14), copy.headline, accent),
  ];
  if (copy.subline.trim())
    panel.push(
      text(center, half / 2 + 10, fit(copy.subline, column.width, 7), copy.subline, MUTED),
    );
  return page('table-tent', [
    box(0, half - 0.6, width, 1.2, accent),
    { kind: 'group', dx: 0, dy: half, items: panel },
    { kind: 'group', dx: width, dy: half, flip: true, items: panel },
    ...dashes(0, half, width, false, '#ffffff'),
  ]);
}

export interface BusinessCardText {
  /** Name, in bold and larger. */
  name: string;
  /** Job title, phone, email, website… (empty lines are skipped). */
  lines: string[];
}

/** A business card (85 × 55 mm): the name and details on the left, the code on the right. */
export function businessCard(code: Scene, copy: BusinessCardText, accent: string): Scene {
  const { width, height } = KIT_PAGES['business-card'];
  const codeWidth = Math.min(34, (40 * code.width) / code.height);
  const codeHeight = (codeWidth * code.height) / code.width;
  const placed = place(code, width - codeWidth - 5, (height - codeHeight) / 2, codeWidth);
  const column = { center: (width - codeWidth - 5) / 2 + 1, width: width - codeWidth - 12 };
  const lines = copy.lines.map((l) => l.trim()).filter(Boolean);
  const nameSize = fit(copy.name, column.width, 4.2);
  const lineSize = Math.min(2.6, ...lines.map((l) => fit(l, column.width, 2.6)));
  const total = nameSize + 3 + lines.length * (lineSize + 1.6);
  let y = (height - total) / 2 + nameSize / 2;
  const items: SceneItem[] = [
    box(0, 0, 2.5, height, accent),
    placed.item,
    text(column.center, y, nameSize, copy.name, accent),
  ];
  y += nameSize / 2 + 3 + lineSize / 2;
  for (const line of lines) {
    items.push(text(column.center, y, lineSize, line, INK));
    y += lineSize + 1.6;
  }
  return page('business-card', items);
}

/** Page margin and gap between codes on the sheet, in millimeters. */
const SHEET_MARGIN = 10;
const SHEET_GAP = 8;

/** How many codes of `size` mm fit on the A4 sheet. */
export function sheetGrid(size: number, code: Scene) {
  const { width, height } = KIT_PAGES.sheet;
  const cellHeight = (size * code.height) / code.width;
  const cols = Math.floor((width - 2 * SHEET_MARGIN + SHEET_GAP) / (size + SHEET_GAP));
  const rows = Math.floor((height - 2 * SHEET_MARGIN + SHEET_GAP) / (cellHeight + SHEET_GAP));
  return { cols, rows, cellHeight };
}

/** An A4 sheet filled with the same code, with dashed cut lines in the gaps. */
export function codeSheet(code: Scene, size: number): Scene {
  if (!SHEET_SIZES.includes(size as SheetSize))
    throw new RangeError(`Sheet codes are ${SHEET_SIZES.join(', ')} mm wide.`);
  const { width, height } = KIT_PAGES.sheet;
  const { cols, rows, cellHeight } = sheetGrid(size, code);
  const gridWidth = cols * size + (cols - 1) * SHEET_GAP;
  const gridHeight = rows * cellHeight + (rows - 1) * SHEET_GAP;
  const x0 = (width - gridWidth) / 2;
  const y0 = (height - gridHeight) / 2;
  const items: SceneItem[] = [];
  for (let c = 0; c <= cols; c++) {
    const x = c === 0 ? x0 - SHEET_GAP / 2 : x0 + c * (size + SHEET_GAP) - SHEET_GAP / 2;
    items.push(...dashes(x, y0 - SHEET_GAP / 2, gridHeight + SHEET_GAP, true, GUIDE));
  }
  for (let r = 0; r <= rows; r++) {
    const y = r === 0 ? y0 - SHEET_GAP / 2 : y0 + r * (cellHeight + SHEET_GAP) - SHEET_GAP / 2;
    items.push(...dashes(x0 - SHEET_GAP / 2, y, gridWidth + SHEET_GAP, false, GUIDE));
  }
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      items.push(
        place(code, x0 + c * (size + SHEET_GAP), y0 + r * (cellHeight + SHEET_GAP), size).item,
      );
    }
  }
  return page('sheet', items, code.crisp);
}

export interface StickerOptions {
  size: StickerSize;
  shape: 'round' | 'square';
  paper: StickerPaper;
  /** The color runs past the cut, so a cut slightly off leaves no white edge. */
  bleed: boolean;
  /** Color at the edge of the sticker: the ring of a round one, the background of a square one. */
  edge: string;
}

/** Blank edge most printers can't print on, in millimeters. */
const STICKER_MARGIN = 8;

/** Places of the stickers on the page: their top-left corners, centered as a whole. */
export function stickerGrid({ size, paper, bleed }: StickerOptions) {
  const { width, height } = STICKER_PAPERS[paper];
  const gap = bleed ? 2 * STICKER_BLEED + 2 : 4;
  const edge = STICKER_MARGIN + (bleed ? STICKER_BLEED : 0);
  const count = (length: number) => Math.floor((length - 2 * edge + gap) / (size + gap));
  const [cols, rows] = [count(width), count(height)];
  const x0 = (width - cols * size - (cols - 1) * gap) / 2;
  const y0 = (height - rows * size - (rows - 1) * gap) / 2;
  return Array.from({ length: cols * rows }, (_, i) => ({
    x: x0 + (i % cols) * (size + gap),
    y: y0 + Math.floor(i / cols) * (size + gap),
  }));
}

/**
 * A page of the same sticker, each with its cut line. Round stickers take a code drawn with a round
 * frame, which fills them; square ones show the whole drawing on their background.
 */
export function stickerSheet(code: Scene, options: StickerOptions): Scene {
  const { size, shape, paper, bleed, edge } = options;
  if (!STICKER_SIZES.includes(size))
    throw new RangeError(`Stickers are ${STICKER_SIZES.join(', ')} mm wide.`);
  const page = STICKER_PAPERS[paper];
  const extra = bleed ? STICKER_BLEED : 0;
  const half = size / 2;
  const line = 0.1;
  const width = size * Math.min(1, code.width / code.height);
  const placed = place(code, (size - width) / 2, 0, width);
  const sticker: SceneItem[] =
    shape === 'round'
      ? [
          { kind: 'path', d: circle(half, half, half + extra), fill: edge },
          placed.item,
          {
            kind: 'path',
            d: circle(half, half, half + line) + circleReversed(half, half, half - line),
            fill: GUIDE,
          },
        ]
      : [
          box(-extra, -extra, size + 2 * extra, size + 2 * extra, edge),
          placed.item,
          outline(size, size, -line, 2 * line, 0, GUIDE),
        ];
  return {
    ...page,
    items: [
      { kind: 'rect', ...page, fill: '#ffffff' },
      ...stickerGrid(options).map(({ x, y }): SceneItem => ({
        kind: 'group',
        dx: x,
        dy: y,
        items: sticker,
      })),
    ],
    crisp: false,
  };
}

/**
 * Print size guidance for a drawing `widthMm` and `modules` wide: the size of one module, how far
 * away it scans (about ten times the width of the code with its quiet zone, `codeModules`, which is
 * less than the drawing's inside a frame) and the PNG pixels that print it sharp at 300 DPI.
 */
export function printGuide(widthMm: number, modules: number, codeModules = modules) {
  const module = widthMm / modules;
  const codeMm = module * Math.min(modules, codeModules);
  return {
    moduleMm: Math.round(module * 100) / 100,
    /** Typical phone camera reach, in meters. */
    distanceM: Math.round((codeMm / 100) * 10) / 10,
    pixels300: Math.ceil((widthMm / 25.4) * 300),
    /** Under 0.4 mm a module blurs on most printers and phones. */
    tooSmall: module < 0.4,
  };
}
