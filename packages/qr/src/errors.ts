/** Why a payload or a code could not be built. The UI maps each code to a translated message. */
export type QrErrorCode =
  | 'EMPTY_CONTENT'
  | 'INVALID_URL'
  | 'MISSING_SSID'
  | 'MISSING_PASSWORD'
  | 'MISSING_NAME'
  | 'CONTENT_TOO_LONG'
  | 'INVALID_COLOR'
  | 'INVALID_LOGO'
  | 'INVALID_EMAIL'
  | 'INVALID_PHONE'
  | 'INVALID_COORDINATES'
  | 'MISSING_TITLE'
  | 'INVALID_DATE'
  | 'MISSING_PAYEE'
  | 'INVALID_IBAN'
  | 'INVALID_BIC'
  | 'INVALID_AMOUNT'
  | 'INVALID_PLACE_ID'
  | 'INVALID_HANDLE'
  | 'NOT_SWISS_IBAN'
  | 'QR_IBAN_CHF_ONLY'
  | 'INVALID_QR_REFERENCE'
  | 'INVALID_RF_REFERENCE'
  | 'INCOMPLETE_ADDRESS'
  | 'INVALID_COUNTRY'
  | 'LATIN_ONLY'
  | 'INVALID_PIX_KEY'
  | 'MISSING_CITY'
  | 'INVALID_TXID'
  | 'INVALID_UPI_ID'
  | 'INVALID_GTIN'
  | 'INVALID_GS1_VALUE'
  | 'INVALID_EXPIRY';

export class QrError extends Error {
  readonly code: QrErrorCode;
  /** The form field at fault, for types where several fields can fail the same way. */
  readonly field: string | undefined;

  constructor(code: QrErrorCode, message: string, field?: string) {
    super(message);
    this.name = 'QrError';
    this.code = code;
    this.field = field;
  }
}

export const isQrError = (value: unknown): value is QrError => value instanceof QrError;
