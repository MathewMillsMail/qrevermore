import { helveticaWidth } from './helvetica.ts';
import type { SwissBill } from './payload/swissBill.ts';
import { roundedRect, type Scene, type SceneItem } from './svg.ts';

/**
 * The payment part and receipt of a Swiss QR-bill, as a scene in millimeters. Sizes, positions,
 * fonts and words come from the Swiss Implementation Guidelines 2.4 (chapter 3 and annex C) and
 * the SIX style guide.
 */

/** The languages a QR-bill may be printed in. */
export const SWISS_BILL_LANGUAGES = ['de', 'fr', 'it', 'rm', 'en'] as const;
export type SwissBillLanguage = (typeof SWISS_BILL_LANGUAGES)[number];

/** Mandatory headings (annex C): they must not be changed. */
const WORDS = {
  de: {
    paymentPart: 'Zahlteil',
    receipt: 'Empfangsschein',
    account: 'Konto / Zahlbar an',
    reference: 'Referenz',
    information: 'Zusätzliche Informationen',
    payableBy: 'Zahlbar durch',
    payableByBlank: 'Zahlbar durch (Name/Adresse)',
    currency: 'Währung',
    amount: 'Betrag',
    acceptance: 'Annahmestelle',
    separate: 'Vor der Einzahlung abzutrennen',
  },
  fr: {
    paymentPart: 'Section paiement',
    receipt: 'Récépissé',
    account: 'Compte / Payable à',
    reference: 'Référence',
    information: 'Informations supplémentaires',
    payableBy: 'Payable par',
    payableByBlank: 'Payable par (nom/adresse)',
    currency: 'Monnaie',
    amount: 'Montant',
    acceptance: 'Point de dépôt',
    separate: 'A détacher avant le versement',
  },
  it: {
    paymentPart: 'Sezione pagamento',
    receipt: 'Ricevuta',
    account: 'Conto / Pagabile a',
    reference: 'Riferimento',
    information: 'Informazioni supplementari',
    payableBy: 'Pagabile da',
    payableByBlank: 'Pagabile da (nome/indirizzo)',
    currency: 'Valuta',
    amount: 'Importo',
    acceptance: 'Punto di accettazione',
    separate: 'Da staccare prima del versamento',
  },
  rm: {
    paymentPart: 'Part da pajament',
    receipt: 'Quittanza',
    account: 'Conto / Da pajar a',
    reference: 'Referenza',
    information: 'Infurmaziuns supplementaras',
    payableBy: 'Da pajar da',
    payableByBlank: 'Da pajar da (num/adressa)',
    currency: 'Valuta',
    amount: 'Import',
    acceptance: 'Post da recepziun',
    separate: 'Da distatgar avant che pajar',
  },
  en: {
    paymentPart: 'Payment part',
    receipt: 'Receipt',
    account: 'Account / Payable to',
    reference: 'Reference',
    information: 'Additional information',
    payableBy: 'Payable by',
    payableByBlank: 'Payable by (name/address)',
    currency: 'Currency',
    amount: 'Amount',
    acceptance: 'Acceptance point',
    separate: 'Separate before paying in',
  },
} as const satisfies Record<SwissBillLanguage, Record<string, string>>;

/** `a4`: the part at the bottom of an A4 sheet; `part`: the part alone, to add to an invoice. */
export const SWISS_PART_PAGES = {
  a4: { width: 210, height: 297 },
  part: { width: 210, height: 105 },
} as const;
export type SwissPartPage = keyof typeof SWISS_PART_PAGES;

const BLACK = '#000000';
const WIDTH = 210;
const HEIGHT = 105;
/** The receipt is 62 mm wide, the payment part starts right of it. */
const RECEIPT = 62;
/** Points to millimeters. */
const pt = (points: number) => (points * 25.4) / 72;

type Align = 'start' | 'end';

/** A line of text whose baseline is at `y`. */
const text = (
  x: number,
  y: number,
  points: number,
  value: string,
  bold = false,
  align: Align = 'start',
): SceneItem => ({
  kind: 'text',
  x,
  // Scenes place text by the middle of its capitals.
  y: y - 0.35 * pt(points),
  size: pt(points),
  text: value,
  fill: BLACK,
  align,
  weight: bold ? 700 : 400,
  font: 'helvetica',
});

