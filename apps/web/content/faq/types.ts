import type { PagePath } from '@/components/seo/PageLink.tsx';

/**
 * The questions of `/faq`, by group, each with the page that goes further. The keys are the
 * anchors (`/faq#expire`): renaming one breaks links people saved.
 */
export const FAQ_GROUPS = {
  basics: {
    'what-is-it': '/guides/static-vs-dynamic',
    expire: '/guides/do-qr-codes-expire',
    free: '/',
    'app-to-scan': '/guides/qr-code-not-working',
    offline: '/text',
  },
  creating: {
    link: '/url',
    'wifi-code': '/wifi',
    pdf: '/guides/pdf-qr-code',
    'change-after-print': '/guides/static-vs-dynamic',
    'many-codes': '/batch',
    'count-scans': '/guides/track-qr-code-scans',
  },
  design: {
    logo: '/guides/qr-code-with-logo',
    colors: '/guides/colors',
    round: '/',
    'file-format': '/',
    'call-to-action': '/guides/restaurant-menu-qr-code',
  },
  printing: {
    size: '/guides/print-size',
    margin: '/guides/print-size',
    stickers: '/',
    'test-before-print': '/guides/qr-code-not-working',
    'nfc-tag': '/guides/qr-code-or-nfc-tag',
  },
  safety: {
    dangerous: '/qr-code-reader',
    'check-a-code': '/qr-code-reader',
    'wifi-password': '/guides/wifi-security',
    'my-data': '/privacy',
    'who-sees-scans': '/guides/track-qr-code-scans',
  },
  payments: {
    'bank-transfer': '/sepa',
    'swiss-bill': '/guides/swiss-qr-bill',
    'pix-upi': '/pix',
    barcode: '/guides/gs1-digital-link',
  },
} as const satisfies Record<string, Record<string, PagePath>>;

type Groups = typeof FAQ_GROUPS;
export type FaqGroup = keyof Groups;

/** `/faq` in one language. A question is written `[question, answer]`. */
export interface FaqContent {
  ui: {
    /** Page title, before " | QRevermore": 47 characters at most. */
    title: string;
    /** Meta description: 155 characters at most. */
    description: string;
    h1: string;
    intro: string;
  };
  groups: {
    [G in FaqGroup]: {
      title: string;
      items: Record<keyof Groups[G], readonly [question: string, answer: string]>;
    };
  };
}
