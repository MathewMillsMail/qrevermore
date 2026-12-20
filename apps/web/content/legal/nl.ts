import type { LegalContent } from './types.ts';

const nl: LegalContent = {
  privacy: {
    title: 'Privacybeleid',
    description:
      'Hoe {name} met je gegevens omgaat: QR-codes worden op je apparaat gemaakt, je invoer wordt niet verstuurd, analysecookies alleen met toestemming.',
    intro:
      '{name} heeft geen accounts, vraagt geen e-mailadres en verkoopt niets. Deze pagina legt precies uit wat er gebeurt met wat je invoert en met de weinige gegevens die de dienst nodig heeft om te werken. {name} is een persoonlijk, niet-commercieel opensourceproject; de code is openbaar op {repo}.',
    sections: [
      {
        heading: 'Wat je in de tool invoert',
        body: [
          'De tool draait in je browser: wat je typt of opent, wordt op je apparaat verwerkt en nooit naar ons gestuurd, tenzij je een functie kiest waarbij staat dat ze onze server gebruikt.',
          'Als je een serverfunctie gebruikt, gaat je invoer via een versleutelde verbinding naar onze server, wordt ze meteen verwerkt, en:',
          {
            list: [
              'het resultaat wordt uiterlijk na {ttl} minuten verwijderd, en de tool verwijdert het zodra het aan je is getoond;',
              'opdrachten worden opgeslagen onder willekeurige kenmerken, nooit aan jou gekoppeld, en niemand bekijkt ze;',
              'je invoer wordt nooit gebruikt voor iets anders dan wat je hebt gevraagd: geen analyse, geen training, niet delen.',
            ],
          },
          'De browserextensie van {name} werkt op dezelfde manier. Als je op de knop klikt, of op de optie in het rechtsklikmenu, leest ze het adres van het open tabblad, de link of de geselecteerde tekst om de code op je apparaat te tekenen. Als je haar vraagt de QR-codes op een pagina te lezen, maakt ze een afbeelding van het zichtbare deel van die pagina, leest die op je apparaat en vergeet die meteen. Ze bewaart alleen de laatst gekozen stijl, meet niets en verstuurt niets. ‘Openen in {name}’ zet de inhoud achter het # in het adres, een deel dat browsers nooit versturen. Het gebruik van deze informatie voldoet aan het gebruikersgegevensbeleid van de Chrome Web Store (User Data Policy), inclusief de vereisten voor beperkt gebruik (Limited Use).',
        ],
      },
      {
        heading: 'Gegevens die nodig zijn voor de dienst',
        body: [
          'Om de server tegen misbruik te beschermen, wordt je IP-adres één minuut in het geheugen gebruikt om het aantal verzoeken te beperken. De gratis daglimiet van {quota} serveropdrachten wordt geteld met een hash van je IP-adres, gemengd met een geheim dat elke dag verandert. Zo is die niet naar jou te herleiden en niet van dag tot dag te koppelen.',
          'Onze serverlogboeken leggen fouten en technische gebeurtenissen vast. Ze bevatten nooit wat je hebt ingevoerd, downloadlinks of je IP-adres.',
        ],
      },
      {
        heading: 'Cookies en opslag in je browser',
        body: [
          '{name} plaatst één functionele cookie, NEXT_LOCALE, en alleen als je met de taalknop een taal kiest; die keuze wordt één jaar onthouden. Cookies van Google Analytics (_ga en _ga_…) worden alleen geplaatst als je ze accepteert in de banner bij je eerste bezoek, en blijven maximaal 13 maanden staan. Weigeren is net zo makkelijk als accepteren en verandert niets aan de tool. Je antwoord wordt zes maanden in je browser bewaard, en je kunt het altijd wijzigen met ‘Cookie-instellingen’ onderaan elke pagina. Er zijn geen advertentiecookies.',
          'Je browser bewaart ook je lichte of donkere thema, alleen op je apparaat. Je kunt dat altijd wissen in de instellingen van je browser. De laatste 10 codes die je downloadt, worden daar ook bewaard, zodat je ze opnieuw kunt openen; ze verlaten je apparaat nooit en de knop ‘Geschiedenis wissen’ verwijdert ze. Ook de stijlen die je onder ‘Mijn stijlen’ opslaat, staan daar, en je kunt ze één voor één verwijderen.',
          'Als je een link naar een ontwerp kopieert, staan de inhoud en de stijl achter het # in het adres. Browsers sturen dat deel nooit naar een server, en wifiwachtwoorden en logo’s staan niet in de link.',
        ],
      },
      {
        heading: 'Bezoekersmeting en foutmeldingen',
        body: [
          'We tellen bezoeken met Cloudflare Web Analytics, dat geen cookies gebruikt, geen IP-adressen bewaart en ons alleen samengevoegde cijfers geeft. Als je dat accepteert, meet ook Google Analytics hoe de site wordt gebruikt: bezochte pagina’s, waar bezoekers vandaan komen en enkele gebeurtenissen: het gekozen soort code, een download (met het formaat, of er een logo in zit en de gebruikte stijl), kopiëren, delen of een NFC-tag schrijven, een code die misschien niet scant (met de reden), de gebruikte hulpmiddelen (sjablonen, kunstmodus, stevigheidstest, lezer) met hun resultaat maar nooit de inhoud, het installeren van de app en een taalwijziging. Google-signalen en gepersonaliseerde advertenties staan uit, de gegevens worden 14 maanden bewaard, en Google kan ze in de Verenigde Staten verwerken onder het EU-VS-kader voor gegevensbescherming (Data Privacy Framework). Wat je in je codes zet, je logo en het deel van het adres achter het # worden nooit verstuurd.',
          'Als de site of de server een fout tegenkomt, kan een technisch rapport (de fout, de pagina, de browserversie) naar onze dienst voor foutbewaking worden gestuurd, zodat we het kunnen oplossen. Die rapporten bevatten niets van wat je hebt ingevoerd en geen IP-adres.',
        ],
      },
      {
        heading: 'Dienstverleners',
        body: [
          'Deze bedrijven verwerken gegevens namens ons, alleen om de dienst te leveren. De tabel hieronder noemt ze, met het land waar de gegevens worden verwerkt.',
        ],
        processors: true,
      },
      {
        heading: 'Rechtsgrond en je rechten',
        body: [
          'Volgens de AVG zijn serveropdrachten gebaseerd op je verzoek (jij start ze), Google Analytics op je toestemming, die je altijd kunt intrekken, en de bescherming tegen misbruik, het tellen van bezoeken en foutmeldingen op ons gerechtvaardigd belang bij een betrouwbare dienst.',
          'Omdat we geen accounts en geen persoonlijke profielen bijhouden, hebben we meestal niets waarmee je te identificeren bent. Je hebt toch het recht om je gegevens in te zien, te corrigeren of te wissen en om bezwaar te maken tegen de verwerking: schrijf naar {email}. Je kunt ook een klacht indienen bij je toezichthouder (in Nederland de Autoriteit Persoonsgegevens, in België de Gegevensbeschermingsautoriteit, in Frankrijk de CNIL).',
        ],
      },
      {
        heading: 'Wijzigingen',
        body: [
          'Als dit beleid verandert, verschijnt de nieuwe versie hier met de datum. Laatst bijgewerkt: {updated}.',
        ],
      },
    ],
  },
  terms: {
    title: 'Gebruiksvoorwaarden',
    description:
      'De regels voor {name}: een gratis QR-codegenerator zonder account, je rechten op je codes, eerlijk gebruik en onze grenzen.',
    intro:
      '{name} is een gratis online QR-codegenerator, zonder account of abonnement. Door hem te gebruiken, ga je akkoord met deze eenvoudige voorwaarden.',
    sections: [
      {
        heading: 'De dienst',
        body: [
          '{name} draait in je browser, en sommige optionele functies gebruiken onze server. De dienst is gratis, zonder registratie, reclame of betaalde opties.',
          'Serverfuncties zijn beperkt tot {quota} opdrachten per dag per verbinding. Wat in je browser draait, heeft geen limiet.',
        ],
      },
      {
        heading: 'Jouw inhoud',
        body: [
          'Je houdt alle rechten op wat je in de tool invoert, en wij maken nergens aanspraak op. Je bent er zelf verantwoordelijk voor dat je het mag gebruiken. Resultaten van serveropdrachten worden verwijderd zoals beschreven in het privacybeleid, uiterlijk na {ttl} minuten: bewaar je eigen kopieën.',
        ],
      },
      {
        heading: 'Eerlijk gebruik',
        body: [
          'We vragen je om niet:',
          {
            list: [
              'inhoud te verwerken die illegaal is of rechten van anderen schendt;',
              'codes te maken die leiden naar oplichting, malware, phishing of andere schadelijke inhoud;',
              'te proberen de limieten te omzeilen, de server te overbelasten of op grote schaal verzoeken te automatiseren;',
              'de dienst, de beveiliging ervan of de gegevens van anderen aan te vallen.',
            ],
          },
          'We kunnen zonder waarschuwing de toegang blokkeren van een verbinding die deze regels overtreedt.',
        ],
      },
      {
        heading: 'Geen garantie',
        body: [
          'We doen ons best om nauwkeurige en betrouwbare resultaten te geven, maar de dienst wordt geleverd zoals hij is, zonder enige garantie op beschikbaarheid of resultaat.',
          'Elke code wordt op je apparaat teruggelezen voordat je hem downloadt, maar telefoons en leesapps verschillen: test je code op een paar telefoons voordat je hem in grote aantallen print.',
          'Voor zover de wet dat toestaat, zijn we niet aansprakelijk voor indirecte schade, gegevensverlies of gederfde winst door het gebruik van de dienst. Niets in deze voorwaarden beperkt de rechten die je als consument hebt.',
        ],
      },
      {
        heading: 'Open source',
        body: [
          '{name} is een persoonlijk, niet-commercieel opensourceproject van een particulier, niet van een bedrijf. De broncode is onder de MIT-licentie gepubliceerd op {repo}: iedereen kan lezen hoe het werkt. De naam en het logo van {name} vallen niet onder die licentie.',
        ],
      },
      {
        heading: 'Wijzigingen en toepasselijk recht',
        body: [
          'Deze voorwaarden kunnen veranderen; de versie die hier staat, geldt vanaf haar datum. Laatst bijgewerkt: {updated}. Het Franse recht is van toepassing. Schrijf bij vragen naar {email}.',
        ],
      },
    ],
  },
  local: {
    privacy: {
      '0': [
        'QR-codes worden volledig in je browser gemaakt. De links, teksten, wifiwachtwoorden, contactgegevens en logo’s die je invoert, worden op je apparaat verwerkt en nooit naar ons gestuurd. Ook logo’s worden op je apparaat in een afbeelding omgezet. Er wordt niets geüpload, dus wij hebben niets om op te slaan, te bekijken of te verwijderen.',
        'De codes zijn statisch: wat je invoert, staat in de code zelf en niet achter een doorverwijzing. Het scannen van je codes loopt nooit via ons en we kunnen niet zien wie ze scant.',
        'Functies die een server nodig zouden hebben (codes die je na het printen kunt wijzigen, scanstatistieken) zijn aangekondigd als binnenkort beschikbaar, en tot die tijd wordt er niets verstuurd.',
        'De browserextensie van {name} werkt op dezelfde manier. Als je op de knop klikt, of op de optie in het rechtsklikmenu, leest ze het adres van het open tabblad, de link of de geselecteerde tekst om de code op je apparaat te tekenen. Als je haar vraagt de QR-codes op een pagina te lezen, maakt ze een afbeelding van het zichtbare deel van die pagina, leest die op je apparaat en vergeet die meteen. Ze bewaart alleen de laatst gekozen stijl, meet niets en verstuurt niets. ‘Openen in {name}’ zet de inhoud achter het # in het adres, een deel dat browsers nooit versturen. Het gebruik van deze informatie voldoet aan het gebruikersgegevensbeleid van de Chrome Web Store (User Data Policy), inclusief de vereisten voor beperkt gebruik (Limited Use).',
      ],
      '1': [
        '{name} heeft geen server die ontvangt wat je invoert. Zoals bij elke website worden de pagina’s geleverd door onze host en zijn netwerk, die technische gegevens zoals je IP-adres alleen verwerken om de pagina’s te leveren en tegen aanvallen te beschermen.',
      ],
      '5': [
        'Volgens de AVG is Google Analytics gebaseerd op je toestemming, die je altijd kunt intrekken met ‘Cookie-instellingen’; het tellen van bezoeken en foutmeldingen zijn gebaseerd op ons gerechtvaardigd belang bij een betrouwbare dienst. Wat je in de tool invoert, wordt nooit door ons verwerkt.',
        'Omdat we geen accounts en geen persoonlijke profielen bijhouden, hebben we niets waarmee je te identificeren bent. Je hebt toch het recht om je gegevens in te zien, te corrigeren of te wissen en om bezwaar te maken tegen de verwerking: schrijf naar {email}. Je kunt ook een klacht indienen bij je toezichthouder (in Nederland de Autoriteit Persoonsgegevens, in België de Gegevensbeschermingsautoriteit, in Frankrijk de CNIL).',
      ],
    },
    terms: {
      '0': [
        '{name} maakt QR-codes in je browser. De dienst is gratis, zonder registratie, reclame, watermerk of betaalde opties, en zonder limiet.',
        'Codes die je na het printen kunt wijzigen en scanstatistieken komen binnenkort.',
      ],
      '1': [
        'Je houdt alle rechten op wat je in de tool invoert, en wij maken nergens aanspraak op. Je bent er zelf verantwoordelijk voor dat je het mag gebruiken. Je inhoud blijft op je apparaat: wij ontvangen hem nooit.',
      ],
    },
  },
};

export default nl;
