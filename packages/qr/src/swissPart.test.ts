import { describe, expect, it } from 'vitest';

import { encodeMatrix } from './encode.ts';
import { helveticaWidth } from './helvetica.ts';
import { buildSwissBill, normalizeSwissBill, type SwissBillContent } from './payload/swissBill.ts';
import { drawQr, type SceneItem } from './svg.ts';
import { swissPaymentPart, type SwissBillLanguage, wrapText } from './swissPart.ts';

const CREDITOR = {
  name: 'Max Muster & Söhne',
  street: 'Musterstrasse',
  building: '123',
  postalCode: '8000',
  city: 'Seldwyla',
  country: 'CH',
};
const FULL: SwissBillContent = {
  iban: 'CH4431999123000889012',
  creditor: CREDITOR,
  amount: '1949.75',
  currency: 'CHF',
  reference: '210000000003139471430009017',
  message: 'Order from 15.10.2020',
  debtor: { ...CREDITOR, name: 'Simon Muster', building: '1', city: 'Vaduz', country: 'LI' },
};
const BLANK: SwissBillContent = {
  iban: 'CH5204835012345671000',
  creditor: CREDITOR,
  currency: 'EUR',
};

type Text = Extract<SceneItem, { kind: 'text' }>;

function render(
  content: SwissBillContent,
  language: SwissBillLanguage = 'en',
  page: 'a4' | 'part' = 'part',
) {
  const matrix = encodeMatrix(buildSwissBill(content));
  const scene = swissPaymentPart(
    normalizeSwissBill(content),
    { scene: drawQr(matrix, { emblem: 'swiss-cross', quietZone: 8 }), quietZone: 8 },
    language,
    page,
  );
  const part = scene.items.find((i) => i.kind === 'group') as Extract<SceneItem, { kind: 'group' }>;
  const code = part.items[0] as Extract<SceneItem, { kind: 'group' }>;
  const texts = part.items.filter((i): i is Text => i.kind === 'text');
  return {
    scene,
    part,
    code,
    matrix,
    receipt: texts.filter((i) => i.x < 62),
    payment: texts.filter((i) => i.x > 62),
  };
}
const words = (items: Text[]) => items.map((i) => i.text);
const points = (item: Text) => Math.round((item.size * 72) / 2.54) / 10;

describe('swissPaymentPart', () => {
  it('prints the code 46 mm wide, 5 mm from the receipt and 17 mm from the top', () => {
    const { code, matrix, scene } = render(FULL);
    expect([scene.width, scene.height]).toEqual([210, 105]);
    const scale = code.scale as number;
    expect(matrix.size * scale).toBeCloseTo(46);
    expect(code.dx + 8 * scale).toBeCloseTo(67);
    expect(code.dy + 8 * scale).toBeCloseTo(17);
  });

  it('prints every value under its heading, in the order of the guidelines', () => {
    const { receipt, payment } = render(FULL);
    const account = ['Account / Payable to', 'CH44 3199 9123 0008 8901 2', 'Max Muster & Söhne'];
    const address = ['Musterstrasse 123', '8000 Seldwyla'];
    const reference = ['Reference', '21 00000 00003 13947 14300 09017'];
    const payer = ['Payable by', 'Simon Muster', 'Musterstrasse 1', 'LI - 8000 Vaduz'];
    const amount = ['Currency', 'CHF', 'Amount', '1 949.75'];
    expect(words(receipt)).toEqual([
      ...['Receipt', ...account, ...address, ...reference, ...payer, ...amount],
      'Acceptance point',
    ]);
    // Additional information only goes on the payment part.
    expect(words(payment)).toEqual([
      ...['Payment part', ...account, ...address, ...reference],
      ...['Additional information', 'Order from 15.10.2020', ...payer, ...amount],
    ]);
  });

  it('uses the recommended font sizes, headings in bold', () => {
    const { receipt, payment } = render(FULL);
    const sizes = (items: Text[]) =>
      Object.fromEntries(items.map((i) => [i.text, [points(i), i.weight]]));
    expect(sizes(receipt)).toMatchObject({
      Receipt: [11, 700],
      Reference: [6, 700],
      'Simon Muster': [8, 400],
      'Acceptance point': [6, 700],
    });
    expect(sizes(payment)).toMatchObject({
      'Payment part': [11, 700],
      Reference: [8, 700],
      'Simon Muster': [10, 400],
      '1 949.75': [10, 400],
    });
  });

  it('leaves blank fields when the amount and the payer are unknown', () => {
    const { receipt, payment, part } = render(BLANK, 'fr');
    for (const items of [receipt, payment]) {
      expect(words(items)).toContain('Payable par (nom/adresse)');
      expect(words(items)).not.toContain('Référence');
      expect(words(items)).toContain('EUR');
    }
    // Four blank fields of four corners, two marks each.
    const marks = part.items.filter((i) => i.kind === 'path' && i.d.split('M').length === 9);
    expect(marks).toHaveLength(4);
  });

  it('keeps the longest bill inside its sections', () => {
    const long = {
      name: 'Wohnbaugenossenschaft '.repeat(3) + 'AG',
      street: 'WWWWWWW '.repeat(8).trim(),
      building: 'W'.repeat(16),
      postalCode: '8'.repeat(16),
      city: 'W'.repeat(35),
      country: 'LI',
    };
    for (const debtor of [long, null]) {
      const { receipt, payment } = render({
        ...FULL,
        creditor: long,
        debtor,
        message: 'WWWW '.repeat(28).trim(),
      });
      const info = (items: Text[], x: number) =>
        items.filter((i) => i.x === x && !['Currency', 'CHF'].includes(i.text));
      const checks = [
        { items: info(receipt, 5), width: 52, limit: 68 },
        { items: info(payment, 118), width: 87, limit: 100 },
      ];
      for (const { items, width, limit } of checks) {
        expect(items.length).toBeGreaterThan(5);
        for (const item of items) {
          expect(item.y, item.text).toBeLessThan(limit);
          expect(points(item)).toBeGreaterThanOrEqual(6);
          const advance = helveticaWidth(item.text, item.weight === 700) * item.size;
          expect(advance, item.text).toBeLessThanOrEqual(width + 0.01);
        }
      }
    }
  });

  it('sits at the bottom of the A4 sheet, with cutting lines', () => {
    const { scene, part } = render(FULL, 'de', 'a4');
    expect([scene.width, scene.height, part.dy]).toEqual([210, 297, 192]);
    const outside = scene.items.filter((i): i is Text => i.kind === 'text');
    expect(words(outside)).toEqual(['Vor der Einzahlung abzutrennen']);
    expect(outside[0]?.y).toBeLessThan(192);
  });
});

it('wraps on spaces and cuts words that are too long', () => {
  expect(wrapText('one two three', 10, 15)).toEqual(['one two', 'three']);
  const cut = wrapText('W'.repeat(40), 10, 52);
  expect(cut.join('')).toBe('W'.repeat(40));
  expect(cut.length).toBeGreaterThan(1);
});
