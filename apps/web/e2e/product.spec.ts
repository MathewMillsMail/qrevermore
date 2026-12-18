import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

import { downloadPng, scan } from './helpers.ts';

test('a product code checks the GTIN and follows the GS1 order', async ({ page }) => {
  await page.goto('/gs1-digital-link');
  await page.locator('[data-generator][data-interactive]').waitFor();
  const gtin = page.getByRole('textbox', { name: 'GTIN (the number under the barcode)' });
  await gtin.fill('9520123456789');
  await gtin.blur();
  await expect(gtin).toHaveAttribute('aria-invalid', 'true');
  await gtin.fill('9 520123 456788');
  await expect(gtin).not.toHaveAttribute('aria-invalid');
  await page.getByRole('textbox', { name: 'Serial number (optional)' }).fill('12345');
  await page.getByRole('textbox', { name: 'Batch or lot (optional)' }).fill('ABC/1');
  await page.getByLabel('Expiry date (optional)').fill('2027-03-31');
  expect(await scan(page, await downloadPng(page))).toBe(
    'https://id.gs1.org/01/09520123456788/10/ABC%2F1/21/12345?17=270331',
  );
});

test('the bulk tool reads a gtin column', async ({ page }) => {
  await page.goto('/batch');
  const list = page.getByRole('textbox', { name: 'Links or CSV, one code per row' });
  await list.fill('name,gtin,lot\nJam,9520123456788,A1\nHoney,9520123456789,A2\n');
  await expect(page.getByText('This GTIN isn’t valid.', { exact: false })).toBeVisible();
});

test('the product page has no accessibility violations (RTL)', async ({ page }) => {
  await page.goto('/ar/gs1-digital-link');
  await page.locator('[data-generator][data-interactive]').waitFor();
  await expect(page.getByPlaceholder('9520123456788')).toBeVisible();
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(results.violations.map((v) => v.id)).toEqual([]);
});
