import type { GuidesContent } from './types.ts';

export const nl: GuidesContent = {
  ui: {
    title: 'Gidsen over QR-codes',
    description:
      'Korte, praktische gidsen over QR-codes: hoe groot je ze print, welke kleuren scannen, statisch of dynamisch, en wifi veilig delen.',
    intro: 'Korte antwoorden op de vragen die mensen stellen voordat ze een QR-code printen.',
  },
  guides: {
    'print-size': {
      title: 'Hoe groot moet je een QR-code printen?',
      description:
        'De 10-op-1-regel: een QR-code is minstens een tiende van de scanafstand. Maten voor visitekaartjes, menu’s, posters en borden.',
      h1: 'Hoe groot moet je een QR-code printen?',
      intro:
        'Maak de code minstens een tiende van de afstand waarop hij wordt gescand: 2 cm voor een visitekaartje in de hand, 10 cm voor een poster die je van 1 m leest, 30 cm voor een bord op 3 m.',
      sections: [
        {
          title: 'Wat is de 10-op-1-regel?',
          paragraphs: [
            'Een telefooncamera leest een QR-code goed als de breedte ongeveer een tiende is van de afstand tussen telefoon en code. Twee keer zo ver betekent twee keer zo groot.',
          ],
          list: [
            'Visitekaartje of etiket, in de hand gescand (20 cm): 2 cm.',
            'Tafelstandaard of menu (30–50 cm): 3–5 cm.',
            'Flyer of poster op armlengte (1 m): 10 cm.',
            'Etalage of bord (3 m): 30 cm.',
          ],
        },
        {
          title: 'Maakt de inhoud uit voor het formaat?',
          paragraphs: [
            'Ja. Hoe meer je in de code zet, hoe meer stippen hij heeft en hoe kleiner elke stip wordt bij hetzelfde formaat. Een korte link geeft een eenvoudige code, een volledige contactkaart een volle. Tel bij volle codes 30 tot 50 % op bij de maten hierboven.',
          ],
        },
        {
          title: 'Hoeveel witruimte heeft een QR-code nodig?',
          paragraphs: [
            'Houd rond de code een lege marge van minstens vier stippen, in een lichte kleur. Zonder die marge vinden camera’s de randen moeilijk. QRevermore voegt haar standaard toe; snijd haar niet weg in je ontwerp.',
          ],
        },
        {
          title: 'PNG of SVG voor drukwerk?',
          paragraphs: [
            'SVG blijft op elk formaat scherp en heeft de voorkeur van drukkerijen. Gebruik je PNG, download die dan op 2048 of 4096 pixels voor grote formaten, en vergroot nooit een kleine afbeelding.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Maak een QR-code' },
    },
    colors: {
      title: 'QR-codekleuren die scannen: do’s en don’ts',
      description:
        'Welke kleuren werken voor een QR-code: donkere stippen op een lichte achtergrond, genoeg contrast en een voorzichtig logo. Zo blijft hij leesbaar.',
      h1: 'Welke kleuren kan een QR-code hebben?',
      intro:
        'Elke kleur werkt, zolang de stippen duidelijk donkerder zijn dan de achtergrond. Mik op een contrast van minstens 4,5 op 1, houd de achtergrond licht en test de code voordat je hem print.',
      sections: [
        {
          title: 'Waarom moeten de stippen donkerder zijn dan de achtergrond?',
          paragraphs: [
            'Lezers zoeken donkere modules op een lichte achtergrond. Veel telefoons lezen ook omgekeerde codes (lichte stippen op donker), maar sommige oudere lezers en apps niet. Voor drukwerk is het dus een gok.',
          ],
        },
        {
          title: 'Hoeveel contrast is genoeg?',
          paragraphs: [
            'Een contrastverhouding van 4,5:1 of meer is veilig. Marineblauw, donkergroen, bordeauxrood of donkerpaars op wit voldoen allemaal; gele, lichtgrijze of pastelkleurige stippen niet. QRevermore toont de verhouding en waarschuwt je onder de veilige grens.',
          ],
          list: [
            'Goed: #111827 op wit (17:1), #064e3b op wit (10:1).',
            'Riskant: #9ca3af op wit (2,5:1), pastelkleuren op crème.',
          ],
        },
        {
          title: 'Kan ik mijn logo toevoegen?',
          paragraphs: [
            'Ja, tot ongeveer 30 % van de breedte van de code. Het logo verbergt stippen, dus gebruik de hoogste foutcorrectie (H), die QRevermore automatisch aanzet als je een logo toevoegt. Een wit vlak achter het logo helpt lezers.',
          ],
        },
        {
          title: 'Wat maakt een code in huisstijl nog meer onleesbaar?',
          paragraphs: [
            'Drukke achtergrondafbeeldingen, verlopen die aan één kant te licht worden, en hoeken (de drie grote vierkanten) in een bleke kleur. Controleer na elke wijziging of de code nog scant: QRevermore leest hem terug op je apparaat en stelt zo nodig een oplossing voor.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Ontwerp een QR-code' },
    },
    'static-vs-dynamic': {
      title: 'Statische of dynamische QR-code: wat kies je?',
      description:
        'Statische QR-codes bevatten de inhoud en verlopen nooit. Dynamische lopen via een dienst en kunnen stoppen. Het verschil, en wanneer je welke kiest.',
      h1: 'Statische of dynamische QR-code: wat is het verschil?',
      intro:
        'Een statische QR-code bevat de inhoud zelf en werkt voor altijd. Een dynamische QR-code bevat een korte link naar een dienst die doorverwijst naar je inhoud: je kunt de bestemming wijzigen, maar de code werkt alleen zolang de dienst werkt.',
      sections: [
        {
          title: 'Wat is een statische QR-code?',
          paragraphs: [
            'De link, tekst of wifigegevens staan in het patroon. Er komt geen server aan te pas als iemand hem scant, dus niets kan verlopen, gepauzeerd worden of de scan volgen. Om de inhoud te wijzigen, maak je een nieuwe code.',
          ],
        },
        {
          title: 'Wat is een dynamische QR-code?',
          paragraphs: [
            'De code verwijst naar een kort adres van een QR-dienst, die doorstuurt naar je echte link. Je kunt de bestemming na het printen wijzigen en scans tellen. Maar als het abonnement eindigt of de dienst stopt, werkt geen enkele geprinte code meer.',
          ],
        },
        {
          title: 'Waarom stoppen sommige ‘gratis’ QR-codes met werken?',
          paragraphs: [
            'Veel generatoren maken standaard dynamische codes en bieden ze gratis aan tijdens een proefperiode. Daarna wordt de doorverwijzing uitgezet of toont ze reclame tot je betaalt. Restaurants en winkels ontdekken dat vaak pas nadat ze honderden exemplaren hebben geprint.',
          ],
        },
        {
          title: 'Welke moet ik gebruiken?',
          paragraphs: [
            'Kies statisch als de inhoud niet verandert: wifi, contactkaarten, een menupagina die je zelf beheert, een adres. Kies dynamisch alleen als je de bestemming echt moet kunnen wijzigen of scans wilt tellen, bij een aanbieder die geprinte codes nooit gijzelt.',
          ],
          list: [
            'Tip: voor de vrijheid van een dynamische code met een statische, link je naar een pagina op je eigen website en werk je die pagina bij.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Maak een statische QR-code' },
    },
    'wifi-security': {
      title: 'Is een wifi-QR-code veilig? Zo deel je hem',
      description:
        'Een wifi-QR-code bevat je wachtwoord als leesbare tekst. Wie kan het lezen, waarom is een gastnetwerk veiliger, en wat doe je bij een nieuw wachtwoord?',
      h1: 'Is het veilig om wifi te delen met een QR-code?',
      intro:
        'Een wifi-QR-code is net zo veilig als het wachtwoord op een kaartje schrijven: wie hem scant of fotografeert, kan verbinden. Deel een gastnetwerk, hang de code waar alleen je gasten hem zien en print hem opnieuw als het wachtwoord verandert.',
      sections: [
        {
          title: 'Wat staat er in een wifi-QR-code?',
          paragraphs: [
            'De netwerknaam, het type beveiliging en het wachtwoord, als leesbare tekst. Elke QR-lezer toont ze, dus behandel de code als het wachtwoord zelf.',
          ],
        },
        {
          title: 'Hoe deel ik wifi veilig?',
          paragraphs: ['Met een paar gewoonten houd je je hoofdnetwerk privé:'],
          list: [
            'Maak een gastnetwerk op je router en deel alleen dat.',
            'Gebruik WPA2- of WPA3-beveiliging met een lang wachtwoord.',
            'Hang de code binnen, niet achter een raam of online.',
            'Wijzig het gastwachtwoord af en toe en print een nieuwe code.',
          ],
        },
        {
          title: 'Is een verborgen netwerk veiliger?',
          paragraphs: [
            'Niet echt. Een verborgen netwerk zendt nog genoeg uit om gevonden te worden door wie ernaar zoekt. De code kan er wel mee verbinden: QRevermore heeft daar de optie ‘Verborgen netwerk’ voor.',
          ],
        },
        {
          title: 'Ziet QRevermore mijn wifiwachtwoord?',
          paragraphs: [
            'Nee. De code wordt in je browser gemaakt en er gaat niets naar een server. Ook in de ontwerplink die je kunt kopiëren staat het wachtwoord niet, dus met een link deel je nooit je wifi.',
          ],
        },
      ],
      cta: { type: 'wifi', label: 'Maak een wifi-QR-code' },
    },
    'qr-code-not-working': {
      title: 'Waarom werkt mijn QR-code niet meer?',
      description:
        'Een QR-code die niet meer werkt, was meestal dynamisch: de dienst stopte de doorverwijzing. Zo controleer je de jouwe en vervang je hem voorgoed.',
      h1: 'Waarom werkt mijn QR-code niet meer?',
      intro:
        'Meestal was de code dynamisch: hij verwees naar een QR-dienst die doorstuurde naar je pagina, en dat stopte toen de proefperiode of het abonnement eindigde. Een statische code bevat je link zelf, dus niemand kan hem uitzetten.',
      sections: [
        {
          title: 'Was mijn code dynamisch?',
          paragraphs: [
            'Scan hem, of open een foto ervan in een QR-codelezer, en kijk naar het adres voordat het opent. Begint het met het domein van een QR-dienst of linkverkorter in plaats van je eigen website, dan hangt elke scan van die dienst af.',
          ],
          list: [
            'Een dynamische code toont een kort adres op het domein van iemand anders.',
            'Een statische code toont je eigen adres, of het wifinetwerk, het contact of de tekst zelf.',
          ],
        },
        {
          title: 'Waardoor stopt een code nog meer met werken?',
          paragraphs: ['Als het adres klopt, ligt het aan de pagina of aan de print.'],
          list: [
            'De pagina is verplaatst of verwijderd: de code opent nog het oude adres.',
            'De code is te klein voor de afstand waarop hij wordt gescand.',
            'Te weinig contrast, een afgesneden marge of een logo dat te veel bedekt.',
          ],
        },
        {
          title: 'Hoe los ik het op zonder alles opnieuw te printen?',
          paragraphs: [
            'Beheer je het adres achter de code nog, stuur het dan door naar de juiste pagina. Loopt de code via een dienst waarvoor je niet meer betaalt, dan kun je hem niet wijzigen: maak een statische code met het uiteindelijke adres en vervang de prints, te beginnen met de meest gescande.',
          ],
        },
        {
          title: 'Hoe zorg ik dat de nieuwe code blijft werken?',
          paragraphs: [
            'Maak hem statisch, laat hem verwijzen naar een eigen adres en test hem voor het printen: QRevermore leest elke code terug op je apparaat en kan een verre, onscherpe of beschadigde scan nabootsen.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'Maak een statische vervanger',
      },
    },
    'restaurant-menu-qr-code': {
      title: 'QR-code maken voor een menukaart',
      description:
        'Zet je menu online, maak een gratis QR-code die nooit verloopt, print hem op een tafelkaart en test hem. Stap voor stap, met maten en tips.',
      h1: 'Hoe maak ik een QR-code voor de menukaart van mijn restaurant?',
      intro:
        'Zet je menu online (een pagina op je website of een pdf die je zelf host), maak een statische QR-code met het adres, print hem minstens 3 cm breed op een tafelkaart en scan hem één keer vanaf een stoel voordat je de rest print.',
      sections: [
        {
          title: 'Waar zet ik het menu?',
          paragraphs: [
            'Op een adres dat je zelf beheert: een pagina van je website, of een pdf in je eigen opslag met een vaste link. Je kunt het menu dan bijwerken zonder de code aan te raken, en de code werkt zolang het adres bestaat.',
          ],
        },
        {
          title: 'Hoe moet de code eruitzien?',
          paragraphs: [
            'Donkere stippen op een lichte achtergrond, je kleuren op het kader en een oproep tot actie zoals ‘Scan voor het menu’. Het restaurantsjabloon van QRevermore regelt dat met één klik, en de tekst onder de code toont het adres voor wie niet kan scannen.',
          ],
        },
        {
          title: 'Hoe groot print ik hem?',
          paragraphs: [
            'Aan tafel wordt van 30 tot 50 cm gescand, dus de code moet 3 tot 5 cm zijn. Een dubbelgevouwen tafelkaart toont hem aan beide kanten van de tafel; een raamsticker die vanaf de straat wordt gelezen, heeft 15 cm of meer nodig.',
          ],
          list: [
            'Tafelkaart of menukaart: 3–5 cm.',
            'Toonbank of muurposter: 10 cm.',
            'Etalage: 15–30 cm.',
          ],
        },
        {
          title: 'Wat controleer ik voor het printen?',
          paragraphs: [
            'Scan een proefprint met twee verschillende telefoons, bij het licht van het restaurant. Een schemerige zaal is de bekende valkuil: houd het contrast hoog en vermijd glanzend laminaat, want dat spiegelt.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'Maak een QR-code voor je menu',
      },
    },
    'qr-code-with-logo': {
      title: 'Een QR-code met logo maken',
      description:
        'Zet een logo in een QR-code zonder hem kapot te maken: onder 30 % van de breedte, hoge foutcorrectie, een wit vlak en een test. Gratis en privé.',
      h1: 'Hoe voeg ik een logo toe aan een QR-code?',
      intro:
        'Houd het logo onder ongeveer 30 % van de breedte, zet de foutcorrectie op H, zet er een licht vlak achter en controleer of de code nog scant. QRevermore regelt de foutcorrectie en de controle voor je.',
      sections: [
        {
          title: 'Waarom kan een QR-code stippen missen en toch scannen?',
          paragraphs: [
            'QR-codes bevatten extra gegevens, de foutcorrectie. Op niveau H kan tot ongeveer 30 % van de code ontbreken en herstellen lezers de inhoud. Een logo gebruikt een deel van die ruimte en moet daarom klein blijven.',
          ],
        },
        {
          title: 'Waar zet ik het logo?',
          paragraphs: [
            'In het midden. Bedek nooit de drie grote vierkanten in de hoeken, waarmee lezers de code vinden, en laat de marge rond de code leeg.',
          ],
        },
        {
          title: 'Welk logobestand werkt het best?',
          paragraphs: [
            'Een vierkante versie van het logo, eenvoudig en leesbaar op klein formaat: een symbool of initialen in plaats van de volledige naam. SVG of een PNG met transparante achtergrond geeft het mooiste resultaat in druk.',
          ],
        },
        {
          title: 'Hoe weet ik of hij nog scant?',
          paragraphs: [
            'Test voor het printen. QRevermore leest de code na elke wijziging terug op je apparaat, en de stevigheidstest bootst een verre, onscherpe, donkere of beschadigde scan na. Gaat het moeizaam, maak dan het logo kleiner of de inhoud korter.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'Voeg een logo toe aan een QR-code',
      },
    },
    'do-qr-codes-expire': {
      title: 'Verlopen QR-codes? Zo controleer je de jouwe',
      description:
        'Een statische QR-code verloopt nooit. Een proef- of dynamische code kan stoppen als het abonnement eindigt. Zo zie je het verschil voor je print.',
      h1: 'Verlopen QR-codes?',
      intro:
        'Een QR-code heeft geen vervaldatum: het is alleen een patroon met tekst. Wat kan stoppen, is de dienst achter sommige codes. Loopt de jouwe via de korte link van een bedrijf, dan werkt hij alleen zolang dat account actief is.',
      sections: [
        {
          title: 'Welke codes kunnen stoppen met werken?',
          paragraphs: [
            'Dynamische codes, de standaard bij veel ‘gratis’ generatoren. Het patroon bevat een kort adres van de dienst, die mensen daarna naar je pagina stuurt. Als de proefperiode eindigt, kan de dienst dat adres uitzetten of haar eigen pagina tonen.',
            'Een statische code bevat je adres rechtstreeks. Er zit niets tussen, dus niets kan worden uitgezet.',
          ],
        },
        {
          title: 'Hoe controleer ik een code die ik al heb?',
          paragraphs: [
            'Scan hem en lees het adres voordat je het opent. Is het je eigen site, dan is de code statisch. Herken je het adres niet, dan loopt hij via een dienst.',
            'Onze lezer doet dit voor je: geef hem een foto of schermafbeelding en hij noemt de dienst als hij die kent.',
          ],
          href: '/qr-code-reader',
        },
        {
          title: 'Waardoor kan een statische code nog meer mislukken?',
          paragraphs: ['De code gaat zo lang mee als datgene waar hij naar verwijst.'],
          list: [
            'De pagina is verplaatst of verwijderd: houd het adres aan of stuur het oude door.',
            'De domeinnaam is niet verlengd.',
            'Het wifiwachtwoord of het telefoonnummer is veranderd.',
            'De print is verbleekt, bekrast of bedekt.',
          ],
        },
        {
          title: 'Wat als mijn geprinte code al niet meer werkt?',
          paragraphs: [
            'Bestaat het account nog, log dan in en noteer waar de code naartoe verwees. Maak daarna een statische code voor datzelfde adres en vervang de prints, of plak er een sticker overheen. Een patroon dat al geprint is, kun je niet wijzigen.',
          ],
          href: '/guides/qr-code-not-working',
        },
      ],
      cta: { type: 'url', label: 'Maak een code die nooit verloopt' },
    },
    'track-qr-code-scans': {
      title: 'Scans van een QR-code gratis bijhouden',
      description:
        'Tel de bezoeken via een QR-code met UTM-tags en je eigen statistieken: geen abonnement, geen doorverwijzing, en de code verloopt nooit.',
      h1: 'Scans van een QR-code gratis bijhouden',
      intro:
        'Voeg UTM-tags toe aan de link voordat je de code maakt. Elke scan verschijnt dan in je eigen statistieken als een bezoek via die poster, flyer of tafel, zonder trackingdienst ertussen.',
      sections: [
        {
          title: 'Wat zijn UTM-tags?',
          paragraphs: [
            'Korte labels aan het eind van een link die programma’s zoals Google Analytics, Matomo of Plausible bij aankomst lezen. Ze veranderen niets aan de pagina die opent.',
          ],
          list: [
            'utm_source: waar de code staat, bijvoorbeeld ‘poster’.',
            'utm_medium: het soort kanaal. Gebruik overal ‘qr’.',
            'utm_campaign: waar het voor is, bijvoorbeeld ‘zomermenu’.',
          ],
        },
        {
          title: 'Hoe voeg ik ze toe aan mijn code?',
          paragraphs: [
            'Typ je link in de generator, open ‘Volg scans in je eigen statistieken’ en kies waar de code komt. De tags worden voor je toegevoegd. Download de code en scan hem één keer om te zien of de pagina opent.',
            'Maak bij meerdere plekken één code per plek en wijzig alleen de bron: dan zie je welke het best werkt.',
          ],
          href: '/url',
        },
        {
          title: 'Waar zie ik het resultaat?',
          paragraphs: [
            'Open in Google Analytics Rapporten, Acquisitie, Verkeersacquisitie en kijk bij ‘Sessiebron/-medium’. Je code verschijnt bijvoorbeeld als ‘poster / qr’. Het kan een dag duren.',
          ],
        },
        {
          title: 'Wat zijn de grenzen?',
          paragraphs: [
            'Je telt bezoeken, geen scans: wie de pagina sluit voordat ze laadt, statistieken blokkeert of cookies weigert, wordt niet geteld. Het werkt alleen voor pagina’s waar je statistieken hebt geïnstalleerd, dus niet voor een profiel op sociale media of een wificode.',
            'Tags maken de link langer en de code voller. Houd ze kort en print iets groter.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Maak een code met tags' },
    },
    'pdf-qr-code': {
      title: 'Een QR-code maken voor een pdf',
      description:
        'Zet de pdf online, kopieer de link en maak een statische QR-code. Zo doe je dat met Google Drive, Dropbox of GitHub, en zo werk je het bestand later bij.',
      h1: 'Een QR-code voor een pdf maken die nooit verloopt',
      intro:
        'Een pdf past niet in een QR-code, dus de code bevat een link ernaartoe. Zet het bestand op een plek die je zelf beheert, kopieer de openbare link en maak er een statische code van.',
      sections: [
        {
          title: 'Waar zet ik de pdf?',
          paragraphs: [
            'Je eigen website is het best: het adres is van jou en niemand kan het afnemen. Zonder site voldoet een clouddienst.',
          ],
          list: [
            'Google Drive: deel het bestand met ‘Iedereen met de link’, als lezer, en kopieer de link.',
            'Dropbox: maak een deellink en controleer of er geen vervaldatum is ingesteld.',
            'GitHub: voeg het bestand toe aan een openbare repository met GitHub Pages aan. Het bestand moet kleiner zijn dan 100 MB.',
          ],
        },
        {
          title: 'Hoe maak ik de code?',
          paragraphs: [
            'Plak de link in de generator en download de code. Open de link daarna in een privévenster, waar je niet bent ingelogd: vraagt hij om een account, dan is het bestand nog niet openbaar gedeeld.',
          ],
          href: '/url',
        },
        {
          title: 'Kan ik de pdf na het printen bijwerken?',
          paragraphs: [
            'Ja, als de link hetzelfde blijft. Gebruik in Google Drive op een computer ‘Versies beheren’ en upload de nieuwe pdf: verwijder het oude bestand niet, want een nieuw bestand krijgt een nieuwe link. Vervang het bestand op je eigen site onder dezelfde naam. Vervang het bij Dropbox en test de link opnieuw.',
          ],
        },
        {
          title: 'Wat kan de link nog breken?',
          paragraphs: [
            'Het bestand verwijderen of niet meer delen, of het account kwijtraken. Google kan een account verwijderen dat twee jaar niet is gebruikt. En een pdf leest lastig op een telefoon: voor een menu of prijslijst is een eenvoudige webpagina vaak beter.',
          ],
          href: '/guides/restaurant-menu-qr-code',
        },
      ],
      cta: { type: 'url', label: 'Maak een code voor mijn pdf' },
    },
    'swiss-qr-bill': {
      title: 'Een Zwitserse QR-factuur maken',
      description:
        'Wat een Zwitserse QR-factuur nodig heeft: IBAN of QR-IBAN, gestructureerd adres, referentie, geperforeerd papier. Maak het betaalgedeelte gratis.',
      h1: 'Een Zwitserse QR-factuur maken',
      intro:
        'Je hebt een IBAN uit Zwitserland of Liechtenstein nodig, je volledige adres en eventueel een bedrag en een referentie. De generator maakt het ontvangstbewijs en het betaalgedeelte op, klaar voor onderaan je factuur.',
      sections: [
        {
          title: 'Welke gegevens heb ik nodig?',
          paragraphs: [
            'Het adres moet gestructureerd zijn: straat, huisnummer, postcode, plaats en land in aparte velden. Banken accepteren de oude adresregels niet meer.',
          ],
          list: [
            'Je IBAN (CH of LI), je naam en je adres.',
            'De munt: Zwitserse franken of euro’s.',
            'Het bedrag, of niets als de betaler beslist.',
            'Het adres van de betaler, optioneel.',
          ],
        },
        {
          title: 'Welke referentie gebruik ik?',
          paragraphs: [
            'Met een QR-IBAN is een QR-referentie van 27 cijfers verplicht. Met een gewone IBAN kun je een crediteurreferentie gebruiken die met RF begint, of geen, en een bericht schrijven zoals het factuurnummer. Aan de referentie koppelt boekhoudsoftware de betaling.',
          ],
        },
        {
          title: 'Hoe zet ik het op mijn factuur?',
          paragraphs: [
            'Het ontvangstbewijs en het betaalgedeelte beslaan de volle breedte van een A4-pagina en de onderste 105 mm. Stuur je de factuur per post, dan moet dat deel op geperforeerd papier staan om het af te scheuren. Bij een pdf is geen perforatie nodig. Print op 100 %, nooit ‘passend maken’.',
          ],
        },
        {
          title: 'Hoe controleer ik de factuur voor het versturen?',
          paragraphs: [
            'Open je eigen bankapp en scan de factuur alsof je betaalt, zonder te bevestigen. De naam, de IBAN, het bedrag en de referentie moeten allemaal kloppen.',
          ],
        },
      ],
      cta: { type: 'swiss-qr-bill', label: 'Maak een Zwitserse QR-factuur' },
    },
    'gs1-digital-link': {
      title: 'GS1 Digital Link: QR-codes op producten',
      description:
        'Een GS1 Digital Link zet het productnummer in een webadres: één QR-code voor de kassa en de klant. Hoe het werkt en wat je nodig hebt.',
      h1: 'QR-codes op producten: wat is GS1 Digital Link?',
      intro:
        'Het is een webadres met het nummer van het product erin. Dezelfde QR-code kan een pagina openen op de telefoon van een klant en het product, aan een kassa die dit ondersteunt, herkennen als een streepjescode.',
      sections: [
        {
          title: 'Wat staat er in de code?',
          paragraphs: [
            'Een adres zoals https://id.gs1.org/01/09506000134352. De ‘01’ kondigt de GTIN aan, het nummer onder je streepjescode, geschreven met 14 cijfers. Je kunt de batch, het serienummer en de houdbaarheidsdatum toevoegen.',
          ],
        },
        {
          title: 'Vervangt hij de streepjescode?',
          paragraphs: [
            'Nog niet. Het doel van de detailhandel, bekend als Sunrise 2027, is dat kassa’s eind 2027 2D-codes kunnen lezen. Niemand hoeft de gewone streepjescode te verwijderen en veel winkels hebben haar nog nodig, dus print voorlopig allebei.',
          ],
        },
        {
          title: 'Wat heb ik nodig om te beginnen?',
          paragraphs: [
            'Een GTIN van je eigen bedrijf, uitgegeven door de GS1-organisatie van je land. Kies daarna het domein: id.gs1.org, of je eigen site als die op deze adressen kan antwoorden.',
            'Zet bij veel producten de GTIN’s in een CSV-bestand en maak alle codes in één keer.',
          ],
          href: '/batch',
        },
        {
          title: 'Hoe print ik hem?',
          paragraphs: [
            'Donker op licht, met de witte marge, op een vlak deel van de verpakking. Laat wat ruimte tussen de QR-code en de streepjescode, zodat de scanner niet twijfelt. Vraag je winkeliers naar hun regels voor formaat en plaats voordat je een grote oplage drukt.',
          ],
          href: '/guides/print-size',
        },
      ],
      cta: { type: 'gs1-digital-link', label: 'Maak een productcode' },
    },
    'qr-code-or-nfc-tag': {
      title: 'QR-code of NFC-tag: welke kies je?',
      description:
        'QR-codes zijn gratis en werken op elke telefoon. NFC-tags openen met een tik, maar moet je kopen. Wat past bij een tafel, toonbank of sticker?',
      h1: 'QR-code of NFC-tag: welke gebruik ik?',
      intro:
        'Kies een QR-code als je iets gratis wilt dat elke telefoon kan lezen. Voeg een NFC-tag toe waar mensen dichtbij genoeg zijn om hem aan te raken, zoals op een tafel of toonbank. Beide kunnen dezelfde link openen.',
      sections: [
        {
          title: 'Wat is het verschil?',
          paragraphs: [
            'Een QR-code wordt geprint en door de camera gelezen. Een NFC-tag is een kleine chip in een sticker of kaart, die je leest door de telefoon ertegenaan te houden.',
          ],
          list: [
            'Prijs: een QR-code is gratis; een tag is een kleine aankoop per plek.',
            'Afstand: een QR-code lees je van de andere kant van de kamer; een tag binnen enkele centimeters.',
            'Telefoons: elke camera leest QR-codes; NFC hangt af van het model.',
            'Wijzigen: een tag kun je herschrijven; een geprinte code niet.',
          ],
        },
        {
          title: 'Welke telefoons lezen NFC-tags?',
          paragraphs: [
            'De iPhone XS, XR en nieuwere modellen lezen een tag zonder een app te openen, zolang het scherm aan is. De meeste recente Android-telefoons ook, als NFC aanstaat en de telefoon ontgrendeld is. Goedkopere modellen hebben soms geen NFC, dus print altijd een QR-code naast de tag.',
          ],
        },
        {
          title: 'Welke voor een tafel of een sticker?',
          paragraphs: [
            'Gebruik op een restauranttafel allebei: de code voor iedereen, de tag voor de snelheid. Gebruik op een poster, etalage of verpakking een QR-code, want niemand raakt die aan. Op metaal werken gewone tags niet: vraag om ‘on-metal’-tags.',
          ],
        },
        {
          title: 'Hoe schrijf ik een tag?',
          paragraphs: [
            'Maak met Chrome op een Android-telefoon hier je code en tik op ‘Naar een NFC-tag schrijven’. Gebruik op de iPhone een NFC-app en schrijf dezelfde link. Vergrendel de tag daarna als hij in het openbaar blijft, anders kan iedereen met een telefoon de inhoud vervangen.',
          ],
          href: '/url',
        },
      ],
      cta: { type: 'url', label: 'Maak de QR-code' },
    },
  },
};
