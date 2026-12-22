# Changelog

All notable changes to this project are documented here. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and versions follow
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.6.1] - 2026-12-22

### Changed

- The repository moved to the QRevermore organization on GitHub: every link points there.
- Pages load about 4 KB less JavaScript: translations are compiled when the site is built.
- Dependencies updated, among them Next.js 16.5, next-intl 4.17 and Playwright 1.66.

## [1.6.0] - 2026-12-20

### Added

- Browser extension: reads every QR code visible on the page, from the popup, the right-click menu or
  Alt+Shift+R, and a pasted screenshot. Each code shows what it holds, phishing signs and whether it
  depends on a service that can expire. No new permission, and the picture never leaves the device.
- Browser extension: removes trackers from a link in one click, and opens with Alt+Shift+Q.

### Changed

- Privacy policy: the picture the extension takes of a page when asked to read its codes.

## [1.5.1] - 2026-12-20

### Changed

- Privacy policy: the browser extension follows the Chrome Web Store's Limited Use rules, as the store
  asks extensions to state.

## [1.5.0] - 2026-12-20

### Added

- Browser extension for Chrome, Edge and Firefox (`apps/extension`), in nine languages: a QR code for
  the open tab in one click, or for a link or a selected text from the right-click menu, with six
  styles, PNG and SVG downloads, copy, and a link to continue in the generator. Made on the device,
  with the `activeTab` and `contextMenus` permissions only. Not in the stores yet.
- Art mode: a picture from the device shows through the code. A dot is drawn only where the picture
  has the wrong brightness, the finder, timing and alignment patterns stay plain, and error
  correction is H. PNG, SVG and PDF downloads open once the code reads back plainly and in the four
  robustness trials, with a one-click fix that raises the contrast.
- MCP server (`packages/mcp`, `@qrevermore/mcp` on npm): AI assistants can make static codes of every
  type, in the 8 styles, and read a code from an image with the phishing and expiry checks. It runs
  on the person's computer, with no account and no network request.
- Italian, Dutch and Turkish: the whole site (generator, type pages, guides, questions, reader, bulk
  tool, legal pages), the browser extension and its store listings. The privacy policy names the
  data protection authority of each country.
- Analytics events, after consent only and never with any content: copies, shares, NFC tags,
  templates, art mode, robustness test, code reader and installed app. Visits from the extension are
  tagged.

### Changed

- Privacy policy: what the browser extension reads and keeps, and the new analytics events.

## [1.4.0] - 2026-12-18

### Added

- Home page: a gallery of 6 example designs that load in the generator, a trust strip, and a
  comparison of static and trial codes.
- Generator: a scannable example code until something is typed, so designs can be tried at once.
- Link codes: campaign tags (UTM) with ready-made choices, so scans show up in the site's own
  analytics; in the bulk tool, `utm_*` columns or one set of tags for every row.
- JPEG and WebP downloads, in the generator and in the bulk tool, and a custom image width from
  128 to 4096 px. The saved image is read back to check that it scans.
- Installable app: an install button (or the steps on an iPhone), shortcuts, and a manifest in each
  language. Links, texts and images shared from other apps open in the generator or the reader,
  even offline, and image files can be opened with the app on computers.
- Swiss QR-bill (`/swiss-qr-bill`, six languages): IBAN, QR-IBAN, references and addresses checked
  against the SIX guidelines 2.4, the code with its Swiss cross at 46 mm, and the payment part with
  receipt as a vector PDF in German, French, Italian, Romansh or English.
- Pix (`/pix`) and UPI (`/upi`) payment codes, in six languages: static codes made from a Pix key
  (phone, email, CPF, CNPJ with or without letters, random key) or a UPI ID, with the keys checked.
  The reader recognizes both.
- GS1 Digital Link product codes (`/gs1-digital-link`, six languages): GTIN with its check digit,
  batch, serial number, expiry date and an optional own domain; in the bulk tool, a `gtin` column.
- Round codes: a frame shape that puts the code in a disc, with decorative modules around its quiet
  zone and the call to action along the ring, in PNG, SVG, PDF and EPS.
- Print kit "Sticker sheet": round or square stickers of 3, 4 or 5 cm on A4 or US Letter, with cut
  lines and an optional 2 mm bleed.
- Questions page (`/faq`, six languages): 30 short answers in six groups, each with its own link and
  the page that goes further. Listed in the sitemap and in `llms.txt`.
- Six guides, in six languages: do QR codes expire, tracking scans for free, a code for a PDF, the
  Swiss QR-bill, GS1 Digital Link, and QR code or NFC tag.
- "Write to an NFC tag" (Chrome on Android): puts the content of a link, text, contact or message
  code on a tag, on the device. A tag that already has content is only replaced when asked.

### Changed

- Navigation: the header links to the generator, the bulk tool, the reader, the guides and the
  FAQ, in a menu sheet on phones; the footer lists every page in columns.
- Generator: the 6 most used types first, the others in groups behind "More types"; the design
  options are tabs, open by default on large screens.
- Home page: steps, tools and QR code types are cards instead of bullet lists.

### Fixed

- The PNG download button no longer moves just as it becomes usable, which could swallow a quick
  click on a computer.

## [1.3.1] - 2026-12-10

### Fixed

