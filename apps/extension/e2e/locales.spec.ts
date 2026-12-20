import { expect, test } from './fixtures.ts';

/** Language of the site: folder of `_locales`. */
const FOLDERS = {
  fr: 'fr',
  es: 'es',
  de: 'de',
  pt: 'pt_BR',
  it: 'it',
  nl: 'nl',
  tr: 'tr',
  ar: 'ar',
};

for (const [lang, folder] of Object.entries(FOLDERS)) {
  test.describe(lang, () => {
    test.use({ lang: folder });

    test(`speaks ${lang}, without overflow`, async ({ context, extension }) => {
      const page = await context.newPage();
      await page.setViewportSize({ width: 360, height: 600 });
      await page.goto(extension('popup.html'));
      const html = page.locator('html');
      await expect(html).toHaveAttribute('lang', lang);
      await expect(html).toHaveAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
      await page.locator('textarea').fill('https://example.com');
      await page.locator('#code').waitFor();
      await expect(page.locator('#open')).toHaveAttribute(
        'href',
        new RegExp(
          `^https://qrevermore\\.com/${lang}\\?utm_source=extension&utm_medium=referral#d=`,
        ),
      );
      // Browsers cut a popup at 600 px high.
      const size = await html.evaluate((e) => [e.scrollWidth, document.body.offsetHeight]);
      expect(size[0]).toBe(360);
      expect(size[1]).toBeLessThanOrEqual(600);

      // The longest view: a scam with several signs.
      await page.evaluate((text) => {
        sessionStorage.setItem('kept', JSON.stringify([text]));
      }, 'http://paypal.com@login.secure.account.update.example.top/verify');
      await page.goto(extension('popup.html?read=kept'));
      await expect(page.locator('.box.danger li').first()).toBeVisible();
      expect(await html.evaluate((e) => e.scrollWidth)).toBe(360);
      expect(await page.locator('main').innerText()).not.toMatch(/\{\w+\}/);
    });
  });
}
