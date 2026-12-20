import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { createServer } from 'node:http';
import { createRequire } from 'node:module';
import type { AddressInfo } from 'node:net';
import { tmpdir } from 'node:os';
import path from 'node:path';

import { type BrowserContext, type Page, test as base, type Worker } from '@playwright/test';
import type jsQR from 'jsqr';

import { launch, workerOf } from './launch.ts';

interface Options {
  /** Folder of `_locales` to run the extension in. */
  lang: string;
}

interface Fixtures {
  context: BrowserContext;
  worker: Worker;
  /** Address of a page of the extension. */
  extension: (path: string) => string;
  /** An ordinary web page with a link, on this machine. */
  site: string;
}

export { expect } from '@playwright/test';

export const test = base.extend<Options & Fixtures>({
  lang: ['en', { option: true }],

  context: async ({ lang }, use) => {
    const folder = await mkdtemp(path.join(tmpdir(), 'qrevermore-'));
    const context = await launch(folder, lang);
    await use(context);
    await context.close();
    await rm(folder, { recursive: true, force: true });
  },

  worker: async ({ context }, use) => {
    await use(await workerOf(context));
  },

  extension: async ({ worker }, use) => {
    await use((path) => new URL(path, worker.url()).href);
  },

  // Playwright needs the empty pattern to know this fixture depends on no other.
  // eslint-disable-next-line no-empty-pattern
  site: async ({}, use) => {
    const server = createServer((_request, response) => {
      response.setHeader('content-type', 'text/html; charset=utf-8');
      response.end('<!doctype html><title>A page</title><a href="/menu">Menu</a>');
    });
    await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
    await use(`http://127.0.0.1:${(server.address() as AddressInfo).port}/`);
    server.close();
  },
});

/** The decoder as a script: it runs in the page, next to the pixels. */
const DECODER = await readFile(createRequire(import.meta.url).resolve('jsqr'), 'utf8');

/** Reads the code shown on the page, as a phone would. */
export async function scan(page: Page): Promise<string | undefined> {
  await page.locator('#code').waitFor();
  await page.evaluate(DECODER);
  return page.locator('#code').evaluate(async (element) => {
    const image = element as HTMLImageElement;
    await image.decode();
    const size = 400;
    const context = new OffscreenCanvas(size, size).getContext('2d');
    if (!context) throw new Error('Canvas 2D is not available.');
    context.drawImage(image, 0, 0, size, size);
    const { jsQR: decode } = window as unknown as { jsQR: typeof jsQR };
    return decode(context.getImageData(0, 0, size, size).data, size, size)?.data;
  });
}
