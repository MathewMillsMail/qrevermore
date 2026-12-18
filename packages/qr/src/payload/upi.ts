import { QrError } from '../errors.ts';
import { normalizeAmount } from './payment.ts';

/** A static UPI code: a `upi://pay` link (NPCI's UPI linking specifications 1.6). */
export interface UpiContent {
  /** The UPI ID (VPA) that receives the money: "asha.stores@okbank". */
  id: string;
  /** Payee name, shown before paying. */
  name: string;
  /** In rupees, as typed: "250", "1,25,000.50". Empty: the payer types it. */
  amount?: string;
  /** A note for the payment, up to 50 characters. */
  note?: string;
}

/** "Asha.Stores@OKBank " → "asha.stores@okbank", or null when it isn't a UPI ID. */
export function normalizeUpiId(input: string): string | null {
  const id = input.trim().toLowerCase();
  return /^[a-z0-9._-]{2,255}@[a-z][a-z0-9]{1,63}$/.test(id) ? id : null;
}

/** "₹ 1,25,000.50" → "125000.50": Indian grouping is by two digits above the thousands. */
function rupees(input: string): string | null {
  const value = input
    .replace(/₹|INR|Rs\.?/i, '')
    .replace(/\/-\s*$/, '')
    .trim();
  return normalizeAmount(
    /^\d{1,2}(,\d{2})*,\d{3}(\.\d{1,2})?$/.test(value) ? value.replace(/,/g, '') : value,
  );
}

const line = (text: string) => text.trim().replace(/\s+/g, ' ');

export function buildUpi({ id, name, amount = '', note = '' }: UpiContent): string {
  const payee = line(name);
  if (!id.trim() && !payee) throw new QrError('EMPTY_CONTENT', 'The payment is empty.');
  const address = normalizeUpiId(id);
  if (!address) throw new QrError('INVALID_UPI_ID', `Not a valid UPI ID: ${id}`, 'id');
  if (!payee) throw new QrError('MISSING_PAYEE', 'The payee name is required.', 'name');
  if (payee.length > 99) throw new QrError('CONTENT_TOO_LONG', 'The name is too long.', 'name');
  const text = line(note);
  if (text.length > 50) throw new QrError('CONTENT_TOO_LONG', 'The note is too long.', 'note');
  let value: string | null = null;
  if (amount.trim()) {
    value = rupees(amount);
    if (!value) throw new QrError('INVALID_AMOUNT', `Not a valid amount: ${amount}`, 'amount');
  }
  // The "@" stays as is, and a space is "%20" (section 1.4), so no URLSearchParams here.
  return [
    `upi://pay?pa=${address}`,
    `pn=${encodeURIComponent(payee)}`,
    ...(value ? [`am=${value}`] : []),
    'cu=INR',
    ...(text ? [`tn=${encodeURIComponent(text)}`] : []),
  ].join('&');
}
