import { PIX_KEY_TYPES, type QrContent, SOCIAL_NETWORKS } from '@qrevermore/qr';
import { z } from 'zod';

const text = (description: string) => z.string().describe(description);
const optional = (description: string) => z.string().optional().describe(description);

const swissParty = z.strictObject({
  name: text('Person or company, up to 70 characters'),
  street: optional('Street name'),
  building: optional('Building number'),
  postalCode: text('Without the country: "8000"'),
  city: z.string(),
  country: text('Two letters: "CH"'),
});

/**
 * What the code holds: one shape per content type of the generator. Only the shape is checked
 * here; the engine validates the values (IBAN, GTIN, phone numbers…), as on the website.
 */
export const contentSchema = z.discriminatedUnion('type', [
  z.strictObject({ type: z.literal('url'), url: text('A link; https:// is added if missing') }),
  z.strictObject({ type: z.literal('text'), text: z.string() }),
  z.strictObject({
    type: z.literal('wifi'),
    ssid: text('Network name'),
    password: optional('Needed unless security is "nopass"'),
    security: z.enum(['WPA', 'WEP', 'nopass']).default('WPA').describe('WPA covers WPA2 and WPA3'),
    hidden: z.boolean().optional(),
  }),
  z.strictObject({
    type: z.literal('vcard'),
    firstName: z.string().optional(),
    lastName: z.string().optional(),
    organization: z.string().optional(),
    title: optional('Job title'),
    phones: z
      .array(z.strictObject({ type: z.enum(['cell', 'work', 'home']), number: z.string() }))
      .optional(),
    email: z.string().optional(),
    website: z.string().optional(),
    address: z
      .strictObject({
        street: z.string().optional(),
        city: z.string().optional(),
        region: z.string().optional(),
        postalCode: z.string().optional(),
        country: z.string().optional(),
      })
      .optional(),
    note: z.string().optional(),
  }),
  z.strictObject({
    type: z.literal('email'),
    to: text('Email address'),
    subject: z.string().optional(),
    body: z.string().optional(),
  }),
  z.strictObject({
    type: z.literal('sms'),
    number: text('With the country code: "+33612345678"'),
    message: z.string().optional(),
  }),
  z.strictObject({
    type: z.literal('phone'),
    number: text('With the country code: "+33612345678"'),
  }),
  z.strictObject({
    type: z.literal('whatsapp'),
    number: text('With the country code: "+33612345678"'),
    message: z.string().optional(),
  }),
  z.strictObject({
    type: z.literal('location'),
    query: text('An address, a place name, or "latitude, longitude"'),
    format: z
      .enum(['maps', 'geo'])
      .optional()
      .describe('maps: a Google Maps link (default). geo: coordinates for the default map app'),
  }),
  z.strictObject({
    type: z.literal('event'),
    title: z.string(),
    start: text('Local time "2026-12-24T19:30", or a date "2026-12-24" for an all-day event'),
    end: optional('Same format; one hour after the start when missing'),
    allDay: z.boolean().optional(),
    location: z.string().optional(),
    description: z.string().optional(),
  }),
  z.strictObject({
    type: z.literal('social'),
    network: z.enum(SOCIAL_NETWORKS),
    handle: text('User name or profile link'),
  }),
  z.strictObject({
    type: z.literal('review'),
    placeId: text('Google place ID ("ChIJ…") or the review link from Google Business Profile'),
  }),
  z.strictObject({
    type: z.literal('sepa'),
    name: text('Beneficiary, up to 70 characters'),
    iban: z.string(),
    bic: z.string().optional(),
    amount: optional('In euros: "12.50"; the payer types it when missing'),
    reference: optional('RF creditor reference, or a free text'),
  }),
  z.strictObject({
    type: z.literal('swiss-qr-bill'),
    iban: text('Swiss or Liechtenstein IBAN, or QR-IBAN'),
    creditor: swissParty.describe('The account holder'),
    currency: z.enum(['CHF', 'EUR']).default('CHF'),
    amount: z.string().optional(),
    reference: optional('QR reference (27 digits, with a QR-IBAN) or RF creditor reference'),
    message: optional('Up to 140 characters'),
    debtor: swissParty.optional().describe('Who pays'),
  }),
  z.strictObject({
    type: z.literal('pix'),
    keyType: z.enum(PIX_KEY_TYPES).describe('document: CPF or CNPJ'),
    key: z.string(),
    name: text('Receiver, up to 25 characters'),
    city: text('Up to 15 characters'),
    amount: optional('In reais: "12,50"'),
    description: z.string().optional(),
    txid: optional('Letters and digits, up to 25'),
  }),
  z.strictObject({
    type: z.literal('upi'),
    id: text('UPI ID: "asha.stores@okbank"'),
    name: text('Payee name'),
    amount: optional('In rupees: "250"'),
    note: optional('Up to 50 characters'),
  }),
  z.strictObject({
    type: z.literal('gs1-digital-link'),
    gtin: text('The number under the barcode: 8, 12, 13 or 14 digits'),
    lot: z.string().optional(),
    serial: z.string().optional(),
    expiry: optional('"2027-03-31"'),
    domain: optional("The brand's own site; https://id.gs1.org when missing"),
  }),
]) satisfies z.ZodType<QrContent>;
