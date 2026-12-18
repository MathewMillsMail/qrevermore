import { describe, expect, it } from 'vitest';

import { isQrError } from '../errors.ts';
import { buildUpi, type UpiContent } from './upi.ts';

const VALID: UpiContent = { id: 'nadeem@npci', name: 'nadeem chinna' };

const errorOf = (content: Partial<UpiContent>) => {
  try {
    buildUpi({ ...VALID, ...content });
  } catch (error) {
    if (isQrError(error)) return [error.code, error.field];
  }
  return null;
};

describe('buildUpi', () => {
  it('writes the payee like the example of the specification', () => {
    expect(buildUpi(VALID)).toBe('upi://pay?pa=nadeem@npci&pn=nadeem%20chinna&cu=INR');
  });

  it('adds the amount and the note, percent-encoded', () => {
    expect(
      buildUpi({
        id: ' Asha.Stores@OKBank',
        name: 'Asha & Sons',
        amount: '250',
        note: 'Chai – 2 cups',
      }),
    ).toBe(
      'upi://pay?pa=asha.stores@okbank&pn=Asha%20%26%20Sons&am=250.00&cu=INR&tn=Chai%20%E2%80%93%202%20cups',
    );
  });

  it.each([
    ['₹ 1,25,000.50', '125000.50'],
    ['Rs. 1,250', '1250.00'],
    ['500/-', '500.00'],
    ['12,50', '12.50'],
  ])('reads the amount %s', (amount, value) => {
    expect(buildUpi({ ...VALID, amount })).toContain(`&am=${value}&cu=INR`);
  });

  it('says which field is wrong', () => {
    expect(errorOf({ id: '', name: '' })).toEqual(['EMPTY_CONTENT', undefined]);
    for (const id of ['', 'nadeem', 'a@npci', 'na deem@npci', 'nadeem@example.com', 'x@y@z'])
      expect(errorOf({ id }), id).toEqual(['INVALID_UPI_ID', 'id']);
    expect(errorOf({ name: ' ' })).toEqual(['MISSING_PAYEE', 'name']);
    expect(errorOf({ name: 'a'.repeat(100) })).toEqual(['CONTENT_TOO_LONG', 'name']);
    expect(errorOf({ note: 'a'.repeat(51) })).toEqual(['CONTENT_TOO_LONG', 'note']);
    expect(errorOf({ amount: '0' })).toEqual(['INVALID_AMOUNT', 'amount']);
  });
});
