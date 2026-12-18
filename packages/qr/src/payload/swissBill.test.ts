import { describe, expect, it } from 'vitest';

import { isQrError } from '../errors.ts';
import {
  buildSwissBill,
  isQrIban,
  normalizeQrReference,
  normalizeSwissBill,
  type SwissBillContent,
} from './swissBill.ts';

const address = (
  name: string,
  street: string,
  building: string,
  postalCode: string,
  city: string,
  country = 'CH',
) => ({ name, street, building, postalCode, city, country });

const MUSTER = address(
  'Max Muster & Söhne (sample company)',
  'Musterstrasse',
  '123',
  '8000',
  'Seldwyla',
);
const SIMON = address('Simon Muster', 'Musterstrasse', '1', '8000', 'Seldwyla');
const SARAH = address('Sarah Beispiel', 'Musterstrasse', '1', '8000', 'Seldwyla');

/**
 * The six examples of annex A (guidelines 2.4), up to the trailer: what follows it, billing
 * information and alternative procedures, is not offered by the tool. The reference printed in
 * example 4, RF72…, fails its own modulo 97 check; its right check digits are 24.
 */
const EXAMPLES: Array<[string, SwissBillContent, string[]]> = [
  [
    '1: QR-IBAN, QR reference and message',
    {
      iban: 'CH64 3196 1000 0044 2155 7',
      creditor: MUSTER,
      amount: '50.00',
      currency: 'CHF',
      debtor: SIMON,
      reference: '00 00082 07791 22585 74212 86694',
      message: 'Payment of travel',
    },
    [
      ...['SPC', '0200', '1', 'CH6431961000004421557'],
      ...['S', 'Max Muster & Söhne (sample company)', 'Musterstrasse', '123', '8000', 'Seldwyla'],
      ...['CH', '', '', '', '', '', '', '', '50.00', 'CHF'],
      ...['S', 'Simon Muster', 'Musterstrasse', '1', '8000', 'Seldwyla', 'CH'],
      ...['QRR', '000008207791225857421286694', 'Payment of travel', 'EPD'],
    ],
  ],
  [
    '2: larger amount',
    {
      iban: 'CH4431999123000889012',
      creditor: MUSTER,
      amount: "1'949.75",
      currency: 'CHF',
      debtor: SIMON,
      reference: '210000000003139471430009017',
      message: 'Order from 15.10.2020',
    },
    [
      ...['SPC', '0200', '1', 'CH4431999123000889012'],
      ...['S', 'Max Muster & Söhne (sample company)', 'Musterstrasse', '123', '8000', 'Seldwyla'],
      ...['CH', '', '', '', '', '', '', '', '1949.75', 'CHF'],
      ...['S', 'Simon Muster', 'Musterstrasse', '1', '8000', 'Seldwyla', 'CH'],
      ...['QRR', '210000000003139471430009017', 'Order from 15.10.2020', 'EPD'],
    ],
  ],
  [
    '3: donation, without amount, debtor or reference',
    {
      iban: 'CH5204835012345671000',
      creditor: address('Muster Stiftung (sample foundation)', 'P.O. box', '', '3001', 'Bern'),
      currency: 'CHF',
    },
    [
      ...['SPC', '0200', '1', 'CH5204835012345671000'],
      ...['S', 'Muster Stiftung (sample foundation)', 'P.O. box', '', '3001', 'Bern', 'CH'],
      ...['', '', '', '', '', '', '', '', 'CHF', '', '', '', '', '', '', ''],
      ...['NON', '', '', 'EPD'],
    ],
  ],
  [
    '4: creditor reference',
    {
      iban: 'CH5800791123000889012',
      creditor: address(
        'Muster Krankenkasse (sample health insurer)',
        'Musterstrasse',
        '12',
        '8000',
        'Seldwyla',
      ),
      amount: '211',
      currency: 'CHF',
      debtor: SARAH,
      reference: 'RF24 0191 2301 0040 5JSH 0438',
    },
    [
      ...['SPC', '0200', '1', 'CH5800791123000889012'],
      ...['S', 'Muster Krankenkasse (sample health insurer)', 'Musterstrasse', '12', '8000'],
      ...['Seldwyla', 'CH', '', '', '', '', '', '', '', '211.00', 'CHF'],
      ...['S', 'Sarah Beispiel', 'Musterstrasse', '1', '8000', 'Seldwyla', 'CH'],
      ...['SCOR', 'RF240191230100405JSH0438', '', 'EPD'],
    ],
  ],
  [
    '5: creditor in Liechtenstein',
    {
      iban: 'CH5800791123000889012',
      creditor: { ...MUSTER, postalCode: 'FL-9490', city: 'Vaduz', country: 'li' },
      amount: '199,95',
      currency: 'CHF',
      debtor: SARAH,
      reference: 'RF18539007547034',
    },
    [
      ...['SPC', '0200', '1', 'CH5800791123000889012'],
      ...['S', 'Max Muster & Söhne (sample company)', 'Musterstrasse', '123', '9490', 'Vaduz'],
      ...['LI', '', '', '', '', '', '', '', '199.95', 'CHF'],
      ...['S', 'Sarah Beispiel', 'Musterstrasse', '1', '8000', 'Seldwyla', 'CH'],
      ...['SCOR', 'RF18539007547034', '', 'EPD'],
    ],
  ],
  [
    '6: debtor in Germany',
    {
      iban: 'CH5800791123000889012',
      creditor: MUSTER,
      amount: '199.95',
      currency: 'CHF',
      debtor: { ...SARAH, postalCode: '78462', city: 'Konstanz', country: 'DE' },
      reference: 'RF18539007547034',
    },
    [
      ...['SPC', '0200', '1', 'CH5800791123000889012'],
      ...['S', 'Max Muster & Söhne (sample company)', 'Musterstrasse', '123', '8000', 'Seldwyla'],
      ...['CH', '', '', '', '', '', '', '', '199.95', 'CHF'],
      ...['S', 'Sarah Beispiel', 'Musterstrasse', '1', '78462', 'Konstanz', 'DE'],
      ...['SCOR', 'RF18539007547034', '', 'EPD'],
    ],
  ],
];

