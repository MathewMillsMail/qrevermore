import type { BatchPage } from './types.ts';

export const nl: BatchPage = {
  title: 'QR-codes in bulk: van CSV naar ZIP, gratis',
  description:
    'Maak honderden QR-codes tegelijk uit een CSV-bestand of een lijst met links. Eén stijl, als PNG, SVG of PDF in een ZIP. Gratis, niets wordt geüpload.',
  h1: 'Bulkgenerator voor QR-codes',
  name: 'Bulkgenerator',
  intro:
    'Plak een lijst met links of open een CSV-bestand: je krijgt één QR-code per rij, allemaal in dezelfde stijl, samen gedownload als ZIP. De codes worden in je browser gemaakt en verlopen nooit.',
  how: {
    title: 'Hoe maak ik veel QR-codes tegelijk?',
    steps: [
      'Plak je links, één per regel, of open een CSV-bestand uit Excel, Google Spreadsheets of Numbers.',
      'Kies een stijl (een van ons of een die je in de generator hebt opgeslagen), het bestandsformaat en eventueel de tekst onder elke code.',
      'Download de ZIP: elke code is een bestand met de naam van zijn rij, klaar voor je drukker of je website.',
    ],
  },
  csv: {
    title: 'Hoe moet mijn CSV-bestand eruitzien?',
    paragraphs: [
      'Het eenvoudigste bestand is een lijst met links, één per regel. Voeg een tweede kolom toe om elk bestand een naam te geven, bijvoorbeeld ‘Tafel 12’ of een artikelnummer.',
      'Met een kopregel mogen de kolommen in elke volgorde staan: ‘url’ (of ‘link’, ‘content’, ‘text’) voor de inhoud van de code, ‘name’ voor de bestandsnaam en ‘caption’ voor een regel tekst onder de code.',
      'Komma’s, puntkomma’s en tabs werken allemaal, en accenten blijven behouden. Een rij die geen geldige link is, wordt een tekstcode; je maakt maximaal 500 rijen tegelijk.',
      'Met de optionele kolommen ‘utm_source’, ‘utm_medium’ en ‘utm_campaign’ voeg je campagnetags toe aan elke link, zodat je de codes in je eigen statistieken uit elkaar houdt.',
      'Voor producten maakt een kolom ‘gtin’ GS1 Digital Link-codes, met de optionele kolommen ‘lot’, ‘serial’, ‘expiry’ (2027-03-31) en ‘domain’. Maak de GTIN’s in je spreadsheet op als tekst, anders kunnen de nullen aan het begin verdwijnen.',
    ],
  },
  faq: [
    {
      q: 'Wordt mijn lijst ergens geüpload?',
      a: 'Nee. Je browser leest het bestand en tekent elke code op je apparaat. Er wordt niets naar ons gestuurd, dus je productlinks of gastenlijsten blijven privé.',
    },
    {
      q: 'Kunnen deze QR-codes verlopen?',
      a: 'Nooit. Het zijn statische codes: elke code bevat zijn eigen link of tekst, zonder doorverwijzing via onze servers, en werkt dus zolang het adres bestaat.',
    },
    {
      q: 'Kan ik mijn logo en kleuren gebruiken?',
      a: 'Ja. Ontwerp de code één keer in de generator met je logo en kleuren, sla hem op onder ‘Mijn stijlen’ en kies die stijl hier: elke code in de reeks krijgt hem.',
    },
    {
      q: 'Welk formaat kies ik het best?',
      a: 'PNG voor documenten, presentaties en websites; SVG of PDF voor drukkers en ontwerpsoftware, omdat ze op elk formaat scherp blijven. JPEG of WebP als een website erom vraagt.',
    },
  ],
  home: 'QR-codegenerator',
  faqTitle: 'Veelgestelde vragen',
};
