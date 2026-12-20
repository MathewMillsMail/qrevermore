import type { TypePagesContent } from './types.ts';

export const it: TypePagesContent = {
  ui: {
    home: 'Generatore di codici QR',
    faqTitle: 'Domande frequenti',
    otherTypes: 'Altri codici QR che puoi creare',
  },
  pages: {
    url: {
      title: 'Codice QR gratis per un link o un sito',
      description:
        'Trasforma qualsiasi link in un codice QR che non scade: menu, siti, moduli, video. Gratis, senza registrazione, sul tuo dispositivo, in PNG o SVG.',
      h1: 'Codice QR per un link',
      name: 'Codice QR per link',
      card: 'Apri un sito, un menu o un modulo.',
      intro:
        'Un codice QR per link apre una pagina web quando qualcuno lo inquadra con la fotocamera del telefono. Il link è salvato nel codice stesso, quindi funziona finché la pagina esiste.',
      how: {
        title: 'Come si crea un codice QR per un link?',
        steps: [
          'Incolla o scrivi l’indirizzo della pagina. Se manca, https:// viene aggiunto.',
          'Controlla l’anteprima e, se vuoi, cambia i colori o aggiungi il tuo logo.',
          'Scaricalo in PNG o SVG, poi stampalo o inseriscilo nella tua grafica.',
        ],
      },
      tips: {
        title: 'Consigli per un link che si scansiona bene',
        items: [
          'I link più corti danno codici più piccoli e semplici: togli i parametri di tracciamento inutili.',
          'Prova il link sul telefono prima di stampare centinaia di copie.',
          'Se l’indirizzo può cambiare, usa il link a una pagina che controlli e aggiorna quella.',
        ],
      },
      faq: [
        {
          q: 'Il mio codice QR scadrà?',
          a: 'No. Il link è scritto nel codice stesso, senza reindirizzamenti. Funziona finché esiste la pagina web a cui punta.',
        },
        {
          q: 'Posso cambiare il link dopo la stampa?',
          a: 'Non con un codice statico: il link fa parte del disegno. Per cambiarlo in seguito, fai puntare il codice a una pagina che controlli e aggiorna quella.',
        },
        {
          q: 'Il codice QR traccia chi lo scansiona?',
          a: 'No. Un codice statico viene letto dal telefono e apre direttamente il link. Nessuno, noi compresi, vede chi lo scansiona.',
        },
      ],
    },
    text: {
      title: 'Codice QR gratis per un testo',
      description:
        'Metti un testo in un codice QR: un messaggio, un numero di serie, istruzioni. Appare sul telefono senza internet. Gratis, privato, PNG o SVG.',
      h1: 'Codice QR per un testo',
      name: 'Codice QR di testo',
      card: 'Mostra un breve messaggio, anche offline.',
      intro:
        'Un codice QR di testo mostra un testo sul telefono che lo scansiona, senza internet. È adatto a brevi messaggi, codici, istruzioni o etichette.',
      how: {
        title: 'Come si mette un testo in un codice QR?',
        steps: [
          'Scrivi o incolla il testo. Gli a capo vengono conservati.',
          'Guarda l’anteprima: più testo c’è, più il codice è fitto.',
          'Scaricalo in PNG o SVG e stampalo dove serve.',
        ],
      },
      tips: {
        title: 'Consigli per i codici di testo',
        items: [
          'Resta sotto qualche centinaio di caratteri, così il codice si scansiona facilmente.',
          'Per i testi lunghi, pubblicali su una pagina web e crea un codice per il link.',
          'Accenti, arabo ed emoji funzionano: il testo è salvato in UTF-8.',
        ],
      },
      faq: [
        {
          q: 'Serve internet per leggere un codice QR di testo?',
          a: 'No. Il testo è dentro il codice, quindi il telefono lo mostra anche offline.',
        },
        {
          q: 'Quanto testo può contenere un codice QR?',
          a: 'In teoria fino a circa 2.900 lettere, ma il codice diventa difficile da scansionare molto prima. Qualche centinaio di caratteri è un buon limite per la stampa.',
        },
        {
          q: 'Il mio testo viene inviato al vostro server?',
          a: 'No. Il codice viene creato nel tuo browser e il testo non lascia mai il tuo dispositivo.',
        },
      ],
    },
    wifi: {
      title: 'Codice QR per il Wi-Fi gratis',
      description:
        'Fai connettere gli ospiti al Wi-Fi con un codice QR, senza scrivere la password. Per iPhone e Android. Gratis, e la password resta sul tuo dispositivo.',
      h1: 'Codice QR per il Wi-Fi',
      name: 'Codice QR Wi-Fi',
      card: 'Connettiti alla rete senza scrivere la password.',
      intro:
        'Un codice QR Wi-Fi permette agli ospiti di connettersi alla tua rete inquadrandolo con la fotocamera: nessuna password da dettare. Lo leggono sia gli iPhone sia i telefoni Android.',
      how: {
        title: 'Come si crea un codice QR per il Wi-Fi?',
        steps: [
          'Inserisci il nome della rete esattamente come appare e la sua password.',
          'Scegli il tipo di sicurezza: WPA per quasi tutte le reti di casa e d’ufficio.',
          'Scarica il codice e stampalo per il frigorifero, la reception o il tavolo.',
        ],
      },
      tips: {
        title: 'Consigli per un codice Wi-Fi che funziona',
        items: [
          'Nomi di rete e password distinguono maiuscole e minuscole: copiali esattamente.',
          'Per un’attività, crea una rete separata per gli ospiti e condividi quella.',
          'Se cambi la password, crea e stampa un nuovo codice: quello vecchio smette di funzionare.',
        ],
      },
      faq: [
        {
          q: 'È sicuro condividere il Wi-Fi con un codice QR?',
          a: 'Quanto scrivere la password su un cartoncino: chiunque lo scansioni può connettersi. Condividi una rete per gli ospiti se vuoi tenere privata quella principale.',
        },
        {
          q: 'Funziona su iPhone e Android?',
          a: 'Sì. La fotocamera di iPhone e Android riconosce i codici Wi-Fi e propone di connettersi alla rete.',
        },
        {
          q: 'QRevermore vede la password del mio Wi-Fi?',
          a: 'No. Il codice viene creato nel tuo browser: la password non lascia mai il tuo dispositivo e non ci viene mai inviata.',
        },
      ],
    },
    vcard: {
      title: 'Codice QR vCard gratis per i contatti',
      description:
        'Condividi i tuoi contatti con un codice QR: telefono, e-mail, azienda, indirizzo. Il telefono li salva con un tocco. Gratis, privato, PNG o SVG.',
      h1: 'Codice QR per un contatto (vCard)',
      name: 'Codice QR di contatto',
      card: 'Salva i tuoi dati con una scansione.',
      intro:
        'Un codice QR di contatto contiene un biglietto da visita digitale (vCard). Quando qualcuno lo scansiona, il telefono propone di salvare nome, telefono, e-mail e indirizzo nella rubrica.',
      how: {
        title: 'Come si crea un codice QR con i propri contatti?',
        steps: [
          'Inserisci il tuo nome e i dati che vuoi condividere. I campi vuoti vengono omessi.',
          'Aggiungi il tuo logo o i colori del marchio se il codice va su un biglietto da visita.',
          'Scaricalo in SVG per la tipografia o in PNG per la firma delle e-mail.',
        ],
      },
      tips: {
        title: 'Consigli per i biglietti da visita',
        items: [
          'Meno campi danno un codice più piccolo: tieni solo ciò che serve davvero.',
          'Su un biglietto da visita, stampalo largo almeno 2 cm.',
          'Usa il formato internazionale per i numeri di telefono, come +39 312 345 6789.',
        ],
      },
      faq: [
        {
          q: 'Che cosa succede quando qualcuno scansiona il mio contatto?',
          a: 'Il telefono mostra la tua scheda e propone di aggiungerla alla rubrica, senza scrivere nulla.',
        },
        {
          q: 'Posso aggiornare i miei dati in seguito?',
          a: 'I dati sono salvati nel codice stesso, quindi una nuova versione richiede un nuovo codice. È anche il motivo per cui funziona per sempre.',
        },
        {
          q: 'Sono supportati gli accenti e i nomi non latini?',
          a: 'Sì. I nomi in arabo, con accenti o in qualsiasi scrittura sono salvati in UTF-8 e appaiono correttamente sui telefoni.',
        },
      ],
    },
    email: {
      title: 'Codice QR per e-mail gratis',
      description:
        'Crea un codice QR che apre una nuova e-mail con indirizzo, oggetto e messaggio già pronti. Gratis, senza registrazione, sul tuo dispositivo.',
      h1: 'Codice QR per un’e-mail',
      name: 'Codice QR e-mail',
      card: 'Inizia un’e-mail con l’indirizzo già inserito.',
      intro:
        'Un codice QR e-mail apre l’app di posta del telefono con un nuovo messaggio già indirizzato e, se vuoi, un oggetto e un testo. Basta premere invio.',
      how: {
        title: 'Come si crea un codice QR per un’e-mail?',
        steps: [
          'Inserisci l’indirizzo e-mail che deve ricevere i messaggi.',
          'Aggiungi un oggetto e un messaggio per evitare di farli scrivere (facoltativo).',
          'Scarica il codice e mettilo sul volantino, sul manifesto o sulla confezione.',
        ],
      },
      tips: {
        title: 'Consigli per i codici e-mail',
        items: [
          'Un oggetto chiaro come “Prenotazione tavolo” ti aiuta a ordinare le risposte.',
          'Tieni breve il messaggio precompilato: si può sempre modificare.',
          'Usa un indirizzo che controlli spesso o uno dedicato alla campagna.',
        ],
      },
      faq: [
        {
          q: 'Quale app di posta si apre con la scansione?',
          a: 'L’app di posta predefinita del telefono, come Mail su iPhone o Gmail su Android.',
        },
        {
          q: 'L’e-mail viene inviata automaticamente?',
          a: 'No. Il messaggio viene solo preparato: è la persona a decidere se inviarlo.',
        },
        {
          q: 'Posso aggiungere più destinatari?',
          a: 'Questo generatore usa un solo indirizzo, la soluzione che i telefoni gestiscono meglio.',
        },
      ],
    },
    sms: {
      title: 'Codice QR per SMS gratis',
      description:
        'Crea un codice QR che apre un SMS verso il tuo numero, con il messaggio già scritto. Ideale per iscrizioni e ordini. Gratis e privato.',
      h1: 'Codice QR per un SMS',
      name: 'Codice QR SMS',
      card: 'Invia un SMS già scritto.',
      intro:
        'Un codice QR SMS apre l’app dei messaggi del telefono con il tuo numero e un testo già pronto. Basta premere invio per raggiungerti.',
      how: {
        title: 'Come si crea un codice QR per un SMS?',
        steps: [
          'Inserisci il numero di telefono che riceve i messaggi.',
          'Scrivi il messaggio da inviare, come “Vorrei prenotare un tavolo per 2”.',
          'Scarica il codice e stampalo dove serve.',
        ],
      },
      tips: {
        title: 'Consigli per i codici SMS',
        items: [
          'Usa il formato internazionale, così funziona anche per chi viene dall’estero.',
          'Una parola chiave nel messaggio (“MENU”, “INFO”) rende le risposte facili da ordinare.',
          'Ricorda che chi invia può pagare la normale tariffa degli SMS.',
        ],
      },
      faq: [
        {
          q: 'L’SMS viene inviato automaticamente?',
          a: 'No. Il telefono apre il messaggio pronto, e la persona sceglie se inviarlo.',
        },
        {
          q: 'Funziona sia su iPhone sia su Android?',
          a: 'Sì. Entrambe le fotocamere riconoscono i codici SMS e aprono l’app dei messaggi.',
        },
        {
          q: 'Posso lasciare vuoto il messaggio?',
          a: 'Sì. Il codice apre semplicemente un nuovo messaggio verso il tuo numero.',
        },
      ],
    },
    phone: {
      title: 'Codice QR gratis per chiamare un numero',
      description:
        'Crea un codice QR che chiama il tuo numero con un tocco: negozi, taxi, assistenza, manifesti. Gratis, senza registrazione, in PNG o SVG.',
      h1: 'Codice QR per una telefonata',
      name: 'Codice QR telefono',
      card: 'Chiama il tuo numero con un tocco.',
      intro:
        'Un codice QR telefono mostra il tuo numero sullo schermo di chi lo scansiona, pronto da chiamare con un tocco. Niente da scrivere, nessuna cifra sbagliata.',
      how: {
        title: 'Come si crea un codice QR che chiama un numero?',
        steps: [
          'Inserisci il numero di telefono, meglio se con il prefisso internazionale.',
          'Personalizza i colori in base al manifesto o alla vetrina.',
          'Scarica il codice e stampalo accanto al numero.',
        ],
      },
      tips: {
        title: 'Consigli per i codici di chiamata',
        items: [
          'Scrivi anche il numero accanto al codice, per chi non può scansionarlo.',
          'Usa una cornice con “Scansiona per chiamarci”, così è chiaro che cosa fa il codice.',
          'Usa il formato internazionale se possono chiamarti dall’estero.',
        ],
      },
      faq: [
        {
          q: 'La chiamata parte subito con la scansione?',
          a: 'No. Il telefono mostra il numero e chiede conferma prima di chiamare.',
        },
        {
          q: 'Posso usare un numero fisso?',
          a: 'Sì. Va bene qualsiasi numero che si può comporre, fisso o mobile.',
        },
        {
          q: 'Il codice funziona ancora se cambio numero?',
          a: 'Il numero è nel codice, quindi un nuovo numero richiede un nuovo codice.',
        },
      ],
    },
    whatsapp: {
      title: 'Codice QR per WhatsApp gratis',
      description:
        'Crea un codice QR che apre una chat WhatsApp con te, con un messaggio già pronto. Per negozi, ristoranti e professionisti. Gratis e privato.',
      h1: 'Codice QR per WhatsApp',
      name: 'Codice QR WhatsApp',
      card: 'Apri una chat con te su WhatsApp.',
      intro:
        'Un codice QR WhatsApp apre una chat con il tuo numero, con un primo messaggio già scritto. I clienti ti contattano senza salvare il tuo numero.',
      how: {
        title: 'Come si crea un codice QR per WhatsApp?',
        steps: [
          'Inserisci il tuo numero WhatsApp con il prefisso internazionale, come +39 312 345 6789.',
          'Scrivi un primo messaggio, come “Ciao, vorrei ordinare”.',
          'Scarica il codice per il bancone, i volantini o i sacchetti da asporto.',
        ],
      },
      tips: {
        title: 'Consigli per i codici WhatsApp',
        items: [
          'Il numero deve avere il prefisso internazionale: senza +39, un numero italiano non funziona.',
          'Un messaggio precompilato ti dice dove il cliente ha trovato il codice.',
          'Usa un numero WhatsApp Business per separare le chat di lavoro da quelle personali.',
        ],
      },
      faq: [
        {
          q: 'Bisogna salvare il mio numero?',
          a: 'No. Il codice apre direttamente la chat, senza aggiungerti alla rubrica.',
        },
        {
          q: 'E se WhatsApp non è installato?',
          a: 'Il link apre una pagina web di WhatsApp che propone di installare l’app o di continuare nel browser.',
        },
        {
          q: 'È uno strumento ufficiale di WhatsApp?',
          a: 'No. Usa il formato pubblico dei link wa.me che WhatsApp mette a disposizione per avviare una chat.',
        },
      ],
    },
    location: {
      title: 'Codice QR gratis per un luogo sulla mappa',
      description:
        'Crea un codice QR che apre un indirizzo o delle coordinate GPS nell’app di mappe, pronto per le indicazioni. Gratis, per iPhone e Android.',
      h1: 'Codice QR per una posizione',
      name: 'Codice QR di posizione',
      card: 'Indica la strada per il tuo indirizzo.',
      intro:
        'Un codice QR di posizione apre un luogo nell’app di mappe del telefono, pronto per le indicazioni. Usa un indirizzo o delle coordinate GPS.',
      how: {
        title: 'Come si crea un codice QR per un luogo?',
        steps: [
          'Inserisci un indirizzo, il nome di un luogo o coordinate come “48.8584, 2.2945”.',
          'Tieni il link alla mappa (iPhone e Android) o scegli un link geo: per Android.',
          'Scarica il codice per inviti, cartelli o bolle di consegna.',
        ],
      },
      tips: {
        title: 'Consigli per i codici di posizione',
        items: [
          'Le coordinate sono le più precise: copiale dalla tua app di mappe.',
          'Per un locale, aggiungi il nome all’indirizzo, così la mappa trova il posto giusto.',
          'Prova il codice una volta: il segnaposto deve cadere sull’ingresso, non dietro l’edificio.',
        ],
      },
      faq: [
        {
          q: 'Quale app di mappe si apre?',
          a: 'Il link alla mappa apre Google Maps o l’app di mappe predefinita su iPhone e Android.',
        },
        {
          q: 'Che cos’è l’opzione geo:?',
          a: 'Un link di posizione standard che Android apre nell’app di mappe scelta dalla persona. Le fotocamere degli iPhone non lo supportano.',
        },
        {
          q: 'Come trovo le coordinate di un luogo?',
          a: 'Nella maggior parte delle app di mappe, tieni premuto il punto: latitudine e longitudine appaiono e si possono copiare.',
        },
      ],
    },
    event: {
      title: 'Codice QR gratis per un evento in calendario',
      description:
        'Crea un codice QR che aggiunge il tuo evento al calendario: titolo, data, ora, luogo. Per manifesti, inviti e biglietti. Gratis e privato.',
      h1: 'Codice QR per un evento',
      name: 'Codice QR evento',
      card: 'Aggiungi il tuo evento a un calendario.',
      intro:
        'Un codice QR evento propone di aggiungere il tuo evento al calendario di chi lo scansiona, con data, ora, luogo e dettagli. Nessuno dimentica la data.',
      how: {
        title: 'Come si crea un codice QR per un evento?',
        steps: [
          'Dai all’evento un nome, una data e un’ora di inizio e, se vuoi, una fine.',
          'Aggiungi il luogo e una breve descrizione.',
          'Scarica il codice per il manifesto, l’invito o il biglietto.',
        ],
      },
      tips: {
        title: 'Consigli per i codici evento',
        items: [
          'Gli orari sono locali: l’evento appare all’ora stampata su ogni telefono.',
          'Usa “Tutto il giorno” per fiere, festività e festival.',
          'Tieni breve la descrizione: i dettagli stanno meglio sul tuo sito.',
        ],
      },
      faq: [
        {
          q: 'Funziona con Calendario di Apple e Google Calendar?',
          a: 'Sì. Il codice usa il formato standard iCalendar, che entrambi capiscono.',
        },
        {
          q: 'E i fusi orari?',
          a: 'L’orario è “fluttuante”: l’evento appare all’ora stampata ovunque si trovi il telefono, proprio come su un manifesto.',
        },
        {
          q: 'Posso aggiornare l’evento dopo la stampa?',
          a: 'No, i dettagli sono nel codice. Se la data cambia, stampa un nuovo codice.',
        },
      ],
    },
    social: {
      title: 'Codice QR gratis per Instagram, TikTok e altri',
      description:
        'Crea un codice QR che apre il tuo profilo Instagram, TikTok, Facebook, YouTube, LinkedIn, X o Telegram. Gratis, senza registrazione, senza scadenza.',
      h1: 'Codice QR per i social media',
      name: 'Codice QR social',
      card: 'Apri il tuo profilo su un social network.',
      intro:
        'Un codice QR social apre il tuo profilo nell’app di Instagram, TikTok, Facebook, YouTube, LinkedIn, X o Telegram: le persone ti seguono con una scansione invece di cercare il tuo nome.',
      how: {
        title: 'Come si crea un codice QR per i social?',
        steps: [
          'Scegli la rete, poi scrivi il tuo nome utente, con o senza @.',
          'Controlla l’anteprima e, se vuoi, aggiungi il logo della rete o una cornice “Seguici”.',
          'Scaricalo in PNG, SVG o PDF e mettilo in vetrina, sui volantini o sulla confezione.',
        ],
      },
      tips: {
        title: 'Consigli per i codici social',
        items: [
          'Scansiona il codice con il telefono prima di stamparlo: deve aprire il tuo profilo.',
          'Se cambi nome utente, il vecchio codice non ti trova più: creane uno nuovo.',
          'Un codice per ogni rete è più semplice. Per più profili, usa il link a una pagina che li elenca.',
        ],
      },
      faq: [
        {
          q: 'Un codice QR per i social scade?',
          a: 'No. Il codice contiene il link al tuo profilo, senza servizi in mezzo. Funziona finché il profilo esiste con quel nome utente.',
        },
        {
          q: 'Apre l’app o il sito?',
          a: 'Su un telefono con l’app installata, Instagram, TikTok, YouTube e gli altri aprono il profilo nell’app. Altrimenti il profilo si apre nel browser.',
        },
        {
          q: 'Posso usarlo per una pagina, un canale o un gruppo?',
          a: 'Sì. Incolla il link della pagina, del canale o del gruppo al posto del nome utente, e il codice lo apre.',
        },
      ],
    },
    review: {
      title: 'Codice QR gratis per le recensioni Google',
      description:
        'Ottieni più recensioni Google: un codice QR che apre la finestra delle recensioni della tua attività. Gratis, senza registrazione, senza scadenza.',
      h1: 'Codice QR per le recensioni Google',
      name: 'Codice QR recensioni Google',
      card: 'Chiedi una recensione ai clienti soddisfatti.',
      intro:
        'Un codice QR per le recensioni apre la finestra “scrivi una recensione” della tua attività su Google, con le stelle pronte da toccare. I clienti lasciano una recensione in pochi secondi, senza cercarti.',
      how: {
        title: 'Come si crea un codice QR per le recensioni Google?',
        steps: [
          'Trova il Place ID della tua attività con il Place ID Finder di Google, o copia il link per le recensioni dal tuo Profilo dell’attività.',
          'Incollalo qui: l’anteprima mostra subito il codice.',
          'Aggiungi una cornice “Lascia una recensione”, scaricalo e mettilo sul bancone, sullo scontrino o sul tavolo.',
        ],
      },
      tips: {
        title: 'Consigli per avere più recensioni',
        items: [
          'Chiedi al momento giusto: sul conto, sullo scontrino o sul sacchetto alla cassa.',
          'Scansiona il codice tu stesso una volta: deve aprire la finestra delle recensioni della tua attività.',
          'Google vieta di premiare le recensioni: chiedile e basta, e rispondi a quelle che ricevi.',
        ],
      },
      faq: [
        {
          q: 'Dove trovo il mio Place ID?',
          a: 'Cerca la tua attività nel Place ID Finder di Google: l’ID inizia con ChIJ. Puoi anche usare il link “Chiedi recensioni” del tuo Profilo dell’attività su Google.',
        },
        {
          q: 'Il codice per le recensioni smetterà di funzionare?',
          a: 'No. Contiene il link di Google per le recensioni, senza reindirizzamenti nostri o di altri. Funziona finché la tua attività è presente su Google.',
        },
        {
          q: 'I clienti devono avere un account Google?',
          a: 'Sì, per lasciare una recensione Google chiede di accedere. La maggior parte dei telefoni Android e molti iPhone hanno già l’accesso attivo.',
        },
      ],
    },
    sepa: {
      title: 'Codice QR per pagamenti SEPA (EPC), gratis',
      description:
        'Crea un codice QR EPC per bonifici SEPA: l’app bancaria compila IBAN, nome, importo e causale. Gratis, privato, senza scadenza.',
      h1: 'Codice QR per un pagamento SEPA',
      name: 'Codice QR pagamento SEPA',
      card: 'Compila un bonifico in euro.',
      intro:
        'Un codice QR per pagamenti SEPA (lo standard EPC, detto anche GiroCode) compila un bonifico nell’app bancaria di chi paga: il tuo nome, il tuo IBAN, l’importo e la causale. Nessuno deve scrivere un IBAN a mano.',
      how: {
        title: 'Come si crea un codice QR per un bonifico?',
        steps: [
          'Scrivi il nome e l’IBAN del beneficiario. L’IBAN viene controllato mentre scrivi.',
          'Aggiungi l’importo e una causale se li conosci, o lasciali a chi paga.',
          'Scarica il codice e mettilo sulla fattura, sul volantino per le donazioni o sulla porta.',
        ],
      },
      tips: {
        title: 'Consigli per i codici di pagamento',
        items: [
          'Provalo con la tua app bancaria prima di stamparlo sulle fatture.',
          'Lo leggono molte app bancarie in Germania, Austria, Paesi Bassi e Belgio; altrove, Italia compresa, dipende dalla banca.',
          'Per le donazioni, lascia vuoto l’importo: ognuno sceglie quanto dare.',
        ],
      },
      faq: [
        {
          q: 'Un codice QR SEPA è sicuro?',
          a: 'Scansionarlo non paga nulla: compila solo il bonifico, e chi paga lo controlla e lo conferma nella propria app bancaria. Il tuo IBAN resta sul tuo dispositivo mentre crei il codice.',
        },
        {
          q: 'Quali banche leggono il codice QR EPC?',
          a: 'È uno standard dell’European Payments Council. Lo legge la maggior parte delle app bancarie in Germania, Austria, Paesi Bassi, Belgio e Finlandia, e ogni anno si aggiungono altre banche.',
        },
        {
          q: 'Posso usarlo per pagamenti in un’altra valuta?',
          a: 'No. Il codice QR EPC serve per i bonifici SEPA in euro. Per altri pagamenti, è meglio un codice con il link alla tua pagina di pagamento.',
        },
      ],
    },
    'swiss-qr-bill': {
      title: 'Generatore di QR-fattura svizzera gratis',
      description:
        'Crea una QR-fattura svizzera senza account: IBAN o QR-IBAN verificato, sezione pagamento con ricevuta in PDF. Gratis, sul tuo dispositivo.',
      h1: 'Generatore di QR-fattura svizzera',
      name: 'QR-fattura svizzera',
      card: 'Paga una fattura svizzera in franchi o in euro.',
      intro:
        'Una QR-fattura svizzera ha un codice QR con tutto il necessario per pagarla: il conto, il nome e l’indirizzo, l’importo e il riferimento. Chi paga la scansiona in un’app bancaria svizzera o paga allo sportello postale. Questa pagina crea il codice e la sezione pagamento con la ricevuta.',
      how: {
        title: 'Come si crea una QR-fattura svizzera?',
        steps: [
          'Inserisci il tuo IBAN o QR-IBAN, il tuo nome e l’indirizzo completo. Il conto viene controllato mentre scrivi.',
          'Aggiungi l’importo, il riferimento e chi paga, o lasciali vuoti da compilare.',
          'Scarica la sezione pagamento con ricevuta in PDF, o solo il codice QR alla dimensione ufficiale.',
        ],
      },
      tips: {
        title: 'Consigli per le QR-fatture svizzere',
        items: [
          'Stampa al 100 %: il codice deve essere largo esattamente 46 mm, senza adattarlo alla pagina.',
          'Scansiona la fattura con la tua app bancaria prima di inviarla e controlla ogni riga.',
          'Usa carta bianca, perforata se la fattura può essere pagata allo sportello postale.',
        ],
      },
      faq: [
        {
          q: 'Qual è la differenza tra un IBAN e un QR-IBAN?',
          a: 'Un QR-IBAN è un secondo numero che la banca ti dà per le fatture con un riferimento QR di 27 cifre, solo in franchi. Con il tuo IBAN normale, il riferimento è facoltativo e inizia con RF.',
        },
        {
          q: 'Rispetta le regole di novembre 2025?',
          a: 'Sì. Si usano solo indirizzi strutturati: via, numero, CAP, località e Paese hanno ognuno il proprio campo, come ora richiedono le banche svizzere. Il layout segue la versione 2.4 delle direttive SIX.',
        },
        {
          q: 'Posso aggiungere il mio logo o i miei colori?',
          a: 'No. La norma richiede un codice nero su bianco con la croce svizzera al centro, quindi qui queste opzioni sono disattivate. Il logo può andare sul resto della fattura.',
        },
      ],
    },
    pix: {
      title: 'Generatore di codici QR Pix gratis (statici)',
      description:
        'Crea un codice QR Pix statico con la tua chiave, un importo e una descrizione. La chiave è verificata, nulla viene inviato e il codice non scade.',
      h1: 'Generatore di codici QR Pix',
      name: 'Codice QR Pix',
      card: 'Ricevi pagamenti in Brasile con una chiave Pix.',
      intro:
        'Un codice QR Pix statico contiene la tua chiave Pix, il tuo nome e, se vuoi, un importo. Chi paga lo scansiona in un’app bancaria brasiliana, controlla il nome e conferma. Un codice stampato si può pagare molte volte, e per crearlo non serve un fornitore di pagamenti.',
      how: {
        title: 'Come si crea un codice QR Pix?',
        steps: [
          'Scegli il tipo di chiave (cellulare, e-mail, CPF o CNPJ, casuale) e scrivila. Il formato e le cifre di controllo vengono verificati.',
          'Aggiungi il nome e la città del destinatario. Importo e descrizione sono facoltativi.',
          'Scarica il codice, pagalo una volta da un altro conto per provarlo, poi stampalo.',
        ],
      },
      tips: {
        title: 'Consigli per i codici Pix',
        items: [
          'Su un cartello pubblico usa una chiave casuale: un CPF, un telefono o un’e-mail può essere letto da chiunque scansioni il codice.',
          'Lascia vuoto l’importo alla cassa o per le mance, e compilalo per un prezzo fisso.',
          'Controlla ogni tanto i cartelli stampati: qualcuno potrebbe incollare un altro codice sul tuo.',
        ],
      },
      faq: [
        {
          q: 'Un codice Pix statico scade?',
          a: 'No. Funziona finché la chiave Pix è attiva nella tua banca. Se sposti la chiave in un’altra banca, il codice la segue; se elimini la chiave, il codice smette di funzionare.',
        },
        {
          q: 'Perché chi paga vede un altro nome?',
          a: 'Le app bancarie mostrano il nome registrato con la chiave, non quello scritto qui. È così che chi paga può verificare chi riceve il denaro.',
        },
        {
          q: 'Qual è la differenza con un codice Pix dinamico?',
          a: 'Un codice dinamico è creato da una banca o da un fornitore per un solo addebito, per esempio con una scadenza. Un codice statico è creato da chiunque abbia una chiave Pix e si può pagare più volte.',
        },
      ],
    },
    upi: {
      title: 'Generatore di codici QR UPI gratis',
      description:
        'Crea un codice QR UPI dal tuo ID UPI, con un importo e una nota se vuoi. Gratis, senza registrazione, sul tuo dispositivo e senza scadenza.',
      h1: 'Generatore di codici QR UPI',
      name: 'Codice QR UPI',
      card: 'Ricevi pagamenti in India con un ID UPI.',
      intro:
        'Un codice QR UPI apre l’app UPI di chi paga con il tuo ID UPI e il tuo nome già inseriti, più l’importo e una nota se li aggiungi. Chi paga controlla il nome e inserisce il PIN. Un codice stampato si può pagare molte volte.',
      how: {
        title: 'Come si crea un codice QR UPI?',
        steps: [
          'Scrivi il tuo ID UPI, come nome@banca. Si trova nel profilo della tua app UPI.',
          'Aggiungi il nome del beneficiario, poi l’importo e una nota se servono.',
          'Scarica il codice, paga una piccola somma da un altro telefono per provarlo, poi stampalo.',
        ],
      },
      tips: {
        title: 'Consigli per i codici UPI',
        items: [
          'Alla cassa di un negozio lascia vuoto l’importo: lo scrive chi paga.',
          'Prova il codice con due o tre app UPI, soprattutto se imposti un importo.',
          'Controlla regolarmente i cartelli stampati: qualcuno potrebbe coprire il tuo codice con un altro.',
        ],
      },
      faq: [
        {
          q: 'Funziona con tutte le app UPI?',
          a: 'Il codice segue il formato dei link UPI di NPCI, che le app UPI leggono. Le app possono aggiungere i propri limiti, per esempio sui codici con importo fisso: prova il tuo prima di stamparne molte copie.',
        },
        {
          q: 'Perché l’app dice che la fonte non può essere verificata?',
          a: 'I codici creati da una banca o da un’app di pagamento possono avere una firma digitale. Un codice creato da te non ce l’ha, quindi alcune app mostrano un avviso prima del pagamento. Chi paga deve controllare il nome mostrato.',
        },
        {
          q: 'È sicuro condividere il mio ID UPI in un codice?',
          a: 'Permette solo di inviarti denaro. Nessuno può prelevare dal tuo conto con quell’ID. Ricorda che per ricevere un pagamento non devi mai inserire il PIN.',
        },
      ],
    },
    'gs1-digital-link': {
      title: 'Codice QR GS1 Digital Link gratis',
      description:
        'Trasforma il tuo GTIN in un codice QR GS1 Digital Link, con lotto, numero di serie e scadenza. Cifra di controllo verificata, sul tuo dispositivo.',
      h1: 'Generatore GS1 Digital Link',
      name: 'Codice QR GS1 Digital Link',
      card: 'Un solo codice prodotto per telefoni e casse.',
      intro:
        'Un GS1 Digital Link è un indirizzo web che contiene il GTIN del tuo prodotto, il numero sotto il codice a barre. Un telefono lo apre come un link, e una cassa che legge i codici QR vi trova il numero del prodotto. Questa pagina scrive l’indirizzo come richiede lo standard GS1, e il codice non passa mai da noi.',
      how: {
        title: 'Come si crea un codice GS1 Digital Link?',
        steps: [
          'Scrivi il GTIN del tuo prodotto: 8, 12, 13 o 14 cifre. La cifra di controllo viene verificata.',
          'Aggiungi il lotto, il numero di serie o la scadenza se li stampi, e il tuo dominio se ne hai uno pronto.',
          'Scarica il codice in SVG, PDF o EPS per la confezione, e scansiona una prova di stampa prima della tiratura.',
        ],
      },
      tips: {
        title: 'Consigli per i codici prodotto',
        items: [
          'Tieni anche il codice a barre abituale sulla confezione, a meno che ogni negozio che vende il prodotto confermi di leggere i codici QR.',
          'Usa moduli scuri su uno sfondo chiaro e uniforme, e lascia vuoto il margine intorno al codice.',
          'Hai molti prodotti? Lo strumento in serie accetta un file CSV con una colonna gtin.',
        ],
      },
      faq: [
        {
          q: 'Dove ottengo un GTIN?',
          a: 'Dall’organizzazione GS1 del tuo Paese (in Italia, GS1 Italy), che assegna a ogni azienda la propria serie di numeri. Un numero inventato può appartenere al prodotto di un’altra azienda, quindi non ne generiamo mai.',
        },
        {
          q: 'Che cosa si apre quando qualcuno scansiona il codice?',
          a: 'Con id.gs1.org, la pagina che GS1 mostra per quel prodotto, o i link che la tua azienda ha registrato presso GS1. Con il tuo dominio, il tuo sito deve rispondere a quell’indirizzo: configuralo prima di stampare.',
        },
        {
          q: 'È come un codice QR dinamico?',
          a: 'No. Il codice contiene un semplice indirizzo con il numero del prodotto, sul dominio di GS1 o sul tuo. Non ci sono intermediari né abbonamenti, e chi possiede il dominio decide che cosa mostra.',
        },
      ],
    },
  },
};
