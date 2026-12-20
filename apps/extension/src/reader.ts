import { analyze, type ReadResult } from '@qrevermore/qr/reader';

import { type MessageKey, t } from './lib/messages.ts';

const fill = (text: string, values: Record<string, string>) =>
  text.replace(/\{(\w+)\}/g, (token, key: string) => values[key] ?? token);

function element<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  text: string,
  className = '',
): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  node.textContent = text;
  if (className) node.className = className;
  return node;
}

/** The warnings of a code: phishing signs first, then what can make it stop working. */
function notes({ safety, durability }: ReadResult): HTMLElement[] {
  const result: HTMLElement[] = [];
  if (safety.level !== 'ok') {
    const box = element('div', '', `box ${safety.level}`);
    const signs = document.createElement('ul');
    for (const sign of safety.signs) {
      const text = t(`sign_${sign}` as MessageKey);
      signs.append(element('li', fill(text, { brand: safety.brand ?? '' })));
    }
    box.append(element('strong', t(safety.level)), signs);
    result.push(box);
  }
  if (durability.status === 'dynamic' || durability.status === 'shortener') {
    const box = element('div', '', 'box caution');
    const { status, service, host } = durability;
    box.append(
      element('strong', t(status)),
      element(
        'p',
        fill(t(status === 'dynamic' ? 'dynamicText' : 'shortenerText'), { service, host }),
      ),
    );
    result.push(box);
  } else if (safety.level === 'ok') {
    result.push(element('p', t(durability.status === 'link' ? 'lasting' : 'forever'), 'good'));
  }
  return result;
}

/** One code read: what it holds, its warnings, and what to do with it. */
export function card(text: string, remake: (text: string) => void): HTMLElement {
  const result = analyze(text);
  const item = document.createElement('li');
  const content = element('p', text, 'content');
  content.dir = 'auto';
  // A long text scrolls: the keyboard has to reach it.
  content.tabIndex = 0;
  const actions = element('div', '', 'actions');

  if (result.url) {
    const open = element('a', t('openLink'), result.safety.level === 'danger' ? '' : 'primary');
    open.href = result.url;
    open.target = '_blank';
    open.rel = 'noopener noreferrer';
    actions.append(open);
  }
  const copy = element('button', t('copyText'));
  copy.type = 'button';
  copy.addEventListener('click', () => {
    navigator.clipboard.writeText(text).then(
      () => (copy.textContent = t('copiedText')),
      () => (copy.textContent = t('copyTextError')),
    );
  });
  actions.append(copy);
  // A copy of a code that goes through a service would stop working with it, and nobody needs one
  // of a scam.
  const { status } = result.durability;
  if (status !== 'dynamic' && status !== 'shortener' && result.safety.level !== 'danger') {
    const again = element('button', t('remake'));
    again.type = 'button';
    again.addEventListener('click', () => remake(text));
    actions.append(again);
  }

  item.append(
    element('h2', fill(t('holds'), { kind: t(`kind_${result.kind}`) })),
    content,
    ...notes(result),
    actions,
  );
  return item;
}
