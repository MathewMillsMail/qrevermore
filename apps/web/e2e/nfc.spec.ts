import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';

/** A browser with NFC (Chrome on Android); each write waits for `tap` to answer. */
const withNfc = (page: Page) =>
  page.addInitScript(() => {
    const w = window as unknown as Record<string, unknown>;
    const log: unknown[] = [];
    w.nfcLog = log;
    w.NDEFReader = class {
      write(
        message: { records: { data: unknown }[] },
        options: { overwrite: boolean; signal: AbortSignal },
      ) {
        log.push({ record: message.records[0], overwrite: options.overwrite });
        return new Promise<void>((resolve, reject) => {
          w.tap = (error?: string) => (error ? reject(new DOMException('', error)) : resolve());
          options.signal.addEventListener('abort', () =>
            reject(new DOMException('', 'AbortError')),
          );
        });
      }
    };
    navigator.permissions.query = async () => ({ state: 'granted' }) as PermissionStatus;
  });
const tap = (page: Page, error?: string) =>
  page.evaluate((e) => (window as unknown as { tap: (x?: string) => void }).tap(e), error);

test('a link is written to a tag, and a tag with content is kept until asked', async ({ page }) => {
  await withNfc(page);
  await page.goto('/');
  const nfc = page.getByTestId('nfc').filter({ visible: true });
  await page.getByRole('textbox', { name: 'Website or link' }).fill('example.com/menu');
  await nfc.getByRole('button', { name: 'Write to an NFC tag' }).click();
  await expect(nfc).toContainText('Hold the tag');
  await nfc.getByRole('button', { name: 'Cancel' }).click();
  await nfc.getByRole('button', { name: 'Write to an NFC tag' }).click();
  await tap(page, 'NotAllowedError');
  await expect(nfc).toContainText('already has content');
  await nfc.getByRole('button', { name: 'Replace what’s on the tag' }).click();
  await tap(page);
  await expect(nfc).toContainText('Written.');
  const record = { recordType: 'url', data: 'https://example.com/menu' };
  expect(await page.evaluate(() => (window as unknown as { nfcLog: unknown[] }).nfcLog)).toEqual([
    { record, overwrite: false },
    { record, overwrite: false },
    { record, overwrite: true },
  ]);
  const results = await new AxeBuilder({ page }).include('[data-testid="nfc"]').analyze();
  expect(results.violations.map((v) => v.id)).toEqual([]);

  // A Wi-Fi code has no use on a tag.
  await page.getByRole('radio', { name: 'Wi-Fi' }).check();
  await page.getByRole('textbox', { name: 'Network name' }).fill('Home');
  await page.getByLabel('Password', { exact: true }).fill('secret123');
  await expect(page.getByTestId('scan-badge')).toHaveText('Checked: it scans.');
  await expect(nfc).toHaveCount(0);
});

test('without NFC in the browser there is no button', async ({ page }) => {
  await page.addInitScript(() => {
    delete (window as unknown as Record<string, unknown>).NDEFReader;
  });
  await page.goto('/');
  await page.getByRole('textbox', { name: 'Website or link' }).fill('example.com/menu');
  await expect(
    page.getByRole('button', { name: 'Copy link to this design' }).filter({ visible: true }),
  ).toBeEnabled();
  await expect(page.getByTestId('nfc')).toHaveCount(0);
});
