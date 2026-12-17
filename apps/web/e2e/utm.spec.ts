import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('campaign tags go into the code, and the cleanup leaves them alone', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Website or link' }).fill('example.com/menu?id=4#top');
  const section = page.getByRole('button', { name: 'Track scans in your analytics' });
  await expect(section).toHaveAttribute('aria-expanded', 'false');
  await section.click();
  await page.getByRole('button', { name: 'Table tent', exact: true }).click();
  await expect(page.getByRole('textbox', { name: 'Source (utm_source)' })).toHaveValue(
    'table-tent',
  );
  await expect(page.getByRole('textbox', { name: 'Medium (utm_medium)' })).toHaveValue('qr');
  await page.getByRole('textbox', { name: 'Campaign (utm_campaign)' }).fill('Spring & co');

  const tagged =
    'example.com/menu?id=4&utm_source=table-tent&utm_medium=qr&utm_campaign=Spring%20%26%20co#top';
  await expect(page.getByTestId('utm-link')).toHaveText(tagged);
  await expect(
    page.getByRole('img', { name: `QR code for https://${tagged}` }).first(),
  ).toBeAttached();
  // Tags added on purpose are not offered for removal.
  await expect(page.locator('[data-testid="code-health"]:visible')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Remove tracking parameters' })).toHaveCount(0);
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test('the tagged link can be copied', async ({ page, context }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto('/fr');
  await page.getByRole('textbox', { name: 'Site web ou lien' }).fill('example.com');
  await page.getByRole('button', { name: 'Suivre les scans dans vos statistiques' }).click();
  await page.getByRole('button', { name: 'Affiche', exact: true }).click();
  await page.getByRole('button', { name: 'Copier le lien', exact: true }).click();
  await expect(page.getByText('Lien copié')).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    'example.com/?utm_source=poster&utm_medium=qr',
  );
});

test('one set of tags applies to a whole batch', async ({ page }) => {
  await page.goto('/batch');
  await page
    .getByRole('textbox', { name: 'Links or CSV, one code per row' })
    .fill('qrevermore.com/1\nqrevermore.com/2');
  await page.getByRole('button', { name: 'Track scans in your analytics' }).click();
  await page.getByRole('button', { name: 'Packaging', exact: true }).click();
  await page.getByRole('radio', { name: 'SVG' }).check();
  await expect(page.getByTestId('batch-summary')).toContainText('2 codes ready.');
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});
