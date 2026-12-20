import type { ReaderPage } from './types.ts';

export const it: ReaderPage = {
  title: 'Lettore di codici QR: il codice scadrà?',
  description:
    'Leggi un codice QR da una foto, uno screenshot o la fotocamera e scopri se smetterà di funzionare. Gratis, nulla viene caricato, funziona nel browser.',
  h1: 'Lettore di codici QR e verifica della scadenza',
  name: 'Lettore di codici QR',
  intro:
    'Leggi un codice QR da un’immagine o con la fotocamera, direttamente nel browser. Ti diciamo anche se il codice passa da un servizio QR a pagamento e potrebbe smettere di funzionare, e ti aiutiamo a sostituirlo con un codice che non scade mai.',
  how: {
    title: 'Come si legge un codice QR da un’immagine?',
    steps: [
      'Scegli una foto o uno screenshot del codice, trascinalo qui o incollalo. Su un telefono puoi anche usare la fotocamera.',
      'Leggi che cosa contiene il codice: un link, una rete Wi-Fi, un contatto, un testo…',
      'Controlla il risultato. Se il codice dipende da un servizio QR, crea un codice statico che punta direttamente all’indirizzo finale.',
    ],
  },
  expiry: {
    title: 'Perché alcuni codici QR smettono di funzionare?',
    paragraphs: [
      'Molti generatori creano per impostazione predefinita codici “dinamici”. Il codice stampato non contiene il tuo indirizzo: contiene un link breve sul dominio del generatore, che poi reindirizza alla tua pagina.',
      'Quel reindirizzamento funziona solo finché è attivo l’account che l’ha creato. Quando la prova gratuita finisce, l’abbonamento non viene rinnovato o il servizio chiude, il codice mostra un errore o una pubblicità al posto della tua pagina, anche se è già stampato sui tuoi menu o volantini.',
      'Un codice statico contiene l’indirizzo finale. Non c’è alcun server in mezzo, quindi nulla può scadere. Questo lettore riconosce i domini brevi di oltre 25 servizi di QR dinamici e di link brevi.',
    ],
  },
  faq: [
    {
      q: 'La mia immagine viene caricata online?',
      a: 'No. L’immagine viene letta dal browser sul tuo dispositivo e le riprese della fotocamera non lo lasciano mai. Nulla del codice viene inviato a noi o ad altri.',
    },
    {
      q: 'Come faccio a sapere dove porta davvero un codice dinamico?',
      a: 'Apri il suo link una volta: il browser segue il reindirizzamento e mostra l’indirizzo finale. Copia quell’indirizzo nel campo sotto il risultato per crearne un codice statico.',
    },
    {
      q: 'Un codice con il link al mio sito può scadere?',
      a: 'No. Un codice statico che punta direttamente al tuo sito funziona finché esiste il sito, senza account né abbonamenti.',
    },
    {
      q: 'Perché il lettore dice che non ha trovato nulla?',
      a: 'La foto può essere sfocata, troppo piccola o scattata da un angolo troppo inclinato. Prova con una foto più nitida, più vicina e con il codice intero, oppure usa la fotocamera.',
    },
  ],
  home: 'Generatore di codici QR',
  faqTitle: 'Domande frequenti',
};