const VALID: SwissBillContent = {
  iban: 'CH5800791123000889012',
  creditor: MUSTER,
  currency: 'CHF',
};
const QR_IBAN = 'CH4431999123000889012';
const QR_REFERENCE = '210000000003139471430009017';

const failure = (content: Partial<SwissBillContent>) => {
  try {
    buildSwissBill({ ...VALID, ...content });
  } catch (error) {
    if (isQrError(error)) return [error.code, error.field];
    throw error;
  }
  return null;
};

describe('buildSwissBill', () => {
  it.each(EXAMPLES)('writes official example %s', (_, content, lines) => {
    expect(lines).toHaveLength(31);
    expect(buildSwissBill(content).split('\n')).toEqual(lines);
  });

  it('only takes Swiss and Liechtenstein IBANs', () => {
    expect(failure({ iban: 'CH5800791123000889013' })).toEqual(['INVALID_IBAN', 'iban']);
    expect(failure({ iban: 'DE89370400440532013000' })).toEqual(['NOT_SWISS_IBAN', 'iban']);
    expect(failure({ iban: 'LI21 0881 0000 2324 013A A' })).toBeNull();
  });

  it('refuses a creditor reference whose check digits are wrong', () => {
    expect(failure({ reference: 'RF720191230100405JSH0438' })).toEqual([
      'INVALID_RF_REFERENCE',
      'reference',
    ]);
  });

  it('ties the QR reference to the QR-IBAN, in francs', () => {
    expect(failure({ iban: QR_IBAN })).toEqual(['INVALID_QR_REFERENCE', 'reference']);
    expect(failure({ iban: QR_IBAN, reference: 'RF18539007547034' })).toEqual([
      'INVALID_QR_REFERENCE',
      'reference',
    ]);
    expect(failure({ reference: QR_REFERENCE })).toEqual(['INVALID_RF_REFERENCE', 'reference']);
    expect(failure({ iban: QR_IBAN, reference: QR_REFERENCE, currency: 'EUR' })).toEqual([
      'QR_IBAN_CHF_ONLY',
      'currency',
    ]);
    expect(failure({ currency: 'EUR', reference: 'RF18539007547034' })).toBeNull();
  });

  it('points at the field that is missing or wrong', () => {
    const creditor = (patch: object) => failure({ creditor: { ...MUSTER, ...patch } });
    expect(creditor({ name: ' ' })).toEqual(['MISSING_PAYEE', 'creditorName']);
    expect(creditor({ postalCode: '' })).toEqual(['INCOMPLETE_ADDRESS', 'creditorPostalCode']);
    expect(creditor({ city: '' })).toEqual(['INCOMPLETE_ADDRESS', 'creditorCity']);
    expect(creditor({ country: 'Suisse' })).toEqual(['INVALID_COUNTRY', 'creditorCountry']);
    expect(creditor({ name: 'مؤسسة' })).toEqual(['LATIN_ONLY', 'creditorName']);
    expect(creditor({ name: 'Żółć Șerban €' })).toBeNull();
    expect(creditor({ city: 'x'.repeat(36) })).toEqual(['CONTENT_TOO_LONG', 'creditorCity']);
    expect(failure({ message: 'x'.repeat(141) })).toEqual(['CONTENT_TOO_LONG', 'message']);
    expect(failure({ debtor: { ...SIMON, name: '' } })).toEqual([
      'INCOMPLETE_ADDRESS',
      'debtorName',
    ]);
  });

  it('writes typographic signs with the characters the standard allows', () => {
    const { message } = normalizeSwissBill({ ...VALID, message: '“Facture d’août” – œuvre n° 4…' });
    expect(message).toBe(`"Facture d'août" - œuvre n° 4...`);
  });

  it('leaves the debtor out when only its country is set', () => {
    expect(normalizeSwissBill({ ...VALID, debtor: address('', '', '', '', '') }).debtor).toBeNull();
  });

  it('reads amounts as they are written in Switzerland', () => {
    const amount = (typed: string, currency: 'CHF' | 'EUR' = 'CHF') =>
      normalizeSwissBill({ ...VALID, amount: typed, currency }).amount;
    expect(amount('CHF 1’949.75')).toBe('1949.75');
    expect(amount('50.-')).toBe('50.00');
    expect(amount('50.—')).toBe('50.00');
    expect(amount('Fr. 12,5')).toBe('12.50');
    expect(amount('EUR 10', 'EUR')).toBe('10.00');
    expect(failure({ amount: 'EUR 10' })).toEqual(['INVALID_AMOUNT', 'amount']);
    expect(failure({ amount: '0' })).toEqual(['INVALID_AMOUNT', 'amount']);
  });

  it('stays within the 997 bytes of a Swiss QR Code', () => {
    const wide = (name: string) =>
      address('é'.repeat(70), 'é'.repeat(70), 'é'.repeat(16), '8'.repeat(16), name, 'CH');
    expect(
      failure({
        creditor: wide('é'.repeat(35)),
        debtor: wide('é'.repeat(35)),
        message: '€'.repeat(140),
      }),
    ).toEqual(['CONTENT_TOO_LONG', undefined]);
  });
});

describe('references and accounts', () => {
  it('checks QR references with modulo 10 recursive (annex B)', () => {
    expect(normalizeQrReference('21 00000 00003 13947 14300 09017')).toBe(QR_REFERENCE);
    expect(normalizeQrReference('8207791225857421286694')).toBe('000008207791225857421286694');
    expect(normalizeQrReference('21 00000 00003 13947 14300 09018')).toBeNull();
    expect(normalizeQrReference('0'.repeat(27))).toBeNull();
  });

  it('tells a QR-IBAN by its bank number', () => {
    expect(isQrIban('CH44 3199 9123 0008 8901 2')).toBe(true);
    expect(isQrIban('CH58 0079 1123 0008 8901 2')).toBe(false);
  });
});
