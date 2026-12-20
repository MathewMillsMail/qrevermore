import { t } from './lib/messages.ts';
import { isTakeMessage, PendingContent } from './lib/pending.ts';

const MENU = { link: 'link', selection: 'selection', read: 'read' } as const;

const pending = new PendingContent();

const openWindow = (kind: 'code' | 'read', value: string) =>
  chrome.windows.create({
    url: chrome.runtime.getURL(`popup.html?${kind}=${pending.add(value)}`),
    type: 'popup',
    width: 400,
    height: 680,
  });

/** Reads the codes on screen. The picture is empty where the browser doesn't allow one. */
async function readPage(windowId: number | undefined) {
  const picture = await chrome.tabs
    .captureVisibleTab(windowId ?? chrome.windows.WINDOW_ID_CURRENT, { format: 'png' })
    .catch(() => '');
  await openWindow('read', picture);
}

chrome.runtime.onInstalled.addListener(() => {
  // Also runs on updates: start again from an empty menu.
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({ id: MENU.link, title: t('menuLink'), contexts: ['link'] });
    chrome.contextMenus.create({
      id: MENU.selection,
      title: t('menuSelection'),
      contexts: ['selection'],
    });
    chrome.contextMenus.create({
      id: MENU.read,
      title: t('menuRead'),
      contexts: ['page', 'image', 'video'],
    });
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === MENU.read) {
    void readPage(tab?.windowId);
    return;
  }
  const value = info.menuItemId === MENU.link ? info.linkUrl : info.selectionText;
  if (value) void openWindow('code', value);
});

chrome.commands.onCommand.addListener((command, tab) => {
  if (command === MENU.read) void readPage(tab?.windowId);
});

chrome.runtime.onMessage.addListener((message: unknown, sender, sendResponse) => {
  if (sender.id === chrome.runtime.id && isTakeMessage(message)) {
    sendResponse(pending.take(message.id));
  }
});
