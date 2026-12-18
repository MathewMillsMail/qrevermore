import { CONTENT_TYPES } from '@qrevermore/qr';
import { describe, expect, it } from 'vitest';

import { FEATURED_TYPES, MORE_GROUPS, TYPE_GROUPS } from './typeGroups.ts';

describe('type groups', () => {
  it('put every content type in exactly one group', () => {
    expect(TYPE_GROUPS.flatMap(({ types }) => [...types]).sort()).toEqual(
      [...CONTENT_TYPES].sort(),
    );
  });

  it('show every type once: featured, or behind "More types"', () => {
    const shown = [...FEATURED_TYPES, ...MORE_GROUPS.flatMap(({ types }) => types)];
    expect(shown.sort()).toEqual([...CONTENT_TYPES].sort());
    expect(FEATURED_TYPES).toHaveLength(6);
  });

  it('leave out empty groups', () => {
    expect(MORE_GROUPS.map(({ id }) => id)).toEqual([
      'messages',
      'places',
      'social',
      'payments',
      'products',
    ]);
  });
});
