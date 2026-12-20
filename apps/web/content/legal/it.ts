import type { LegalContent } from './types.ts';

const it: LegalContent = {
  privacy: {
    title: 'Informativa sulla privacy',
    description:
      'Come {name} tratta i tuoi dati: codici QR creati sul tuo dispositivo, nulla di ciò che inserisci ci viene inviato, cookie statistici solo se accetti.',
    intro:
      '{name} non ha account, non chiede indirizzi e-mail e non vende nulla. Questa pagina spiega con precisione che cosa succede a ciò che inserisci e ai pochi dati necessari al funzionamento del servizio. {name} è un progetto open source personale e non commerciale; il suo codice è pubblico su {repo}.',
    sections: [
      {
        heading: 'Che cosa inserisci nello strumento',
        body: [
          'Lo strumento funziona nel tuo browser: ciò che scrivi o apri viene elaborato sul tuo dispositivo e non ci viene mai inviato, a meno che tu non scelga una funzione che indica di usare il nostro server.',
          'Quando usi una funzione del server, i tuoi dati raggiungono il nostro server con una connessione cifrata, vengono elaborati subito e:',
          {
            list: [
              'il risultato viene eliminato dopo {ttl} minuti al massimo, e lo strumento lo elimina non appena ti è stato mostrato;',
              'le operazioni sono salvate con identificatori casuali, mai collegati a te, e nessuno le guarda;',
              'i tuoi dati non vengono mai usati per altro che ciò che hai chiesto: nessuna analisi, nessun addestramento, nessuna condivisione.',
            ],
          },
          'L’estensione per browser di {name} funziona allo stesso modo. Quando fai clic sul suo pulsante, o sulla sua voce nel menu del tasto destro, legge l’indirizzo della scheda aperta, il link o il testo selezionato per disegnare il codice sul tuo dispositivo. Quando le chiedi di leggere i codici QR di una pagina, acquisisce un’immagine della parte visibile di quella pagina, la legge sul tuo dispositivo e la dimentica subito. Conserva solo l’ultimo stile scelto, non ha statistiche e non invia nulla. “Apri in {name}” mette il contenuto dopo il # dell’indirizzo, una parte che i browser non inviano mai. L’uso che fa di queste informazioni rispetta le norme del Chrome Web Store sui dati utente (User Data Policy), compresi i requisiti di uso limitato (Limited Use).',
        ],
      },
      {
        heading: 'Dati necessari al funzionamento del servizio',
        body: [
          'Per proteggere il server dagli abusi, il tuo indirizzo IP viene usato in memoria per un minuto per limitare il numero di richieste. Il limite gratuito di {quota} operazioni al giorno sul server è calcolato con un’impronta (hash) del tuo indirizzo IP combinata con un segreto che cambia ogni giorno: non permette di risalire a te né di collegarti da un giorno all’altro.',
          'I log del nostro server registrano errori ed eventi tecnici. Non contengono mai ciò che hai inserito, i link di download o il tuo indirizzo IP.',
        ],
      },
      {
        heading: 'Cookie e archiviazione nel tuo browser',
        body: [
          '{name} imposta un solo cookie tecnico, NEXT_LOCALE, e solo se scegli una lingua con il pulsante della lingua; ricorda quella scelta per un anno. I cookie di Google Analytics (_ga e _ga_…) vengono impostati solo se li accetti nel banner mostrato alla prima visita e durano al massimo 13 mesi. Rifiutare è facile quanto accettare e non cambia nulla nello strumento. La tua risposta è conservata nel browser per sei mesi e puoi modificarla in qualsiasi momento con “Impostazioni dei cookie” in fondo a ogni pagina. Non ci sono cookie pubblicitari.',
          'Il browser conserva anche il tema chiaro o scuro, solo sul tuo dispositivo. Puoi cancellarlo in qualsiasi momento dalle impostazioni del browser. Lì sono conservati anche gli ultimi 10 codici scaricati, così puoi riaprirli; non lasciano mai il tuo dispositivo e il pulsante “Cancella la cronologia” li rimuove. Anche gli stili salvati in “I miei stili” sono conservati lì e puoi rimuoverli uno a uno.',
          'Quando copi il link a un design, il contenuto e lo stile sono scritti dopo il # dell’indirizzo. I browser non inviano mai quella parte a un server, e il link non include le password del Wi-Fi né i loghi.',
        ],
      },
      {
        heading: 'Misurazione del pubblico e segnalazioni di errori',
        body: [
          'Contiamo le visite con Cloudflare Web Analytics, che non usa cookie, non conserva indirizzi IP e ci fornisce solo numeri aggregati. Se accetti, anche Google Analytics misura come viene usato il sito: le pagine visitate, la provenienza dei visitatori e alcuni eventi: il tipo di codice scelto, un download (con il formato, la presenza di un logo e lo stile usato), una copia, una condivisione o un tag NFC, un codice che rischia di non essere letto (con il motivo), gli strumenti usati (modelli, modalità artistica, prova di robustezza, lettore) con il loro risultato ma mai il contenuto, l’installazione dell’app e un cambio di lingua. Google Signals e la personalizzazione degli annunci sono disattivati, i dati sono conservati per 14 mesi e Google può trattarli negli Stati Uniti nell’ambito del Data Privacy Framework UE-USA. Ciò che inserisci nei codici, il tuo logo e la parte dell’indirizzo dopo il # non vengono mai inviati.',
          'Quando il sito o il server incontra un errore, una segnalazione tecnica (l’errore, la pagina, la versione del browser) può essere inviata al nostro servizio di monitoraggio degli errori per permetterci di correggerlo. Queste segnalazioni non contengono nulla di ciò che hai inserito né il tuo indirizzo IP.',
        ],
      },
      {
        heading: 'Fornitori di servizi',
        body: [
          'Queste aziende trattano dati per nostro conto, solo per fornire il servizio. La tabella qui sotto le elenca con il Paese in cui i dati sono trattati.',
        ],
        processors: true,
      },
      {
        heading: 'Base giuridica e i tuoi diritti',
        body: [
          'Ai sensi del GDPR, le operazioni sul server si basano sulla tua richiesta (sei tu ad avviarle), Google Analytics sul tuo consenso, che puoi revocare in qualsiasi momento, e la protezione dagli abusi, il conteggio delle visite e le segnalazioni di errori sul nostro legittimo interesse a gestire un servizio affidabile.',
          'Poiché non teniamo account né profili personali, di solito non abbiamo nulla che ti identifichi. Hai comunque il diritto di accedere ai tuoi dati, rettificarli o cancellarli e di opporti al loro trattamento: scrivi a {email}. Puoi anche presentare un reclamo all’autorità di protezione dei dati (in Italia, il Garante per la protezione dei dati personali; in Francia, la CNIL).',
        ],
      },
      {
        heading: 'Modifiche',
        body: [
          'Se questa informativa cambia, la nuova versione viene pubblicata qui con la sua data. Ultimo aggiornamento: {updated}.',
        ],
      },
    ],
  },
  terms: {
    title: 'Condizioni d’uso',
    description:
      'Le regole per usare {name}: un generatore di codici QR gratis e senza account, i diritti sui tuoi codici, l’uso corretto e i nostri limiti.',
    intro:
      '{name} è un generatore di codici QR online gratuito, senza account né abbonamento. Usandolo, accetti queste semplici condizioni.',
    sections: [
      {
        heading: 'Il servizio',
        body: [
          '{name} funziona nel tuo browser e alcune funzioni facoltative usano il nostro server. È offerto gratuitamente, senza registrazione, pubblicità né opzioni a pagamento.',
          'Le funzioni del server sono limitate a {quota} operazioni al giorno per connessione. Ciò che funziona nel tuo browser non ha limiti.',
        ],
      },
      {
        heading: 'I tuoi contenuti',
        body: [
          'Mantieni tutti i diritti su ciò che inserisci nello strumento e noi non ne rivendichiamo alcuno. È tua responsabilità avere il diritto di usarlo. I risultati delle operazioni sul server vengono eliminati come descritto nell’informativa sulla privacy, entro {ttl} minuti al massimo: conserva le tue copie.',
        ],
      },
      {
        heading: 'Uso corretto',
        body: [
          'Ti chiediamo di non:',
          {
            list: [
              'elaborare contenuti illegali o che violano i diritti altrui;',
              'creare codici che portano a truffe, malware, phishing o altri contenuti dannosi;',
              'cercare di aggirare i limiti, sovraccaricare il server o automatizzare richieste su larga scala;',
              'attaccare il servizio, la sua sicurezza o i dati di altre persone.',
            ],
          },
          'Possiamo bloccare senza preavviso l’accesso da una connessione che viola queste regole.',
        ],
      },
      {
        heading: 'Nessuna garanzia',
        body: [
          'Facciamo del nostro meglio per dare risultati precisi e affidabili, ma il servizio è fornito così com’è, senza alcuna garanzia di disponibilità o di risultato.',
          'Ogni codice viene riletto sul tuo dispositivo prima del download, ma i telefoni e le app di lettura sono diversi: prova il codice su alcuni telefoni prima di stamparlo in quantità.',
          'Nei limiti consentiti dalla legge, non possiamo essere ritenuti responsabili di danni indiretti, perdita di dati o mancato guadagno derivanti dall’uso del servizio. Nulla in queste condizioni limita i diritti che ti spettano come consumatore.',
        ],
      },
      {
        heading: 'Open source',
        body: [
          '{name} è un progetto open source personale e non commerciale, gestito da un privato e non da un’azienda. Il codice sorgente è pubblicato con licenza MIT su {repo}: chiunque può leggere come funziona. Il nome e il logo di {name} non sono coperti da questa licenza.',
        ],
      },
      {
        heading: 'Modifiche e legge applicabile',
        body: [
          'Queste condizioni possono cambiare; la versione pubblicata qui si applica dalla sua data. Ultimo aggiornamento: {updated}. Sono regolate dalla legge francese. Per qualsiasi domanda, scrivi a {email}.',
        ],
      },
    ],
  },
  local: {
    privacy: {
      '0': [
        'I codici QR vengono creati interamente nel tuo browser. I link, i testi, le password del Wi-Fi, i contatti e i loghi che inserisci vengono elaborati sul tuo dispositivo e non ci vengono mai inviati. Anche i loghi vengono trasformati in immagine sul tuo dispositivo. Nulla viene caricato online, quindi non abbiamo nulla da conservare, guardare o eliminare.',
        'I codici sono statici: ciò che inserisci è nel codice stesso, non dietro un reindirizzamento. La scansione dei tuoi codici non passa mai da noi e non possiamo vedere chi li scansiona.',
        'Le funzioni che richiederebbero un server (codici modificabili dopo la stampa, statistiche di scansione) sono annunciate come in arrivo, e nel frattempo nulla viene inviato.',
        'L’estensione per browser di {name} funziona allo stesso modo. Quando fai clic sul suo pulsante, o sulla sua voce nel menu del tasto destro, legge l’indirizzo della scheda aperta, il link o il testo selezionato per disegnare il codice sul tuo dispositivo. Quando le chiedi di leggere i codici QR di una pagina, acquisisce un’immagine della parte visibile di quella pagina, la legge sul tuo dispositivo e la dimentica subito. Conserva solo l’ultimo stile scelto, non ha statistiche e non invia nulla. “Apri in {name}” mette il contenuto dopo il # dell’indirizzo, una parte che i browser non inviano mai. L’uso che fa di queste informazioni rispetta le norme del Chrome Web Store sui dati utente (User Data Policy), compresi i requisiti di uso limitato (Limited Use).',
      ],
      '1': [
        '{name} non ha un server che riceve ciò che inserisci. Come per ogni sito web, le pagine sono distribuite dal nostro host e dalla sua rete, che trattano dati tecnici come il tuo indirizzo IP solo per fornire le pagine e proteggerle dagli attacchi.',
      ],
      '5': [
        'Ai sensi del GDPR, Google Analytics si basa sul tuo consenso, che puoi revocare in qualsiasi momento con “Impostazioni dei cookie”; il conteggio delle visite e le segnalazioni di errori si basano sul nostro legittimo interesse a gestire un servizio affidabile. Ciò che inserisci nello strumento non viene mai trattato da noi.',
        'Poiché non teniamo account né profili personali, non abbiamo nulla che ti identifichi. Hai comunque il diritto di accedere ai tuoi dati, rettificarli o cancellarli e di opporti al loro trattamento: scrivi a {email}. Puoi anche presentare un reclamo all’autorità di protezione dei dati (in Italia, il Garante per la protezione dei dati personali; in Francia, la CNIL).',
      ],
    },
    terms: {
      '0': [
        '{name} crea codici QR nel tuo browser. È offerto gratuitamente, senza registrazione, pubblicità, filigrana né opzioni a pagamento, e senza limiti.',
        'I codici modificabili dopo la stampa e le statistiche di scansione arriveranno presto.',
      ],
      '1': [
        'Mantieni tutti i diritti su ciò che inserisci nello strumento e noi non ne rivendichiamo alcuno. È tua responsabilità avere il diritto di usarlo. I tuoi contenuti restano sul tuo dispositivo: non li riceviamo mai.',
      ],
    },
  },
};

export default it;
