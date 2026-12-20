import { t } from './lib/messages.ts';
import { isTakeMessage, PendingContent } from './lib/pending.ts';

const MENU = { link: 'link', selection: 'selection' } as const;

const pending = new PendingContent();

chrome.runtime.onInstalled.addListener(() => {
  // Also runs on updates: start again from an empty menu.
  chrome.contextMenus.removeAll(() => {
    chrome.contextMenus.create({ id: MENU.link, title: t('menuLink'), contexts: ['link'] });
    chrome.contextMenus.create({
      id: MENU.selection,
      title: t('menuSelection'),
      contexts: ['selection'],
    });
  });
});

chrome.contextMenus.onClicked.addListener((info) => {
  const value = info.menuItemId === MENU.link ? info.linkUrl : info.selectionText;
  if (!value) return;
  const page = `popup.html?code=${pending.add(value)}`;
  void chrome.windows.create({
    url: chrome.runtime.getURL(page),
    type: 'popup',
    width: 400,
    height: 680,
  });
});

chrome.runtime.onMessage.addListener((message: unknown, sender, sendResponse) => {
  if (sender.id === chrome.runtime.id && isTakeMessage(message)) {
    sendResponse(pending.take(message.id));
  }
});
