#!/usr/bin/env node
// Builds dist/chrome and dist/firefox (folders to load unpacked) and a ZIP of each for the stores.
// The code is bundled but not minified, so store reviewers can read it.
import { mkdir, readdir, readFile, rm, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { Resvg } from '@resvg/resvg-js';
import { build } from 'esbuild';

import { zip } from '../../web/lib/batch/zip.ts';
import { ICON_SIZES, manifest, type Target, TARGETS } from '../src/manifest.ts';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file: string) => readFile(path.join(root, file));
const { version } = JSON.parse(String(await read('package.json'))) as { version: string };

/** The logo of the site. The 128 px icon has the margin the Chrome Web Store asks for. */
const logo = String(await read('../web/app/icon.svg'));
function icon(size: number): Uint8Array {
  const svg =
    size === 128
      ? logo.replace('viewBox="0 0 64 64"', 'viewBox="-10.667 -10.667 85.333 85.333"')
      : logo;
  if (size === 128 && svg === logo) throw new Error('app/icon.svg must have a 64 × 64 viewBox.');
  return new Resvg(svg, { fitTo: { mode: 'width', value: size } }).render().asPng();
}

/** Our texts are in Brazilian Portuguese; the stores only know the two regional codes. */
const FOLDERS: Record<string, string[]> = { pt: ['pt_BR', 'pt_PT'] };

async function locales(): Promise<Map<string, Uint8Array>> {
  const files = new Map<string, Uint8Array>();
  for (const file of (await readdir(path.join(root, 'locales'))).sort()) {
    const lang = path.basename(file, '.json');
    const texts = JSON.parse(String(await read(`locales/${file}`))) as Record<string, string>;
    const messages = Object.fromEntries(
      Object.entries({ lang, ...texts }).map(([key, message]) => [key, { message }]),
    );
    const data = Buffer.from(`${JSON.stringify(messages, null, 2)}\n`);
    for (const folder of FOLDERS[lang] ?? [lang])
      files.set(`_locales/${folder}/messages.json`, data);
  }
  return files;
}

async function scripts(target: Target): Promise<Map<string, Uint8Array>> {
  const result = await build({
    absWorkingDir: root,
    entryPoints: ['src/popup.ts', 'src/background.ts'],
    outdir: 'out',
    bundle: true,
    write: false,
    format: 'esm',
    target: target === 'chrome' ? 'chrome120' : 'firefox142',
    charset: 'utf8',
  });
  return new Map(result.outputFiles.map((file) => [path.basename(file.path), file.contents]));
}

/** The licenses of the code in the bundle: this project, its QR encoder and its decoder. */
async function licenses(): Promise<Uint8Array> {
  const engine = createRequire(path.join(root, '../../packages/qr/package.json'));
  const uqr = path.resolve(path.dirname(engine.resolve('uqr')), '..', 'LICENSE');
  const jsqr = path.resolve(path.dirname(engine.resolve('jsqr')), '..', 'LICENSE');
  const parts = [
    `QRevermore\n\n${await read('../../LICENSE')}`,
    `uqr\n\n${await readFile(uqr)}`,
    `jsQR\n\n${await readFile(jsqr)}`,
  ];
  return Buffer.from(parts.join(`\n${'-'.repeat(80)}\n\n`));
}

await rm(path.join(root, 'dist'), { recursive: true, force: true });
const shared = new Map<string, Uint8Array>([
  ...(await locales()),
  ...ICON_SIZES.map((size): [string, Uint8Array] => [`icons/${size}.png`, icon(size)]),
  ['popup.html', await read('src/popup.html')],
  ['popup.css', await read('src/popup.css')],
  ['LICENSES.txt', await licenses()],
]);
for (const target of TARGETS) {
  const files = new Map<string, Uint8Array>([
    ['manifest.json', Buffer.from(`${JSON.stringify(manifest(target, version), null, 2)}\n`)],
    ...shared,
    ...(await scripts(target)),
  ]);
  for (const [name, data] of files) {
    const file = path.join(root, 'dist', target, name);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, data);
  }
  // A fixed date: the same sources always give the same archive.
  const archive = zip(
    [...files].map(([name, data]) => ({ name, data })),
    new Date(2026, 0, 1),
  );
  const name = `qrevermore-${target}-${version}.zip`;
  await writeFile(path.join(root, 'dist', name), archive);
  console.warn(`extension: dist/${name} (${Math.round(archive.length / 1024)} KB)`);
}
