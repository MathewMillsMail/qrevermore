import { readFile } from 'node:fs/promises';

import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';

/** A code saved by the generator, as a data URL. */
async function codeOf(page: Page, link: string) {
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Website or link' }).fill(link);
  const pending = page.waitForEvent('download');
  // By keyboard: a click right after the automatic scroll can miss on a busy machine.
  const button = page.getByRole('button', { name: 'Download PNG' }).filter({ visible: true });
  await expect(button).toBeEnabled();
  await button.press('Enter');
  return (await readFile(await (await pending).path())).toString('base64');
}

test('the manifest of each language describes the app', async ({ page, request }) => {
  for (const [prefix, lang] of [
    ['', 'en'],
    ['/fr', 'fr'],
    ['/ar', 'ar'],
  ]) {
    await page.goto(prefix || '/');
    const href = `${prefix}/manifest.webmanifest`;
    await expect(page.locator('link[rel="manifest"]')).toHaveAttribute('href', href);
    const manifest = await (await request.get(href)).json();
    expect(manifest).toMatchObject({ id: '/', lang, start_url: prefix || '/' });
    for (const { url } of manifest.shortcuts) expect((await request.get(url)).ok()).toBe(true);
    for (const { src, sizes } of manifest.screenshots) {
      expect((await request.get(src)).ok(), src).toBe(true);
      const size = await page.evaluate(async (path) => {
        const image = new Image();
        image.src = path;
        await image.decode();
        return `${image.naturalWidth}x${image.naturalHeight}`;
      }, src);
      expect(size).toBe(sizes);
    }
  }
});

test.describe('shares from other apps', () => {
  test.use({ serviceWorkers: 'allow' });

  /** Posts what the system posts when something is shared with the installed app. */
  const share = async (
    page: Page,
    action: string,
    fields: Record<string, string>,
    png?: string,
  ) => {
    await page.evaluate(
      async ({ action, fields, png }) => {
        const form = document.createElement('form');
        Object.assign(form, { action, method: 'post', enctype: 'multipart/form-data' });
        for (const [name, value] of Object.entries(fields)) {
          const input = document.createElement('input');
          Object.assign(input, { name, value });
          form.append(input);
        }
        if (png) {
          const files = new DataTransfer();
          const bytes = Uint8Array.from(atob(png), (c) => c.charCodeAt(0));
          files.items.add(new File([bytes], 'code.png', { type: 'image/png' }));
          const input = document.createElement('input');
          input.type = 'file';
          input.name = 'image';
          input.files = files.files;
          form.append(input);
        }
        document.body.append(form);
        form.submit();
      },
      { action, fields, png },
    );
  };

  test('open the generator or the reader, even offline', async ({ page, context }) => {
    const png = await codeOf(page, 'https://example.com/shared');
    await page.goto('/fr');
    await page.evaluate(async () => {
      await navigator.serviceWorker.ready;
      for (let i = 0; i < 50; i++) {
        const name = (await caches.keys()).find((key) => key.startsWith('qrevermore-pages-'));
        const kept = name ? await (await caches.open(name)).keys() : [];
        const paths = kept.map((request) => new URL(request.url).pathname);
        // The page itself may not be controlled, when it was loading as the worker took over: the
        // worker still answers its next navigation, which is what a share is.
        if (paths.includes('/fr') && paths.includes('/fr/qr-code-reader')) return;
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
      throw new Error('The tool pages were not kept.');
    });
    await context.setOffline(true);

    await share(page, '/fr/share', { title: 'Menu', text: 'Le menu : https://example.com/menu.' });
    await expect(page.getByRole('textbox', { name: 'Site web ou lien' })).toHaveValue(
      'https://example.com/menu',
    );
    await expect(page).toHaveURL(/\/fr$/);

    await share(page, '/fr/share', {}, png);
    await expect(page.getByTestId('reader-text')).toHaveText('https://example.com/shared');
    await expect(page).toHaveURL(/\/fr\/qr-code-reader$/);
    // The image is gone once read.
    expect(
      await page.evaluate(async () => (await caches.match('/shared-image')) === undefined),
    ).toBe(true);
    await context.setOffline(false);
  });
});

test('an image opened with the installed app is read', async ({ page }) => {
  const png = await codeOf(page, 'https://example.com/file');
  await page.addInitScript((data) => {
    const bytes = Uint8Array.from(atob(data), (c) => c.charCodeAt(0));
    const file = new File([bytes], 'code.png', { type: 'image/png' });
    Object.defineProperty(window, 'launchQueue', {
      value: {
        setConsumer: (consumer: (params: unknown) => void) =>
          consumer({ files: [{ getFile: async () => file }] }),
      },
    });
  }, png);
  await page.goto('/qr-code-reader');
  await expect(page.getByTestId('reader-text')).toHaveText('https://example.com/file');
});

test.describe('install button', () => {
  const button = (page: Page) =>
    page.getByRole('button', { name: /^Install/ }).filter({ visible: true });

  test('shows when the browser can install, and opens its dialog', async ({ page, isMobile }) => {
    await page.goto('/');
    await page.locator('[data-generator][data-interactive]').waitFor();
    await expect(page.getByRole('button', { name: /^Install/ })).toHaveCount(0);
    await page.evaluate(() => {
      const event = new Event('beforeinstallprompt', { cancelable: true });
      Object.assign(event, { prompt: async () => Object.assign(window, { prompted: true }) });
      window.dispatchEvent(event);
    });
    if (isMobile) await page.getByRole('button', { name: 'Menu' }).click();
    await expect(button(page)).toBeVisible();
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    await button(page).click();
    expect(await page.evaluate(() => 'prompted' in window)).toBe(true);
    await expect(button(page)).toHaveCount(0);
  });

  test('gives the steps on an iPhone', async ({ browser }) => {
    const context = await browser.newContext({
      viewport: { width: 390, height: 844 },
      userAgent:
        'Mozilla/5.0 (iPhone; CPU iPhone OS 18_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.5 Mobile/15E148 Safari/604.1',
    });
    const page = await context.newPage();
    await page.goto('/');
    await page.getByRole('button', { name: 'Menu' }).click();
    await button(page).click();
    await expect(page.getByText('“Add to Home Screen”').filter({ visible: true })).toBeVisible();
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    await context.close();
  });
});