- The language menu and the "back to English" link point at the English page itself instead of
  a `/en/...` address that only redirects (#66).

## [1.3.0] - 2026-12-06

### Added

- Design: diamond and bar dots, leaf corners, a line of text under the code, 8 trade templates
  (restaurant, café, hotel, shop, event, real estate, salon, reviews) and styles saved on the
  device.
- Print kits: Wi-Fi card, table tent, business card and A4 sheet with cut lines, as vector PDFs
  made on the device, with print size guidance (cm, scanning distance, pixels at 300 DPI).
- Bulk generator (`/batch`, six languages): a CSV file or a pasted list to a ZIP of up to 500
  codes in PNG, SVG or PDF.
- Robustness test (far away, blurred, dim light, damaged) and removal of tracking parameters.
- Phishing warning in the reader: look-alike names, brands on other domains, hidden
  destinations, risky domain endings; checked on the device.
- Offline mode: a service worker keeps the site's scripts and the tool pages.
- Contact page by reason (scan problem, bug, idea, security, other), README screenshots,
  contributing guide and code of conduct.

### Changed

- The content security policy allows a worker from the site itself (`worker-src 'self'`).

## [1.2.0] - 2026-12-06

### Added

- Design: gradient on the dots (linear at 0°, 45°, 90° or 135°, or radial), and separate
  shapes and colors for the corner frames and their centers.
- PDF and EPS downloads that keep the full design (colors, gradient, shapes, logo, frame and its
  text, Arabic included), vector and with no dependency, for print shops.
- QR code reader (`/qr-code-reader`, six languages): reads a photo, a pasted screenshot or the
  camera on the device, says what the code holds, and warns when it goes through a dynamic QR
  service or a link shortener that can stop it working, with a way to make a static
  replacement.
- Three content types, each with its page in six languages: SEPA payment (EPC QR code,
  "GiroCode", IBAN checked), Google review (from a Place ID or a review link) and social media
  profiles (Instagram, Facebook, TikTok, YouTube, LinkedIn, X, Telegram).
- Frame calls to action to follow, review and pay; the reader link in the header and footer.

### Changed

- The camera is allowed on this site only (`Permissions-Policy: camera=(self)`), for the reader.
- The initial JavaScript budget of the landing pages is 225 KB gzipped (was 220 KB).

## [1.1.0] - 2026-12-04

### Added

- Google Analytics 4, loaded only after the visitor accepts in a consent banner (six languages,
  refusing as easy as accepting, answer kept six months, "Cookie settings" in the footer).
  Google signals and ad personalization are off; refusing removes the cookies.
- Cloudflare Web Analytics: cookieless visit counts, including visitors who refuse Google
  Analytics.
- Deployment docs for analytics, Google Search Console, Bing Webmaster Tools and Crawler Hints.

### Changed

- The privacy policy describes the analytics cookies, the consent and the new providers, in
  every language.

### Removed

- The Umami and Plausible integrations.

## [1.0.0] - 2026-12-04

First public version of QRevermore: a free QR code generator that runs in the browser, with
static codes that never expire.

### Added

- Project setup: workspace, web app, API skeleton, CI, languages, SEO, legal pages.
- QR engine (`packages/qr`): payload builders for links, text, Wi-Fi and vCard, SVG rendering
  and PNG export, all in the browser.
- QR generator on the home page: type picker, one form per type, live preview, PNG and SVG
  downloads, in six languages.
- Brand and design system: emerald accent, logo (a QR finder pattern holding the infinity
  sign), app icons, paper-like preview card, light and dark themes.
- Customize panel: eight presets, colors with a contrast check, logo upload or built-in icons
  (rasterized on the device), dot and corner shapes, error correction, margin and PNG size.
- Scan check: every code is read back on the device; designs that may not scan get a warning
  and a one-click fix that is verified to work.
- Six more content types (email, SMS, phone, WhatsApp, location, event) and an optional frame
  with a translated call to action.
- Copy the image, share it (phones), copy a link to the design (without the Wi-Fi password or
  the logo), and the last 10 downloaded codes kept on the device.
- A page per content type in six languages (`/wifi`, `/fr/wifi`…) with how-to, tips and FAQ,
  structured data and its own Open Graph image, and a contact page.
- Four guides in six languages: print size, colors that scan, static vs dynamic codes, Wi-Fi
  QR code security.

### Changed

- Privacy policy and terms describe the QR generator: codes made on the device, local history,
  design links, the exact analytics events, no codes leading to scams.

### Security

- Stricter content security policy (no WebAssembly, workers or media) and a documented review
  (`docs/security.md`).

[Unreleased]: https://github.com/QRevermore/qrevermore/compare/v1.6.1...develop
[1.6.1]: https://github.com/QRevermore/qrevermore/compare/v1.6.0...v1.6.1
[1.6.0]: https://github.com/QRevermore/qrevermore/compare/v1.5.1...v1.6.0
[1.5.1]: https://github.com/QRevermore/qrevermore/compare/v1.5.0...v1.5.1
[1.5.0]: https://github.com/QRevermore/qrevermore/compare/v1.4.0...v1.5.0
[1.4.0]: https://github.com/QRevermore/qrevermore/compare/v1.3.1...v1.4.0
[1.3.1]: https://github.com/QRevermore/qrevermore/compare/v1.3.0...v1.3.1
[1.3.0]: https://github.com/QRevermore/qrevermore/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/QRevermore/qrevermore/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/QRevermore/qrevermore/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/QRevermore/qrevermore/releases/tag/v1.0.0
