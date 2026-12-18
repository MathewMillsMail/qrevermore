import { describe, expect, it } from 'vitest';

import { isQrError } from '../errors.ts';
import {
  buildPix,
  crc16,
  normalizePixKey,
  type PixContent,
  pixDescriptionMax,
  type PixKeyType,
} from './pix.ts';

const RANDOM = '123e4567-e12b-12d1-a456-426655440000';
const VALID: PixContent = {
  keyType: 'random',
  key: RANDOM,
  name: 'Fulano de Tal',
  city: 'BRASILIA',
};

/** The example of the Pix manual 2.10.0, section 2.6.3. */
const PIX_EXAMPLE =
  '00020126580014br.gov.bcb.pix0136123e4567-e12b-12d1-a456-4266554400005204000053039865802BR5913Fulano de Tal6008BRASILIA62070503***63041D3D';
/** The example of the BR Code manual 2.0.1, section 2.2. */
const BR_CODE_EXAMPLE =
  '00020104141234567890123426580014BR.GOV.BCB.PIX0136123e4567-e12b-12d1-a456-42665544000027300012BR.COM.OUTRO011001234567895204000053039865406123.455802BR5917NOME DO RECEBEDOR6008BRASILIA61087007490062190515RP12345678-201980390012BR.COM.OUTRO01190123.ABCD.3456.WXYZ6304AD38';

const errorOf = (content: Partial<PixContent>) => {
  try {
    buildPix({ ...VALID, ...content });
  } catch (error) {
    if (isQrError(error)) return [error.code, error.field];
  }
  return null;
};

describe('crc16', () => {
  it.each([PIX_EXAMPLE, BR_CODE_EXAMPLE])('matches the official example %#', (payload) => {
    expect(crc16(payload.slice(0, -4))).toBe(payload.slice(-4));
  });
  it('matches the reference value, and keeps leading zeros', () => {
    expect(crc16('123456789')).toBe('29B1');
    expect(crc16('')).toBe('FFFF');
    const padded = Array.from({ length: 200 }, (_, i) => crc16(String(i)));
    expect(padded.every((crc) => /^[0-9A-F]{4}$/.test(crc))).toBe(true);
    expect(padded.some((crc) => crc.startsWith('0'))).toBe(true);
  });
});

describe('buildPix', () => {
  it('writes the official example', () => {
    expect(buildPix(VALID)).toBe(PIX_EXAMPLE);
  });

  it('adds the amount, the description and the transaction id', () => {
    const payload = buildPix({
      keyType: 'phone',
      key: '(61) 91234-5678',
      name: 'Padaria São João',
      city: 'São Paulo',
      amount: 'R$ 1.250,5',
      description: 'Pão de queijo – 2ª fornada',
      txid: 'Mesa12',
    });
    expect(payload).toContain('0114+55619123456780226Pao de queijo - 2a fornada');
    expect(payload).toContain('530398654071250.505802BR');
    expect(payload).toContain('5916Padaria Sao Joao6009Sao Paulo62100506Mesa126304');
    expect(payload.slice(-4)).toBe(crc16(payload.slice(0, -4)));
  });

  it('says which field is wrong', () => {
    expect(errorOf({ key: '', name: ' ' })).toEqual(['EMPTY_CONTENT', undefined]);
    expect(errorOf({ key: 'x' })).toEqual(['INVALID_PIX_KEY', 'key']);
    expect(errorOf({ name: '' })).toEqual(['MISSING_PAYEE', 'name']);
    expect(errorOf({ name: 'A'.repeat(26) })).toEqual(['CONTENT_TOO_LONG', 'name']);
    expect(errorOf({ name: 'محمد' })).toEqual(['LATIN_ONLY', 'name']);
    expect(errorOf({ city: '' })).toEqual(['MISSING_CITY', 'city']);
    expect(errorOf({ city: 'A'.repeat(16) })).toEqual(['CONTENT_TOO_LONG', 'city']);
    expect(errorOf({ amount: 'abc' })).toEqual(['INVALID_AMOUNT', 'amount']);
    expect(errorOf({ txid: 'a-b' })).toEqual(['INVALID_TXID', 'txid']);
    expect(errorOf({ txid: 'a'.repeat(26) })).toEqual(['INVALID_TXID', 'txid']);
  });

  it('shares 99 characters between the key and the description', () => {
    // The manual's own example: 64 characters are left next to a key of 9.
    expect(pixDescriptionMax('123456789')).toBe(64);
    const max = pixDescriptionMax(RANDOM);
    expect(buildPix({ ...VALID, description: 'a'.repeat(max) })).toContain('2699');
    expect(errorOf({ description: 'a'.repeat(max + 1) })).toEqual([
      'CONTENT_TOO_LONG',
      'description',
    ]);
    expect(pixDescriptionMax('a'.repeat(77))).toBe(0);
  });
});

describe('normalizePixKey', () => {
  it.each<[PixKeyType, string, string | null]>([
    ['phone', '(61) 91234-5678', '+5561912345678'],
    ['phone', '061 91234 5678', '+5561912345678'],
    ['phone', '+55 61 91234-5678', '+5561912345678'],
    ['phone', '5561912345678', '+5561912345678'],
    ['phone', '+351 912 345 678', '+351912345678'],
    ['phone', '91234-5678', null],
    ['phone', '+55 61 1234-5678', null],
    ['email', ' Fulano_da_Silva.Recebedor@Example.com', 'fulano_da_silva.recebedor@example.com'],
    ['email', 'fulano@example', null],
    ['email', `${'a'.repeat(70)}@example.com`, null],
    ['document', '123.456.789-09', '12345678909'],
    ['document', '123.456.789-00', null],
    ['document', '111.111.111-11', null],
    ['document', '00.038.166/0001-05', '00038166000105'],
    ['document', '00.038.166/0001-06', null],
    // The format with letters, from the manual and the Receita Federal's documents.
    ['document', '12.abc.345/01de-35', '12ABC34501DE35'],
    ['document', '12.ABC.345/01DE-36', null],
    ['document', '1234', null],
    ['random', RANDOM.toUpperCase(), RANDOM],
    ['random', RANDOM.replaceAll('-', ''), null],
  ])('%s %s', (type, input, key) => {
    expect(normalizePixKey(type, input)).toBe(key);
  });
});
