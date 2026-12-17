import { execFileSync } from 'node:child_process';
import { readFile } from 'node:fs/promises';

import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';

import { openCustomize } from './helpers.ts';

async function save(page: Page, button: string) {
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name: button, exact: true }).filter({ visible: true }).click();
  const download = await pending;
  return { name: download.suggestedFilename(), file: await readFile(await download.path()) };
}

/** Size and top-left pixel (the margin) of an image, as the browser reads it. */
const inspect = (page: Page, file: Buffer, type: string) =>
  page.evaluate(
    async (src) => {
      const image = new Image();
      image.src = src;
      await image.decode();
      const canvas = document.createElement('canvas');
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext('2d');
      context?.drawImage(image, 0, 0);
      return {
        width: canvas.width,
        corner: [...(context?.getImageData(0, 0, 1, 1).data ?? [])],
      };
    },
    `data:image/${type};base64,${file.toString('base64')}`,
  );

test('a transparent design at a custom size: white JPEG, transparent WebP', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Website or link' }).fill('example.com');
  await openCustomize(page, 'Colors');
  await page.getByRole('checkbox', { name: 'Transparent background' }).check();
  await expect(page.getByText('JPEG has no transparency').filter({ visible: true })).toBeVisible();

  await page.getByRole('tab', { name: 'Advanced' }).click();
  await page.getByRole('combobox', { name: 'Image size (PNG, JPEG, WebP)' }).selectOption('custom');
  const width = page.getByRole('textbox', { name: 'Width in pixels' });
  await width.fill('5000');
  await expect(width).toHaveAttribute('aria-invalid', 'true');
  await width.fill('333');
  await expect(width).not.toHaveAttribute('aria-invalid');
  await expect(page.getByTestId('scan-badge')).toHaveText('Checked: it scans.');

  const jpeg = await save(page, 'Download JPEG');
  expect(jpeg.name).toBe('qrevermore-url-example-com.jpg');
  expect(jpeg.file.subarray(0, 3).toString('hex')).toBe('ffd8ff');
  expect(await inspect(page, jpeg.file, 'jpeg')).toEqual({
    width: 333,
    corner: [255, 255, 255, 255],
  });

  const webp = await save(page, 'Download WebP');
  expect(webp.name).toBe('qrevermore-url-example-com.webp');
  expect(webp.file.subarray(8, 12).toString()).toBe('WEBP');
  expect(await inspect(page, webp.file, 'webp')).toEqual({ width: 333, corner: [0, 0, 0, 0] });

  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test('an image too small to scan is saved with a warning', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('radio', { name: 'Text' }).check();
  await page
    .getByRole('textbox', { name: 'Text' })
    .fill('A long text for a tiny image. '.repeat(40));
  await openCustomize(page, 'Advanced');
  await page.getByRole('combobox', { name: 'Image size (PNG, JPEG, WebP)' }).selectOption('custom');
  await page.getByRole('textbox', { name: 'Width in pixels' }).fill('128');
  await save(page, 'Download JPEG');
  await expect(
    page.getByText('Saved, but the code in the image didn’t read back.').filter({ visible: true }),
  ).toBeVisible();
});

test('a browser that cannot write WebP says so', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.toBlob;
    HTMLCanvasElement.prototype.toBlob = function toBlob(done, type, quality) {
      original.call(this, done, type === 'image/webp' ? 'image/png' : type, quality);
    };
  });
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Website or link' }).fill('example.com');
  await page.getByRole('button', { name: 'Download WebP' }).filter({ visible: true }).click();
  await expect(
    page.getByText('This browser can’t make WebP files.').filter({ visible: true }),
  ).toBeVisible();
});

test('the bulk tool makes JPEG and WebP files', async ({ page }) => {
  await page.goto('/batch');
  await page.getByRole('button', { name: 'Load an example' }).click();
  for (const [format, extension, magic] of [
    ['JPEG', 'jpg', 'ffd8ff'],
    ['WebP', 'webp', '524946'],
  ] as const) {
    await page.getByRole('radio', { name: format }).check();
    const pending = page.waitForEvent('download');
    await page.getByRole('button', { name: 'Download ZIP (3 codes)' }).click();
    const listing = execFileSync('python3', [
      '-c',
      'import sys,zipfile;z=zipfile.ZipFile(sys.argv[1]);print(z.namelist()[0],z.read(z.namelist()[0])[:3].hex())',
      await (await pending).path(),
    ]);
    expect(listing.toString().trim()).toBe(`table-1.${extension} ${magic}`);
  }
});
