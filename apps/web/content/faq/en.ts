import type { FaqContent } from './types.ts';

export const en: FaqContent = {
  ui: {
    title: 'QR code FAQ: short answers',
    description:
      'Do QR codes expire? What size to print? Can you count scans for free? Short answers about making, designing, printing and checking QR codes.',
    h1: 'Questions about QR codes',
    intro: 'Short answers first, with a link when there is more to say.',
  },
  groups: {
    basics: {
      title: 'Basics',
      items: {
        'what-is-it': [
          'What is a QR code?',
          'A square barcode that a phone camera can read. It holds a short piece of text: most often a web address, but also Wi-Fi details, a contact card or a payment. The phone recognizes the kind of content and offers the right action.',
        ],
        expire: [
          'Can a QR code expire?',
          'The pattern itself never does. What can stop is a service in the middle: a “dynamic” code sends people through a company’s server, and stops when the trial or subscription ends. A static code has no middleman.',
        ],
        free: [
          'Can I use a free QR code for my business?',
          'Yes. The QR code standard is free to use, and the codes made here can go on products, menus and adverts without paying or crediting anyone. “QR Code” is a registered trademark of Denso Wave, the company that invented it.',
        ],
        'app-to-scan': [
          'Do I need an app to scan a QR code?',
          'Not on a recent phone: open the camera, point it at the code and tap the message that appears. On an older phone, Google Lens or a QR reader does the same.',
        ],
        offline: [
          'Does a QR code work without internet?',
          'Reading it does: the content is in the pattern. Text, Wi-Fi details and contact cards are fully usable offline. A link is read too, but the page behind it needs a connection.',
        ],
      },
    },
    creating: {
      title: 'Creating a code',
      items: {
        link: [
          'How do I make a QR code for a link?',
          'Paste the address in the generator and download the image: the code appears as you type. Keep the address short, because a shorter link makes a simpler code that scans from further away.',
        ],
        'wifi-code': [
          'How do I make a QR code for my Wi-Fi?',
          'Type the network name and the password exactly as they are, capitals included, and pick the security shown on your router (nearly always WPA). Guests scan the code and join without typing.',
        ],
        pdf: [
          'Can a QR code open a PDF?',
          'Yes, through a link. A PDF is far too big to fit in the pattern, so put the file online, on your site or a cloud drive, and make a code for its address.',
        ],
        'change-after-print': [
          'Can I change where a printed code leads?',
          'Not the code, but you can change the page behind it. Point the code to a page of your own website, and edit or redirect that page whenever you like.',
        ],
        'many-codes': [
          'How do I make many QR codes at once?',
          'Paste a list or open a CSV file in the bulk generator: it makes up to 500 codes in one style and gives you a ZIP. Each row can have its own file name and caption.',
        ],
        'count-scans': [
          'Can I count scans without paying?',
          'Yes, if the code opens your own website. Add UTM tags to the link and your usual analytics will show the visits that came from the code.',
        ],
      },
    },
    design: {
      title: 'Design',
      items: {
        logo: [
          'Can I put a logo in the middle?',
          'Yes. A QR code carries spare data, so it still reads with a small part covered. Keep the logo under a third of the width and leave the three corner squares alone.',
        ],
        colors: [
          'Can a QR code be in color?',
          'Yes, as long as the dots stay much darker than the background. Dark blue, green or burgundy on white are safe. Yellow or pastel dots are not.',
        ],
        round: [
          'Can a QR code be round?',
          'The code itself stays square, but it can sit in a disc with decorative dots around it. In the generator, open Customize, then Frame, and choose the round shape. Allow more space, since the code is smaller inside the disc.',
        ],
        'file-format': [
          'Which file should I send to a print shop?',
          'A vector file: PDF or SVG, or EPS if the shop asks for it. Vector files can be enlarged to a banner without blurring. Keep PNG for screens and office documents.',
        ],
        'call-to-action': [
          'Should I write something next to the code?',
          'Yes. Say what people get: “See the menu”, “Join the Wi-Fi”. A code on its own gives no reason to scan it, and a few words also help people trust it.',
        ],
      },
    },
    printing: {
      title: 'Printing',
      items: {
        size: [
          'What is the minimum size for a printed code?',
          'About 2 cm (0.8 in) for something held in the hand. For anything further away, divide the distance by ten: a code read from 2 m should be 20 cm wide.',
        ],
        margin: [
          'Why does a QR code need a white border?',
          'The camera uses it to find where the code starts. The standard asks for an empty margin four dots wide on every side. Text or a picture touching the code is a common reason for a failed scan.',
        ],
        stickers: [
          'How do I print QR code stickers?',
          'Make the code, open “Print kit” and choose the sticker sheet: round or square, 3 to 5 cm, with cut lines. Print the PDF at 100 % on adhesive paper, without “fit to page”.',
        ],
        'test-before-print': [
          'How do I test a code before printing?',
          'Print one copy at the final size, put it where it will live and scan it with two different phones, in the real light. Check that the right page opens, then print the rest.',
        ],
        'nfc-tag': [
          'Should I use a QR code or an NFC tag?',
          'A QR code costs nothing and works on every phone, even from a distance. An NFC tag is quicker, but has to be bought and touched. On a table or a counter, the two work well together.',
        ],
      },
    },
    safety: {
      title: 'Safety and privacy',
      items: {
        dangerous: [
          'Can a QR code be dangerous?',
          'Scanning only shows content: the risk is in what you do next. Scammers stick codes over real ones on parking meters or in fake letters, to lead you to a page that asks for a card number or a password.',
        ],
        'check-a-code': [
          'How do I check a code before opening it?',
          'Read the address your phone shows before you tap. If in doubt, take a photo and open it in our reader: it shows the full content and points out the usual signs of a scam.',
        ],
        'wifi-password': [
          'Can someone read my password from a Wi-Fi code?',
          'Yes. Anyone who scans it can see the password, just as if it were written on the wall. Use a guest network, and change the password if a photo of the code gets around.',
        ],
        'my-data': [
          'What does this site know about my codes?',
          'Nothing about their content. The codes are drawn by your browser, and you can cut the connection and keep making them. Visit statistics are only collected if you accept them.',
        ],
        'who-sees-scans': [
          'Can the maker of a code see who scanned it?',
          'With a static code, only the website it opens sees a visit, like any other visit. With a dynamic code, the service in the middle also records the time, the rough location and the type of phone.',
        ],
      },
    },
    payments: {
      title: 'Payments and products',
      items: {
        'bank-transfer': [
          'Can I get paid with a QR code?',
          'Yes, without a payment company. A SEPA code fills in a euro transfer in the payer’s banking app, with your IBAN, the amount and the reference. The payer checks it and confirms.',
        ],
        'swiss-bill': [
          'How do I add a Swiss QR-bill to an invoice?',
          'Fill in your IBAN, your address and the amount, then download the payment part as a PDF and place it at the bottom of an A4 invoice. Only structured addresses are accepted now.',
        ],
        'pix-upi': [
          'Do Pix and UPI use QR codes too?',
          'Yes. In Brazil, a static Pix code holds your key; in India, a UPI code holds your UPI ID. Both can carry a fixed amount, or let the payer type one.',
        ],
        barcode: [
          'Will QR codes replace barcodes on products?',
          'They are joining them first. Shops around the world are preparing their checkouts to read 2D codes by the end of 2027. Until every shop you sell to can, keep the classic barcode on the pack as well.',
        ],
      },
    },
  },
};
