/**
 * Hands the link or text of a right click to the window that shows its code. It stays in memory
 * and is given once: never in an address, which the browser history would keep.
 */
export interface TakeMessage {
  kind: 'take';
  id: string;
}

export const isTakeMessage = (message: unknown): message is TakeMessage =>
  typeof message === 'object' &&
  message !== null &&
  (message as TakeMessage).kind === 'take' &&
  typeof (message as TakeMessage).id === 'string';

export class PendingContent {
  readonly #items = new Map<string, string>();

  add(value: string): string {
    const id = crypto.randomUUID();
    this.#items.set(id, value);
    return id;
  }

  take(id: string): string {
    const value = this.#items.get(id) ?? '';
    this.#items.delete(id);
    return value;
  }
}