/** Breaks a text into lines `width` mm wide; a word that is too long is cut. */
export function wrapText(value: string, points: number, width: number): string[] {
  const fits = (s: string) => helveticaWidth(s) * pt(points) <= width;
  const lines: string[] = [];
  let current = '';
  for (let word of value.split(' ')) {
    const joined = current ? `${current} ${word}` : word;
    if (fits(joined)) {
      current = joined;
      continue;
    }
    if (current) lines.push(current);
    while (!fits(word)) {
      let end = word.length - 1;
      while (end > 1 && !fits(word.slice(0, end))) end--;
      lines.push(word.slice(0, end));
      word = word.slice(end);
    }
    current = word;
  }
  if (current) lines.push(current);
  return lines;
}

/** Groups of four from the left: IBANs and creditor references. */
const byFour = (value: string) => value.replace(/(.{4})(?=.)/g, '$1 ');
/** "21 00000 00003 13947 14300 09017": two digits, then groups of five. */
const byFive = (value: string) => value.replace(/(?=(?:.{5})+$)/g, ' ').trim();

export const formatSwissReference = (bill: SwissBill) =>
  bill.referenceType === 'QRR' ? byFive(bill.reference) : byFour(bill.reference);

/** "1949.75" → "1 949.75". */
export const formatSwissAmount = (amount: string) => amount.replace(/\B(?=(\d{3})+\.)/g, ' ');

interface Block {
  heading: string;
  values: string[];
  /** A blank field to fill in by hand, in mm, in place of the values. */
  blank?: { width: number; height: number };
}

function blocksOf(
  bill: SwissBill,
  language: SwissBillLanguage,
  part: 'receipt' | 'payment',
  streets: boolean,
): Block[] {
  const words = WORDS[language];
  const address = (p: SwissBill['creditor']) =>
    [
      p.name,
      streets ? `${p.street} ${p.building}`.trim() : '',
      // The country shows for addresses outside Switzerland, Liechtenstein included.
      `${p.country === 'CH' ? '' : `${p.country} - `}${p.postalCode} ${p.city}`,
    ].filter(Boolean);
  const blocks: Block[] = [
    { heading: words.account, values: [byFour(bill.iban), ...address(bill.creditor)] },
  ];
  if (bill.reference)
    blocks.push({ heading: words.reference, values: [formatSwissReference(bill)] });
  if (bill.message && part === 'payment')
    blocks.push({ heading: words.information, values: [bill.message] });
  blocks.push(
    bill.debtor
      ? { heading: words.payableBy, values: address(bill.debtor) }
      : {
          heading: words.payableByBlank,
          values: [],
          blank: part === 'receipt' ? { width: 52, height: 20 } : { width: 65, height: 25 },
        },
  );
  return blocks;
}

/** Corner marks of a blank field: 3 mm long, 0.75 pt thick. */
function corners(x: number, y: number, width: number, height: number): SceneItem {
  const thick = pt(0.75);
  const d = [x, x + width].flatMap((cx) =>
    [y, y + height].flatMap((cy) => {
      const left = cx === x;
      const top = cy === y;
      return [
        roundedRect(left ? cx : cx - 3, top ? cy : cy - thick, 3, thick, 0),
        roundedRect(left ? cx : cx - thick, top ? cy : cy - 3, thick, 3, 0),
      ];
    }),
  );
  return { kind: 'path', d: d.join(''), fill: BLACK };
}

/** The blocks from the baseline `y`, with values of `size` pt; also says where they end. */
function drawBlocks(
  blocks: Block[],
  x: number,
  y: number,
  width: number,
  size: number,
  leading: number,
): { items: SceneItem[]; bottom: number } {
  const items: SceneItem[] = [];
  const step = pt(leading);
  let at = y;
  let bottom = y;
  for (const { heading, values, blank } of blocks) {
    // Headings are 2 pt smaller than their values.
    items.push(text(x, at, size - 2, heading, true));
    if (blank) {
      items.push(corners(x, at + 2, blank.width, blank.height));
      bottom = at + 2 + blank.height;
      at = bottom + 2 * step;
      continue;
    }
    for (const line of values.flatMap((value) => wrapText(value, size, width))) {
      at += step;
      items.push(text(x, at, size, line));
    }
    bottom = at;
    at += 2 * step;
  }
  return { items, bottom };
}

/**
 * Draws the information section as large as it fits above `limit`: the recommended size first,
 * then without the streets on the receipt, then smaller, as the guidelines allow.
 */
function information(
  bill: SwissBill,
  language: SwissBillLanguage,
  part: 'receipt' | 'payment',
): SceneItem[] {
  const receipt = part === 'receipt';
  const [x, y, width, limit] = receipt
    ? ([5, 15.2, 52, 68] as const)
    : ([RECEIPT + 56, 7.9, 87, 90] as const);
  const tries = receipt
    ? ([
        [8, 9, true],
        [8, 9, false],
        [8, 8.4, false],
      ] as const)
    : ([
        [10, 11, true],
        [9, 10, true],
        [8, 9, true],
      ] as const);
  let drawn: SceneItem[] = [];
  for (const [size, leading, streets] of tries) {
    const { items, bottom } = drawBlocks(
      blocksOf(bill, language, part, streets),
      x,
      y,
      width,
      size,
      leading,
    );
    drawn = items;
    if (bottom <= limit) break;
  }
  return drawn;
}

