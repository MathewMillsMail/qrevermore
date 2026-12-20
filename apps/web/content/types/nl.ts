import type { TypePagesContent } from './types.ts';

export const nl: TypePagesContent = {
  ui: {
    home: 'QR-codegenerator',
    faqTitle: 'Veelgestelde vragen',
    otherTypes: 'Andere QR-codes die je kunt maken',
  },
  pages: {
    url: {
      title: 'Gratis QR-code voor een link of website',
      description:
        'Maak van elke link een QR-code die nooit verloopt: menu’s, websites, formulieren, video’s. Gratis, zonder account, op je apparaat, PNG of SVG.',
      h1: 'QR-code voor een link',
      name: 'Link-QR-code',
      card: 'Open een website, een menu of een formulier.',
      intro:
        'Een link-QR-code opent een webpagina zodra iemand er de camera van zijn telefoon op richt. De link staat in de code zelf, dus hij werkt zolang de pagina bestaat.',
      how: {
        title: 'Hoe maak ik een QR-code voor een link?',
        steps: [
          'Plak of typ het adres van de pagina. https:// wordt toegevoegd als je het weglaat.',
          'Bekijk het voorbeeld en pas eventueel de kleuren aan of voeg je logo toe.',
          'Download hem als PNG of SVG en print hem of zet hem in je ontwerp.',
        ],
      },
      tips: {
        title: 'Tips voor een link die goed scant',
        items: [
          'Kortere links geven kleinere, eenvoudigere codes: haal trackingparameters weg die je niet nodig hebt.',
          'Test de link op je telefoon voordat je honderden exemplaren print.',
          'Kan het adres veranderen? Link dan naar een pagina die je zelf beheert en werk die pagina bij.',
        ],
      },
      faq: [
        {
          q: 'Verloopt mijn link-QR-code?',
          a: 'Nee. De link staat in de code zelf, zonder doorverwijzing. Hij werkt zolang de webpagina bestaat waar hij naartoe verwijst.',
        },
        {
          q: 'Kan ik de link na het printen wijzigen?',
          a: 'Niet bij een statische code: de link is deel van het patroon. Wil je hem later wijzigen, laat de code dan naar een eigen pagina verwijzen en werk die bij.',
        },
        {
          q: 'Houdt de QR-code bij wie hem scant?',
          a: 'Nee. De telefoon leest een statische code en opent de link rechtstreeks. Niemand, ook wij niet, ziet wie hem scant.',
        },
      ],
    },
    text: {
      title: 'Gratis QR-code voor tekst',
      description:
        'Zet tekst in een QR-code: een bericht, een serienummer, instructies. Zonder internet zichtbaar op de telefoon. Gratis, privé, PNG of SVG.',
      h1: 'QR-code voor tekst',
      name: 'Tekst-QR-code',
      card: 'Toon een kort bericht, ook offline.',
      intro:
        'Een tekst-QR-code toont een stuk tekst op de telefoon die hem scant, zonder internet. Handig voor korte berichten, codes, instructies of etiketten.',
      how: {
        title: 'Hoe zet ik tekst in een QR-code?',
        steps: [
          'Typ of plak je tekst. Regeleinden blijven behouden.',
          'Let op het voorbeeld: hoe meer tekst, hoe voller de code.',
          'Download hem als PNG of SVG en print hem waar je hem nodig hebt.',
        ],
      },
      tips: {
        title: 'Tips voor tekstcodes',
        items: [
          'Blijf onder een paar honderd tekens, zodat de code makkelijk scant.',
          'Zet lange teksten op een webpagina en maak er een linkcode voor.',
          'Accenten, Arabisch en emoji werken: de tekst wordt als UTF-8 opgeslagen.',
        ],
      },
      faq: [
        {
          q: 'Is er internet nodig om een tekst-QR-code te lezen?',
          a: 'Nee. De tekst zit in de code, dus de telefoon toont hem ook offline.',
        },
        {
          q: 'Hoeveel tekst past er in een QR-code?',
          a: 'In theorie ongeveer 2.900 letters, maar codes worden al veel eerder lastig te scannen. Een paar honderd tekens is een goede grens voor drukwerk.',
        },
        {
          q: 'Wordt mijn tekst naar jullie server gestuurd?',
          a: 'Nee. De code wordt in je browser gemaakt en de tekst verlaat je apparaat nooit.',
        },
      ],
    },
    wifi: {
      title: 'Gratis QR-code voor wifi maken',
      description:
        'Laat gasten met een QR-code op je wifi, zonder het wachtwoord te typen. Voor iPhone en Android. Gratis, en je wachtwoord blijft op je apparaat.',
      h1: 'Wifi-QR-code',
      name: 'QR-code voor wifi',
      card: 'Verbind met het netwerk zonder het wachtwoord te typen.',
      intro:
        'Met een wifi-QR-code verbinden gasten met je netwerk door hun camera erop te richten: geen wachtwoord spellen. De camera’s van iPhone en Android lezen hem allebei.',
      how: {
        title: 'Hoe maak ik een QR-code voor wifi?',
        steps: [
          'Vul de netwerknaam precies in zoals hij verschijnt, met het wachtwoord.',
          'Kies het type beveiliging: WPA voor bijna elk thuis- en kantoornetwerk.',
          'Download de code en print hem voor op de koelkast, de receptie of de tafel.',
        ],
      },
      tips: {
        title: 'Tips voor een wificode die werkt',
        items: [
          'Netwerknamen en wachtwoorden zijn hoofdlettergevoelig: neem ze precies over.',
          'Maak voor een bedrijf een apart gastnetwerk en deel dat.',
          'Wijzig je het wachtwoord, maak en print dan een nieuwe code: de oude werkt niet meer.',
        ],
      },
      faq: [
        {
          q: 'Is het veilig om wifi te delen met een QR-code?',
          a: 'Net zo veilig als het wachtwoord op een kaartje schrijven: wie hem scant, kan verbinden. Deel een gastnetwerk als je je hoofdnetwerk privé wilt houden.',
        },
        {
          q: 'Werkt het op iPhone en Android?',
          a: 'Ja. De ingebouwde camera van iPhone en Android herkent wificodes en biedt aan om te verbinden.',
        },
        {
          q: 'Ziet QRevermore mijn wifiwachtwoord?',
          a: 'Nee. De code wordt in je browser gemaakt: je wachtwoord verlaat je apparaat nooit en wordt nooit naar ons gestuurd.',
        },
      ],
    },
    vcard: {
      title: 'Gratis vCard-QR-code voor je contactkaart',
      description:
        'Deel je contactgegevens met een QR-code: telefoon, e-mail, bedrijf, adres. Met één tik in de contacten. Gratis, privé, PNG of SVG.',
      h1: 'QR-code voor een contactkaart (vCard)',
      name: 'Contact-QR-code',
      card: 'Bewaar je contactgegevens met één scan.',
      intro:
        'Een contact-QR-code bevat een digitaal visitekaartje (vCard). Wie hem scant, krijgt het aanbod om je naam, telefoon, e-mail en adres in de contacten op te slaan.',
      how: {
        title: 'Hoe maak ik een QR-code voor mijn contactgegevens?',
        steps: [
          'Vul je naam in en de gegevens die je wilt delen. Lege velden worden weggelaten.',
          'Voeg je logo of huisstijlkleuren toe als de code op een visitekaartje komt.',
          'Download hem als SVG voor de drukker of als PNG voor je e-mailhandtekening.',
        ],
      },
      tips: {
        title: 'Tips voor visitekaartjes',
        items: [
          'Minder velden geven een kleinere code: houd alleen wat echt nodig is.',
          'Print hem minstens 2 cm breed op een visitekaartje.',
          'Gebruik het internationale formaat voor telefoonnummers, zoals +31 6 12 34 56 78.',
        ],
      },
      faq: [
        {
          q: 'Wat gebeurt er als iemand mijn contactcode scant?',
          a: 'De telefoon toont je contactkaart en biedt aan die aan de contacten toe te voegen, zonder iets te typen.',
        },
        {
          q: 'Kan ik mijn gegevens later bijwerken?',
          a: 'De gegevens staan in de code zelf, dus een nieuwe versie betekent een nieuwe code. Daarom blijft hij ook altijd werken.',
        },
        {
          q: 'Werken accenten en niet-Latijnse namen?',
          a: 'Ja. Namen in het Arabisch, met accenten of in elk ander schrift worden als UTF-8 opgeslagen en goed weergegeven.',
        },
      ],
    },
    email: {
      title: 'Gratis QR-code voor e-mail maken',
      description:
        'Maak een QR-code die een nieuwe e-mail opent met adres, onderwerp en bericht al ingevuld. Gratis, zonder account, gemaakt op je apparaat.',
      h1: 'QR-code voor e-mail',
      name: 'E-mail-QR-code',
      card: 'Begin een e-mail die al geadresseerd is.',
      intro:
        'Een e-mail-QR-code opent de mailapp van de telefoon met een nieuw bericht dat al geadresseerd is, eventueel met onderwerp en tekst. Alleen nog op verzenden drukken.',
      how: {
        title: 'Hoe maak ik een QR-code voor e-mail?',
        steps: [
          'Vul het e-mailadres in dat de berichten moet ontvangen.',
          'Voeg een onderwerp en een bericht toe om mensen typewerk te besparen (optioneel).',
          'Download de code en zet hem op je flyer, poster of verpakking.',
        ],
      },
      tips: {
        title: 'Tips voor e-mailcodes',
        items: [
          'Een duidelijk onderwerp zoals ‘Tafel reserveren’ helpt je de antwoorden te sorteren.',
          'Houd het vooraf ingevulde bericht kort: mensen kunnen het nog aanpassen.',
          'Gebruik een adres dat je vaak bekijkt, of een apart adres voor de campagne.',
        ],
      },
      faq: [
        {
          q: 'Welke mailapp opent er bij het scannen?',
          a: 'De standaardmailapp van de telefoon, zoals Mail op de iPhone of Gmail op Android.',
        },
        {
          q: 'Wordt de e-mail automatisch verstuurd?',
          a: 'Nee. Het bericht wordt alleen klaargezet: de persoon beslist zelf of het verstuurd wordt.',
        },
        {
          q: 'Kan ik meerdere ontvangers toevoegen?',
          a: 'Deze generator gebruikt één adres, want daar gaan telefoons het betrouwbaarst mee om.',
        },
      ],
    },
    sms: {
      title: 'Gratis QR-code voor sms maken',
      description:
        'Maak een QR-code die een sms naar je nummer opent, met het bericht al geschreven. Ideaal voor aanmeldingen en bestellingen. Gratis en privé.',
      h1: 'QR-code voor sms',
      name: 'Sms-QR-code',
      card: 'Stuur een sms die al geschreven is.',
      intro:
        'Een sms-QR-code opent de berichtenapp van de telefoon met je nummer en een kant-en-klare tekst. Mensen hoeven alleen op verzenden te drukken.',
      how: {
        title: 'Hoe maak ik een QR-code voor sms?',
        steps: [
          'Vul het telefoonnummer in dat de berichten ontvangt.',
          'Schrijf het bericht dat mensen sturen, zoals ‘Graag een tafel voor 2’.',
          'Download de code en print hem waar mensen hem nodig hebben.',
        ],
      },
      tips: {
        title: 'Tips voor sms-codes',
        items: [
          'Gebruik het internationale formaat, zodat het ook werkt voor bezoekers uit het buitenland.',
          'Een trefwoord in het bericht (‘MENU’, ‘INFO’) maakt antwoorden makkelijk te sorteren.',
          'Denk eraan dat de afzender het normale sms-tarief kan betalen.',
        ],
      },
      faq: [
        {
          q: 'Wordt de sms automatisch verstuurd?',
          a: 'Nee. De telefoon zet het bericht klaar, en de persoon kiest zelf of het verstuurd wordt.',
        },
        {
          q: 'Werkt dit zowel op iPhone als op Android?',
          a: 'Ja. Beide camera’s herkennen sms-codes en openen de berichtenapp.',
        },
        {
          q: 'Kan ik het bericht leeg laten?',
          a: 'Ja. De code opent dan gewoon een nieuw bericht naar je nummer.',
        },
      ],
    },
    phone: {
      title: 'Gratis QR-code om een nummer te bellen',
      description:
        'Maak een QR-code die je nummer met één tik belt: winkels, taxi’s, hulplijnen, posters. Gratis, zonder account, PNG of SVG, op je apparaat.',
      h1: 'QR-code om te bellen',
      name: 'Telefoon-QR-code',
      card: 'Bel je nummer met één tik.',
      intro:
        'Een telefoon-QR-code toont je nummer op het scherm van wie hem scant, klaar om met één tik te bellen. Niet typen, geen verkeerde cijfers.',
      how: {
        title: 'Hoe maak ik een QR-code die een nummer belt?',
        steps: [
          'Vul het telefoonnummer in, het liefst met landcode.',
          'Pas de kleuren aan je poster of etalage aan.',
          'Download de code en print hem naast het nummer.',
        ],
      },
      tips: {
        title: 'Tips voor belcodes',
        items: [
          'Schrijf het nummer ook uit naast de code, voor mensen zonder camera-app.',
          'Gebruik een kader met ‘Scan om ons te bellen’, zodat duidelijk is wat de code doet.',
          'Gebruik het internationale formaat als bezoekers uit het buitenland kunnen bellen.',
        ],
      },
      faq: [
        {
          q: 'Begint het gesprek meteen na het scannen?',
          a: 'Nee. De telefoon toont het nummer en vraagt het eerst voordat er wordt gebeld.',
        },
        {
          q: 'Kan ik een vast nummer gebruiken?',
          a: 'Ja. Elk nummer dat je kunt bellen werkt, vast of mobiel.',
        },
        {
          q: 'Werkt de code nog als ik van nummer wissel?',
          a: 'Het nummer staat in de code, dus een nieuw nummer betekent een nieuwe code.',
        },
      ],
    },
    whatsapp: {
      title: 'Gratis QR-code voor WhatsApp maken',
      description:
        'Maak een QR-code die een WhatsApp-chat met jou opent, met een bericht klaar om te sturen. Voor winkels, horeca en zzp’ers. Gratis en privé.',
      h1: 'QR-code voor WhatsApp',
      name: 'WhatsApp-QR-code',
      card: 'Open een chat met jou op WhatsApp.',
      intro:
        'Een WhatsApp-QR-code opent een chat met je nummer in WhatsApp, met een eerste bericht al geschreven. Klanten bereiken je zonder je nummer op te slaan.',
      how: {
        title: 'Hoe maak ik een QR-code voor WhatsApp?',
        steps: [
          'Vul je WhatsApp-nummer in met de landcode, zoals +31 6 12 34 56 78.',
          'Schrijf een eerste bericht, zoals ‘Hallo, ik wil graag bestellen’.',
          'Download de code voor je toonbank, flyers of bezorgtassen.',
        ],
      },
      tips: {
        title: 'Tips voor WhatsApp-codes',
        items: [
          'Het nummer moet de landcode hebben: lokale nummers zoals 06… werken niet.',
          'Een vooraf ingevuld bericht vertelt je waar de klant de code vond.',
          'Gebruik een WhatsApp Business-nummer om werk en privé gescheiden te houden.',
        ],
      },
      faq: [
        {
          q: 'Moet iemand mijn nummer opslaan?',
          a: 'Nee. De code opent de chat rechtstreeks, zonder je aan de contacten toe te voegen.',
        },
        {
          q: 'Wat als WhatsApp niet is geïnstalleerd?',
          a: 'De link opent een webpagina van WhatsApp die aanbiedt de app te installeren of in de browser verder te gaan.',
        },
        {
          q: 'Is dit een officiële tool van WhatsApp?',
          a: 'Nee. Hij gebruikt het openbare wa.me-linkformaat dat WhatsApp aanbiedt om een chat te starten.',
        },
      ],
    },
    location: {
      title: 'Gratis QR-code voor een locatie op de kaart',
      description:
        'Maak een QR-code die een adres of gps-coördinaten opent in de kaartapp, klaar voor een routebeschrijving. Gratis, voor iPhone en Android.',
      h1: 'QR-code voor een locatie',
      name: 'Locatie-QR-code',
      card: 'Wijs de weg naar je adres.',
      intro:
        'Een locatie-QR-code opent een plek in de kaartapp van de telefoon, klaar voor een routebeschrijving. Gebruik een adres of gps-coördinaten.',
      how: {
        title: 'Hoe maak ik een QR-code voor een locatie?',
        steps: [
          'Vul een adres, een plaatsnaam of coördinaten in, zoals ‘48.8584, 2.2945’.',
          'Houd de kaartlink aan (iPhone en Android) of kies een geo:-link voor Android.',
          'Download de code voor uitnodigingen, borden of pakbonnen.',
        ],
      },
      tips: {
        title: 'Tips voor locatiecodes',
        items: [
          'Coördinaten zijn het nauwkeurigst: kopieer ze uit je kaartapp.',
          'Voeg bij een zaal of zaak de naam toe aan het adres, zodat de kaart de juiste plek vindt.',
          'Test de code één keer: de speld moet bij de ingang staan, niet achter het gebouw.',
        ],
      },
      faq: [
        {
          q: 'Welke kaartapp wordt geopend?',
          a: 'De kaartlink opent Google Maps of de standaardkaartapp van de telefoon, op iPhone en Android.',
        },
        {
          q: 'Wat is de optie geo:?',
          a: 'Een standaardlocatielink die Android opent in de kaartapp die de persoon kiest. De camera van de iPhone ondersteunt dit niet.',
        },
        {
          q: 'Hoe vind ik de coördinaten van een plek?',
          a: 'In de meeste kaartapps houd je de plek ingedrukt: de breedte- en lengtegraad verschijnen en je kunt ze kopiëren.',
        },
      ],
    },
    event: {
      title: 'Gratis QR-code voor een agenda-evenement',
      description:
        'Maak een QR-code die je evenement in de agenda zet: titel, datum, tijd, plaats. Voor posters, uitnodigingen en tickets. Gratis en privé.',
      h1: 'QR-code voor een evenement',
      name: 'Evenement-QR-code',
      card: 'Zet je evenement in een agenda.',
      intro:
        'Een evenement-QR-code biedt aan je evenement in de agenda te zetten van wie hem scant, met datum, tijd, plaats en details. Niemand vergeet de datum.',
      how: {
        title: 'Hoe maak ik een QR-code voor een evenement?',
        steps: [
          'Geef het evenement een naam, een begindatum en -tijd en eventueel een einde.',
          'Voeg de plaats en een korte omschrijving toe.',
          'Download de code voor je poster, uitnodiging of ticket.',
        ],
      },
      tips: {
        title: 'Tips voor evenementcodes',
        items: [
          'Tijden zijn lokaal: het evenement staat op elke telefoon op de geprinte tijd.',
          'Gebruik ‘Hele dag’ voor beurzen, feestdagen en festivals.',
          'Houd de omschrijving kort: details horen op je website.',
        ],
      },
      faq: [
        {
          q: 'Werkt het met Apple Agenda en Google Agenda?',
          a: 'Ja. De code gebruikt het standaardformaat iCalendar, dat beide begrijpen.',
        },
        {
          q: 'Hoe zit het met tijdzones?',
          a: 'De tijd is ‘zwevend’: het evenement staat op de geprinte tijd, waar de telefoon ook is. Precies wat een poster bedoelt.',
        },
        {
          q: 'Kan ik het evenement na het printen wijzigen?',
          a: 'Nee, de details staan in de code. Print een nieuwe code als de datum verandert.',
        },
      ],
    },
    social: {
      title: 'Gratis QR-code voor Instagram, TikTok en meer',
      description:
        'Maak een QR-code die je profiel op Instagram, TikTok, Facebook, YouTube, LinkedIn, X of Telegram opent. Gratis, zonder account, verloopt nooit.',
      h1: 'QR-code voor sociale media',
      name: 'Social-media-QR-code',
      card: 'Open je profiel op een sociaal netwerk.',
      intro:
        'Een social-media-QR-code opent je profiel in de app van Instagram, TikTok, Facebook, YouTube, LinkedIn, X of Telegram, zodat mensen je met één scan volgen in plaats van je naam te zoeken.',
      how: {
        title: 'Hoe maak ik een QR-code voor mijn sociale media?',
        steps: [
          'Kies het netwerk en typ je gebruikersnaam, met of zonder @.',
          'Bekijk het voorbeeld en voeg eventueel het logo van het netwerk of een kader ‘Volg ons’ toe.',
          'Download hem als PNG, SVG of PDF en zet hem op je etalage, flyers of verpakking.',
        ],
      },
      tips: {
        title: 'Tips voor social-mediacodes',
        items: [
          'Scan de code met je telefoon voordat je print: hij moet je eigen profiel openen.',
          'Wijzig je je gebruikersnaam, dan vindt de oude code je niet meer: maak een nieuwe.',
          'Eén code per netwerk houdt het simpel. Link bij meerdere profielen naar een pagina met een overzicht.',
        ],
      },
      faq: [
        {
          q: 'Verloopt een QR-code voor sociale media?',
          a: 'Nee. De code bevat de link naar je profiel zelf, zonder dienst ertussen. Hij werkt zolang je profiel onder die gebruikersnaam bestaat.',
        },
        {
          q: 'Opent hij de app of de website?',
          a: 'Op een telefoon met de app openen Instagram, TikTok, YouTube en de andere het profiel in hun app. Anders opent het profiel in de browser.',
        },
        {
          q: 'Kan ik hem gebruiken voor een pagina, kanaal of groep?',
          a: 'Ja. Plak de link van de pagina, het kanaal of de groep in plaats van een gebruikersnaam, en de code opent die.',
        },
      ],
    },
    review: {
      title: 'Gratis QR-code voor Google-reviews',
      description:
        'Krijg meer Google-reviews: een QR-code die het reviewvenster van je bedrijf op Google opent. Gratis, zonder account of abonnement, verloopt nooit.',
      h1: 'QR-code voor Google-reviews',
      name: 'Google-review-QR-code',
      card: 'Vraag tevreden klanten om een review.',
      intro:
        'Een Google-review-QR-code opent het venster ‘schrijf een review’ van je bedrijf op Google, met de sterren klaar om aan te tikken. Klanten schrijven in een paar seconden een review, zonder je te zoeken.',
      how: {
        title: 'Hoe maak ik een QR-code voor Google-reviews?',
        steps: [
          'Zoek de Place ID van je bedrijf met de Place ID Finder van Google, of kopieer de reviewlink uit je Google-bedrijfsprofiel.',
          'Plak hem hier: het voorbeeld toont de code meteen.',
          'Voeg een kader ‘Schrijf een review’ toe, download hem en zet hem op de toonbank, de bon of de tafel.',
        ],
      },
      tips: {
        title: 'Tips voor meer reviews',
        items: [
          'Vraag het op het juiste moment: op de rekening, de bon of de tas bij de kassa.',
          'Scan de code één keer zelf: hij moet het reviewvenster van je bedrijf openen.',
          'Google staat geen beloningen voor reviews toe: vraag er gewoon om en reageer op de reviews die je krijgt.',
        ],
      },
      faq: [
        {
          q: 'Waar vind ik mijn Place ID?',
          a: 'Zoek je bedrijf in de Place ID Finder van Google: de ID begint met ChIJ. Je kunt ook de link ‘Vragen om reviews’ uit je Google-bedrijfsprofiel gebruiken.',
        },
        {
          q: 'Stopt de reviewcode ooit met werken?',
          a: 'Nee. Hij bevat de reviewlink van Google zelf, zonder doorverwijzing van ons of anderen. Hij werkt zolang je bedrijf op Google staat.',
        },
        {
          q: 'Hebben klanten een Google-account nodig?',
          a: 'Ja, Google vraagt mensen om in te loggen voor een review. Op de meeste Android-telefoons en veel iPhones is dat al zo.',
        },
      ],
    },
    sepa: {
      title: 'Gratis SEPA-QR-code voor betalingen (EPC)',
      description:
        'Maak een EPC-QR-code voor SEPA-overschrijvingen: de bankapp vult IBAN, naam, bedrag en kenmerk in. Gratis, privé, verloopt nooit.',
      h1: 'QR-code voor een SEPA-betaling',
      name: 'SEPA-betaal-QR-code',
      card: 'Vul een overschrijving in euro in.',
      intro:
        'Een SEPA-betaal-QR-code (de EPC-standaard, ook GiroCode genoemd) vult een overschrijving in de bankapp van de betaler in: je naam, je IBAN, het bedrag en het kenmerk. Niemand hoeft een IBAN over te typen.',
      how: {
        title: 'Hoe maak ik een QR-code voor een overschrijving?',
        steps: [
          'Typ de naam en de IBAN van de begunstigde. De IBAN wordt tijdens het typen gecontroleerd.',
          'Voeg het bedrag en een kenmerk toe als je die weet, of laat ze aan de betaler over.',
          'Download de code en zet hem op je factuur, je donatieflyer of je deur.',
        ],
      },
      tips: {
        title: 'Tips voor betaalcodes',
        items: [
          'Test hem met je eigen bankapp voordat je hem op facturen print.',
          'Veel bankapps in Nederland, België, Duitsland en Oostenrijk lezen hem; elders verschilt het per bank.',
          'Laat het bedrag leeg bij donaties, zodat mensen zelf kiezen wat ze geven.',
        ],
      },
      faq: [
        {
          q: 'Is een SEPA-QR-code veilig?',
          a: 'Scannen betaalt niets: het vult alleen de overschrijving in, en de betaler controleert en bevestigt die in zijn bankapp. Je IBAN blijft op je apparaat terwijl je de code maakt.',
        },
        {
          q: 'Welke banken lezen de EPC-QR-code?',
          a: 'Het is een standaard van de European Payments Council. De meeste bankapps in Nederland, België, Duitsland, Oostenrijk en Finland lezen hem, en elk jaar komen er banken bij.',
        },
        {
          q: 'Kan ik hem gebruiken voor betalingen in een andere munt?',
          a: 'Nee. De EPC-QR-code is voor SEPA-overschrijvingen in euro. Voor andere betalingen werkt een linkcode naar je betaalpagina beter.',
        },
      ],
    },
    'swiss-qr-bill': {
      title: 'Gratis Zwitserse QR-factuur maken',
      description:
        'Maak een Zwitserse QR-factuur zonder account: IBAN of QR-IBAN gecontroleerd, betaalgedeelte met ontvangstbewijs als pdf. Gratis en privé.',
      h1: 'Generator voor Zwitserse QR-facturen',
      name: 'Zwitserse QR-factuur',
      card: 'Betaal een Zwitserse factuur in franken of euro’s.',
      intro:
        'Op een Zwitserse QR-factuur staat een QR-code met alles wat nodig is om te betalen: de rekening, de naam en het adres, het bedrag en de referentie. De betaler scant hem in een Zwitserse bankapp of betaalt aan een postloket. Deze pagina maakt de code en het betaalgedeelte met het ontvangstbewijs.',
      how: {
        title: 'Hoe maak ik een Zwitserse QR-factuur?',
        steps: [
          'Vul je IBAN of QR-IBAN, je naam en je volledige adres in. De rekening wordt tijdens het typen gecontroleerd.',
          'Voeg het bedrag, de referentie en de betaler toe, of laat ze leeg zodat de betaler ze invult.',
          'Download het betaalgedeelte met ontvangstbewijs als pdf, of alleen de QR-code op het officiële formaat.',
        ],
      },
      tips: {
        title: 'Tips voor Zwitserse QR-facturen',
        items: [
          'Print op 100 %: de code moet precies 46 mm breed zijn, zonder passend te maken.',
          'Scan de factuur met je eigen bankapp voordat je hem verstuurt en controleer elke regel.',
          'Gebruik wit papier, geperforeerd als de factuur aan een postloket kan worden betaald.',
        ],
      },
      faq: [
        {
          q: 'Wat is het verschil tussen een IBAN en een QR-IBAN?',
          a: 'Een QR-IBAN is een tweede nummer dat je bank je geeft voor facturen met een QR-referentie van 27 cijfers, alleen in franken. Met je gewone IBAN is de referentie optioneel en begint ze met RF.',
        },
        {
          q: 'Voldoet hij aan de regels van november 2025?',
          a: 'Ja. Er worden alleen gestructureerde adressen gebruikt: straat, nummer, postcode, plaats en land hebben elk een eigen veld, zoals Zwitserse banken nu eisen. De opmaak volgt versie 2.4 van de SIX-richtlijnen.',
        },
        {
          q: 'Kan ik mijn logo of mijn kleuren toevoegen?',
          a: 'Nee. De norm vraagt een zwarte code op wit met het Zwitserse kruis in het midden, dus die opties staan hier uit. Je logo kan op de rest van de factuur.',
        },
      ],
    },
    pix: {
      title: 'Gratis Pix-QR-code maken (statisch)',
      description:
        'Maak een statische Pix-QR-code met je sleutel, een bedrag en een omschrijving. De sleutel wordt gecontroleerd, niets wordt verstuurd.',
      h1: 'Pix-QR-codegenerator',
      name: 'Pix-QR-code',
      card: 'Word betaald in Brazilië met een Pix-sleutel.',
      intro:
        'Een statische Pix-QR-code bevat je Pix-sleutel, je naam en eventueel een bedrag. De betaler scant hem in een Braziliaanse bankapp, controleert de naam en bevestigt. Eén geprinte code kan vaak worden betaald, en je hebt er geen betaalprovider voor nodig.',
      how: {
        title: 'Hoe maak ik een Pix-QR-code?',
        steps: [
          'Kies het soort sleutel (mobiel nummer, e-mail, CPF of CNPJ, willekeurig) en typ hem. Formaat en controlecijfers worden gecontroleerd.',
          'Voeg de naam en plaats van de ontvanger toe. Bedrag en omschrijving zijn optioneel.',
          'Download de code, betaal hem één keer vanaf een andere rekening als test en print hem dan.',
        ],
      },
      tips: {
        title: 'Tips voor Pix-codes',
        items: [
          'Gebruik een willekeurige sleutel op een openbaar bord: een CPF, telefoonnummer of e-mailadres is leesbaar voor iedereen die de code scant.',
          'Laat het bedrag leeg aan een toonbank of voor fooien, en vul het in bij een vaste prijs.',
          'Controleer je geprinte borden af en toe: iemand kan een andere code over de jouwe plakken.',
        ],
      },
      faq: [
        {
          q: 'Verloopt een statische Pix-code?',
          a: 'Nee. Hij werkt zolang de Pix-sleutel bij je bank actief is. Verhuis je de sleutel naar een andere bank, dan volgt de code; verwijder je de sleutel, dan werkt de code niet meer.',
        },
        {
          q: 'Waarom ziet de betaler een andere naam?',
          a: 'Bankapps tonen de naam die bij de sleutel is geregistreerd, niet de naam die je hier typt. Zo kan de betaler controleren wie het geld ontvangt.',
        },
        {
          q: 'Wat is het verschil met een dynamische Pix-code?',
          a: 'Een dynamische code wordt door een bank of provider gemaakt voor één betaling, bijvoorbeeld met een vervaldatum. Een statische code maakt iedereen met een Pix-sleutel zelf, en die kan steeds opnieuw worden betaald.',
        },
      ],
    },
    upi: {
      title: 'Gratis UPI-QR-code maken',
      description:
        'Maak een UPI-QR-code van je UPI-ID, eventueel met een bedrag en een notitie. Gratis, zonder account, op je apparaat, en hij verloopt nooit.',
      h1: 'UPI-QR-codegenerator',
      name: 'UPI-QR-code',
      card: 'Word betaald in India met een UPI-ID.',
      intro:
        'Een UPI-QR-code opent de UPI-app van de betaler met je UPI-ID en naam ingevuld, plus het bedrag en een notitie als je die toevoegt. De betaler controleert de naam en voert zijn pincode in. Eén geprinte code kan vaak worden betaald.',
      how: {
        title: 'Hoe maak ik een UPI-QR-code?',
        steps: [
          'Typ je UPI-ID, zoals naam@bank. Die staat in het profiel van je UPI-app.',
          'Voeg de naam van de ontvanger toe, en een bedrag en notitie als je die nodig hebt.',
          'Download de code, betaal een klein bedrag vanaf een andere telefoon als test en print hem dan.',
        ],
      },
      tips: {
        title: 'Tips voor UPI-codes',
        items: [
          'Laat het bedrag leeg aan een winkeltoonbank: de betaler typt het.',
          'Test de code met twee of drie UPI-apps, vooral als je een bedrag instelt.',
          'Kijk je geprinte borden regelmatig na: iemand kan een andere code over de jouwe plakken.',
        ],
      },
      faq: [
        {
          q: 'Werkt hij met elke UPI-app?',
          a: 'De code volgt het UPI-linkformaat van NPCI, dat UPI-apps lezen. Apps kunnen eigen grenzen stellen, bijvoorbeeld aan codes met een vast bedrag, dus test de jouwe voordat je veel exemplaren print.',
        },
        {
          q: 'Waarom zegt de app dat de bron niet kan worden geverifieerd?',
          a: 'Codes van een bank of betaalapp kunnen een digitale handtekening bevatten. Een code die je zelf maakt, heeft die niet, dus sommige apps tonen een waarschuwing voor de betaling. De betaler moet de getoonde naam controleren.',
        },
        {
          q: 'Is het veilig om mijn UPI-ID in een code te delen?',
          a: 'Mensen kunnen je er alleen geld mee sturen. Niemand kan er geld mee van je rekening halen. Onthoud dat je nooit je pincode hoeft in te voeren om een betaling te ontvangen.',
        },
      ],
    },
    'gs1-digital-link': {
      title: 'Gratis GS1 Digital Link-QR-code maken',
      description:
        'Maak van je GTIN een GS1 Digital Link-QR-code, met batch, serienummer en houdbaarheidsdatum. Controlecijfer gecontroleerd, gratis, op je apparaat.',
      h1: 'GS1 Digital Link-generator',
      name: 'GS1 Digital Link-QR-code',
      card: 'Eén productcode voor telefoons en kassa’s.',
      intro:
        'Een GS1 Digital Link is een webadres met de GTIN van je product, het nummer onder de streepjescode. Een telefoon opent het als link, en een kassa die QR-codes leest, vindt er het productnummer in. Deze pagina schrijft het adres zoals de GS1-standaard vraagt, en de code loopt nooit via ons.',
      how: {
        title: 'Hoe maak ik een GS1 Digital Link-code?',
        steps: [
          'Typ de GTIN van je product: 8, 12, 13 of 14 cijfers. Het controlecijfer wordt gecontroleerd.',
          'Voeg de batch, het serienummer of de houdbaarheidsdatum toe als je die print, en je eigen domein als je er een klaar hebt.',
          'Download de code als SVG, PDF of EPS voor je verpakking en scan een drukproef voor de volledige oplage.',
        ],
      },
      tips: {
        title: 'Tips voor productcodes',
        items: [
          'Houd ook de gewone streepjescode op de verpakking, tenzij elke winkel die je product verkoopt bevestigt dat hij QR-codes scant.',
          'Gebruik donkere modules op een effen lichte achtergrond en laat de marge rond de code leeg.',
          'Veel producten? De bulkgenerator accepteert een CSV-bestand met een kolom gtin.',
        ],
      },
      faq: [
        {
          q: 'Waar krijg ik een GTIN?',
          a: 'Bij de GS1-organisatie van je land (GS1 Nederland, of GS1 Belgium & Luxembourg), die elk bedrijf een eigen nummerreeks geeft. Een verzonnen nummer kan bij een product van een ander bedrijf horen, dus wij genereren er nooit een.',
        },
        {
          q: 'Wat opent er als iemand de code scant?',
          a: 'Met id.gs1.org de pagina die GS1 voor dit product toont, of de links die je bedrijf bij GS1 heeft geregistreerd. Met je eigen domein moet je site op dat adres antwoorden: stel dat in voordat je print.',
        },
        {
          q: 'Is dit hetzelfde als een dynamische QR-code?',
          a: 'Nee. De code bevat een gewoon adres met het productnummer, op het domein van GS1 of op dat van jou. Er is geen tussenpersoon en geen abonnement, en wie het domein bezit, bepaalt wat er verschijnt.',
        },
      ],
    },
  },
};
