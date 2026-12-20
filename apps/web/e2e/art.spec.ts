import { readFile } from 'node:fs/promises';

import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';
import { Resvg } from '@resvg/resvg-js';

import { scan } from './helpers.ts';

/** A small landscape: light, dark and middle tones, wider than tall. */
const PICTURE = new Resvg(
  `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="480"><rect width="640" height="480" fill="#7dd3fc"/><circle cx="320" cy="210" r="130" fill="#f59e0b"/><circle cx="320" cy="210" r="60" fill="#7c2d12"/><path d="M0 380l160-120 140 110 120-90 220 120v80H0z" fill="#166534"/></svg>`,
)
  .render()
  .asPng();

/** A fine checkerboard: the hardest kind of picture, its squares being as small as the dots. */
const CHECKERBOARD = new Resvg(
  `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="640"><defs><pattern id="p" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M0 0h16v16H0zM16 16h16v16H16z"/></pattern></defs><rect width="640" height="640" fill="#fff"/><rect width="640" height="640" fill="url(#p)"/></svg>`,
)
  .render()
  .asPng();

async function openArt(page: Page, path = '/', button = 'Art mode') {
  await page.goto(path);
  await page.locator('[data-generator][data-interactive]').waitFor();
  await page.locator('input[inputmode="url"]').first().fill('qrevermore.com/menu');
  await page.getByRole('button', { name: button }).filter({ visible: true }).click();
  const dialog = page.getByRole('dialog', { name: button });
  await expect(dialog).toBeVisible();
  return dialog;
}

const take = (dialog: ReturnType<Page['getByRole']>, buffer = PICTURE) =>
  dialog
    .getByTestId('art-file')
    .setInputFiles({ name: 'picture.png', mimeType: 'image/png', buffer });

test('a picture shows through a code that scans, as PNG, SVG and PDF', async ({ page }) => {
  const dialog = await openArt(page);
  await expect(dialog.getByRole('button', { name: 'Download PNG' })).toBeHidden();
  await take(dialog);
  await expect(dialog.getByTestId('art-check')).toContainText('Checked: it scans');
  expect((await new AxeBuilder({ page }).include('dialog[open]').analyze()).violations).toEqual([]);

  const save = async (name: string) => {
    const pending = page.waitForEvent('download');
    await dialog.getByRole('button', { name }).click();
    return pending;
  };
  expect(await scan(page, await save('Download PNG'))).toBe('https://qrevermore.com/menu');
  const svg = await readFile(await (await save('Download SVG')).path(), 'utf8');
  expect(svg).toContain('href="data:image/jpeg;base64,');
  const pdf = await readFile(await (await save('Download PDF')).path());
  expect(pdf.subarray(0, 8).toString()).toBe('%PDF-1.4');
});

test('the downloads stay off while the code fails, and one click raises the contrast', async ({
  page,
}) => {
  const dialog = await openArt(page);
  await take(dialog, CHECKERBOARD);
  const slider = dialog.getByRole('slider', { name: 'Contrast strength' });
  await expect(dialog.getByTestId('art-check')).toContainText('the downloads are off');
  for (const name of ['Download PNG', 'Download SVG', 'Download PDF'])
    await expect(dialog.getByRole('button', { name })).toBeDisabled();
  await dialog.getByRole('button', { name: 'More contrast' }).click();
  await expect(dialog.getByTestId('art-check')).toContainText('Checked: it scans');
  expect(Number(await slider.inputValue())).toBeGreaterThan(40);
  await expect(dialog.getByRole('button', { name: 'Download PNG' })).toBeEnabled();
});

test('a file that is not an image is refused', async ({ page }) => {
  const dialog = await openArt(page);
  await dialog
    .getByTestId('art-file')
    .setInputFiles({ name: 'a.txt', mimeType: 'text/plain', buffer: Buffer.from('hello') });
  await expect(dialog.getByRole('alert')).toContainText('isn’t an image');
});

test('works in Arabic, right to left', async ({ page }) => {
  const dialog = await openArt(page, '/ar', 'الوضع الفني');
  await take(dialog);
  await expect(dialog.getByTestId('art-check')).toContainText('تم التحقق');
  expect((await new AxeBuilder({ page }).include('dialog[open]').analyze()).violations).toEqual([]);
});
