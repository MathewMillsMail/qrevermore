# Store listings

What to paste in the Chrome Web Store, Edge Add-ons and Firefox Add-ons (AMO) forms. The name and
the short summary come from the package (`locales/*.json`).

| Field             | Value                                                                         |
| ----------------- | ----------------------------------------------------------------------------- |
| Description       | `listing/<language>.txt` (Portuguese: use it for `pt-BR` and `pt-PT`)         |
| Screenshots       | `screenshots/<language>-{page,read,menu}.png`                                 |
| Small promo tile  | `screenshots/promo.png` (Chrome)                                              |
| Store icon        | `dist/chrome/icons/128.png`                                                   |
| Category          | Tools (Chrome), Productivity (Edge), Other (Firefox): the closest one offered |
| Website, support  | `https://qrevermore.com`, `https://qrevermore.com/contact`                    |
| Privacy policy    | `https://qrevermore.com/privacy`                                              |
| License (Firefox) | MIT                                                                           |

`pnpm --filter @qrevermore/extension store-screenshots` retakes the pictures from the built
extension, with the texts of `captions.json`.

## Privacy questions

- **Single purpose**: make a QR code of the open tab, a link or a selected text, and read the QR codes
  the page shows.
- **`activeTab`**: when the person clicks the toolbar button, the menu or a shortcut, reads the
  address of the open tab to put it in a code, or takes a picture of the visible page to read the QR
  codes on it. The picture is read on the device and never kept.
- **`contextMenus`**: adds "QR code for this link", "QR code for the selected text" and "Read the QR
  codes on this page" to the right-click menu.
- **Remote code**: none. The extension's content security policy blocks it.
- **Data usage**: tick "Web history" and "Website content". Google counts the address of a tab and a
  picture of a page as user data even when they stay on the device, as they do here: nothing is sent, and only the last style chosen is kept, in
  the extension's local storage. Then tick the three certifications.
- **Limited Use**: the privacy policy carries the sentence Google asks for.

## Publishing

1. Once, per store: a developer account. Chrome asks for a one-time fee, Edge and Firefox are free.
2. Take the two archives from the `extension` artifact of the CI run on `main`, or build them with
   `pnpm --filter @qrevermore/extension build`: `qrevermore-chrome-<version>.zip` goes to Chrome and
   Edge, `qrevermore-firefox-<version>.zip` to Firefox.
3. Firefox asks for the sources, because the code is bundled. Upload
   `git archive --format=zip -o qrevermore-source.zip v<version>` with this note: "Node 24 and
   pnpm 12. Run `pnpm install --frozen-lockfile`, then `pnpm --filter @qrevermore/extension build`.
   The result is in `apps/extension/dist/firefox`."
4. Keep the Firefox id (`extension@qrevermore.com`, in `src/manifest.ts`): changing it would make
   another extension.
