import type { MetadataRoute } from 'next';

import { getLocaleConfig, type Locale } from '@/i18n/config.ts';

import { localizedPath } from './alternates.ts';
import { BRAND } from './brand.ts';
import { APP_SCREENSHOTS, screenshotPath } from './screenshots.ts';

export interface ManifestText {
  description: string;
  wifi: string;
  link: string;
  reader: string;
  batch: string;
  phone: string;
  desktop: string;
}

/**
 * Web app manifest of a language: the installed app opens in it. The same `id` everywhere, so
 * the browser sees one app. What other apps share with it, and the images opened with it, stay
 * on the device: the service worker answers the share (lib/offline/sw.ts), the reader opens the
 * file.
 */
export function appManifest(locale: Locale, text: ManifestText): MetadataRoute.Manifest {
  const { dir } = getLocaleConfig(locale);
  const at = (path: string) => localizedPath(locale, path);
  const icons = [{ src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' }];
  return {
    id: '/',
    name: BRAND.name,
    short_name: BRAND.shortName,
    description: text.description,
    lang: locale,
    dir,
    scope: '/',
    start_url: at('/'),
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: BRAND.themeColor,
    categories: ['utilities', 'productivity'],
    icons: [
      { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml' },
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
      { src: '/icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
    shortcuts: [
      { name: text.wifi, url: at('/wifi'), icons },
      { name: text.link, url: at('/'), icons },
      { name: text.reader, url: at('/qr-code-reader'), icons },
      { name: text.batch, url: at('/batch'), icons },
    ],
    share_target: {
      action: at('/share'),
      method: 'POST',
      enctype: 'multipart/form-data',
      params: {
        title: 'title',
        text: 'text',
        url: 'url',
        files: [{ name: 'image', accept: ['image/*'] }],
      },
    },
    file_handlers: [
      {
        action: at('/qr-code-reader'),
        accept: { 'image/png': ['.png'], 'image/jpeg': ['.jpg', '.jpeg'] },
      },
    ],
    screenshots: (['phone', 'desktop'] as const).map((device) => {
      const { form, width, height } = APP_SCREENSHOTS[device];
      return {
        src: screenshotPath(locale, device),
        sizes: `${width}x${height}`,
        type: 'image/webp',
        form_factor: form,
        label: text[device],
      };
    }),
  };
}
