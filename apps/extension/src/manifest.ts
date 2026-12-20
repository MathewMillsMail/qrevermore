/** Chrome's package also goes to Edge. */
export const TARGETS = ['chrome', 'firefox'] as const;
export type Target = (typeof TARGETS)[number];

export const ICON_SIZES = [16, 32, 48, 128] as const;

/** Manifest V3. The two browsers differ on the background script and on incognito windows. */
export function manifest(target: Target, version: string) {
  const icons = Object.fromEntries(ICON_SIZES.map((size) => [size, `icons/${size}.png`]));
  return {
    manifest_version: 3,
    name: '__MSG_appName__',
    short_name: 'QRevermore',
    description: '__MSG_appDescription__',
    version,
    default_locale: 'en',
    homepage_url: 'https://qrevermore.com/',
    icons,
    action: { default_title: '__MSG_appName__', default_popup: 'popup.html', default_icon: icons },
    commands: {
      _execute_action: { suggested_key: { default: 'Alt+Shift+Q' } },
      read: { suggested_key: { default: 'Alt+Shift+R' }, description: '__MSG_menuRead__' },
    },
    // No standing access to pages: `activeTab` gives the address of the open tab, or a picture of
    // what it shows, on a click or a shortcut only.
    permissions: ['activeTab', 'contextMenus'],
    // Nothing can be loaded or sent, whatever the code does: no remote script, no connection.
    content_security_policy: {
      extension_pages:
        "default-src 'none'; script-src 'self'; style-src 'self'; img-src 'self' blob:; base-uri 'none'; form-action 'none'; frame-ancestors 'none'",
    },
    ...(target === 'chrome'
      ? {
          minimum_chrome_version: '120',
          incognito: 'split',
          background: { service_worker: 'background.js' },
        }
      : {
          background: { scripts: ['background.js'] },
          browser_specific_settings: {
            gecko: {
              id: 'extension@qrevermore.com',
              strict_min_version: '142.0',
              data_collection_permissions: { required: ['none'] },
            },
          },
        }),
  };
}
