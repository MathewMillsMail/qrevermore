import { describe, expect, it } from 'vitest';

import { isTakeMessage, PendingContent } from './pending.ts';

describe('PendingContent', () => {
  it('gives each content once', () => {
    const pending = new PendingContent();
    const a = pending.add('a');
    const b = pending.add('b');
    expect(pending.take(b)).toBe('b');
    expect(pending.take(a)).toBe('a');
    expect(pending.take(a)).toBe('');
    expect(pending.take('unknown')).toBe('');
  });
});

describe('isTakeMessage', () => {
  it('checks the shape', () => {
    expect(isTakeMessage({ kind: 'take', id: 'x' })).toBe(true);
    for (const value of [null, 'take', {}, { kind: 'take' }, { kind: 'other', id: 'x' }]) {
      expect(isTakeMessage(value)).toBe(false);
    }
  });
});
