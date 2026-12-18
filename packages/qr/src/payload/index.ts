import {
  buildEmail,
  buildPhone,
  buildSms,
  buildWhatsApp,
  type EmailContent,
  type PhoneContent,
  type SmsContent,
  type WhatsAppContent,
} from './contact.ts';
import { buildEvent, type EventContent } from './event.ts';
import { buildSepa, type SepaContent } from './payment.ts';
import { buildGs1, type Gs1Content } from './gs1.ts';
import { buildPix, type PixContent } from './pix.ts';
import { buildLocation, type LocationContent } from './place.ts';
import { buildReview, type ReviewContent } from './review.ts';
import { buildSocial, type SocialContent } from './social.ts';
import { buildSwissBill, type SwissBillContent } from './swissBill.ts';
import { buildText } from './text.ts';
import { buildUpi, type UpiContent } from './upi.ts';
import { buildUrl } from './url.ts';
import { buildVCard, type VCardContent } from './vcard.ts';
import { buildWifi, type WifiContent } from './wifi.ts';

export * from './contact.ts';
export * from './event.ts';
export * from './gs1.ts';
export * from './payment.ts';
export * from './pix.ts';
export * from './place.ts';
export * from './review.ts';
export * from './social.ts';
export * from './swissBill.ts';
export * from './text.ts';
export * from './upi.ts';
export * from './url.ts';
export * from './vcard.ts';
export * from './wifi.ts';

/** What the user wants in the code, one shape per content type. */
export type QrContent =
  | { type: 'url'; url: string }
  | { type: 'text'; text: string }
  | ({ type: 'wifi' } & WifiContent)
  | ({ type: 'vcard' } & VCardContent)
  | ({ type: 'email' } & EmailContent)
  | ({ type: 'sms' } & SmsContent)
  | ({ type: 'phone' } & PhoneContent)
  | ({ type: 'whatsapp' } & WhatsAppContent)
  | ({ type: 'location' } & LocationContent)
  | ({ type: 'event' } & EventContent)
  | ({ type: 'sepa' } & SepaContent)
  | ({ type: 'swiss-qr-bill' } & SwissBillContent)
  | ({ type: 'pix' } & PixContent)
  | ({ type: 'upi' } & UpiContent)
  | ({ type: 'gs1-digital-link' } & Gs1Content)
  | ({ type: 'review' } & ReviewContent)
  | ({ type: 'social' } & SocialContent);

export type QrContentType = QrContent['type'];

/** In the order the type picker shows them. */
export const CONTENT_TYPES = [
  'url',
  'text',
  'wifi',
  'vcard',
  'email',
  'sms',
  'phone',
  'whatsapp',
  'location',
  'event',
  'social',
  'review',
  'sepa',
  'swiss-qr-bill',
  'pix',
  'upi',
  'gs1-digital-link',
] as const satisfies readonly QrContentType[];

/** The exact string stored in the QR code for a given content. */
export function buildPayload(content: QrContent): string {
  switch (content.type) {
    case 'url':
      return buildUrl(content.url);
    case 'text':
      return buildText(content.text);
    case 'wifi':
      return buildWifi(content);
    case 'vcard':
      return buildVCard(content);
    case 'email':
      return buildEmail(content);
    case 'sms':
      return buildSms(content);
    case 'phone':
      return buildPhone(content);
    case 'whatsapp':
      return buildWhatsApp(content);
    case 'location':
      return buildLocation(content);
    case 'event':
      return buildEvent(content);
    case 'sepa':
      return buildSepa(content);
    case 'swiss-qr-bill':
      return buildSwissBill(content);
    case 'pix':
      return buildPix(content);
    case 'upi':
      return buildUpi(content);
    case 'gs1-digital-link':
      return buildGs1(content);
    case 'review':
      return buildReview(content);
    case 'social':
      return buildSocial(content);
  }
}
