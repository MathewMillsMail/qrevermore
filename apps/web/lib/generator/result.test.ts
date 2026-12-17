import { buildPayload } from '@qrevermore/qr';
import { describe, expect, it } from 'vitest';

import { ERROR_FIELD, generate } from './result.ts';

describe('generate', () => {
  it('shows nothing for a blank form', () => {
    expect(generate(buildPayload, { type: 'url', url: '' }, true)).toEqual({ status: 'blank' });
  });

  it('shows nothing while the payload builder is loading', () => {
    expect(generate(() => null, { type: 'text', text: 'hello' }, false)).toEqual({
      status: 'blank',
    });
  });

  it('builds the payload and the matrix', () => {
    const result = generate(buildPayload, { type: 'url', url: 'qrevermore.com' }, false);
    expect(result).toMatchObject({ status: 'ready', payload: 'https://qrevermore.com' });
    expect(result.status === 'ready' && result.matrix.size).toBe(25);
  });

  it('turns engine errors into codes tied to a field', () => {
    const result = generate(
      buildPayload,
      { type: 'wifi', ssid: 'Home', password: '', security: 'WPA' },
      false,
    );
    expect(result).toEqual({ status: 'error', code: 'MISSING_PASSWORD' });
    expect(ERROR_FIELD.MISSING_PASSWORD).toBe('password');
  });

  it('reports content that is too long', () => {
    expect(generate(buildPayload, { type: 'text', text: 'x'.repeat(3000) }, false)).toEqual({
      status: 'error',
      code: 'CONTENT_TOO_LONG',
    });
  });
});
