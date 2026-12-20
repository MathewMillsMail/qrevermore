import type en from '../../locales/en.json';

/** `lang` is added by the build: the language of the texts, which can differ from the browser's. */
export type MessageKey = keyof typeof en | 'lang';

/** A text in the browser's language (English when it isn't one of ours). */
export const t = (key: MessageKey): string => chrome.i18n.getMessage(key);

export const isRtl = (lang: string) => lang === 'ar';
