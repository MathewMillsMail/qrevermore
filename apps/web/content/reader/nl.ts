import type { ReaderPage } from './types.ts';

export const nl: ReaderPage = {
  title: 'QR-codelezer: verloopt deze QR-code?',
  description:
    'Lees een QR-code van een foto, een schermafbeelding of je camera en zie of hij stopt met werken. Gratis, niets wordt geüpload, werkt in je browser.',
  h1: 'QR-codelezer en verloopcontrole',
  name: 'QR-codelezer',
  intro:
    'Lees een QR-code van een afbeelding of met je camera, gewoon in je browser. We vertellen je ook of de code via een betaalde QR-dienst loopt en kan stoppen met werken, en helpen je hem te vervangen door een code die nooit verloopt.',
  how: {
    title: 'Hoe lees ik een QR-code van een afbeelding?',
    steps: [
      'Kies een foto of schermafbeelding van de code, sleep hem hierheen of plak hem. Op een telefoon kun je ook de camera gebruiken.',
      'Lees wat de code bevat: een link, een wifinetwerk, een contact, een tekst…',
      'Bekijk de uitslag. Hangt de code af van een QR-dienst? Maak dan een statische code die rechtstreeks naar het uiteindelijke adres verwijst.',
    ],
  },
  expiry: {
    title: 'Waarom stoppen sommige QR-codes met werken?',
    paragraphs: [
      'Veel QR-codegeneratoren maken standaard ‘dynamische’ codes. De geprinte code bevat niet jouw adres, maar een korte link op het domein van de generator, die daarna doorverwijst naar je pagina.',
      'Die doorverwijzing werkt alleen zolang het account waarmee ze is gemaakt actief is. Als de gratis proefperiode eindigt, een abonnement niet wordt verlengd of de dienst stopt, toont de code een fout of reclame in plaats van je pagina, ook al staat hij al op je menukaarten of flyers.',
      'Een statische code bevat het uiteindelijke adres zelf. Er zit geen server tussen, dus er kan niets verlopen. Deze lezer herkent de korte domeinen van meer dan 25 dynamische QR-diensten en linkverkorters.',
    ],
  },
  faq: [
    {
      q: 'Wordt mijn afbeelding geüpload?',
      a: 'Nee. Je browser leest de afbeelding op je apparaat, en het camerabeeld verlaat het nooit. Niets over de code wordt naar ons of iemand anders gestuurd.',
    },
    {
      q: 'Hoe weet ik waar een dynamische code echt naartoe leidt?',
      a: 'Open de link één keer: je browser volgt de doorverwijzing en toont het uiteindelijke adres. Kopieer dat adres naar het veld onder de uitslag om er een statische code van te maken.',
    },
    {
      q: 'Kan een code met een link naar mijn eigen website verlopen?',
      a: 'Nee. Een statische code die rechtstreeks naar je website verwijst, werkt zolang de website bestaat, zonder account of abonnement.',
    },
    {
      q: 'Waarom zegt de lezer dat er niets is gevonden?',
      a: 'De foto is misschien onscherp, te klein of onder een scherpe hoek genomen. Probeer een scherpere foto, dichter bij de code en met de hele code in beeld, of gebruik de camera.',
    },
  ],
  home: 'QR-codegenerator',
  faqTitle: 'Veelgestelde vragen',
};
