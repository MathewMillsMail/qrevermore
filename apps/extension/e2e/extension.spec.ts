import { readFile } from 'node:fs/promises';

import { AxeBuilder } from '@axe-core/playwright';
import type { BrowserContext, Page, Worker } from '@playwright/test';
import { createQrSvg } from '@qrevermore/qr';

import { expect, scan, test } from './fixtures.ts';

/** A real click: it gives the `activeTab` permission, which `chrome.action.openPopup()` doesn't. */
async function clickToolbar(context: BrowserContext, worker: Worker, site: string) {
  const browser = await context.browser()?.newBrowserCDPSession();
  if (!browser) throw new Error('No browser session.');
  const { targetInfos } = await browser.send('Target.getTargets', { filter: [{ type: 'tab' }] });
  const tab = targetInfos.find((target) => target.url.startsWith(site));
  // The command is missing from Playwright's types.
  await (browser.send as (method: string, params: object) => Promise<unknown>)(
    'Extensions.triggerAction',
    { id: new URL(worker.url()).host, targetId: tab?.targetId },
  );
}

test('a click on the toolbar button makes the code of the open tab', async ({
  context,
  worker,
  extension,
  site,
}) => {
  // Reads the popup, which Playwright doesn't see as a page.
  const helper = await context.newPage();
  await helper.goto(extension('popup.html'));
  const page = await context.newPage();
  await page.goto(`${site}menu?table=4`);
  await page.bringToFront();

  await clickToolbar(context, worker, site);

  await expect
    .poll(() =>
      helper.evaluate(() =>
        chrome.extension.getViews({ type: 'popup' }).map((view) => {
          const field = view.document.querySelector('textarea');
          const code = view.document.querySelector('img#code') as HTMLImageElement | null;
          return { value: field?.value, alt: code?.alt, shown: code?.hidden === false };
        }),
      ),
    )
    .toEqual([
      { value: `${site}menu?table=4`, alt: `QR code for ${site}menu?table=4`, shown: true },
    ]);
});

test('the menu of a link opens its code in a window', async ({ context, worker }) => {
  const opened = context.waitForEvent('page');
  await worker.evaluate(() => {
    // The native menu is out of reach of the tests: send the event its click sends.
    const clicked = chrome.contextMenus.onClicked as unknown as {
      dispatch: (info: object) => void;
    };
    clicked.dispatch({ menuItemId: 'link', linkUrl: 'https://example.com/menu' });
  });
  const page = await opened;
  expect(await scan(page)).toBe('https://example.com/menu');
  expect(page.url()).not.toContain('example.com');

  // The window keeps its code when it is reloaded.
  await page.reload();
  expect(await scan(page)).toBe('https://example.com/menu');
});

test('the menu of a selection makes a text code', async ({ context, worker }) => {
  const opened = context.waitForEvent('page');
  await worker.evaluate(() => {
    const clicked = chrome.contextMenus.onClicked as unknown as {
      dispatch: (info: object) => void;
    };
    clicked.dispatch({ menuItemId: 'selection', selectionText: 'Table 4, 8 pm ☕' });
  });
  const page = await opened;
  expect(await scan(page)).toBe('Table 4, 8 pm ☕');
  await expect(
    page.getByRole('img', { name: 'QR code with text: Table 4, 8 pm ☕' }),
  ).toBeVisible();
});

test('styles, downloads, copy and the link to the site', async ({ context, extension }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const page = await context.newPage();
  const errors: string[] = [];
  page.on('console', (line) => line.type() === 'error' && errors.push(line.text()));
  page.on('pageerror', (error) => errors.push(String(error)));
  const requests: string[] = [];
  page.on('request', (request) => requests.push(request.url()));

  await page.goto(extension('popup.html'));
  // The page of the extension itself has no web address.
  await expect(page.getByText('This page has no web address to share.')).toBeVisible();
  await expect(page.getByRole('button', { name: 'Download PNG' })).toBeDisabled();

  await page.getByLabel('Link or text').fill('https://example.com/a');
  for (const style of await page.getByRole('radio').all()) {
    await style.check();
    expect(await scan(page)).toBe('https://example.com/a');
  }
  await page.getByRole('radio', { name: 'Ocean' }).check();

  const png = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download PNG' }).click();
  const pngFile = await png;
  expect(pngFile.suggestedFilename()).toBe('qrevermore-url-example-com.png');
  const data = await readFile(await pngFile.path());
  expect(data.subarray(1, 4).toString()).toBe('PNG');
  expect(data.readUInt32BE(16)).toBe(1024);
  await expect(page.getByText('Downloaded')).toBeVisible();

  const svg = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download SVG' }).click();
  const svgFile = await svg;
  expect(svgFile.suggestedFilename()).toBe('qrevermore-url-example-com.svg');
  expect(await readFile(await svgFile.path(), 'utf8')).toContain('#2563eb');

  await page.getByRole('button', { name: 'Copy image' }).click();
  await expect(page.getByText('Image copied')).toBeVisible();
  expect(
    await page.evaluate(async () => (await navigator.clipboard.read()).flatMap((i) => i.types)),
  ).toEqual(['image/png']);

  await expect(page.getByRole('link', { name: 'Open in QRevermore' })).toHaveAttribute(
    'href',
    /^https:\/\/qrevermore\.com\/\?utm_source=extension&utm_medium=referral#d=[\w-]+$/,
  );

  // The style is remembered, not the content.
  await page.reload();
  await expect(page.getByRole('radio', { name: 'Ocean' })).toBeChecked();
  await expect(page.getByLabel('Link or text')).toHaveValue('');

  await page.getByLabel('Link or text').fill('x'.repeat(3000));
  await expect(page.getByText('Too much content for one QR code.')).toBeVisible();

  expect(errors).toEqual([]);
  expect(requests.filter((url) => !/^(chrome-extension|blob):/.test(url))).toEqual([]);
});

