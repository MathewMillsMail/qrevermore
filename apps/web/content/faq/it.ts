import type { FaqContent } from './types.ts';

export const it: FaqContent = {
  ui: {
    title: 'FAQ sui codici QR: risposte brevi',
    description:
      'I codici QR scadono? A che dimensione stamparli? Si possono contare le scansioni gratis? Risposte brevi su come creare, stampare e controllare i codici QR.',
    h1: 'Domande sui codici QR',
    intro: 'Prima la risposta breve, poi un link quando c’è altro da dire.',
  },
  groups: {
    basics: {
      title: 'Le basi',
      items: {
        'what-is-it': [
          'Che cos’è un codice QR?',
          'Un codice a barre quadrato che la fotocamera del telefono può leggere. Contiene un breve testo: quasi sempre un indirizzo web, ma anche i dati di un Wi-Fi, un contatto o un pagamento. Il telefono riconosce il tipo di contenuto e propone l’azione giusta.',
        ],
        expire: [
          'Un codice QR può scadere?',
          'Il disegno in sé non scade mai. Può fermarsi un servizio intermedio: un codice “dinamico” fa passare le persone dal server di un’azienda e si ferma quando finisce la prova o l’abbonamento. Un codice statico non ha intermediari.',
        ],
        free: [
          'Posso usare un codice QR gratuito per la mia attività?',
          'Sì. Lo standard dei codici QR è libero, e i codici creati qui possono andare su prodotti, menu e pubblicità senza pagare né citare nessuno. “QR Code” è un marchio registrato di Denso Wave, l’azienda che l’ha inventato.',
        ],
        'app-to-scan': [
          'Serve un’app per scansionare un codice QR?',
          'Non su un telefono recente: apri la fotocamera, inquadra il codice e tocca il messaggio che appare. Su un telefono più vecchio, Google Lens o un lettore QR fanno la stessa cosa.',
        ],
        offline: [
          'Un codice QR funziona senza internet?',
          'La lettura sì: il contenuto è nel disegno. Testi, dati del Wi-Fi e contatti sono utilizzabili del tutto offline. Anche un link viene letto, ma la pagina a cui porta richiede una connessione.',
        ],
      },
    },
    creating: {
      title: 'Creare un codice',
      items: {
        link: [
          'Come si crea un codice QR per un link?',
          'Incolla l’indirizzo nel generatore e scarica l’immagine: il codice appare mentre scrivi. Usa un indirizzo corto, perché un link più breve dà un codice più semplice, che si scansiona da più lontano.',
        ],
        'wifi-code': [
          'Come si crea un codice QR per il proprio Wi-Fi?',
          'Scrivi il nome della rete e la password esattamente come sono, maiuscole comprese, e scegli la sicurezza indicata sul router (quasi sempre WPA). Gli ospiti scansionano il codice e si connettono senza scrivere nulla.',
        ],
        pdf: [
          'Un codice QR può aprire un PDF?',
          'Sì, tramite un link. Un PDF è troppo grande per stare nel disegno: metti il file online, sul tuo sito o su un cloud, e crea un codice per il suo indirizzo.',
        ],
        'change-after-print': [
          'Posso cambiare la destinazione di un codice già stampato?',
          'Non il codice, ma puoi cambiare la pagina a cui porta. Fai puntare il codice a una pagina del tuo sito, e modifica o reindirizza quella pagina quando vuoi.',
        ],
        'many-codes': [
          'Come si creano molti codici QR in una volta?',
          'Incolla un elenco o apri un file CSV nel generatore in serie: crea fino a 500 codici nello stesso stile e ti dà uno ZIP. Ogni riga può avere il proprio nome di file e la propria didascalia.',
        ],
        'count-scans': [
          'Posso contare le scansioni senza pagare?',
          'Sì, se il codice apre il tuo sito. Aggiungi i tag UTM al link e le tue statistiche abituali mostreranno le visite arrivate dal codice.',
        ],
      },
    },
    design: {
      title: 'Design',
      items: {
        logo: [
          'Posso mettere un logo al centro?',
          'Sì. Un codice QR contiene dati di riserva, quindi si legge anche se una piccola parte è coperta. Tieni il logo sotto un terzo della larghezza e non toccare i tre quadrati negli angoli.',
        ],
        colors: [
          'Un codice QR può essere a colori?',
          'Sì, purché i punti restino molto più scuri dello sfondo. Blu scuro, verde scuro o bordeaux su bianco vanno bene. I punti gialli o pastello no.',
        ],
        round: [
          'Un codice QR può essere rotondo?',
          'Il codice in sé resta quadrato, ma può stare in un disco con punti decorativi intorno. Nel generatore, apri Personalizza, poi Cornice, e scegli la forma rotonda. Prevedi più spazio, perché nel disco il codice è più piccolo.',
        ],
        'file-format': [
          'Quale file devo inviare alla tipografia?',
          'Un file vettoriale: PDF o SVG, oppure EPS se la tipografia lo chiede. I file vettoriali si possono ingrandire fino a uno striscione senza sgranare. Usa il PNG per gli schermi e i documenti.',
        ],
        'call-to-action': [
          'Devo scrivere qualcosa accanto al codice?',
          'Sì. Di’ che cosa si ottiene: “Guarda il menu”, “Connettiti al Wi-Fi”. Un codice da solo non dà motivi per scansionarlo, e due parole aiutano anche a fidarsi.',
        ],
      },
    },
    printing: {
      title: 'Stampa',
      items: {
        size: [
          'Qual è la dimensione minima di un codice stampato?',
          'Circa 2 cm per qualcosa che si tiene in mano. Per tutto ciò che è più lontano, dividi la distanza per dieci: un codice letto da 2 m deve essere largo 20 cm.',
        ],
        margin: [
          'Perché un codice QR ha bisogno di un bordo bianco?',
          'Serve alla fotocamera per capire dove inizia il codice. Lo standard chiede un margine vuoto largo quattro punti su ogni lato. Un testo o un’immagine a contatto con il codice è una causa frequente di scansioni fallite.',
        ],
        stickers: [
          'Come si stampano gli adesivi con un codice QR?',
          'Crea il codice, apri “Kit di stampa” e scegli il foglio di adesivi: rotondi o quadrati, da 3 a 5 cm, con le linee di taglio. Stampa il PDF al 100 % su carta adesiva, senza “adatta alla pagina”.',
        ],
        'test-before-print': [
          'Come si prova un codice prima di stamparlo?',
          'Stampane una copia a dimensione reale, mettila al suo posto e scansionala con due telefoni diversi, con la luce vera. Controlla che si apra la pagina giusta, poi stampa il resto.',
        ],
        'nfc-tag': [
          'Meglio un codice QR o un tag NFC?',
          'Un codice QR non costa nulla e funziona su ogni telefono, anche a distanza. Un tag NFC è più rapido, ma va comprato e toccato. Su un tavolo o un bancone, i due funzionano bene insieme.',
        ],
      },
    },
    safety: {
      title: 'Sicurezza e privacy',
      items: {
        dangerous: [
          'Un codice QR può essere pericoloso?',
          'La scansione mostra solo il contenuto: il rischio è in ciò che fai dopo. I truffatori incollano codici sopra quelli veri sui parchimetri o in lettere false, per portarti su una pagina che chiede il numero della carta o una password.',
        ],
        'check-a-code': [
          'Come controllo un codice prima di aprirlo?',
          'Leggi l’indirizzo mostrato dal telefono prima di toccarlo. Se hai dubbi, scatta una foto e aprila nel nostro lettore: mostra il contenuto completo e indica i segnali tipici di una truffa.',
        ],
        'wifi-password': [
          'Qualcuno può leggere la mia password da un codice Wi-Fi?',
          'Sì. Chiunque lo scansioni può vedere la password, come se fosse scritta sul muro. Usa una rete per gli ospiti e cambia la password se circola una foto del codice.',
        ],
        'my-data': [
          'Che cosa sa questo sito dei miei codici?',
          'Nulla del loro contenuto. I codici sono disegnati dal tuo browser: puoi staccare la connessione e continuare a crearli. Le statistiche di visita sono raccolte solo se le accetti.',
        ],
        'who-sees-scans': [
          'Chi ha creato un codice può vedere chi l’ha scansionato?',
          'Con un codice statico, solo il sito che si apre vede una visita, come tutte le altre. Con un codice dinamico, il servizio intermedio registra anche l’ora, la posizione approssimativa e il tipo di telefono.',
        ],
      },
    },
    payments: {
      title: 'Pagamenti e prodotti',
      items: {
        'bank-transfer': [
          'Posso farmi pagare con un codice QR?',
          'Sì, senza una società di pagamento. Un codice SEPA compila un bonifico in euro nell’app bancaria di chi paga, con il tuo IBAN, l’importo e la causale. Chi paga controlla e conferma.',
        ],
        'swiss-bill': [
          'Come si aggiunge una QR-fattura svizzera a una fattura?',
          'Inserisci il tuo IBAN, il tuo indirizzo e l’importo, poi scarica la sezione pagamento in PDF e mettila in fondo a una fattura A4. Ora sono accettati solo gli indirizzi strutturati.',
        ],
        'pix-upi': [
          'Anche Pix e UPI usano codici QR?',
          'Sì. In Brasile, un codice Pix statico contiene la tua chiave; in India, un codice UPI contiene il tuo ID UPI. Entrambi possono avere un importo fisso o lasciarlo scrivere a chi paga.',
        ],
        barcode: [
          'I codici QR sostituiranno i codici a barre sui prodotti?',
          'Per ora si affiancano. I negozi di tutto il mondo preparano le casse a leggere i codici 2D entro la fine del 2027. Finché non possono farlo tutti i tuoi rivenditori, tieni anche il codice a barre classico sulla confezione.',
        ],
      },
    },
  },
};
