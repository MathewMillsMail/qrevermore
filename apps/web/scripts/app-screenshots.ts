#!/usr/bin/env node
/**
 * Writes public/screenshots/<locale>-{phone,desktop}.webp, shown by install dialogs
 * (lib/manifest.ts). Run it after a change of the generator's look, with the built site served:
 *   pnpm build && pnpm start &
 *   pnpm --filter @qrevermore/web app-screenshots http://localhost:3000
 */
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { chromium } from '@playwright/test';

import { DEFAULT_LOCALE, LOCALE_CODES } from '../i18n/config.ts';
import { APP_SCREENSHOTS, screenshotPath } from '../lib/screenshots.ts';

const base = process.argv[2] ?? 'http://localhost:3000';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'public');
await mkdir(path.join(root, 'screenshots'), { recursive: true });

const browser = await chromium.launch();
for (const locale of LOCALE_CODES) {
  for (const device of ['phone', 'desktop'] as const) {
    const { width, height } = APP_SCREENSHOTS[device];
    const scale = device === 'phone' ? 2 : 1;
    const page = await browser.newPage({
      viewport: { width: width / scale, height: height / scale },
      deviceScaleFactor: scale,
      reducedMotion: 'reduce',
      serviceWorkers: 'block',
    });
    await page.goto(new URL(locale === DEFAULT_LOCALE ? '/' : `/${locale}`, base).href);
    await page.locator('input[inputmode="url"]').fill('qrevermore.com');
    await page.locator('input[inputmode="url"]').blur();
    await page.getByTestId('qr-preview').waitFor();
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(800);
    const png = (await page.screenshot()).toString('base64');
    // The browser writes the WebP: no image library needed.
    const webp = await page.evaluate(async (src) => {
      const image = new Image();
      image.src = src;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      canvas.getContext('2d')?.drawImage(image, 0, 0);
      return canvas.toDataURL('image/webp', 0.85).split(',')[1] ?? '';
    }, `data:image/png;base64,${png}`);
    await writeFile(path.join(root, screenshotPath(locale, device)), Buffer.from(webp, 'base64'));
    await page.close();
  }
}
await browser.close();
