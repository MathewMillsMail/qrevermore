import { QrError } from '../errors.ts';
import { buildUrl } from './url.ts';

/**
 * A product code that checkouts and phones can read: a GS1 Digital Link, as in GS1's "URI
 * Syntax" standard 1.7.0. The brand owns the GTIN; this only writes it as a link.
 */
export interface Gs1Content {
  /** The number under the barcode: 8, 12, 13 or 14 digits (EAN, UPC, GTIN). */
  gtin: string;
  /** Batch or lot, up to 20 characters. */
  lot?: string;
  /** Serial number of one item, up to 20 characters. */
  serial?: string;
  /** "2027-03-31", or "270331" as GS1 writes it (day 00: the end of the month). */
  expiry?: string;
  /** The brand's own site, with a path if needed. Empty: https://id.gs1.org. */
  domain?: string;
}

export const GS1_DOMAIN = 'https://id.gs1.org';

/** "3 017620 422003" → "03017620422003", or null when the length or the check digit is wrong. */
export function normalizeGtin(input: string): string | null {
  const digits = input.replace(/[\s-]/g, '');
  if (!/^(\d{8}|\d{12,14})$/.test(digits) || /^0+$/.test(digits)) return null;
  const gtin = digits.padStart(14, '0');
  // Weights 3, 1, 3… over the 13 digits before the check digit.
  const sum = [...gtin.slice(0, 13)].reduce((s, d, i) => s + Number(d) * (i % 2 ? 1 : 3), 0);
  return Number(gtin[13]) === (10 - (sum % 10)) % 10 ? gtin : null;
}

/** "2027-03-31" → "270331"; null when no such day exists. */
function expiryDate(input: string): string | null {
  const match = /^(?:20)?(\d{2})-?(\d{2})-?(\d{2})$/.exec(input.trim());
  if (!match) return null;
  const [year, month, day] = match.slice(1).map(Number) as [number, number, number];
  const last =
    month >= 1 && month <= 12 ? new Date(Date.UTC(2000 + year, month, 0)).getUTCDate() : -1;
  return day <= last ? match.slice(1).join('') : null;
}

/** Percent-encodes everything but letters, digits, "-", "." and "_" (section 4.2). */
const encode = (text: string) =>
  encodeURIComponent(text).replace(
    /[!'()*~]/g,
    (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`,
  );

/** "/10/ABC1": one qualifier of the path, or nothing. */
function qualifier(id: string, input: string, field: string): string {
  const value = input.trim();
  if (!value) return '';
  // The characters GS1 allows in a lot or a serial number, without spaces.
  if (!/^[A-Za-z0-9"\-._!%&+,/*()';:<>=?]{1,20}$/.test(value))
    throw new QrError('INVALID_GS1_VALUE', `Not a valid value for (${id}): ${input}`, field);
  return `/${id}/${encode(value)}`;
}

/** The start of the link: GS1's domain, or the brand's with its optional path. */
function base(input: string): string {
  if (!input.trim()) return GS1_DOMAIN;
  const invalid = new QrError('INVALID_URL', `Not a valid domain: ${input}`, 'domain');
  try {
    const url = new URL(buildUrl(input));
    if (!/^https?:$/.test(url.protocol) || url.search || url.hash || url.username) throw invalid;
    return `${url.origin}${url.pathname.replace(/\/+$/, '')}`;
  } catch {
    throw invalid;
  }
}

/** `https://id.gs1.org/01/{gtin}/10/{lot}/21/{serial}?17={YYMMDD}`, in the order GS1 asks. */
export function buildGs1({
  gtin,
  lot = '',
  serial = '',
  expiry = '',
  domain = '',
}: Gs1Content): string {
  if (!gtin.trim()) throw new QrError('EMPTY_CONTENT', 'The GTIN is empty.');
  const number = normalizeGtin(gtin);
  if (!number) throw new QrError('INVALID_GTIN', `Not a valid GTIN: ${gtin}`, 'gtin');
  const path = `/01/${number}${qualifier('10', lot, 'lot')}${qualifier('21', serial, 'serial')}`;
  let query = '';
  if (expiry.trim()) {
    const date = expiryDate(expiry);
    if (!date) throw new QrError('INVALID_EXPIRY', `Not a valid date: ${expiry}`, 'expiry');
    query = `?17=${date}`;
  }
  return `${base(domain)}${path}${query}`;
}
