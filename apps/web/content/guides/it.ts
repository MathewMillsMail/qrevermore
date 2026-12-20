import type { GuidesContent } from './types.ts';

export const it: GuidesContent = {
  ui: {
    title: 'Guide ai codici QR',
    description:
      'Guide brevi e pratiche ai codici QR: a che dimensione stamparli, quali colori si leggono, statici o dinamici, e come condividere il Wi-Fi in sicurezza.',
    intro: 'Risposte brevi alle domande che ci si pone prima di stampare un codice QR.',
  },
  guides: {
    'print-size': {
      title: 'A che dimensione stampare un codice QR?',
      description:
        'La regola del 10 a 1: un codice QR misura almeno un decimo della distanza di scansione. Dimensioni per biglietti, menu, manifesti e cartelli.',
      h1: 'A che dimensione stampare un codice QR?',
      intro:
        'Il codice deve misurare almeno un decimo della distanza da cui verrà scansionato: 2 cm per un biglietto da visita in mano, 10 cm per un manifesto letto da 1 m, 30 cm per un cartello a 3 m.',
      sections: [
        {
          title: 'Che cos’è la regola del 10 a 1?',
          paragraphs: [
            'La fotocamera di un telefono legge bene un codice QR quando la sua larghezza è circa un decimo della distanza tra il telefono e il codice. Il doppio della distanza richiede il doppio della dimensione.',
          ],
          list: [
            'Biglietto da visita o etichetta, in mano (20 cm): 2 cm.',
            'Espositore da tavolo o menu (30–50 cm): 3–5 cm.',
            'Volantino o manifesto a un braccio di distanza (1 m): 10 cm.',
            'Vetrina o cartello (3 m): 30 cm.',
          ],
        },
        {
          title: 'Il contenuto cambia la dimensione necessaria?',
          paragraphs: [
            'Sì. Più contenuto metti nel codice, più punti ha, e più piccolo diventa ogni punto a parità di dimensione. Un link breve dà un codice semplice; un contatto completo ne dà uno fitto. Per i codici fitti, aggiungi dal 30 al 50 % alle dimensioni indicate.',
          ],
        },
        {
          title: 'Quanto spazio bianco serve intorno a un codice QR?',
          paragraphs: [
            'Lascia intorno al codice un margine vuoto di almeno quattro punti, di colore chiaro. Senza, le fotocamere faticano a trovare i bordi. QRevermore lo aggiunge da solo; non ritagliarlo nella tua grafica.',
          ],
        },
        {
          title: 'PNG o SVG per la stampa?',
          paragraphs: [
            'L’SVG resta nitido a qualsiasi dimensione ed è il formato preferito dalle tipografie. Se usi il PNG, scaricalo a 2048 o 4096 pixel per i grandi formati e non ingrandire mai un’immagine piccola.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Crea un codice QR' },
    },
    colors: {
      title: 'Colori dei codici QR: che cosa funziona',
      description:
        'Quali colori usare per un codice QR: punti scuri su sfondo chiaro, contrasto sufficiente, attenzione al logo. Come personalizzarlo senza romperlo.',
      h1: 'Quali colori può avere un codice QR?',
      intro:
        'Va bene qualsiasi colore, purché i punti siano chiaramente più scuri dello sfondo. Punta a un contrasto di almeno 4,5 a 1, tieni chiaro lo sfondo e prova il codice prima di stamparlo.',
      sections: [
        {
          title: 'Perché i punti devono essere più scuri dello sfondo?',
          paragraphs: [
            'I lettori cercano moduli scuri su uno sfondo chiaro. Molti telefoni leggono anche i codici invertiti (punti chiari su scuro), ma alcuni lettori e app più vecchi no: per la stampa è un azzardo.',
          ],
        },
        {
          title: 'Quanto contrasto basta?',
          paragraphs: [
            'Un rapporto di contrasto di 4,5:1 o più è sicuro. Blu navy, verde scuro, bordeaux o viola scuro su bianco vanno bene; punti gialli, grigio chiaro o pastello no. QRevermore mostra il rapporto e ti avvisa sotto la soglia di sicurezza.',
          ],
          list: [
            'Bene: #111827 su bianco (17:1), #064e3b su bianco (10:1).',
            'Rischioso: #9ca3af su bianco (2,5:1), colori pastello su crema.',
          ],
        },
        {
          title: 'Posso aggiungere il mio logo?',
          paragraphs: [
            'Sì, fino a circa il 30 % della larghezza del codice. Il logo nasconde alcuni punti, quindi usa la correzione degli errori più alta (H), che QRevermore attiva da solo quando aggiungi un logo. Un riquadro bianco dietro il logo aiuta i lettori.',
          ],
        },
        {
          title: 'Che cos’altro rovina un codice personalizzato?',
          paragraphs: [
            'Immagini di sfondo troppo piene, sfumature che diventano troppo chiare a un’estremità e angoli (i tre quadrati grandi) di colore pallido. Controlla che il codice si legga dopo ogni modifica: QRevermore lo rilegge sul tuo dispositivo e, se serve, propone una correzione.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Personalizza un codice QR' },
    },
    'static-vs-dynamic': {
      title: 'Codici QR statici o dinamici: quali scegliere?',
      description:
        'I codici QR statici contengono il contenuto e non scadono. I dinamici passano da un servizio e possono fermarsi. La differenza e quando usarli.',
      h1: 'Codice QR statico o dinamico: qual è la differenza?',
      intro:
        'Un codice QR statico contiene il contenuto stesso e funziona per sempre. Un codice QR dinamico contiene un link breve a un servizio che reindirizza al tuo contenuto: puoi cambiare la destinazione, ma il codice funziona solo finché funziona il servizio.',
      sections: [
        {
          title: 'Che cos’è un codice QR statico?',
          paragraphs: [
            'Il link, il testo o i dati del Wi-Fi sono scritti nel disegno. Quando qualcuno lo scansiona non interviene alcun server, quindi nulla può scadere, essere sospeso o tracciare la scansione. Per cambiare il contenuto, si crea un nuovo codice.',
          ],
        },
        {
          title: 'Che cos’è un codice QR dinamico?',
          paragraphs: [
            'Il codice punta a un indirizzo breve di proprietà di un servizio QR, che rimanda al tuo vero link. Puoi cambiare la destinazione dopo la stampa e contare le scansioni. Ma se l’abbonamento finisce o il servizio chiude, tutti i codici stampati smettono di funzionare.',
          ],
        },
        {
          title: 'Perché alcuni codici QR “gratuiti” smettono di funzionare?',
          paragraphs: [
            'Molti generatori creano codici dinamici per impostazione predefinita e li offrono gratis per un periodo di prova. Quando finisce, il reindirizzamento viene disattivato o mostra una pubblicità finché non paghi. Ristoranti e negozi spesso lo scoprono dopo aver stampato centinaia di copie.',
          ],
        },
        {
          title: 'Quale dovrei usare?',
          paragraphs: [
            'Scegli quello statico quando il contenuto non cambierà: Wi-Fi, contatti, una pagina del menu che controlli, un indirizzo. Scegli quello dinamico solo se devi davvero cambiare la destinazione o contare le scansioni, da un fornitore che non tenga in ostaggio i codici stampati.',
          ],
          list: [
            'Consiglio: per avere la libertà di un codice dinamico con uno statico, usa il link a una pagina del tuo sito e aggiorna quella pagina.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Crea un codice QR statico' },
    },
    'wifi-security': {
      title: 'Il codice QR del Wi-Fi è sicuro?',
      description:
        'Un codice QR Wi-Fi contiene la password in chiaro. Chi può leggerla, perché è meglio una rete ospiti e che cosa fare quando cambi la password.',
      h1: 'È sicuro condividere il Wi-Fi con un codice QR?',
      intro:
        'Un codice QR Wi-Fi è sicuro quanto scrivere la password su un cartoncino: chiunque lo scansioni o lo fotografi può connettersi. Condividi una rete per gli ospiti, tieni il codice dove lo vedono solo loro e ristampalo quando cambia la password.',
      sections: [
        {
          title: 'Che cosa contiene un codice QR Wi-Fi?',
          paragraphs: [
            'Il nome della rete, il tipo di sicurezza e la password, in chiaro. Qualsiasi lettore QR li mostra: tratta il codice come la password stessa.',
          ],
        },
        {
          title: 'Come condividere il Wi-Fi in sicurezza?',
          paragraphs: ['Qualche abitudine mantiene privata la tua rete principale:'],
          list: [
            'Crea sul router una rete per gli ospiti e condividi solo quella.',
            'Usa la sicurezza WPA2 o WPA3 con una password lunga.',
            'Esponi il codice all’interno, non in vetrina né online.',
            'Cambia ogni tanto la password degli ospiti e stampa un nuovo codice.',
          ],
        },
        {
          title: 'Una rete nascosta è più sicura?',
          paragraphs: [
            'Non proprio. Una rete nascosta trasmette comunque abbastanza da essere trovata da chi la cerca. Il codice può comunque connettersi: per questo QRevermore ha l’opzione “Rete nascosta”.',
          ],
        },
        {
          title: 'QRevermore vede la password del mio Wi-Fi?',
          paragraphs: [
            'No. Il codice viene creato nel tuo browser e nulla viene inviato a un server. Anche il link al design che puoi copiare esclude la password: condividere un link non condivide mai il tuo Wi-Fi.',
          ],
        },
      ],
      cta: { type: 'wifi', label: 'Crea un codice QR Wi-Fi' },
    },
    'qr-code-not-working': {
      title: 'Perché il mio codice QR non funziona più?',
      description:
        'Un codice QR che smette di funzionare di solito era dinamico: il servizio ha chiuso il reindirizzamento. Come verificarlo e sostituirlo.',
      h1: 'Perché il mio codice QR non funziona più?',
      intro:
        'Quasi sempre il codice era dinamico: puntava a un servizio QR che reindirizzava alla tua pagina, e il reindirizzamento si è fermato con la fine della prova o dell’abbonamento. Un codice statico contiene il tuo link, quindi nulla può disattivarlo.',
      sections: [
        {
          title: 'Il mio codice era dinamico?',
          paragraphs: [
            'Scansionalo, o apri una sua foto in un lettore di codici QR, e guarda l’indirizzo prima che si apra. Se inizia con il dominio di un servizio QR o di link brevi invece che con il tuo sito, ogni scansione dipende da quel servizio.',
          ],
          list: [
            'Un codice dinamico mostra un indirizzo breve sul dominio di qualcun altro.',
            'Un codice statico mostra il tuo indirizzo, oppure la rete Wi-Fi, il contatto o il testo.',
          ],
        },
        {
          title: 'Che cos’altro può bloccare un codice?',
          paragraphs: ['Quando l’indirizzo è giusto, il problema è la pagina o la stampa.'],
          list: [
            'La pagina è stata spostata o eliminata: il codice apre ancora il vecchio indirizzo.',
            'Il codice è troppo piccolo per la distanza da cui viene scansionato.',
            'Poco contrasto, un margine tagliato o un logo che copre troppo.',
          ],
        },
        {
          title: 'Come risolvere senza ristampare tutto?',
          paragraphs: [
            'Se controlli ancora l’indirizzo a cui punta il codice, reindirizzalo alla pagina giusta. Se il codice passa da un servizio che non paghi più, non puoi cambiarlo: crea un codice statico con l’indirizzo finale e sostituisci le stampe, a partire dalle più scansionate.',
          ],
        },
        {
          title: 'Come essere sicuri che il nuovo codice duri?',
          paragraphs: [
            'Crealo statico, fallo puntare a un indirizzo tuo e provalo prima di stamparlo: QRevermore rilegge ogni codice sul tuo dispositivo e può simulare una scansione da lontano, sfocata o di un codice danneggiato.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'Crea un codice statico sostitutivo',
      },
    },
    'restaurant-menu-qr-code': {
      title: 'Codice QR per il menu di un ristorante',
      description:
        'Metti il menu online, crea un codice QR gratis che non scade, stampalo su un segnatavolo e provalo. Passo per passo, con dimensioni e consigli.',
      h1: 'Come si crea un codice QR per il menu del ristorante?',
      intro:
        'Metti il menu online (una pagina del tuo sito o un PDF), crea un codice QR statico con il suo indirizzo, stampalo su un segnatavolo largo almeno 3 cm e scansionalo una volta da seduto prima di stampare il resto.',
      sections: [
        {
          title: 'Dove mettere il menu?',
          paragraphs: [
            'Su un indirizzo che controlli: una pagina del tuo sito o un PDF nel tuo spazio di archiviazione con un link stabile. Così aggiorni il menu senza toccare il codice, e il codice funziona finché esiste l’indirizzo.',
          ],
        },
        {
          title: 'Che aspetto deve avere il codice?',
          paragraphs: [
            'Punti scuri su sfondo chiaro, i tuoi colori sulla cornice e un invito all’azione come “Scansiona per il menu”. Il modello ristorante di QRevermore imposta tutto con un clic, e il testo sotto il codice mostra l’indirizzo a chi non può scansionarlo.',
          ],
        },
        {
          title: 'Quanto grande stamparlo?',
          paragraphs: [
            'Al tavolo si scansiona da 30 a 50 cm, quindi servono da 3 a 5 cm. Un segnatavolo piegato in due lo mostra da entrambi i lati; un adesivo in vetrina letto dalla strada richiede 15 cm o più.',
          ],
          list: [
            'Segnatavolo o menu: 3–5 cm.',
            'Bancone o manifesto a muro: 10 cm.',
            'Vetrina: 15–30 cm.',
          ],
        },
        {
          title: 'Che cosa controllare prima di stampare?',
          paragraphs: [
            'Scansiona una stampa di prova con due telefoni diversi, con la luce del ristorante. La sala poco illuminata è l’insidia più comune: mantieni un contrasto alto ed evita la plastificazione lucida, che riflette.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'Crea un codice QR per il menu',
      },
    },
    'qr-code-with-logo': {
      title: 'Come creare un codice QR con logo',
      description:
        'Aggiungi un logo a un codice QR senza romperlo: sotto il 30 % della larghezza, correzione degli errori alta, un riquadro e una prova. Gratis e privato.',
      h1: 'Come si aggiunge un logo a un codice QR?',
      intro:
        'Tieni il logo sotto circa il 30 % della larghezza del codice, porta la correzione degli errori a H, metti un riquadro chiaro dietro e controlla che il codice si legga ancora. QRevermore si occupa della correzione e della verifica.',
      sections: [
        {
          title: 'Perché un codice QR può perdere punti e funzionare ancora?',
          paragraphs: [
            'I codici QR contengono dati ridondanti, la correzione degli errori. Al livello H può mancare fino a circa il 30 % del codice e i lettori ricostruiscono il contenuto. Un logo usa parte di quel margine, perciò deve restare piccolo.',
          ],
        },
        {
          title: 'Dove va messo il logo?',
          paragraphs: [
            'Al centro. Non coprire mai i tre grandi quadrati negli angoli, che servono ai lettori per trovare il codice, e lascia vuoto il margine intorno.',
          ],
        },
        {
          title: 'Quale file del logo funziona meglio?',
          paragraphs: [
            'Una versione quadrata del logo, semplice e leggibile in piccolo: un simbolo o le iniziali invece del nome completo. Un SVG o un PNG con sfondo trasparente dà il risultato più pulito in stampa.',
          ],
        },
        {
          title: 'Come so che si scansiona ancora?',
          paragraphs: [
            'Provalo prima di stampare. QRevermore rilegge il codice sul tuo dispositivo dopo ogni modifica, e la prova di robustezza simula una scansione da lontano, sfocata, con poca luce o danneggiata. Se fatica, riduci il logo o accorcia il contenuto.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'Aggiungi un logo a un codice QR',
      },
    },
    'do-qr-codes-expire': {
      title: 'I codici QR scadono? Come controllare il tuo',
      description:
        'Un codice QR statico non scade mai. Un codice di prova o dinamico può fermarsi quando finisce l’abbonamento. Come distinguerli prima di stampare.',
      h1: 'I codici QR scadono?',
      intro:
        'Un codice QR non ha data di scadenza: è solo un disegno che contiene un testo. Può fermarsi il servizio dietro alcuni codici. Se il tuo passa dal link breve di un’azienda, funziona solo finché quell’account è attivo.',
      sections: [
        {
          title: 'Quali codici possono smettere di funzionare?',
          paragraphs: [
            'I codici dinamici, predefiniti in molti generatori “gratuiti”. Il disegno contiene un indirizzo breve del servizio, che poi manda le persone alla tua pagina. Quando la prova finisce, il servizio può disattivare quell’indirizzo o mostrare la propria pagina.',
            'Un codice statico contiene direttamente il tuo indirizzo. Non c’è nulla in mezzo, quindi nulla può essere disattivato.',
          ],
        },
        {
          title: 'Come controllo un codice che ho già?',
          paragraphs: [
            'Scansionalo e leggi l’indirizzo prima di aprirlo. Se è il tuo sito, il codice è statico. Se è un indirizzo che non riconosci, passa da un servizio.',
            'Il nostro lettore lo fa per te: dagli una foto o uno screenshot, e indica il servizio se lo conosce.',
          ],
          href: '/qr-code-reader',
        },
        {
          title: 'Che cos’altro può bloccare un codice statico?',
          paragraphs: ['Il codice dura quanto ciò a cui punta.'],
          list: [
            'La pagina è stata spostata o eliminata: mantieni l’indirizzo o reindirizza quello vecchio.',
            'Il nome di dominio non è stato rinnovato.',
            'La password del Wi-Fi o il numero di telefono sono cambiati.',
            'La stampa è sbiadita, graffiata o coperta.',
          ],
        },
        {
          title: 'E se il mio codice stampato ha già smesso di funzionare?',
          paragraphs: [
            'Se l’account esiste ancora, accedi e annota dove puntava il codice. Poi crea un codice statico per quello stesso indirizzo e sostituisci le copie stampate, o coprile con un adesivo. Un disegno già stampato non si può cambiare.',
          ],
          href: '/guides/qr-code-not-working',
        },
      ],
      cta: { type: 'url', label: 'Crea un codice che non scade mai' },
    },
    'track-qr-code-scans': {
      title: 'Contare le scansioni di un codice QR, gratis',
      description:
        'Conta le visite di un codice QR con i tag UTM e le tue statistiche: senza abbonamento, senza reindirizzamenti, e il codice non scade mai.',
      h1: 'Come contare gratis le scansioni di un codice QR',
      intro:
        'Aggiungi i tag UTM al link prima di creare il codice. Ogni scansione appare nelle tue statistiche come una visita da quel manifesto, volantino o tavolo, senza servizi di tracciamento in mezzo.',
      sections: [
        {
          title: 'Che cosa sono i tag UTM?',
          paragraphs: [
            'Brevi etichette alla fine di un link che strumenti come Google Analytics, Matomo o Plausible leggono all’arrivo. Non cambiano la pagina che si apre.',
          ],
          list: [
            'utm_source: dove si trova il codice, per esempio “manifesto”.',
            'utm_medium: il tipo di canale. Usa “qr” ovunque.',
            'utm_campaign: a che cosa serve, per esempio “menu-estate”.',
          ],
        },
        {
          title: 'Come li aggiungo al mio codice?',
          paragraphs: [
            'Scrivi il link nel generatore, apri “Segui le scansioni nelle tue statistiche” e scegli dove sarà il codice. I tag vengono aggiunti per te. Scarica il codice e scansionalo una volta per controllare che la pagina si apra.',
            'Per più luoghi, crea un codice per ognuno e cambia solo la sorgente: vedrai quale funziona meglio.',
          ],
          href: '/url',
        },
        {
          title: 'Dove vedo il risultato?',
          paragraphs: [
            'In Google Analytics, apri Report, Acquisizione, Acquisizione traffico e guarda “Sorgente/mezzo sessione”. Il tuo codice appare per esempio come “manifesto / qr”. Può volerci un giorno.',
          ],
        },
        {
          title: 'Quali sono i limiti?',
          paragraphs: [
            'Conti le visite, non le scansioni: chi chiude la pagina prima che si carichi, blocca le statistiche o rifiuta i cookie non viene contato. Funziona solo per le pagine in cui hai installato le statistiche, quindi non per un profilo social o un codice Wi-Fi.',
            'I tag allungano il link e infittiscono il codice. Tienili corti e stampa un po’ più grande.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Crea un codice con i tag' },
    },
    'pdf-qr-code': {
      title: 'Come creare un codice QR per un PDF',
      description:
        'Metti il PDF online, copia il link e crea un codice QR statico. Come farlo con Google Drive, Dropbox o GitHub, e aggiornare il file in seguito.',
      h1: 'Come creare un codice QR per un PDF che non scade mai',
      intro:
        'Un PDF non entra in un codice QR, quindi il codice contiene un link al file. Mettilo in un posto che controlli, copia il link pubblico e crea un codice statico per quel link.',
      sections: [
        {
          title: 'Dove mettere il PDF?',
          paragraphs: [
            'Il tuo sito è la scelta migliore: l’indirizzo è tuo e nessuno può togliertelo. Se non hai un sito, va bene un cloud.',
          ],
          list: [
            'Google Drive: condividi il file con “Chiunque abbia il link”, come visualizzatore, poi copia il link.',
            'Dropbox: crea un link di condivisione e controlla che non abbia una data di scadenza.',
            'GitHub: aggiungi il file a un repository pubblico con GitHub Pages attivo. Il file deve pesare meno di 100 MB.',
          ],
        },
        {
          title: 'Come creo il codice?',
          paragraphs: [
            'Incolla il link nel generatore e scarica il codice. Poi apri il link in una finestra privata, dove non hai effettuato l’accesso: se chiede un account, il file non è ancora condiviso pubblicamente.',
          ],
          href: '/url',
        },
        {
          title: 'Posso aggiornare il PDF dopo la stampa?',
          paragraphs: [
            'Sì, se il link resta lo stesso. In Google Drive su computer, usa “Gestisci versioni” e carica il nuovo PDF: non eliminare il vecchio file, perché un nuovo file ha un nuovo link. Sul tuo sito, sostituisci il file mantenendo lo stesso nome. Con Dropbox, sostituisci il file e riprova il link.',
          ],
        },
        {
          title: 'Che cos’altro può rompere il link?',
          paragraphs: [
            'Eliminare il file, toglierne la condivisione o perdere l’account. Google può eliminare un account che nessuno usa da due anni. E un PDF si legge male su un telefono: per un menu o un listino, una semplice pagina web è spesso migliore.',
          ],
          href: '/guides/restaurant-menu-qr-code',
        },
      ],
      cta: { type: 'url', label: 'Crea un codice per il mio PDF' },
    },
    'swiss-qr-bill': {
      title: 'Come creare una QR-fattura svizzera',
      description:
        'Che cosa serve per una QR-fattura svizzera: IBAN o QR-IBAN, indirizzo strutturato, riferimento, carta perforata. Crea gratis la sezione pagamento.',
      h1: 'Come creare una QR-fattura svizzera',
      intro:
        'Servono un IBAN svizzero o del Liechtenstein, il tuo indirizzo completo e, se vuoi, un importo e un riferimento. Il generatore impagina la ricevuta e la sezione pagamento, pronte da mettere in fondo alla fattura.',
      sections: [
        {
          title: 'Quali informazioni servono?',
          paragraphs: [
            'L’indirizzo deve essere strutturato: via, numero civico, CAP, località e Paese in campi separati. Le banche non accettano più le vecchie righe di indirizzo.',
          ],
          list: [
            'Il tuo IBAN (CH o LI), il tuo nome e il tuo indirizzo.',
            'La valuta: franchi svizzeri o euro.',
            'L’importo, o nulla se decide chi paga.',
            'L’indirizzo di chi paga, facoltativo.',
          ],
        },
        {
          title: 'Quale riferimento usare?',
          paragraphs: [
            'Con un QR-IBAN devi indicare un riferimento QR di 27 cifre. Con un IBAN normale puoi usare un riferimento del creditore che inizia con RF, o nessuno e scrivere un messaggio come il numero della fattura. Il riferimento permette al software contabile di abbinare il pagamento.',
          ],
        },
        {
          title: 'Come lo metto sulla mia fattura?',
          paragraphs: [
            'La ricevuta e la sezione pagamento occupano tutta la larghezza di una pagina A4 e i 105 mm in basso. Se spedisci la fattura per posta, quella parte deve essere su carta perforata, per poterla staccare. Se invii un PDF, la perforazione non serve. Stampa al 100 %, mai con “adatta alla pagina”.',
          ],
        },
        {
          title: 'Come la controllo prima di inviarla?',
          paragraphs: [
            'Apri la tua app bancaria e scansiona la fattura come se dovessi pagarla, senza confermare. Il nome, l’IBAN, l’importo e il riferimento devono essere tutti corretti.',
          ],
        },
      ],
      cta: { type: 'swiss-qr-bill', label: 'Crea una QR-fattura svizzera' },
    },
    'gs1-digital-link': {
      title: 'GS1 Digital Link: codici QR sui prodotti',
      description:
        'Un GS1 Digital Link mette il numero del prodotto in un indirizzo web: un solo codice QR per la cassa e per i clienti. Come funziona e che cosa serve.',
      h1: 'Codici QR sui prodotti: che cos’è GS1 Digital Link?',
      intro:
        'È un indirizzo web che contiene il numero del prodotto. Lo stesso codice QR può aprire una pagina sul telefono del cliente e, a una cassa che lo supporta, identificare il prodotto come un codice a barre.',
      sections: [
        {
          title: 'Che cosa contiene il codice?',
          paragraphs: [
            'Un indirizzo come https://id.gs1.org/01/09506000134352. Lo “01” annuncia il GTIN, il numero sotto il codice a barre, scritto con 14 cifre. Puoi aggiungere il lotto, il numero di serie e la data di scadenza.',
          ],
        },
        {
          title: 'Sostituisce il codice a barre?',
          paragraphs: [
            'Non ancora. L’obiettivo della distribuzione, noto come Sunrise 2027, è che le casse possano leggere i codici 2D entro la fine del 2027. Nessuno deve togliere il codice a barre classico, e molti negozi ne hanno ancora bisogno: per ora stampa entrambi.',
          ],
        },
        {
          title: 'Che cosa serve per iniziare?',
          paragraphs: [
            'Un GTIN che appartiene alla tua azienda, rilasciato dall’organizzazione GS1 del tuo Paese. Poi scegli il dominio: id.gs1.org, o il tuo sito se può rispondere a questi indirizzi.',
            'Per molti prodotti, metti i GTIN in un file CSV e crea tutti i codici in una volta.',
          ],
          href: '/batch',
        },
        {
          title: 'Come stamparlo?',
          paragraphs: [
            'Scuro su chiaro, con il suo margine bianco, su una parte piana della confezione. Lascia un po’ di spazio tra il codice QR e il codice a barre, così lo scanner non esita. Chiedi ai rivenditori le loro regole su dimensione e posizione prima di una grande tiratura.',
          ],
          href: '/guides/print-size',
        },
      ],
      cta: { type: 'gs1-digital-link', label: 'Crea un codice prodotto' },
    },
    'qr-code-or-nfc-tag': {
      title: 'Codice QR o tag NFC: quale scegliere?',
      description:
        'I codici QR sono gratis e funzionano su ogni telefono. I tag NFC si aprono con un tocco ma vanno comprati. Quale per un tavolo, un bancone, un adesivo?',
      h1: 'Codice QR o tag NFC: quale usare?',
      intro:
        'Scegli un codice QR se vuoi qualcosa di gratuito che ogni telefono può leggere. Aggiungi un tag NFC dove le persone sono abbastanza vicine da toccarlo, come un tavolo o un bancone. Entrambi possono aprire lo stesso link.',
      sections: [
        {
          title: 'Qual è la differenza?',
          paragraphs: [
            'Un codice QR è stampato e viene letto dalla fotocamera. Un tag NFC è un piccolo chip in un adesivo o una tessera, che si legge avvicinando il telefono.',
          ],
          list: [
            'Prezzo: un codice QR è gratis; un tag è un piccolo acquisto per ogni posto.',
            'Distanza: un codice QR si legge da un lato all’altro della stanza; un tag, a pochi centimetri.',
            'Telefoni: ogni fotocamera legge i codici QR; l’NFC dipende dal modello.',
            'Modifiche: un tag si può riscrivere; un codice stampato no.',
          ],
        },
        {
          title: 'Quali telefoni leggono i tag NFC?',
          paragraphs: [
            'Su iPhone, i modelli XS, XR e successivi leggono un tag senza aprire un’app, purché lo schermo sia acceso. Lo fanno anche la maggior parte degli Android recenti, quando l’NFC è attivo e il telefono è sbloccato. I modelli più economici a volte non hanno l’NFC: stampa sempre un codice QR accanto al tag.',
          ],
        },
        {
          title: 'Quale per un tavolo o un adesivo?',
          paragraphs: [
            'Al tavolo di un ristorante, entrambi: il codice per tutti, il tag per la rapidità. Su un manifesto, una vetrina o una confezione, usa un codice QR, perché nessuno lo toccherà. Sul metallo i tag normali non funzionano: chiedi quelli “on-metal”.',
          ],
        },
        {
          title: 'Come si scrive un tag?',
          paragraphs: [
            'Con Chrome su un telefono Android, crea qui il codice e tocca “Scrivi su un tag NFC”. Su iPhone, usa un’app NFC e scrivi lo stesso link. Poi blocca il tag se resta in un luogo pubblico, altrimenti chiunque abbia un telefono potrebbe sostituirne il contenuto.',
          ],
          href: '/url',
        },
      ],
      cta: { type: 'url', label: 'Crea il codice QR' },
    },
  },
};