/** A picture of a page with these codes, as a `data:` address. */
async function picture(page: Page, texts: string[]) {
  const images = texts.map(
    (text) =>
      `<img width="220" src="data:image/svg+xml,${encodeURIComponent(createQrSvg({ type: 'text', text }).svg)}">`,
  );
  await page.setContent(`<body style="display:flex;gap:80px;padding:60px">${images.join('')}`);
  return `data:image/png;base64,${(await page.screenshot()).toString('base64')}`;
}

const SCAM = 'https://paypal.secure-login.top/verify';

test('reads every code of the page from the right-click menu', async ({ context, worker }) => {
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  const image = await picture(await context.newPage(), [
    'https://example.com/menu',
    SCAM,
    'https://qrco.de/abc',
  ]);
  const opened = context.waitForEvent('page');
  await worker.evaluate((data) => {
    // A click sent by a test gives no `activeTab` permission: the picture is given instead.
    chrome.tabs.captureVisibleTab = () => Promise.resolve(data);
    const clicked = chrome.contextMenus.onClicked as unknown as {
      dispatch: (info: object, tab: object) => void;
    };
    clicked.dispatch({ menuItemId: 'read' }, { windowId: 1 });
  }, image);
  const page = await opened;
  await expect(page.getByText('QR codes found: 3')).toBeVisible();

  const card = (text: string) => page.getByRole('listitem').filter({ hasText: text });
  await expect(card('example.com/menu').getByText('This code won’t expire')).toBeVisible();
  await expect(card(SCAM).getByText('this link looks like phishing')).toBeVisible();
  await expect(card('qrco.de/abc').getByText('This code may stop working')).toBeVisible();
  // A copy of a code that can expire would expire with it.
  await expect(card('qrco.de/abc').getByRole('button', { name: 'Make a static code' })).toHaveCount(
    0,
  );
  await expect(
    card('example.com/menu').getByRole('link', { name: 'Open the link' }),
  ).toHaveAttribute('href', 'https://example.com/menu');

  await card('example.com/menu').getByRole('button', { name: 'Copy the content' }).click();
  await expect(card('example.com/menu').getByRole('button', { name: 'Copied' })).toBeVisible();
  expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
    'https://example.com/menu',
  );

  // Kept for a reload, without the picture.
  await page.reload();
  await expect(page.getByText('QR codes found: 3')).toBeVisible();

  await card('example.com/menu').getByRole('button', { name: 'Make a static code' }).click();
  expect(await scan(page)).toBe('https://example.com/menu');
});

test('says so when the browser hides the page', async ({ context, worker }) => {
  const opened = context.waitForEvent('page');
  await worker.evaluate(() => {
    const clicked = chrome.contextMenus.onClicked as unknown as {
      dispatch: (info: object, tab: object) => void;
    };
    // No permission here: the real answer of the browser is a refusal.
    clicked.dispatch({ menuItemId: 'read' }, {});
  });
  await expect((await opened).getByText('The browser doesn’t let extensions see')).toBeVisible();
});

test('reads a pasted screenshot, and removes trackers', async ({ context, extension }) => {
  const image = await picture(await context.newPage(), ['https://example.com/?id=4&utm_source=x']);
  const page = await context.newPage();
  await page.goto(extension('popup.html'));
  await page.evaluate((data) => {
    const bytes = Uint8Array.from(atob(data.split(',')[1] ?? ''), (c) => c.charCodeAt(0));
    const clipboardData = new DataTransfer();
    clipboardData.items.add(new File([bytes], 'shot.png', { type: 'image/png' }));
    document.dispatchEvent(new ClipboardEvent('paste', { clipboardData, bubbles: true }));
  }, image);
  await expect(page.getByText('QR codes found: 1')).toBeVisible();
  await page.getByRole('button', { name: 'Make a static code' }).click();

  await page.getByRole('button', { name: 'Remove trackers' }).click();
  await expect(page.getByLabel('Link or text')).toHaveValue('https://example.com/?id=4');
  expect(await scan(page)).toBe('https://example.com/?id=4');
  await expect(page.getByRole('button', { name: 'Remove trackers' })).toBeHidden();
});

test('a click, then "Read", reads the open tab with no other permission', async ({
  context,
  worker,
  extension,
  site,
}) => {
  const helper = await context.newPage();
  await helper.goto(extension('popup.html'));
  const page = await context.newPage();
  await page.goto(site);
  await picture(page, ['https://example.com/on-the-page']);
  await page.bringToFront();
  await clickToolbar(context, worker, site);

  const popup = () =>
    helper.evaluate(() => {
      const [view] = chrome.extension.getViews({ type: 'popup' });
      const read = view?.document.getElementById('show-read');
      if (read?.getAttribute('aria-pressed') === 'false') read.click();
      return view?.document.querySelector('#codes .content')?.textContent ?? '';
    });
  await expect.poll(popup).toBe('https://example.com/on-the-page');
});

for (const colorScheme of ['light', 'dark'] as const) {
  test(`is accessible (${colorScheme})`, async ({ context, extension }) => {
    const page = await context.newPage();
    await page.emulateMedia({ colorScheme });
    await page.goto(extension('popup.html'));
    await page.getByLabel('Link or text').fill('https://example.com');
    await page.locator('#code').waitFor();
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

    await page.evaluate(
      (texts) => {
        sessionStorage.setItem('kept', JSON.stringify(texts));
      },
      ['https://example.com', SCAM, 'https://bit.ly/abc', 'x '.repeat(800)],
    );
    await page.goto(extension('popup.html?read=kept'));
    await page.getByText('QR codes found: 4').waitFor();
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  });
}
