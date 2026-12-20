#!/usr/bin/env node
/**
 * Writes the pictures of the store listings: store/screenshots/<language>-{page,read,menu}.png
 * (1280 × 800) and promo.png (440 × 280). Run it after a change of the popup's look:
 *   pnpm --filter @qrevermore/extension build
 *   pnpm --filter @qrevermore/extension store-screenshots
 */
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { chromium } from '@playwright/test';

import { launch, workerOf } from '../e2e/launch.ts';

type Caption = [title: string, text: string];
interface Captions {
  page: Caption;
  read: Caption;
  menu: Caption;
  note: string;
}

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const captions = JSON.parse(
  await readFile(path.join(root, 'store/captions.json'), 'utf8'),
) as Record<string, Captions>;
const icon = (await readFile(path.join(root, 'dist/chrome/icons/128.png'))).toString('base64');
const output = (name: string) => path.join(root, 'store/screenshots', name);

const SHOTS = [
  { name: 'page', colorScheme: 'light', style: 'emerald' },
  { name: 'read', colorScheme: 'light', style: 'emerald' },
  { name: 'menu', colorScheme: 'dark', style: 'sunset' },
] as const;

const html = (lang: string, dir: string, body: string) => `<!doctype html>
<html lang="${lang}" dir="${dir}"><meta charset="utf-8"><style>
  * { box-sizing: border-box; margin: 0; }
  body { height: 100vh; display: flex; align-items: center; justify-content: space-between;
    padding: 0 110px 0; gap: 70px; color: #1c1917; font-family: ui-sans-serif, system-ui, sans-serif;
    background: linear-gradient(135deg, #ecfdf5, #d1fae5); }
  .brand { display: flex; align-items: center; gap: 10px; font-size: 24px; font-weight: 700; }
  h1 { margin: 34px 0 20px; font-size: 50px; line-height: 1.15; text-wrap: balance; }
  p { font-size: 23px; line-height: 1.45; }
  .note { margin-top: 30px; color: #065f46; font-weight: 600; font-size: 19px; }
  .popup { flex: none; width: 420px; border-radius: 18px; box-shadow: 0 30px 70px -20px rgb(6 78 59 / .5); }
</style>${body}</html>`;
const brand = `<div class="brand"><img src="data:image/png;base64,${icon}" width="56" height="56" alt="">QRevermore</div>`;

const folder = await mkdtemp(path.join(tmpdir(), 'qrevermore-'));
const canvas = await chromium.launch();

async function shoot(lang: string, texts: Captions) {
  const context = await launch(folder, lang === 'pt' ? 'pt_BR' : lang, { deviceScaleFactor: 2 });
  const worker = await workerOf(context);
  for (const { name, colorScheme, style } of SHOTS) {
    const popup = await context.newPage();
    await popup.setViewportSize({ width: 360, height: 600 });
    await popup.emulateMedia({ colorScheme });
    await popup.goto(new URL('popup.html', worker.url()).href);
    await popup.evaluate((id) => localStorage.setItem('preset', id), style);
    await popup.reload();
    if (name === 'read') {
      // What a page with these two codes gives.
      const codes = ['https://qrevermore.com/guides', 'https://example.com@192.0.2.10/login'];
      await popup.evaluate((texts) => {
        sessionStorage.setItem('kept', JSON.stringify(texts));
      }, codes);
      await popup.goto(new URL('popup.html?read=kept', worker.url()).href);
      await popup.locator('.box.danger').waitFor();
    } else {
      await popup.locator('textarea').fill('https://qrevermore.com/');
      await popup.locator('textarea').blur();
    }
    const shot = (await popup.locator('body').screenshot()).toString('base64');

    const [title, text] = texts[name];
    const page = await canvas.newPage({ viewport: { width: 1280, height: 800 } });
    await page.setContent(
      html(
        lang,
        lang === 'ar' ? 'rtl' : 'ltr',
        `<div>${brand}<h1>${title}</h1><p>${text}</p><p class="note">${texts.note}</p></div>
         <img class="popup" src="data:image/png;base64,${shot}" alt="">`,
      ),
    );
    await page.screenshot({ path: output(`${lang}-${name}.png`) });
    await page.close();
    await popup.close();
  }
  await context.close();
}

try {
  await Promise.all(Object.entries(captions).map(([lang, texts]) => shoot(lang, texts)));
  const promo = await canvas.newPage({ viewport: { width: 440, height: 280 } });
  await promo.setContent(
    html(
      'en',
      'ltr',
      `<style>body { padding: 0 34px; } h1 { margin: 16px 0 0; font-size: 31px; }</style>
       <div>${brand}<h1>The QR code of any page, in one click</h1></div>`,
    ),
  );
  await promo.screenshot({ path: output('promo.png') });
} finally {
  await canvas.close();
  await rm(folder, { recursive: true, force: true });
}
