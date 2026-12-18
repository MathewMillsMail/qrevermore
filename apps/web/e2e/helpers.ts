import { readFile } from 'node:fs/promises';

import { type Download, expect, type Page } from '@playwright/test';
import jsQR from 'jsqr';

/** Opens the design options (already open on large screens) on a tab. */
export async function openCustomize(page: Page, tab = 'Templates', title = 'Customize') {
  // Before that, a click could be lost and the panel's first state isn't settled.
  await page.locator('[data-generator][data-interactive]').waitFor();
  const button = page.getByRole('button', { name: title, exact: true });
  if ((await button.getAttribute('aria-expanded')) === 'false') await button.click();
  await expect(page.getByTestId('customize-panel')).toBeVisible();
  await page.getByRole('tab', { name: tab, exact: true }).click();
}

/** Picks a type that is behind "More types". */
export async function pickMoreType(page: Page, name: string, more = 'More types') {
  await page.getByRole('button', { name: more }).click();
  await page.getByRole('radio', { name, exact: true }).click();
  await expect(page.getByRole('radio', { name, exact: true })).toBeChecked();
}

/** Draws a downloaded PNG in the page at its own aspect, then decodes it like a phone camera. */
export async function scan(page: Page, download: Download): Promise<string | undefined> {
  const base64 = (await readFile(await download.path())).toString('base64');
  const { pixels, width, height } = await page.evaluate(async (base64) => {
    const image = new Image();
    image.src = `data:image/png;base64,${base64}`;
    await image.decode();
    const width = 500;
    const height = Math.round((500 * image.naturalHeight) / image.naturalWidth);
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d') as CanvasRenderingContext2D;
    context.fillStyle = '#fff';
    context.fillRect(0, 0, width, height);
    context.drawImage(image, 0, 0, width, height);
    return { pixels: Array.from(context.getImageData(0, 0, width, height).data), width, height };
  }, base64);
  return jsQR(new Uint8ClampedArray(pixels), width, height)?.data;
}

/** Waits for the scan check, then downloads the PNG. */
export async function downloadPng(page: Page) {
  await expect(page.getByTestId('scan-badge')).toHaveText('Checked: it scans.');
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download PNG' }).filter({ visible: true }).click();
  return pending;
}
