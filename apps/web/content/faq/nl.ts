import type { FaqContent } from './types.ts';

export const nl: FaqContent = {
  ui: {
    title: 'Vragen over QR-codes: korte antwoorden',
    description:
      'Verlopen QR-codes? Hoe groot moet je ze printen? Kun je scans gratis tellen? Korte antwoorden over QR-codes maken, vormgeven, printen en controleren.',
    h1: 'Vragen over QR-codes',
    intro: 'Eerst het korte antwoord, met een link als er meer te vertellen is.',
  },
  groups: {
    basics: {
      title: 'De basis',
      items: {
        'what-is-it': [
          'Wat is een QR-code?',
          'Een vierkante streepjescode die de camera van een telefoon kan lezen. Er staat een kort stukje tekst in: meestal een webadres, maar ook wifigegevens, een contactkaart of een betaling. De telefoon herkent de inhoud en biedt de juiste actie aan.',
        ],
        expire: [
          'Kan een QR-code verlopen?',
          'Het patroon zelf nooit. Wat kan stoppen, is een dienst ertussen: een ‘dynamische’ code stuurt mensen via de server van een bedrijf en stopt als de proefperiode of het abonnement eindigt. Een statische code heeft geen tussenpersoon.',
        ],
        free: [
          'Mag ik een gratis QR-code zakelijk gebruiken?',
          'Ja. De QR-codestandaard is vrij te gebruiken, en de codes die je hier maakt, mogen op producten, menu’s en advertenties zonder betaling of bronvermelding. ‘QR Code’ is een geregistreerd merk van Denso Wave, het bedrijf dat hem heeft uitgevonden.',
        ],
        'app-to-scan': [
          'Heb ik een app nodig om een QR-code te scannen?',
          'Niet op een recente telefoon: open de camera, richt hem op de code en tik op de melding die verschijnt. Op een oudere telefoon doen Google Lens of een QR-lezer hetzelfde.',
        ],
        offline: [
          'Werkt een QR-code zonder internet?',
          'Het lezen wel: de inhoud zit in het patroon. Tekst, wifigegevens en contactkaarten zijn offline volledig bruikbaar. Een link wordt ook gelezen, maar voor de pagina erachter is een verbinding nodig.',
        ],
      },
    },
    creating: {
      title: 'Een code maken',
      items: {
        link: [
          'Hoe maak ik een QR-code voor een link?',
          'Plak het adres in de generator en download de afbeelding: de code verschijnt terwijl je typt. Houd het adres kort, want een kortere link geeft een eenvoudigere code die van verder weg scant.',
        ],
        'wifi-code': [
          'Hoe maak ik een QR-code voor mijn wifi?',
          'Typ de netwerknaam en het wachtwoord precies zoals ze zijn, met hoofdletters, en kies de beveiliging die op je router staat (bijna altijd WPA). Gasten scannen de code en zijn verbonden zonder te typen.',
        ],
        pdf: [
          'Kan een QR-code een pdf openen?',
          'Ja, via een link. Een pdf is veel te groot voor het patroon, dus zet het bestand online, op je site of in de cloud, en maak een code voor het adres.',
        ],
        'change-after-print': [
          'Kan ik wijzigen waar een geprinte code naartoe leidt?',
          'De code niet, maar de pagina erachter wel. Laat de code verwijzen naar een pagina van je eigen website en pas die pagina aan of stuur haar door wanneer je wilt.',
        ],
        'many-codes': [
          'Hoe maak ik veel QR-codes in één keer?',
          'Plak een lijst of open een CSV-bestand in de bulkgenerator: die maakt maximaal 500 codes in één stijl en geeft je een ZIP. Elke rij kan een eigen bestandsnaam en onderschrift hebben.',
        ],
        'count-scans': [
          'Kan ik scans tellen zonder te betalen?',
          'Ja, als de code je eigen website opent. Voeg UTM-tags toe aan de link en je gewone statistieken laten zien welke bezoeken van de code komen.',
        ],
      },
    },
    design: {
      title: 'Vormgeving',
      items: {
        logo: [
          'Kan ik een logo in het midden zetten?',
          'Ja. Een QR-code bevat reservegegevens, dus hij is nog leesbaar als een klein deel bedekt is. Houd het logo onder een derde van de breedte en laat de drie vierkanten in de hoeken met rust.',
        ],
        colors: [
          'Kan een QR-code gekleurd zijn?',
          'Ja, zolang de stippen veel donkerder blijven dan de achtergrond. Donkerblauw, donkergroen of bordeauxrood op wit is veilig. Gele of pastelkleurige stippen niet.',
        ],
        round: [
          'Kan een QR-code rond zijn?',
          'De code zelf blijft vierkant, maar kan in een schijf met decoratieve stippen staan. Open in de generator Aanpassen en daarna Kader, en kies de ronde vorm. Reserveer meer ruimte, want de code is kleiner in de schijf.',
        ],
        'file-format': [
          'Welk bestand stuur ik naar een drukkerij?',
          'Een vectorbestand: PDF of SVG, of EPS als de drukkerij erom vraagt. Vectorbestanden kun je tot spandoekformaat vergroten zonder dat ze onscherp worden. Gebruik PNG voor schermen en documenten.',
        ],
        'call-to-action': [
          'Moet ik iets naast de code schrijven?',
          'Ja. Zeg wat mensen krijgen: ‘Bekijk het menu’, ‘Verbind met wifi’. Een code alleen geeft geen reden om te scannen, en een paar woorden wekken ook vertrouwen.',
        ],
      },
    },
    printing: {
      title: 'Printen',
      items: {
        size: [
          'Hoe klein mag een geprinte code zijn?',
          'Ongeveer 2 cm voor iets dat je in de hand houdt. Deel voor alles wat verder weg is de afstand door tien: een code die van 2 m wordt gelezen, moet 20 cm breed zijn.',
        ],
        margin: [
          'Waarom heeft een QR-code een witte rand nodig?',
          'De camera vindt er het begin van de code mee. De standaard vraagt aan elke kant een lege marge van vier stippen breed. Tekst of een afbeelding tegen de code aan is een veelvoorkomende reden dat scannen mislukt.',
        ],
        stickers: [
          'Hoe print ik stickers met een QR-code?',
          'Maak de code, open ‘Printkit’ en kies het stickervel: rond of vierkant, 3 tot 5 cm, met snijlijnen. Print de pdf op 100 % op stickerpapier, zonder ‘passend maken’.',
        ],
        'test-before-print': [
          'Hoe test ik een code voor het printen?',
          'Print één exemplaar op ware grootte, zet het op zijn plek en scan het met twee verschillende telefoons, bij het echte licht. Controleer of de juiste pagina opent en print dan de rest.',
        ],
        'nfc-tag': [
          'Gebruik ik een QR-code of een NFC-tag?',
          'Een QR-code kost niets en werkt op elke telefoon, ook van een afstand. Een NFC-tag is sneller, maar die moet je kopen en aanraken. Op een tafel of toonbank werken ze goed samen.',
        ],
      },
    },
    safety: {
      title: 'Veiligheid en privacy',
      items: {
        dangerous: [
          'Kan een QR-code gevaarlijk zijn?',
          'Scannen toont alleen de inhoud: het risico zit in wat je daarna doet. Oplichters plakken codes over echte codes op parkeerautomaten of sturen ze in nepbrieven, naar een pagina die om een kaartnummer of wachtwoord vraagt.',
        ],
        'check-a-code': [
          'Hoe controleer ik een code voordat ik hem open?',
          'Lees het adres dat je telefoon toont voordat je tikt. Twijfel je? Maak een foto en open die in onze lezer: die laat de volledige inhoud zien en wijst op de bekende tekenen van oplichting.',
        ],
        'wifi-password': [
          'Kan iemand mijn wachtwoord uit een wificode lezen?',
          'Ja. Iedereen die hem scant, kan het wachtwoord zien, net alsof het op de muur staat. Gebruik een gastnetwerk en wijzig het wachtwoord als er een foto van de code rondgaat.',
        ],
        'my-data': [
          'Wat weet deze site over mijn codes?',
          'Niets over de inhoud. Je browser tekent de codes: je kunt de verbinding verbreken en gewoon doorgaan. Bezoekstatistieken worden alleen verzameld als je ze accepteert.',
        ],
        'who-sees-scans': [
          'Kan de maker van een code zien wie hem scant?',
          'Bij een statische code ziet alleen de website die opent een bezoek, net als elk ander bezoek. Bij een dynamische code legt de dienst ertussen ook de tijd, de globale locatie en het type telefoon vast.',
        ],
      },
    },
    payments: {
      title: 'Betalingen en producten',
      items: {
        'bank-transfer': [
          'Kan ik met een QR-code betaald worden?',
          'Ja, zonder betaalbedrijf. Een SEPA-code vult een overschrijving in euro in de bankapp van de betaler in, met je IBAN, het bedrag en het kenmerk. De betaler controleert en bevestigt.',
        ],
        'swiss-bill': [
          'Hoe zet ik een Zwitserse QR-factuur op een factuur?',
          'Vul je IBAN, je adres en het bedrag in, download het betaalgedeelte als pdf en zet het onderaan een A4-factuur. Alleen gestructureerde adressen worden nu nog geaccepteerd.',
        ],
        'pix-upi': [
          'Gebruiken Pix en UPI ook QR-codes?',
          'Ja. In Brazilië bevat een statische Pix-code je sleutel; in India bevat een UPI-code je UPI-ID. Beide kunnen een vast bedrag bevatten of de betaler er een laten typen.',
        ],
        barcode: [
          'Vervangen QR-codes de streepjescode op producten?',
          'Ze komen er eerst naast te staan. Winkels over de hele wereld maken hun kassa’s klaar om eind 2027 2D-codes te lezen. Houd ook de gewone streepjescode op de verpakking tot al je winkels dat kunnen.',
        ],
      },
    },
  },
};
