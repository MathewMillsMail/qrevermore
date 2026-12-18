import { QrError } from '../errors.ts';
import { isCreditorReference, normalizeAmount, normalizeIban } from './payment.ts';

/** A name and a structured address: the only kind banks accept since November 2025. */
export interface SwissParty {
  /** First and last name, or company, up to 70 characters. */
  name: string;
  street?: string;
  building?: string;
  /** Without the country: "8000", not "CH-8000". */
  postalCode: string;
  city: string;
  /** Two letters (ISO 3166-1): "CH", "LI", "DE"… */
  country: string;
}

export type SwissCurrency = 'CHF' | 'EUR';

/**
 * A Swiss QR-bill ("QR-facture", "QR-Rechnung"): the Swiss QR Code of the Swiss Payment
 * Standards, implementation guidelines 2.4.
 */
export interface SwissBillContent {
  /** A Swiss or Liechtenstein IBAN, or a QR-IBAN. */
  iban: string;
  /** The account holder. */
  creditor: SwissParty;
  /** As typed: "1'949.75", "1 949,75". Empty: the payer writes it. */
  amount?: string;
  currency: SwissCurrency;
  /** A QR reference (27 digits) with a QR-IBAN, an RF creditor reference or nothing otherwise. */
  reference?: string;
  /** Free text for the payer, up to 140 characters. */
  message?: string;
  /** Who pays; left out when nothing is filled but the country. */
  debtor?: SwissParty | null;
}

/** The bill once checked: what the code holds and what the payment part prints. */
export interface SwissBill {
  iban: string;
  creditor: Required<SwissParty>;
  /** "1949.75", or empty. */
  amount: string;
  currency: SwissCurrency;
  referenceType: 'QRR' | 'SCOR' | 'NON';
  reference: string;
  message: string;
  debtor: Required<SwissParty> | null;
}

/** Latin letters only: what the guidelines allow (chapter 4.1.1). */
const ALLOWED = /^[\u0020-\u007e\u00a0-\u017f\u0218-\u021b\u20ac]*$/;

/** The whole code holds 997 bytes at most (version 25, error correction M). */
const MAX_BYTES = 997;

/** The bank number of a QR-IBAN is between 30000 and 31999. */
export function isQrIban(iban: string): boolean {
  const iid = Number(iban.replace(/\s/g, '').slice(4, 9));
  return iid >= 30000 && iid <= 31999;
}

/** Annex B: check digit of a QR reference, modulo 10 recursive. */
function mod10(digits: string): number {
  const table = [0, 9, 4, 6, 8, 2, 7, 1, 3, 5];
  let carry = 0;
  for (const digit of digits) carry = table[(carry + Number(digit)) % 10] as number;
  return (10 - carry) % 10;
}

/**
 * "21 00000 00003 13947 14300 09017" → its 27 digits (leading zeros may be left out), or null
 * when the check digit is wrong.
 */
export function normalizeQrReference(input: string): string | null {
  const digits = input.replace(/\s/g, '');
  if (!/^\d{2,27}$/.test(digits) || /^0+$/.test(digits)) return null;
  return mod10(digits.slice(0, -1)) === Number(digits.at(-1)) ? digits.padStart(27, '0') : null;
}

/** Typographic signs phones type by themselves, as the plain ones the standard allows. */
export const plain = (text: string) =>
  text
    .replace(/[\u2018\u2019\u02bc]/g, "'")
    .replace(/[\u201c\u201d\u201e]/g, '"')
    .replace(/[\u2010-\u2015]/g, '-')
    .replace(/\u2026/g, '...');

/** One line of text, checked: its characters and its length. `field` is the one to point at. */
function line(value: string | undefined, max: number, field: string): string {
  const text = plain((value ?? '').normalize('NFC'))
    .trim()
    .replace(/\s+/g, ' ');
  if (!ALLOWED.test(text))
    throw new QrError('LATIN_ONLY', `Characters the standard does not allow: ${text}`, field);
  if (text.length > max)
    throw new QrError('CONTENT_TOO_LONG', `Longer than ${max} characters: ${text}`, field);
  return text;
}

