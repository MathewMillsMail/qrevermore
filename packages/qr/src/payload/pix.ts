import { QrError } from '../errors.ts';
import { normalizeAmount } from './payment.ts';
import { plain } from './swissBill.ts';

/** What kind of key it is. Never guessed: 11 digits can be both a CPF and a phone number. */
export const PIX_KEY_TYPES = ['phone', 'email', 'document', 'random'] as const;
export type PixKeyType = (typeof PIX_KEY_TYPES)[number];

/**
 * A static Pix code ("BR Code", the EMV merchant-presented format), as in the Banco Central do
 * Brasil's "Manual de Padrões para Iniciação do Pix" 2.10.0, section 2.6.
 */
export interface PixContent {
  keyType: PixKeyType;
  /** The Pix key as typed: "(61) 91234-5678", an email, a CPF or CNPJ, or a random key. */
  key: string;
  /** Receiver, 25 characters at most. Banking apps show the name registered with the key. */
  name: string;
  /** 15 characters at most. */
  city: string;
  /** In reais, as typed: "12,50", "1.250,00". Empty: the payer types it. */
  amount?: string;
  /** Shown to the payer; it shares 99 characters with the key. */
  description?: string;
  /** Letters and digits, 25 at most, to match payments. Empty: "***", as the manual asks. */
  txid?: string;
}

/** Modulo 11 check digit, with weights from 2 to `top` starting at the right. */
function checkDigit(value: string, top: number): number {
  let sum = 0;
  let weight = 2;
  for (const char of [...value].reverse()) {
    // Letters of the CNPJ format of July 2026 count as their ASCII code minus 48, like digits.
    sum += (char.charCodeAt(0) - 48) * weight;
    weight = weight === top ? 2 : weight + 1;
  }
  const rest = sum % 11;
  return rest < 2 ? 0 : 11 - rest;
}

function hasCheckDigits(value: string, top: number): boolean {
  const base = value.slice(0, -2);
  const first = checkDigit(base, top);
  return value === `${base}${first}${checkDigit(`${base}${first}`, top)}`;
}

/** A CPF (11 digits) or a CNPJ (14, letters allowed), without punctuation; null when wrong. */
function normalizeDocument(input: string): string | null {
  const value = input.replace(/[\s./-]/g, '').toUpperCase();
  // "111.111.111-11" has the right check digits, but no such number exists.
  if (/^(.)\1*$/.test(value)) return null;
  if (/^\d{11}$/.test(value)) return hasCheckDigits(value, 11) ? value : null;
  if (/^[A-Z0-9]{12}\d{2}$/.test(value)) return hasCheckDigits(value, 9) ? value : null;
  return null;
}

/** "(61) 91234-5678" → "+5561912345678"; null when it can't be a mobile number. */
function normalizeMobile(input: string): string | null {
  const value = input.replace(/[\s().-]/g, '');
  const brazil = /^(?:\+?55)?0?([1-9]\d9\d{8})$/.exec(value);
  if (brazil) return `+55${brazil[1]}`;
  return /^\+(?!55)[1-9]\d{7,14}$/.test(value) ? value : null;
}

/** The key as the code must hold it (section 2.5.1), or null when it isn't valid. */
export function normalizePixKey(type: PixKeyType, input: string): string | null {
  const value = input.trim();
  switch (type) {
    case 'phone':
      return normalizeMobile(value);
    case 'email': {
      const email = value.toLowerCase();
      return email.length <= 77 &&
        /^[a-z0-9.!#$&'*+/=?^_`{|}~-]+@[a-z0-9-]+(\.[a-z0-9-]+)+$/.test(email)
        ? email
        : null;
    }
    case 'document':
      return normalizeDocument(value);
    case 'random': {
      const uuid = value.toLowerCase();
      return /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/.test(uuid) ? uuid : null;
    }
  }
}

const GUI = 'br.gov.bcb.pix';

/** Characters left for the description: it shares the 99 of its group with the key. */
export const pixDescriptionMax = (key: string) =>
  Math.max(0, 99 - field('00', GUI).length - field('01', key).length - 4);

/** "ID, length, value": the building block of the format. */
function field(id: string, value: string): string {
  return `${id}${String(value.length).padStart(2, '0')}${value}`;
}

/** CRC-16 with polynomial 0x1021 and initial value 0xFFFF, as four hexadecimal digits. */
export function crc16(text: string): string {
  let crc = 0xffff;
  for (let i = 0; i < text.length; i++) {
    crc ^= text.charCodeAt(i) << 8;
    for (let bit = 0; bit < 8; bit++) crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1;
    crc &= 0xffff;
  }
  return crc.toString(16).toUpperCase().padStart(4, '0');
}

/**
 * One line without accents. Lengths are counted in characters by some apps and in bytes by
 * others: with ASCII only, both agree.
 */
function ascii(input: string, max: number, name: string): string {
  const text = plain(input)
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .replace(/ß/g, 'ss')
    .replace(/[øØ]/g, (char) => (char === 'ø' ? 'o' : 'O'))
    .trim()
    .replace(/\s+/g, ' ');
  if (!/^[\x20-\x7e]*$/.test(text))
    throw new QrError('LATIN_ONLY', `Only Latin letters fit: ${input}`, name);
  if (text.length > max)
    throw new QrError('CONTENT_TOO_LONG', `Longer than ${max} characters: ${input}`, name);
  return text;
}

/** The payload of a static Pix code. */
export function buildPix(content: PixContent): string {
  const { keyType, key, amount = '', description = '', txid = '' } = content;
  const name = ascii(content.name, 25, 'name');
  const city = ascii(content.city, 15, 'city');
  if (!key.trim() && !name) throw new QrError('EMPTY_CONTENT', 'The payment is empty.');
  const account = normalizePixKey(keyType, key);
  if (!account) throw new QrError('INVALID_PIX_KEY', `Not a valid ${keyType} key: ${key}`, 'key');
  if (!name) throw new QrError('MISSING_PAYEE', 'The receiver name is required.', 'name');
  if (!city) throw new QrError('MISSING_CITY', 'The city is required.', 'city');
  let reais = '';
  if (amount.trim()) {
    const value = normalizeAmount(amount.replace(/R\$|BRL/i, ''));
    if (!value) throw new QrError('INVALID_AMOUNT', `Not a valid amount: ${amount}`, 'amount');
    reais = field('54', value);
  }
  const info = ascii(description, pixDescriptionMax(account), 'description');
  const id = txid.trim();
  if (!/^[A-Za-z0-9]{0,25}$/.test(id))
    throw new QrError('INVALID_TXID', `Not a valid transaction id: ${txid}`, 'txid');
  const payload = [
    field('00', '01'),
    field('26', field('00', GUI) + field('01', account) + (info && field('02', info))),
    field('52', '0000'),
    field('53', '986'),
    reais,
    field('58', 'BR'),
    field('59', name),
    field('60', city),
    field('62', field('05', id || '***')),
    '6304',
  ].join('');
  return payload + crc16(payload);
}
