import { buildUrl, type QrContentType } from '@qrevermore/qr';
import { useEffect, useSyncExternalStore } from 'react';

import type { PayloadBuilder } from './result.ts';

/** Links only: what the landing page ships with. */
const linkBuilder: PayloadBuilder = (content) =>
  content.type === 'url' ? buildUrl(content.url) : null;

let builder = linkBuilder;
const listeners = new Set<() => void>();
const subscribe = (onChange: () => void) => {
  listeners.add(onChange);
  return () => listeners.delete(onChange);
};

/**
 * Builds what the code holds. The other types' builders load the first time one of them is
 * chosen, next to its form: they stay out of the landing page's JavaScript.
 */
export function usePayloadBuilder(type: QrContentType): PayloadBuilder {
  useEffect(() => {
    if (type === 'url' || builder !== linkBuilder) return;
    void import('./payloads.ts').then(({ buildPayload }) => {
      builder = buildPayload;
      for (const listener of listeners) listener();
    });
  }, [type]);
  return useSyncExternalStore(
    subscribe,
    () => builder,
    () => linkBuilder,
  );
}
