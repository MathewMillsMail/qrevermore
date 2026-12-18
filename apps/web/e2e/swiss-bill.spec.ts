import { readFile } from 'node:fs/promises';

import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';

import { downloadPng, scan } from './helpers.ts';

const QR_REFERENCE = '21 00000 00003 13947 14300 09017';

async function fillCreditor(page: Page) {
  const creditor = page.getByRole('group', { name: 'Who is paid' });
  await creditor.getByRole('textbox', { name: 'Name or company' }).fill('Max Muster & Söhne');
  await creditor.getByRole('textbox', { name: 'Street' }).fill('Musterstrasse');
  await creditor.getByRole('textbox', { name: 'Number' }).fill('123');
  await creditor.getByRole('textbox', { name: 'Postal code' }).fill('8000');
  await creditor.getByRole('textbox', { name: 'City' }).fill('Seldwyla');
}

async function open(page: Page) {
  await page.goto('/swiss-qr-bill');
  await page.locator('[data-generator][data-interactive]').waitFor();
}

test('a bill scans as the standard asks, and the design is fixed', async ({ page }) => {
  await open(page);
  await expect(page.getByTestId('fixed-design')).toContainText('black on white');
  await expect(page.getByRole('button', { name: 'Customize' })).toHaveCount(0);

  await page.getByRole('textbox', { name: 'IBAN or QR-IBAN' }).fill('CH44 3199 9123 0008 8901 2');
  await fillCreditor(page);
  await page.getByRole('textbox', { name: 'Amount (optional)' }).fill("1'949.75");

  // A QR-IBAN asks for its own reference, and checks it.
  const reference = page.getByRole('textbox', { name: 'QR reference' });
  await reference.fill('21 00000 00003 13947 14300 09018');
  await reference.blur();
  await expect(reference).toHaveAttribute('aria-invalid', 'true');
  await reference.fill(QR_REFERENCE);
  await expect(reference).not.toHaveAttribute('aria-invalid');

  await page.getByRole('button', { name: 'Who pays (optional)' }).click();
  const debtor = page.getByRole('group', { name: 'Who pays (optional)' });
  await debtor.getByRole('textbox', { name: 'Name or company' }).fill('Simon Muster');
  await debtor.getByRole('textbox', { name: 'Postal code' }).fill('9490');
  const city = debtor.getByRole('textbox', { name: 'City' });
  await city.focus();
  await city.blur();
  await expect(city).toHaveAttribute('aria-invalid', 'true');
  await city.fill('Vaduz');
  await debtor.getByRole('textbox', { name: 'Country' }).fill('li');

  expect((await scan(page, await downloadPng(page)))?.split('\n')).toEqual([
    ...['SPC', '0200', '1', 'CH4431999123000889012'],
    ...['S', 'Max Muster & Söhne', 'Musterstrasse', '123', '8000', 'Seldwyla', 'CH'],
    ...['', '', '', '', '', '', '', '1949.75', 'CHF'],
    ...['S', 'Simon Muster', '', '', '9490', 'Vaduz', 'LI'],
    ...['QRR', '210000000003139471430009017', '', 'EPD'],
  ]);
});

test('the payment part downloads as a PDF, on A4 or alone', async ({ page }) => {
  await open(page);
  await page.getByRole('textbox', { name: 'IBAN or QR-IBAN' }).fill('CH5204835012345671000');
  await fillCreditor(page);
  await page
    .getByRole('button', { name: 'Payment part with receipt (PDF)' })
    .filter({ visible: true })
    .click();
  const dialog = page.getByRole('dialog', { name: 'Payment part with receipt' });
  const svg = async () =>
    decodeURIComponent((await dialog.getByTestId('kit-preview').getAttribute('src')) ?? '');
  await expect.poll(svg).toContain('Separate before paying in');
  await dialog.getByRole('combobox', { name: 'Language of the bill' }).selectOption('it');
  await expect.poll(svg).toContain('Pagabile da (nome/indirizzo)');

  const results = await new AxeBuilder({ page }).include('dialog[open]').analyze();
  expect(results.violations.map((v) => v.id)).toEqual([]);

  const save = async () => {
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      dialog.getByRole('button', { name: 'Download PDF' }).click(),
    ]);
    return {
      name: download.suggestedFilename(),
      pdf: (await readFile(await download.path())).toString('latin1'),
    };
  };
  const a4 = await save();
  expect(a4.name).toBe('qrevermore-swiss-qr-bill-max-muster-sohne-a4.pdf');
  expect(a4.pdf).toMatch(/MediaBox \[0 0 595\.2\d* 841\.8\d*\]/);
  await dialog.getByRole('radio', { name: 'Bill only, to add to an invoice' }).check();
  const part = await save();
  expect(part.pdf).toMatch(/MediaBox \[0 0 595\.2\d* 297\.6\d*\]/);
});

test('the page has no accessibility violations (RTL)', async ({ page }) => {
  await page.goto('/ar/swiss-qr-bill');
  await expect(page.getByRole('textbox', { name: 'IBAN أو QR-IBAN' })).toBeVisible();
  await page.getByRole('button', { name: 'من يدفع (اختياري)' }).click();
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(results.violations.map((v) => v.id)).toEqual([]);
});
