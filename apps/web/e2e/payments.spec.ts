import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

import { downloadPng, scan } from './helpers.ts';

test('a Pix code holds the checked key, without accents', async ({ page }) => {
  await page.goto('/pix');
  await page.locator('[data-generator][data-interactive]').waitFor();
  const key = page.getByRole('textbox', { name: 'Pix key' });
  await page.getByRole('combobox', { name: 'Kind of Pix key' }).selectOption('CPF or CNPJ');
  await key.fill('123.456.789-00');
  await key.blur();
  await expect(key).toHaveAttribute('aria-invalid', 'true');
  await key.fill('123.456.789-09');
  await expect(key).not.toHaveAttribute('aria-invalid');
  await page.getByRole('textbox', { name: 'Receiver’s name' }).fill('Padaria São João');
  await page.getByRole('textbox', { name: 'City' }).fill('São Paulo');
  await page.getByRole('textbox', { name: 'Amount in reais (optional)' }).fill('12,50');
  // 99 characters, minus the 18 of the identifier, the 15 of the key and 4 for the description.
  await expect(page.getByText('Up to 62 characters with this key.')).toBeVisible();
  const payload = await scan(page, await downloadPng(page));
  expect(payload).toMatch(
    /^00020126330014br\.gov\.bcb\.pix011112345678909520400005303986540512\.505802BR5916Padaria Sao Joao6009Sao Paulo62070503\*\*\*6304[0-9A-F]{4}$/,
  );
});

test('a UPI code opens the payment link', async ({ page }) => {
  await page.goto('/upi');
  await page.locator('[data-generator][data-interactive]').waitFor();
  await page.getByRole('textbox', { name: 'UPI ID' }).fill('Asha.Stores@okbank');
  await page.getByRole('textbox', { name: 'Payee name' }).fill('Asha Stores');
  await page.getByRole('textbox', { name: 'Amount in rupees (optional)' }).fill('1,25,000');
  await page.getByRole('textbox', { name: 'Note (optional)' }).fill('Order 42');
  expect(await scan(page, await downloadPng(page))).toBe(
    'upi://pay?pa=asha.stores@okbank&pn=Asha%20Stores&am=125000.00&cu=INR&tn=Order%2042',
  );
});

for (const path of ['/ar/pix', '/ar/upi']) {
  test(`${path} has no accessibility violations (RTL)`, async ({ page }) => {
    await page.goto(path);
    await page.locator('[data-generator][data-interactive]').waitFor();
    await expect(page.getByRole('textbox').first()).toBeVisible();
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(results.violations.map((v) => v.id)).toEqual([]);
  });
}