function party(value: SwissParty, role: 'creditor' | 'debtor'): Required<SwissParty> {
  const name = line(value.name, 70, `${role}Name`);
  if (!name)
    throw new QrError(
      role === 'creditor' ? 'MISSING_PAYEE' : 'INCOMPLETE_ADDRESS',
      `The ${role}'s name is required.`,
      `${role}Name`,
    );
  const street = line(value.street, 70, `${role}Street`);
  const building = line(value.building, 16, `${role}Building`);
  // "CH-8000" → "8000": the country has its own line.
  const postalCode = line(
    value.postalCode.trim().replace(/^[a-z]{1,2}\s*-\s*(?=\d)/i, ''),
    16,
    `${role}PostalCode`,
  );
  const city = line(value.city, 35, `${role}City`);
  if (!postalCode || !city)
    throw new QrError(
      'INCOMPLETE_ADDRESS',
      `The ${role}'s postal code and town are required.`,
      postalCode ? `${role}City` : `${role}PostalCode`,
    );
  const country = value.country.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(country))
    throw new QrError('INVALID_COUNTRY', `Not a country code: ${country}`, `${role}Country`);
  return { name, street, building, postalCode, city, country };
}

/** "CHF 1'949.75" → "1949.75"; null when it isn't an amount in this currency. */
function amountIn(currency: SwissCurrency, input: string): string | null {
  const typed = /^(CHF|EUR|Fr\.?|€)?(.*)$/is.exec(input.trim().replace(/[’`]/g, "'"));
  const prefix = typed?.[1]?.toUpperCase();
  const written = prefix && (prefix === 'EUR' || prefix === '€' ? 'EUR' : 'CHF');
  if (written && written !== currency) return null;
  // "50.-" and "50.—" are common ways to write a round amount in Switzerland.
  return normalizeAmount((typed?.[2] ?? '').trim().replace(/[.,][-–—]+$/, ''));
}

/** Checks every field against the guidelines and normalizes it. */
export function normalizeSwissBill(content: SwissBillContent): SwissBill {
  const iban = normalizeIban(content.iban);
  if (!iban) throw new QrError('INVALID_IBAN', `Not a valid IBAN: ${content.iban}`, 'iban');
  if (!/^(CH|LI)/.test(iban))
    throw new QrError('NOT_SWISS_IBAN', 'Only Swiss and Liechtenstein IBANs are allowed.', 'iban');
  const creditor = party(content.creditor, 'creditor');

  const { currency } = content;
  let amount = '';
  if (content.amount?.trim()) {
    const value = amountIn(currency, content.amount);
    if (!value) throw new QrError('INVALID_AMOUNT', `Not an amount: ${content.amount}`, 'amount');
    amount = value;
  }

  const typed = (content.reference ?? '').replace(/\s/g, '').toUpperCase();
  let referenceType: SwissBill['referenceType'] = 'NON';
  let reference = '';
  if (isQrIban(iban)) {
    if (currency !== 'CHF')
      throw new QrError('QR_IBAN_CHF_ONLY', 'A QR-IBAN only takes Swiss francs.', 'currency');
    const digits = normalizeQrReference(typed);
    if (!digits)
      throw new QrError('INVALID_QR_REFERENCE', `Not a QR reference: ${typed}`, 'reference');
    referenceType = 'QRR';
    reference = digits;
  } else if (typed) {
    if (!isCreditorReference(typed))
      throw new QrError('INVALID_RF_REFERENCE', `Not a creditor reference: ${typed}`, 'reference');
    referenceType = 'SCOR';
    reference = typed;
  }

  const message = line(content.message, 140, 'message');
  const payer = content.debtor;
  const hasDebtor =
    payer &&
    [payer.name, payer.street, payer.building, payer.postalCode, payer.city].some((v) => v?.trim());
  return {
    iban,
    creditor,
    amount,
    currency,
    referenceType,
    reference,
    message,
    debtor: hasDebtor ? party(payer, 'debtor') : null,
  };
}

const partyLines = (p: Required<SwissParty> | null) =>
  p
    ? ['S', p.name, p.street, p.building, p.postalCode, p.city, p.country]
    : ['', '', '', '', '', '', ''];

/**
 * The 31 lines of the Swiss QR Code, empty ones included, up to the "EPD" trailer. The ultimate
 * creditor is reserved for later and must stay empty; billing information and alternative
 * procedures are left out, with their line breaks, as the guidelines ask.
 */
export function buildSwissBill(content: SwissBillContent): string {
  const bill = normalizeSwissBill(content);
  const payload = [
    'SPC',
    '0200',
    '1',
    bill.iban,
    ...partyLines(bill.creditor),
    ...partyLines(null),
    bill.amount,
    bill.currency,
    ...partyLines(bill.debtor),
    bill.referenceType,
    bill.reference,
    bill.message,
    'EPD',
  ].join('\n');
  if (new TextEncoder().encode(payload).length > MAX_BYTES)
    throw new QrError('CONTENT_TOO_LONG', 'The bill does not fit in a Swiss QR Code.');
  return payload;
}
