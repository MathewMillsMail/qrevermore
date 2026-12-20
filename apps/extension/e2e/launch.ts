import { cp, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { type BrowserContext, chromium, type Worker } from '@playwright/test';

const DIST = fileURLToPath(new URL('../dist/chrome', import.meta.url));

/**
 * Starts Chromium with the built extension in one language. The texts follow the language of the
 * browser's interface, which is the system's on a Mac: a copy of the extension, in `folder`, that
 * only has this language gives the same result on every machine.
 */
export async function launch(
  folder: string,
  lang: string,
  options: Parameters<typeof chromium.launchPersistentContext>[1] = {},
): Promise<BrowserContext> {
  const extension = path.join(folder, `extension-${lang}`);
  await cp(DIST, extension, { recursive: true });
  for (const name of await readdir(path.join(extension, '_locales'))) {
    if (name !== lang) await rm(path.join(extension, '_locales', name), { recursive: true });
  }
  const file = path.join(extension, 'manifest.json');
  const manifest = JSON.parse(await readFile(file, 'utf8')) as Record<string, unknown>;
  await writeFile(file, JSON.stringify({ ...manifest, default_locale: lang }));
  return chromium.launchPersistentContext('', {
    channel: 'chromium',
    ...options,
    args: [
      // For `Extensions.triggerAction`, a click on the toolbar button.
      '--enable-unsafe-extension-debugging',
      `--disable-extensions-except=${extension}`,
      `--load-extension=${extension}`,
    ],
  });
}

export const workerOf = async (context: BrowserContext): Promise<Worker> =>
  context.serviceWorkers()[0] ?? (await context.waitForEvent('serviceworker'));
