import {
  DEFAULT_PRESET,
  encodeMatrix,
  isQrError,
  type Preset,
  PRESETS,
  qrFileName,
  renderSvg,
  svgToPng,
} from '@qrevermore/qr';
import { stripTracking } from '@qrevermore/qr/tracking';

import { type ExtensionContent, readContent, webAddress } from './lib/content.ts';
import { blobOf, decodeImage } from './lib/decode.ts';
import { designerLink, readerLink } from './lib/link.ts';
import { isRtl, type MessageKey, t } from './lib/messages.ts';
import type { TakeMessage } from './lib/pending.ts';
import { card } from './reader.ts';

/** The styles of the site that stay clearly different at thumbnail size. */
const CHOICES = ['soft', 'classic', 'emerald', 'ocean', 'plum', 'sunset'] as const;
const PRESET_KEY = 'preset';
const PNG_WIDTH = 1024;

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;
const code = $<HTMLImageElement>('code');
const message = $('message');
const field = $<HTMLTextAreaElement>('content');
const status = $('status');
const open = $<HTMLAnchorElement>('open');
const clean = $<HTMLButtonElement>('clean');
const readStatus = $('read-status');
const buttons = { png: $('png'), svg: $('svg'), copy: $('copy') } as Record<
  'png' | 'svg' | 'copy',
  HTMLButtonElement
>;

const lang = t('lang');
let preset: Preset =
  PRESETS.find((p) => p.id === localStorage.getItem(PRESET_KEY)) ?? DEFAULT_PRESET;
let current: { svg: string; content: ExtensionContent } | null = null;

const draw = (payload: string, look: Preset, quietZone?: number) =>
  renderSvg(encodeMatrix(payload), {
    foreground: look.foreground,
    background: look.background,
    eyeColor: look.eyeColor,
    dotStyle: look.dotStyle,
    eyeStyle: look.eyeStyle,
    ...(quietZone === undefined ? {} : { quietZone }),
  });

/** Shows an SVG from memory, and frees the one it replaces. */
function show(image: HTMLImageElement, svg: string) {
  if (image.src.startsWith('blob:')) URL.revokeObjectURL(image.src);
  image.src = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
}

function errorKey(error: unknown): MessageKey {
  if (isQrError(error) && error.code === 'CONTENT_TOO_LONG') return 'tooLong';
  if (isQrError(error) && error.code === 'EMPTY_CONTENT') return 'blank';
  throw error;
}

function update() {
  status.textContent = '';
  let problem: MessageKey | null = null;
  try {
    const { content, payload } = readContent(field.value);
    current = { svg: draw(payload, preset), content };
    show(code, current.svg);
    const value = payload.length > 80 ? `${payload.slice(0, 80)}…` : payload;
    code.alt = t(content.type === 'url' ? 'altLink' : 'altText').replace('{value}', () => value);
  } catch (error) {
    problem = errorKey(error);
    current = null;
  }
  code.hidden = !current;
  message.textContent = problem ? t(problem) : '';
  for (const button of Object.values(buttons)) button.disabled = !current;
  open.href = designerLink(lang, preset, current?.content ?? null);
  clean.hidden = current?.content.type !== 'url' || stripTracking(field.value) === null;
}

function addPresets() {
  for (const id of CHOICES) {
    const choice = PRESETS.find((p) => p.id === id);
    if (!choice) continue;
    const input = document.createElement('input');
    input.type = 'radio';
    input.name = 'preset';
    input.checked = id === preset.id;
    input.addEventListener('change', () => {
      preset = choice;
      localStorage.setItem(PRESET_KEY, id);
      update();
    });
    const image = document.createElement('img');
    image.alt = t(`preset_${id}`);
    show(image, draw('QR', choice, 2));
    const label = document.createElement('label');
    label.title = image.alt;
    label.append(input, image);
    $('presets').append(label);
  }
}

function save(blob: Blob, name: string) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 10_000);
}

/** Runs an action on the code shown and says how it went. */
function onClick(
  button: HTMLButtonElement,
  action: (code: NonNullable<typeof current>) => Promise<void>,
  done: MessageKey,
  failed: MessageKey,
) {
  button.addEventListener('click', () => {
    if (!current) return;
    status.textContent = '';
    action(current).then(
      () => (status.textContent = t(done)),
      () => (status.textContent = t(failed)),
    );
  });
}

