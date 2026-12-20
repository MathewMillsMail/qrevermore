# @qrevermore/extension

The QRevermore browser extension (Manifest V3) for Chrome, Edge and Firefox: a QR code for the open
tab, a link or a selected text. It also reads the codes a page shows, and warns about scams and codes
that can expire. Everything runs on the device, with `@qrevermore/qr` and jsQR.

## Try it

```bash
pnpm --filter @qrevermore/extension build
```

- **Chrome, Edge**: `chrome://extensions`, turn on Developer mode, "Load unpacked", pick
  `apps/extension/dist/chrome`.
- **Firefox** (142 or later): `about:debugging#/runtime/this-firefox`, "Load Temporary Add-on", pick
  `apps/extension/dist/firefox/manifest.json`.

The build also writes one ZIP per browser in `dist/`, for the stores ([how to publish](store/README.md)).

## How it works

| File                | Role                                                                              |
| ------------------- | --------------------------------------------------------------------------------- |
| `src/manifest.ts`   | The manifest of each browser: permissions, content security policy                |
| `src/popup.*`       | The popup, also shown in a window for the right-click menu                        |
| `src/background.ts` | The right-click menu; hands its link or text to the window from memory            |
| `src/reader.ts`     | The result of a code read, with the warnings of the site's reader                 |
| `src/lib/decode.ts` | Finds every QR code in a picture                                                  |
| `src/lib/link.ts`   | "Open in QRevermore": a design link the website reads (checked by `link.test.ts`) |
| `locales/*.json`    | Texts in the nine languages; the build turns them into `_locales`                 |

Two rules: no permission beyond `activeTab` and `contextMenus`, and no connection. The content
security policy blocks every request, and the tests check both.

## Tests

```bash
pnpm vitest run --project extension   # from the repository root
pnpm test:e2e:extension               # the built extension, in Chromium
```
