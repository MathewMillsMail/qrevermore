import type { BatchPage } from './types.ts';

export const it: BatchPage = {
  title: 'Codici QR in serie: da CSV a ZIP, gratis',
  description:
    'Crea centinaia di codici QR in una volta da un CSV o da un elenco di link. Stesso stile per tutti, PNG, SVG o PDF in uno ZIP. Gratis e sul tuo dispositivo.',
  h1: 'Generatore di codici QR in serie',
  name: 'Generatore in serie',
  intro:
    'Incolla un elenco di link o apri un file CSV: ottieni un codice QR per riga, tutti nello stesso stile, scaricati insieme in uno ZIP. I codici vengono creati nel tuo browser e non scadono mai.',
  how: {
    title: 'Come si creano tanti codici QR in una volta?',
    steps: [
      'Incolla i tuoi link, uno per riga, o apri un file CSV esportato da Excel, Google Fogli o Numbers.',
      'Scegli uno stile (uno dei nostri o uno salvato nel generatore), il formato dei file e, se vuoi, il testo sotto ogni codice.',
      'Scarica lo ZIP: ogni codice è un file con il nome della sua riga, pronto per la tipografia o per il tuo sito.',
    ],
  },
  csv: {
    title: 'Come deve essere fatto il file CSV?',
    paragraphs: [
      'Il file più semplice è un elenco di link, uno per riga. Aggiungi una seconda colonna per dare un nome a ogni file, per esempio “Tavolo 12” o il codice di un prodotto.',
      'Con una riga di intestazione, le colonne possono essere in qualsiasi ordine: “url” (o “link”, “content”, “text”) per il contenuto del codice, “name” per il nome del file e “caption” per una riga di testo stampata sotto il codice.',
      'Virgole, punti e virgola e tabulazioni funzionano tutti, e gli accenti vengono conservati. Una riga che non è un link valido diventa un codice di testo; si possono creare fino a 500 righe in una volta.',
      'Le colonne facoltative “utm_source”, “utm_medium” e “utm_campaign” aggiungono i tag di campagna a ogni link, così puoi distinguere i codici nelle tue statistiche.',
      'Per i prodotti, una colonna “gtin” crea codici GS1 Digital Link, con le colonne facoltative “lot”, “serial”, “expiry” (2027-03-31) e “domain”. Nel foglio di calcolo, imposta i GTIN come testo, altrimenti gli zeri iniziali potrebbero sparire.',
    ],
  },
  faq: [
    {
      q: 'Il mio elenco viene caricato online?',
      a: 'No. Il file viene letto e ogni codice viene disegnato dal browser sul tuo dispositivo. Nulla ci viene inviato: i link dei prodotti o gli elenchi di invitati restano privati.',
    },
    {
      q: 'Questi codici QR scadranno?',
      a: 'Mai. Sono codici statici: ognuno contiene il proprio link o testo, senza reindirizzamenti dai nostri server, quindi funzionano finché esiste l’indirizzo a cui puntano.',
    },
    {
      q: 'Posso usare il mio logo e i miei colori?',
      a: 'Sì. Crea il design una volta nel generatore con il tuo logo e i tuoi colori, salvalo in “I miei stili”, poi scegli quello stile qui: verrà applicato a tutti i codici.',
    },
    {
      q: 'Quale formato scegliere?',
      a: 'PNG per documenti, presentazioni e siti web; SVG o PDF per le tipografie e i programmi di grafica, perché restano nitidi a qualsiasi dimensione. JPEG o WebP quando un sito li richiede.',
    },
  ],
  home: 'Generatore di codici QR',
  faqTitle: 'Domande frequenti',
};