/** Scissors 5 mm long, cutting to the right, or downwards when `down`, centered on a line. */
function scissors(x: number, y: number, down: boolean): SceneItem {
  const place = (u: number, v: number) => (down ? [x - v, y + u] : [x + u, y + v]);
  const p = (u: number, v: number) =>
    place(u, v)
      .map((c) => c.toFixed(3))
      .join(' ');
  const ring = (cv: number) => {
    const points = (r: number, reverse: boolean) =>
      Array.from({ length: 16 }, (_, i) => {
        const angle = ((reverse ? -i : i) * Math.PI) / 8;
        return p(0.75 + r * Math.cos(angle), cv + r * Math.sin(angle));
      });
    const loop = (list: string[]) => `M${list.join('L')}z`;
    return loop(points(0.75, false)) + loop(points(0.45, true));
  };
  const blade = (s: 1 | -1) =>
    `M${p(1.2, -0.55 * s)}L${p(1.45, -0.8 * s)}L${p(5, 0.75 * s)}L${p(4.3, 0.85 * s)}z`;
  return { kind: 'path', d: ring(-0.95) + ring(0.95) + blade(1) + blade(-1), fill: BLACK };
}

/** The currency and the amount, or a blank field when the payer chooses it. */
function amountSection(bill: SwissBill, language: SwissBillLanguage, receipt: boolean) {
  const words = WORDS[language];
  const left = receipt ? 5 : RECEIPT + 5;
  const y = receipt ? 71.1 : 71.2;
  const [heading, value] = receipt ? [6, 8] : [8, 10];
  const below = y + (receipt ? pt(11) : pt(12));
  const items = [
    text(left, y, heading, words.currency, true),
    text(left, below, value, bill.currency),
  ];
  if (bill.amount) {
    const x = left + 22;
    items.push(
      text(x, y, heading, words.amount, true),
      text(x, below, value, formatSwissAmount(bill.amount)),
    );
  } else if (receipt) {
    // The heading sits left of the field, right after the currency's.
    items.push(
      text(left + 21, y, heading, words.amount, true, 'end'),
      corners(left + 22, y - 1.5, 30, 10),
    );
  } else {
    items.push(
      text(left + 15, y, heading, words.amount, true),
      corners(left + 10.8, y + 1.8, 40, 15),
    );
  }
  return items;
}

/**
 * The receipt and the payment part. `code` is the Swiss QR Code drawn with a margin of
 * `quietZone` modules; it is printed 46 mm wide, margin not included.
 */
export function swissPaymentPart(
  bill: SwissBill,
  code: { scene: Scene; quietZone: number },
  language: SwissBillLanguage,
  page: SwissPartPage,
): Scene {
  const words = WORDS[language];
  const size = SWISS_PART_PAGES[page];
  const top = size.height - HEIGHT;
  const scale = 46 / (code.scene.width - 2 * code.quietZone);
  const margin = code.quietZone * scale;
  const line = pt(0.75);

  const part: SceneItem[] = [
    { kind: 'group', dx: RECEIPT + 5 - margin, dy: 17 - margin, scale, items: code.scene.items },
    text(5, 8.1, 11, words.receipt, true),
    ...information(bill, language, 'receipt'),
    ...amountSection(bill, language, true),
    text(57, 85.1, 6, words.acceptance, true, 'end'),
    text(RECEIPT + 5, 8.1, 11, words.paymentPart, true),
    ...information(bill, language, 'payment'),
    ...amountSection(bill, language, false),
    // Where to cut, between the two parts.
    { kind: 'path', d: roundedRect(RECEIPT - line / 2, 0, line, HEIGHT, 0), fill: BLACK },
    scissors(RECEIPT, 10, true),
  ];
  const items: SceneItem[] = [
    { kind: 'rect', ...size, fill: '#ffffff' },
    { kind: 'group', dx: 0, dy: top, items: part },
  ];
  if (page === 'a4')
    items.push(
      { kind: 'path', d: roundedRect(0, top - line / 2, WIDTH, line, 0), fill: BLACK },
      scissors(5, top, false),
      text(WIDTH - 5, top - 1.5, 7, words.separate, false, 'end'),
    );
  return { ...size, items, crisp: false };
}