onClick(
  buttons.png,
  async ({ svg, content }) => save(await svgToPng(svg, PNG_WIDTH), qrFileName(content, 'png')),
  'downloaded',
  'downloadError',
);
onClick(
  buttons.svg,
  async ({ svg, content }) =>
    save(new Blob([svg], { type: 'image/svg+xml' }), qrFileName(content, 'svg')),
  'downloaded',
  'downloadError',
);
onClick(
  buttons.copy,
  // The promise goes to the clipboard as is: the click still counts while the image is made.
  ({ svg }) =>
    navigator.clipboard.write([new ClipboardItem({ 'image/png': svgToPng(svg, PNG_WIDTH) })]),
  'copied',
  'copyError',
);

const views = { make: $('make'), read: $('read') };

function showView(name: keyof typeof views) {
  for (const key of ['make', 'read'] as const) {
    views[key].hidden = key !== name;
    $(`show-${key}`).setAttribute('aria-pressed', String(key === name));
  }
}

function showCodes(texts: string[]) {
  readStatus.textContent = texts.length
    ? t('found').replace('{count}', String(texts.length))
    : t('notFound');
  $('codes').replaceChildren(
    ...texts.map((text) =>
      card(text, (value) => {
        field.value = value;
        update();
        showView('make');
        field.focus();
      }),
    ),
  );
}

/** Shows the codes of a picture. Only the last one asked for counts. */
let reading = 0;
async function read(picture: () => Promise<Blob>, failed: MessageKey): Promise<string[]> {
  const turn = ++reading;
  showView('read');
  $('codes').replaceChildren();
  readStatus.textContent = t('reading');
  try {
    const texts = await decodeImage(await picture());
    if (turn === reading) showCodes(texts);
    return texts;
  } catch {
    if (turn === reading) readStatus.textContent = t(failed);
    return [];
  }
}

/** What the open tab shows. The window of a right click isn't a tab worth reading. */
const readTab = () =>
  read(async () => blobOf(await chrome.tabs.captureVisibleTab({ format: 'png' })), 'readError');

/** What the background keeps for this window: given once, so the caller stores it for a reload. */
async function take(id: string): Promise<string> {
  const message: TakeMessage = { kind: 'take', id };
  return String((await chrome.runtime.sendMessage(message)) ?? '');
}

/** The window opened to read a page: keeps the texts for a reload, never the picture. */
async function readGiven(id: string) {
  const kept = sessionStorage.getItem(id);
  if (kept !== null) {
    showView('read');
    showCodes(JSON.parse(kept) as string[]);
    return;
  }
  const texts = await read(async () => blobOf(await take(id)), 'readError');
  sessionStorage.setItem(id, JSON.stringify(texts));
}

/** The link or text of a right click (its own window), or the address of the open tab. */
async function initialValue(id: string | null): Promise<string> {
  if (id) {
    const kept = sessionStorage.getItem(id);
    if (kept !== null) return kept;
    const value = await take(id);
    // Kept for a reload of this window, gone when it closes.
    sessionStorage.setItem(id, value);
    return value;
  }
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  return webAddress(tab?.url);
}

document.documentElement.lang = lang;
document.documentElement.dir = isRtl(lang) ? 'rtl' : 'ltr';
for (const element of document.querySelectorAll<HTMLElement>('[data-i18n]')) {
  element.textContent = t(element.dataset.i18n as MessageKey);
}
$<HTMLAnchorElement>('site-reader').href = readerLink(lang);
addPresets();
field.addEventListener('input', update);
clean.addEventListener('click', () => {
  field.value = stripTracking(field.value) ?? field.value;
  update();
  field.focus();
});
$('show-make').addEventListener('click', () => showView('make'));
$('show-read').addEventListener('click', () => {
  // The window of a right click has no page behind it: show what was read, or wait for a paste.
  if (inWindow) showView('read');
  else void readTab();
});
$('again').addEventListener('click', () => void readTab());
document.addEventListener('paste', (event) => {
  const image = [...(event.clipboardData?.files ?? [])].find((f) => f.type.startsWith('image/'));
  if (!image) return;
  event.preventDefault();
  void read(() => Promise.resolve(image), 'notFound');
});

const query = new URLSearchParams(location.search);
const given = { code: query.get('code'), read: query.get('read') };
const inWindow = Boolean(given.code ?? given.read);
if (inWindow) $('again').hidden = true;
if (given.read) {
  update();
  await readGiven(given.read);
} else {
  field.value = await initialValue(given.code).catch(() => '');
  update();
}
