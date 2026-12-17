import { readFile } from 'node:fs/promises';

import AxeBuilder from '@axe-core/playwright';
import { type Download, type Page, expect, test } from '@playwright/test';
import jsQR from 'jsqr';

import { openCustomize, pickMoreType } from './helpers.ts';

/** Draws a downloaded PNG in the page at its own aspect, then decodes it like a phone camera. */
async function scan(page: Page, download: Download): Promise<string | undefined> {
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

async function downloadPng(page: Page) {
  await expect(page.getByTestId('scan-badge')).toHaveText('Checked: it scans.');
  const pending = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download PNG' }).filter({ visible: true }).click();
  return pending;
}

test('an email code opens a prefilled message', async ({ page }) => {
  await page.goto('/');
  await pickMoreType(page, 'Email');
  await page.getByRole('textbox', { name: 'Email address' }).fill('hello@example.com');
  await page.getByRole('textbox', { name: 'Subject' }).fill('Table for 4');
  await expect(
    page.getByRole('img', { name: 'QR code to write to hello@example.com' }),
  ).toBeVisible();
  expect(await scan(page, await downloadPng(page))).toBe(
    'mailto:hello@example.com?subject=Table%20for%204',
  );
});

test('WhatsApp asks for the international number', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('radio', { name: 'WhatsApp' }).check();
  const number = page.getByRole('textbox', { name: 'Phone number' });
  await number.fill('06 12 34 56 78');
  await number.blur();
  await expect(number).toHaveAttribute('aria-invalid', 'true');
  await number.fill('+33 6 12 34 56 78');
  await page.getByRole('textbox', { name: 'Message' }).fill('Bonjour');
  expect(await scan(page, await downloadPng(page))).toBe('https://wa.me/33612345678?text=Bonjour');
});

test('an event scans as a VEVENT, and a place as a maps link', async ({ page }) => {
  await page.goto('/');
  await pickMoreType(page, 'Event');
  await page.getByRole('textbox', { name: 'Event name' }).fill('Soirée jazz');
  await page.getByLabel('Starts').fill('2026-12-24T19:30');
  const event = await scan(page, await downloadPng(page));
  expect(event?.split('\r\n')).toEqual([
    'BEGIN:VEVENT',
    'SUMMARY:Soirée jazz',
    'DTSTART:20261224T193000',
    'DTEND:20261224T203000',
    'END:VEVENT',
  ]);

  await pickMoreType(page, 'Location');
  await page
    .getByRole('textbox', { name: 'Address, place or coordinates' })
    .fill('48.8584, 2.2945');
  expect(await scan(page, await downloadPng(page))).toBe(
    'https://www.google.com/maps/search/?api=1&query=48.8584%2C2.2945',
  );
});

test('a framed code with a call to action is taller, and still scans', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('radio', { name: 'Wi-Fi' }).check();
  await page.getByRole('textbox', { name: 'Network name' }).fill('Home');
  await page.getByLabel('Password', { exact: true }).fill('secret123');
  await openCustomize(page, 'Frame');
  await page.getByRole('checkbox', { name: 'Add a frame with a call to action' }).check();
  await expect(page.getByRole('textbox', { name: 'Frame text' })).toHaveValue('Scan for Wi-Fi');

  const download = await downloadPng(page);
  const size = await page.evaluate(
    async (base64) => {
      const image = new Image();
      image.src = `data:image/png;base64,${base64}`;
      await image.decode();
      return [image.naturalWidth, image.naturalHeight];
    },
    (await readFile(await download.path())).toString('base64'),
  );
  expect(size[0]).toBe(1024);
  expect(size[1]).toBeGreaterThan(1024);
  expect(await scan(page, download)).toBe('WIFI:T:WPA;S:Home;P:secret123;;');
});

