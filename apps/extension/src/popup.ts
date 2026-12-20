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

import { type ExtensionContent, readContent, webAddress } from './lib/content.ts';
import { designerLink } from './lib/link.ts';
import { isRtl, type MessageKey, t } from './lib/messages.ts';
import type { TakeMessage } from './lib/pending.ts';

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

/** The link or text of a right click (its own window), or the address of the open tab. */
async function initialValue(): Promise<string> {
  const id = new URLSearchParams(location.search).get('code');
  if (id) {
    const kept = sessionStorage.getItem(id);
    if (kept !== null) return kept;
    const take: TakeMessage = { kind: 'take', id };
    const value = String((await chrome.runtime.sendMessage(take)) ?? '');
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
addPresets();
field.addEventListener('input', update);
field.value = await initialValue().catch(() => '');
update();
