import type { GuidesContent } from './types.ts';

export const en: GuidesContent = {
  ui: {
    title: 'QR code guides',
    description:
      'Short, practical guides to QR codes: how big to print them, which colors scan, static vs dynamic codes, and sharing Wi-Fi safely.',
    intro: 'Short answers to the questions people ask before printing a QR code.',
  },
  guides: {
    'print-size': {
      title: 'How big should a QR code be printed?',
      description:
        'The 10-to-1 rule: a QR code should be at least a tenth of the scanning distance. Sizes for business cards, menus, posters and signs.',
      h1: 'How big should a QR code be printed?',
      intro:
        'Make the code at least one tenth of the distance it will be scanned from: 2 cm for a business card held in the hand, 10 cm for a poster read from 1 m, 30 cm for a sign 3 m away.',
      sections: [
        {
          title: 'What is the 10-to-1 rule?',
          paragraphs: [
            'Phone cameras read a QR code comfortably when its width is about a tenth of the distance between the phone and the code. Twice the distance means twice the size.',
          ],
          list: [
            'Business card or label, scanned in the hand (20 cm): 2 cm (0.8 in).',
            'Table stand or menu (30–50 cm): 3–5 cm.',
            'Flyer or poster at arm’s length (1 m): 10 cm.',
            'Shop window or sign (3 m): 30 cm.',
          ],
        },
        {
          title: 'Does the content change the size I need?',
          paragraphs: [
            'Yes. The more you put in the code, the more dots it has, and the smaller each dot becomes at a given size. A short link makes a simple code; a full contact card makes a dense one. For dense codes, add 30 to 50 % to the sizes above.',
          ],
        },
        {
          title: 'How much white space does a QR code need?',
          paragraphs: [
            'Keep a blank margin of at least four dots around the code, in a light color. Without it, cameras struggle to find the edges. QRevermore adds it by default; don’t crop it in your layout.',
          ],
        },
        {
          title: 'PNG or SVG for print?',
          paragraphs: [
            'SVG stays sharp at any size and is what print shops prefer. If you use PNG, download it at 2048 or 4096 pixels for large formats, and never enlarge a small image.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Make a QR code' },
    },
    colors: {
      title: 'QR code colors that scan: dos and don’ts',
      description:
        'Which colors work for a QR code: dark dots on a light background, enough contrast, care with logos. How to brand a code without breaking it.',
      h1: 'Which colors can a QR code use?',
      intro:
        'Any colors work as long as the dots are clearly darker than the background. Aim for a contrast of at least 4.5 to 1, keep the background light, and test the code before printing.',
      sections: [
        {
          title: 'Why must the dots be darker than the background?',
          paragraphs: [
            'Readers look for dark modules on a light background. Many phones also read inverted codes (light dots on dark), but some older readers and apps don’t, so it’s a gamble for print.',
          ],
        },
        {
          title: 'How much contrast is enough?',
          paragraphs: [
            'A contrast ratio of 4.5:1 or more is safe. Navy, dark green, burgundy or deep purple on white all pass; yellow, light gray or pastel dots don’t. QRevermore shows the ratio and warns you below the safe level.',
          ],
          list: [
            'Good: #111827 on white (17:1), #064e3b on white (10:1).',
            'Risky: #9ca3af on white (2.5:1), pastel colors on cream.',
          ],
        },
        {
          title: 'Can I add my logo?',
          paragraphs: [
            'Yes, up to about 30 % of the code’s width. The logo hides some dots, so use the highest error correction (H), which QRevermore turns on automatically when you add a logo. A white plate behind the logo helps readers.',
          ],
        },
        {
          title: 'What else breaks a branded code?',
          paragraphs: [
            'Busy background images, gradients that get too light at one end, and corners (the three big squares) in a pale color. Check that the code still scans after each change: QRevermore reads it back on your device and offers a fix if needed.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Design a QR code' },
    },
    'static-vs-dynamic': {
      title: 'Static vs dynamic QR codes: which to choose?',
      description:
        'Static QR codes hold the content and never expire. Dynamic ones redirect through a service and can stop working. The difference, and when to use each.',
      h1: 'Static or dynamic QR code: what’s the difference?',
      intro:
        'A static QR code contains the content itself and works forever. A dynamic QR code contains a short link to a service that redirects to your content: you can change the destination, but the code only works as long as the service does.',
      sections: [
        {
          title: 'What is a static QR code?',
          paragraphs: [
            'The link, text or Wi-Fi details are written into the pattern. No server is involved when someone scans it, so nothing can expire, be paused or track the scan. To change the content, you make a new code.',
          ],
        },
        {
          title: 'What is a dynamic QR code?',
          paragraphs: [
            'The code points to a short address owned by a QR service, which forwards to your real link. You can edit the destination after printing and count scans. But if the subscription ends or the service closes, every printed code stops working.',
          ],
        },
        {
          title: 'Why do some “free” QR codes stop working?',
          paragraphs: [
            'Many generators make dynamic codes by default and offer them free for a trial. When the trial ends, the redirect is switched off or shows an ad until you pay. Restaurants and shops often find out after printing hundreds of copies.',
          ],
        },
        {
          title: 'Which one should I use?',
          paragraphs: [
            'Choose static when the content won’t change: Wi-Fi, contact cards, a menu page you control, an address. Choose dynamic only if you really need to change the destination or count scans, from a provider that never holds printed codes hostage.',
          ],
          list: [
            'Tip: to keep the freedom of a dynamic code with a static one, link to a page on your own website and update that page.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Make a static QR code' },
    },
    'wifi-security': {
      title: 'Is a Wi-Fi QR code safe? How to share it well',
      description:
        'A Wi-Fi QR code holds your password in plain form. Who can read it, why a guest network is safer, and what to do when you change the password.',
      h1: 'Is it safe to share Wi-Fi with a QR code?',
      intro:
        'A Wi-Fi QR code is as safe as writing the password on a card: anyone who scans or photographs it can join. Share a guest network, keep the code where only your guests see it, and reprint it when the password changes.',
      sections: [
        {
          title: 'What does a Wi-Fi QR code contain?',
          paragraphs: [
            'The network name, the security type and the password, in plain text. Any QR reader shows them, so treat the code like the password itself.',
          ],
        },
        {
          title: 'How do I share Wi-Fi safely?',
          paragraphs: ['A few habits keep your main network private:'],
          list: [
            'Create a guest network on your router and share that one only.',
            'Use WPA2 or WPA3 security with a long password.',
            'Display the code inside, not in a window or online.',
            'Change the guest password from time to time, and print a new code.',
          ],
        },
        {
          title: 'Does a hidden network make it safer?',
          paragraphs: [
            'Not really. A hidden network still broadcasts enough to be found by anyone who looks for it. The code can still join it: QRevermore has a “Hidden network” option for that.',
          ],
        },
        {
          title: 'Does QRevermore see my Wi-Fi password?',
          paragraphs: [
            'No. The code is made in your browser and nothing is sent to a server. The design link you can copy also leaves the password out, so sharing a link never shares your Wi-Fi.',
          ],
        },
      ],
      cta: { type: 'wifi', label: 'Make a Wi-Fi QR code' },
    },
    'qr-code-not-working': {
      title: 'Why did my QR code stop working?',
      description:
        'A QR code that stops working was usually dynamic: its service ended the redirect. How to check yours, and how to replace it with one that never expires.',
      h1: 'Why did my QR code stop working?',
      intro:
        'Most often the code was dynamic: it pointed to a QR service that redirected to your page, and the redirect stopped when the trial or subscription ended. A static code holds your link itself, so nothing can switch it off.',
      sections: [
        {
          title: 'Was my code dynamic?',
          paragraphs: [
            'Scan it, or open a photo of it in a QR code reader, and look at the address before it opens. If it starts with the domain of a QR service or a link shortener rather than your own website, every scan depends on that service.',
          ],
          list: [
            'A dynamic code shows a short address on someone else’s domain.',
            'A static code shows your own address, or the Wi-Fi network, contact or text itself.',
          ],
        },
        {
          title: 'What else stops a code from working?',
          paragraphs: ['When the address is right, the problem is the page or the print.'],
          list: [
            'The page moved or was deleted: the code still opens the old address.',
            'The code is too small for the distance it is scanned from.',
            'Too little contrast, a cropped margin or a logo that hides too much.',
          ],
        },
        {
          title: 'How do I fix it without reprinting everything?',
          paragraphs: [
            'If you still control the address the code points to, redirect it to the right page. If the code goes through a service you no longer pay for, you can’t change it: make a static code with the final address and replace the prints, starting with the most scanned ones.',
          ],
        },
        {
          title: 'How do I make sure the new code lasts?',
          paragraphs: [
            'Make it static, point it to an address you own, and test it before printing: QRevermore reads every code back on your device and can simulate a far, blurred or damaged scan.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'Make a static replacement',
      },
    },
    'restaurant-menu-qr-code': {
      title: 'How to make a QR code for a restaurant menu',
      description:
        'Put your menu online, make a free QR code that never expires, print it on a table tent and test it. Step by step, with sizes and tips.',
      h1: 'How do I make a QR code for my restaurant menu?',
      intro:
        'Put your menu online (a page on your website or a PDF you host), make a static QR code with its address, print it on a table tent at least 3 cm wide, and scan it once from a chair before printing the rest.',
      sections: [
        {
          title: 'Where should the menu live?',
          paragraphs: [
            'On an address you control: a page of your website, or a PDF in your own storage with a stable link. You can then update the menu without touching the code, and the code keeps working as long as the address does.',
          ],
        },
        {
          title: 'How should the code look?',
          paragraphs: [
            'Dark dots on a light background, your colors on the frame, and a call to action such as “Scan for the menu”. QRevermore’s restaurant template sets all of this in one click, and the text under the code shows the address for people who can’t scan.',
          ],
        },
        {
          title: 'How big should I print it?',
          paragraphs: [
            'A table is scanned from 30 to 50 cm, so the code needs 3 to 5 cm. A table tent folded in two shows it to both sides of the table; a window sticker read from the street needs 15 cm or more.',
          ],
          list: [
            'Table tent or menu card: 3–5 cm.',
            'Counter or wall poster: 10 cm.',
            'Shop window: 15–30 cm.',
          ],
        },
        {
          title: 'What should I check before printing?',
          paragraphs: [
            'Scan a test print with two different phones, in the restaurant’s light. A dim room is the usual trap: keep high contrast and avoid glossy lamination, which reflects.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'Make a menu QR code',
      },
    },
    'qr-code-with-logo': {
      title: 'How to make a QR code with a logo',
      description:
        'Add a logo to a QR code without breaking it: keep it under 30 % of the width, use high error correction, add a plate and test it. Free and private.',
      h1: 'How do I add a logo to a QR code?',
      intro:
        'Keep the logo under about 30 % of the code’s width, turn error correction up to H, put a light plate behind it, and check that the code still scans. QRevermore does the error correction and the check for you.',
      sections: [
        {
          title: 'Why can a QR code lose dots and still scan?',
          paragraphs: [
            'QR codes carry redundant data, called error correction. At level H, up to about 30 % of the code can be missing and readers rebuild the content. A logo uses part of that margin, which is why it must stay small.',
          ],
        },
        {
          title: 'Where should the logo go?',
          paragraphs: [
            'In the center. Never cover the three big corner squares, which readers use to find the code, and leave the margin around the code empty.',
          ],
        },
        {
          title: 'Which logo file works best?',
          paragraphs: [
            'A square version of the logo, simple and readable at small size: a symbol or initials rather than a full wordmark. SVG or a PNG with a transparent background gives the cleanest result in print.',
          ],
        },
        {
          title: 'How do I know it still scans?',
          paragraphs: [
            'Test before printing. QRevermore reads the code back on your device after every change, and its robustness test simulates a far, blurred, dim or damaged scan. If it struggles, make the logo smaller or shorten the content.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'Add a logo to a QR code',
      },
    },
    'do-qr-codes-expire': {
      title: 'Do QR codes expire? How to check yours',
      description:
        'A static QR code never expires. A trial or dynamic code can stop when the subscription ends. How to tell them apart before you print.',
      h1: 'Do QR codes expire?',
      intro:
        'A QR code has no expiry date: it is only a pattern that holds text. What can stop is the service behind some codes. If yours goes through a company’s short link, it works only while that account is active.',
      sections: [
        {
          title: 'Which codes can stop working?',
          paragraphs: [
            'Dynamic codes, the default in many “free” generators. The pattern holds a short address owned by the service, which then sends people to your page. When the trial ends, the service can switch that address off or show its own page instead.',
            'A static code holds your address directly. Nothing sits in between, so nothing can be switched off.',
          ],
        },
        {
          title: 'How can I check a code I already have?',
          paragraphs: [
            'Scan it and read the address before you open it. If it is your own site, the code is static. If it is an address you don’t recognize, it goes through a service.',
            'Our reader does this for you: give it a photo or a screenshot, and it names the service if it knows it.',
          ],
          href: '/qr-code-reader',
        },
        {
          title: 'What else can make a static code fail?',
          paragraphs: ['The code lasts as long as what it points to.'],
          list: [
            'The page was moved or deleted: keep the address, or redirect the old one.',
            'The domain name was not renewed.',
            'The Wi-Fi password or the phone number changed.',
            'The print faded, was scratched or got covered.',
          ],
        },
        {
          title: 'What if my printed code has already stopped?',
          paragraphs: [
            'If the account still exists, log in and note where the code was pointing. Then make a static code for that same address and replace the printed copies, or put a sticker over them. A pattern that is already printed can’t be changed.',
          ],
          href: '/guides/qr-code-not-working',
        },
      ],
      cta: { type: 'url', label: 'Make a code that never expires' },
    },
    'track-qr-code-scans': {
      title: 'How to track QR code scans for free',
      description:
        'Count the visits a QR code brings with UTM tags and your own analytics: no subscription, no redirect, and the code never expires.',
      h1: 'How to track QR code scans for free',
      intro:
        'Add UTM tags to the link before you make the code. Each scan then shows up in your own analytics as a visit from that poster, flyer or table, with no tracking service in between.',
      sections: [
        {
          title: 'What are UTM tags?',
          paragraphs: [
            'Short labels at the end of a link that analytics tools such as Google Analytics, Matomo or Plausible read on arrival. They don’t change the page that opens.',
          ],
          list: [
            'utm_source: where the code is, for example “poster”.',
            'utm_medium: the kind of channel. Use “qr” everywhere.',
            'utm_campaign: what it is for, for example “summer-menu”.',
          ],
        },
        {
          title: 'How do I add them to my code?',
          paragraphs: [
            'Type your link in the generator, open “Track scans in your analytics” and choose where the code will be. The tags are added for you. Download the code and scan it once to check that the page opens.',
            'For several places, make one code per place and change only the source: you will see which one works best.',
          ],
          href: '/url',
        },
        {
          title: 'Where do I see the result?',
          paragraphs: [
            'In Google Analytics, open Reports, Acquisition, Traffic acquisition, and look at “Session source / medium”. Your code appears as “poster / qr”, for example. It can take a day to show.',
          ],
        },
        {
          title: 'What are the limits?',
          paragraphs: [
            'You count visits, not scans: someone who closes the page before it loads, blocks analytics or refuses cookies is not counted. It only works for pages where you have analytics installed, so not for a social media profile or a Wi-Fi code.',
            'Tags make the link longer and the code denser. Keep them short, and print a little bigger.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Make a code with tags' },
    },
    'pdf-qr-code': {
      title: 'How to make a QR code for a PDF',
      description:
        'Put the PDF online, copy its link and make a static QR code. How to do it with Google Drive, Dropbox or GitHub, and update the file later.',
      h1: 'How to make a QR code for a PDF that never expires',
      intro:
        'A PDF doesn’t fit inside a QR code, so the code holds a link to it. Put the file somewhere you control, copy its public link, and make a static code for that link.',
      sections: [
        {
          title: 'Where should I put the PDF?',
          paragraphs: [
            'Your own website is best: the address is yours and nobody can take it away. Without a site, a cloud drive does the job.',
          ],
          list: [
            'Google Drive: share the file with “Anyone with the link”, as a viewer, then copy the link.',
            'Dropbox: create a share link, and check that no expiry date is set.',
            'GitHub: add the file to a public repository with GitHub Pages turned on. The file must be under 100 MB.',
          ],
        },
        {
          title: 'How do I make the code?',
          paragraphs: [
            'Paste the link in the generator and download the code. Then open the link in a private window, where you are not signed in: if it asks for an account, the file is not shared publicly yet.',
          ],
          href: '/url',
        },
        {
          title: 'Can I update the PDF after printing?',
          paragraphs: [
            'Yes, if the link stays the same. In Google Drive on a computer, use “Manage versions” and upload the new PDF: don’t delete the old file, because a new file gets a new link. On your own site, replace the file under the same name. With Dropbox, replace the file and test the link again.',
          ],
        },
        {
          title: 'What can still break the link?',
          paragraphs: [
            'Deleting or unsharing the file, or losing the account. Google can delete an account that nobody has used for two years. And a PDF is hard to read on a phone: for a menu or a price list, a simple web page is often better.',
          ],
          href: '/guides/restaurant-menu-qr-code',
        },
      ],
      cta: { type: 'url', label: 'Make a code for my PDF' },
    },
    'swiss-qr-bill': {
      title: 'How to make a Swiss QR-bill',
      description:
        'What a Swiss QR-bill needs: IBAN or QR-IBAN, structured address, reference, perforated paper. Make the payment part for free in your browser.',
      h1: 'How to make a Swiss QR-bill',
      intro:
        'You need a Swiss or Liechtenstein IBAN, your full address and, if you like, an amount and a reference. The generator lays out the receipt and the payment part, ready to go at the bottom of your invoice.',
      sections: [
        {
          title: 'What information do I need?',
          paragraphs: [
            'The address must be structured: street, house number, postal code, town and country in separate fields. Banks no longer accept the old address lines.',
          ],
          list: [
            'Your IBAN (CH or LI), your name and your address.',
            'The currency: Swiss francs or euros.',
            'The amount, or nothing if the payer decides.',
            'The payer’s address, optional.',
          ],
        },
        {
          title: 'Which reference should I use?',
          paragraphs: [
            'With a QR-IBAN, you must give a 27-digit QR reference. With a normal IBAN, you can use a creditor reference that starts with RF, or none at all and write a message such as the invoice number. The reference is what lets accounting software match the payment.',
          ],
        },
        {
          title: 'How do I put it on my invoice?',
          paragraphs: [
            'The receipt and the payment part take the full width of an A4 page and the bottom 105 mm. If you post the invoice, that part must be on perforated paper, so that it can be torn off. If you send a PDF, no perforation is needed. Print at 100 %, never “fit to page”.',
          ],
        },
        {
          title: 'How do I check it before sending?',
          paragraphs: [
            'Open your own banking app and scan the bill as if you were paying it, without confirming. The name, the IBAN, the amount and the reference must all be right.',
          ],
        },
      ],
      cta: { type: 'swiss-qr-bill', label: 'Make a Swiss QR-bill' },
    },
    'gs1-digital-link': {
      title: 'GS1 Digital Link: QR codes on products',
      description:
        'A GS1 Digital Link puts the product number in a web address: one QR code for the checkout and for shoppers. How it works and what you need.',
      h1: 'QR codes on products: what is GS1 Digital Link?',
      intro:
        'It is a web address that contains the product’s number. The same QR code can open a page on a shopper’s phone and, at a checkout that supports it, identify the product like a barcode.',
      sections: [
        {
          title: 'What does the code contain?',
          paragraphs: [
            'An address such as https://id.gs1.org/01/09506000134352. The “01” announces the GTIN, the number under your barcode, written with 14 digits. You can add the batch, the serial number and the expiry date.',
          ],
        },
        {
          title: 'Does it replace the barcode?',
          paragraphs: [
            'Not yet. The retail industry’s goal, known as Sunrise 2027, is for checkouts to be able to read 2D codes by the end of 2027. Nobody has to remove the classic barcode, and many shops still need it, so print both for now.',
          ],
        },
        {
          title: 'What do I need to start?',
          paragraphs: [
            'A GTIN that belongs to your company, issued by the GS1 organization of your country. Then choose the domain: id.gs1.org, or your own site if it can answer at these addresses.',
            'For many products, put the GTINs in a CSV file and make all the codes in one go.',
          ],
          href: '/batch',
        },
        {
          title: 'How should I print it?',
          paragraphs: [
            'Dark on light, with its white margin, on a flat part of the pack. Leave some space between the QR code and the barcode so that the scanner doesn’t hesitate. Ask your retailers about their own rules on size and position before a large print run.',
          ],
          href: '/guides/print-size',
        },
      ],
      cta: { type: 'gs1-digital-link', label: 'Make a product code' },
    },
    'qr-code-or-nfc-tag': {
      title: 'QR code or NFC tag: which one to choose?',
      description:
        'QR codes are free and work on every phone. NFC tags open with a tap but must be bought. Which one for a table, a counter or a sticker?',
      h1: 'QR code or NFC tag: which one should I use?',
      intro:
        'Choose a QR code if you want something free that every phone can read. Add an NFC tag where people are close enough to touch it, such as a table or a counter. Both can open the same link.',
      sections: [
        {
          title: 'What is the difference?',
          paragraphs: [
            'A QR code is printed and read by the camera. An NFC tag is a small chip in a sticker or a card, read by holding the phone against it.',
          ],
          list: [
            'Price: a QR code is free; a tag is a small purchase for each place.',
            'Distance: a QR code can be read across a room; a tag, within a few centimeters.',
            'Phones: every camera reads QR codes; NFC depends on the model.',
            'Changes: a tag can be rewritten; a printed code can’t.',
          ],
        },
        {
          title: 'Which phones read NFC tags?',
          paragraphs: [
            'On iPhone, the XS, the XR and later models read a tag without opening an app, as long as the screen is on. Most recent Android phones do too, when NFC is turned on and the phone is unlocked. Cheaper models sometimes have no NFC at all, so always print a QR code next to the tag.',
          ],
        },
        {
          title: 'Which one for a table or a sticker?',
          paragraphs: [
            'On a restaurant table, use both: the code for everyone, the tag for speed. On a poster, a shop window or a pack, use a QR code, since nobody will touch it. On metal, ordinary tags don’t work: ask for “on-metal” ones.',
          ],
        },
        {
          title: 'How do I write a tag?',
          paragraphs: [
            'With Chrome on an Android phone, make your code here and tap “Write to an NFC tag”. On iPhone, use an NFC app and write the same link. Then lock the tag if it stays in public, or anyone with a phone could replace its content.',
          ],
          href: '/url',
        },
      ],
      cta: { type: 'url', label: 'Make the QR code' },
    },
  },
};
