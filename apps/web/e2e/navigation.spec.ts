import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

import { LOCALES } from '../i18n/config.ts';

const NAV = [
  ['Bulk', /\/batch$/],
  ['Reader', /\/qr-code-reader$/],
  ['Guides', /\/guides$/],
  ['FAQ', /\/#faq$/],
  ['Generator', /\/$/],
] as const;

test('the header links to every tool', async ({ page, isMobile }) => {
  await page.goto('/');
  const header = page.getByRole('banner');
  const menu = header.getByRole('button', { name: 'Menu' });
  for (const [name, url] of NAV) {
    if (isMobile) await menu.click();
    const link = header.getByRole('link', { name, exact: true });
    await link.click();
    await expect(page).toHaveURL(url);
    if (isMobile) await expect(page.getByRole('dialog')).toBeHidden();
    else if (name !== 'FAQ') await expect(link).toHaveAttribute('aria-current', 'page');
  }
});

test('the phone menu keeps the focus, closes on Escape and on its backdrop', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto('/ar');
  const menu = page.getByRole('banner').getByRole('button', { name: 'القائمة' });
  const sheet = page.getByRole('dialog');
  await menu.click();
  await expect(sheet).toBeVisible();

  // Right-to-left: the sheet comes from the left edge, the end of the line.
  expect((await sheet.boundingBox())?.x).toBe(0);
  for (const target of await sheet.locator('a, button').all()) {
    expect((await target.boundingBox())?.height).toBeGreaterThanOrEqual(44);
  }
  const audit = await new AxeBuilder({ page }).analyze();
  expect(audit.violations.map((v) => v.id)).toEqual([]);

  // Tab never reaches the page behind the sheet.
  for (let i = 0; i < 10; i += 1) {
    await page.keyboard.press('Tab');
    expect(
      await page.evaluate(() => {
        const active = document.activeElement;
        return active === document.body || active?.closest('dialog') !== null;
      }),
    ).toBe(true);
  }
  await page.keyboard.press('Escape');
  await expect(sheet).toBeHidden();
  await expect(menu).toBeFocused();

  await menu.click();
  await page.mouse.click(360, 400);
  await expect(sheet).toBeHidden();
});

test('a design of the gallery loads in the generator', async ({ page }) => {
  await page.goto('/fr');
  await page.locator('[data-generator][data-interactive]').waitFor();
  await page.getByRole('textbox', { name: 'Site web ou lien' }).fill('example.com/menu');
  const preview = page.getByTestId('qr-preview');
  await expect(preview).toBeVisible();
  for (const [name, color, cta] of [
    ['Restaurant', '#9a3412', 'Scannez pour le menu'],
    ['Hôtel', '#1d4ed8', 'Scannez pour le Wi-Fi'],
  ] as const) {
    await page.getByRole('link', { name: `Utiliser le modèle « ${name} »` }).click();
    await expect
      .poll(async () => decodeURIComponent((await preview.getAttribute('src')) ?? ''))
      .toContain(cta);
    expect(decodeURIComponent((await preview.getAttribute('src')) ?? '')).toContain(color);
    await expect(page.locator('[data-generator]')).toBeFocused();
    await expect(preview).toBeInViewport();
    await expect(page).toHaveURL(/\/fr$/);
  }
});

test('a gallery link works from another page, and unknown templates are ignored', async ({
  page,
}) => {
  await page.goto('/#template=shop');
  await page.getByRole('textbox', { name: 'Website or link' }).fill('example.com');
  await expect
    .poll(async () =>
      decodeURIComponent((await page.getByTestId('qr-preview').getAttribute('src')) ?? ''),
    )
    .toContain('Scan to shop');
  await page.goto('/wifi#template=nope');
  await expect(page).toHaveURL(/\/wifi$/);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
});

test('the gallery shows its designs in every language', async ({ page, request }) => {
  for (const { code } of LOCALES) {
    await page.goto(code === 'en' ? '/' : `/${code}`);
    const images = page.locator('section[aria-labelledby="designs"] img');
    await expect(images).toHaveCount(6);
    for (const src of await images.evaluateAll((all) => all.map((i) => i.getAttribute('src')))) {
      const res = await request.get(src ?? '');
      expect(res.status(), src ?? '').toBe(200);
      expect(res.headers()['content-type']).toContain('image/svg+xml');
    }
  }
});

test('the home page compares a static code with a trial code', async ({ page }) => {
  await page.goto('/');
  const table = page.getByRole('table');
  await expect(table.getByRole('row')).toHaveCount(5);
  await expect(table.getByRole('row', { name: /Does it expire\?/ })).toContainText('Never');
  await expect(
    page.getByRole('main').getByRole('link', { name: 'Open source', exact: true }),
  ).toHaveAttribute('href', 'https://github.com/ibrahim-ih/qrevermore');
});