test('the new forms and the frame have no accessibility violations (RTL)', async ({ page }) => {
  await page.goto('/ar');
  await pickMoreType(page, 'حدث', 'أنواع أخرى');
  await openCustomize(page, 'الإطار', 'تخصيص');
  // The open groups of the picker are audited too.
  await page.getByRole('button', { name: 'أنواع أخرى' }).click();
  await page.getByRole('checkbox', { name: 'إضافة إطار مع دعوة لاتخاذ إجراء' }).check();
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(
    results.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' | ')}`),
  ).toEqual([]);
});

test('a social profile, a Google review and a SEPA transfer scan as expected', async ({ page }) => {
  await page.goto('/');
  await pickMoreType(page, 'Social media');
  await page.getByRole('combobox', { name: 'Network' }).selectOption('tiktok');
  await page.getByRole('textbox', { name: 'Username or profile link' }).fill('@marie.dupont');
  expect(await scan(page, await downloadPng(page))).toBe('https://www.tiktok.com/@marie.dupont');

  await page.getByRole('radio', { name: 'Google review' }).check();
  await page
    .getByRole('textbox', { name: 'Place ID or review link' })
    .fill('ChIJN1t_tDeuEmsRUsoyG83frY4');
  expect(await scan(page, await downloadPng(page))).toBe(
    'https://search.google.com/local/writereview?placeid=ChIJN1t_tDeuEmsRUsoyG83frY4',
  );

  await pickMoreType(page, 'SEPA payment');
  await page.getByRole('textbox', { name: 'Beneficiary' }).fill('Red Cross');
  const iban = page.getByRole('textbox', { name: 'IBAN' });
  await iban.fill('FR76 3000 6000 0112 3456 7890 188');
  await iban.blur();
  await expect(iban).toHaveAttribute('aria-invalid', 'true');
  await iban.fill('FR76 3000 6000 0112 3456 7890 189');
  await page.getByRole('textbox', { name: 'Amount in euros (optional)' }).fill('25,50');
  expect(await scan(page, await downloadPng(page))).toBe(
    'BCD\n002\n1\nSCT\n\nRed Cross\nFR7630006000011234567890189\nEUR25.50',
  );
});

test('the payment form has no accessibility violations (RTL)', async ({ page }) => {
  await page.goto('/ar/sepa');
  await expect(page.getByRole('textbox', { name: 'IBAN' })).toBeVisible();
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(results.violations.map((v) => v.id)).toEqual([]);
});

test('the type picker shows the most used types, then the others in groups', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-generator][data-interactive]').waitFor();
  const radios = page.getByRole('group', { name: 'What should the code open?' }).getByRole('radio');
  await expect(radios).toHaveCount(6);
  const more = page.getByRole('button', { name: 'More types' });
  await more.click();
  await expect(more).toHaveAttribute('aria-expanded', 'true');
  const messages = page.getByRole('group', { name: 'Messages' });
  await expect(messages.getByRole('radio')).toHaveCount(3);

  // The arrow keys browse the groups, which stay open.
  await messages.getByRole('radio', { name: 'Email' }).focus();
  await page.keyboard.press('Space');
  await page.keyboard.press('ArrowRight');
  await expect(messages.getByRole('radio', { name: 'SMS' })).toBeChecked();
  await expect(messages).toBeVisible();

  // A click chooses: the groups close, and the choice stays visible and focused.
  await page.getByRole('radio', { name: 'SEPA payment' }).click();
  await expect(messages).toBeHidden();
  await expect(radios).toHaveCount(7);
  await expect(page.getByRole('radio', { name: 'SEPA payment' })).toBeChecked();
  await expect(page.getByRole('radio', { name: 'SEPA payment' })).toBeFocused();

  // No sideways scrolling, on any screen.
  const overflows = await page
    .getByRole('group', { name: 'What should the code open?' })
    .evaluate((element) => element.scrollWidth > element.clientWidth);
  expect(overflows).toBe(false);
});

test('leaving a field that was just filled never flashes its old error', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('radio', { name: 'Wi-Fi' }).check();
  await page.getByRole('textbox', { name: 'Network name' }).fill('Home');
  await expect(page.getByTestId('qr-status')).toHaveText(
    'Enter the password, or choose an open network.',
  );
  await page.evaluate(() => {
    const form = document.querySelector('[data-generator] > div') as HTMLElement;
    Object.assign(window, { flashes: 0 });
    new MutationObserver(() => {
      if (form.textContent?.includes('Enter the password'))
        (window as unknown as { flashes: number }).flashes++;
    }).observe(form, { childList: true, subtree: true });
  });
  const password = page.getByLabel('Password', { exact: true });
  await password.fill('secret123');
  await password.press('Tab');
  await expect(page.getByTestId('scan-badge')).toHaveText('Checked: it scans.');
  expect(await page.evaluate(() => (window as unknown as { flashes: number }).flashes)).toBe(0);
});
