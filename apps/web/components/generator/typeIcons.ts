import type { QrContentType } from '@qrevermore/qr';
import {
  CalendarDays,
  Contact,
  Euro,
  Link,
  type LucideIcon,
  Mail,
  MapPin,
  MessageCircle,
  MessageSquareText,
  Phone,
  ReceiptText,
  Share2,
  Star,
  Type,
  Wifi,
} from 'lucide-react';

/** One icon per content type, in the type picker and on the cards that link to the type pages. */
export const TYPE_ICONS: Record<QrContentType, LucideIcon> = {
  url: Link,
  text: Type,
  wifi: Wifi,
  vcard: Contact,
  email: Mail,
  sms: MessageSquareText,
  phone: Phone,
  whatsapp: MessageCircle,
  location: MapPin,
  event: CalendarDays,
  social: Share2,
  review: Star,
  sepa: Euro,
  'swiss-qr-bill': ReceiptText,
};
