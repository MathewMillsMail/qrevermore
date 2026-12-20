import { describe, expect, it } from 'vitest';

import { manifest, TARGETS } from './manifest.ts';

describe('manifest', () => {
  it.each(TARGETS)('asks for the two permissions only (%s)', (target) => {
    const result = manifest(target, '1.2.3');
    expect(result.permissions).toEqual(['activeTab', 'contextMenus']);
    expect(result).not.toHaveProperty('host_permissions');
    expect(result).not.toHaveProperty('optional_permissions');
    expect(result).not.toHaveProperty('content_scripts');
    expect(result.version).toBe('1.2.3');
  });

  it.each(TARGETS)('blocks remote code and connections (%s)', (target) => {
    const csp = manifest(target, '1.0.0').content_security_policy.extension_pages;
    expect(csp).toContain("default-src 'none'");
    expect(csp).toContain("script-src 'self'");
    expect(csp).not.toMatch(/https?:|connect-src|unsafe/);
  });

  it('declares to Firefox that no data is collected', () => {
    expect(manifest('firefox', '1.0.0')).toMatchObject({
      browser_specific_settings: {
        gecko: { data_collection_permissions: { required: ['none'] } },
      },
    });
  });

  it.each(TARGETS)('has a shortcut to make a code and one to read (%s)', (target) => {
    expect(Object.keys(manifest(target, '1.0.0').commands)).toEqual(['_execute_action', 'read']);
  });
});
