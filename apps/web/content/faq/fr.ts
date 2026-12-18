import type { FaqContent } from './types.ts';

export const fr: FaqContent = {
  ui: {
    title: 'FAQ QR code : réponses courtes',
    description:
      'Un QR code expire-t-il ? Quelle taille imprimer ? Comment compter les scans gratuitement ? Réponses courtes pour créer, imprimer et vérifier un QR code.',
    h1: 'Questions sur les QR codes',
    intro: 'La réponse courte d’abord, puis un lien quand il y a plus à dire.',
  },
  groups: {
    basics: {
      title: 'Les bases',
      items: {
        'what-is-it': [
          'C’est quoi, un QR code ?',
          'Un code-barres carré que l’appareil photo du téléphone sait lire. Il contient un court texte : le plus souvent une adresse web, mais aussi un accès Wi-Fi, une fiche contact ou un paiement. Le téléphone reconnaît le type de contenu et propose la bonne action.',
        ],
        expire: [
          'Un QR code expire-t-il ?',
          'Le motif, jamais. Ce qui peut s’arrêter, c’est un service intermédiaire : un code « dynamique » passe par le serveur d’une entreprise et s’arrête à la fin de l’essai ou de l’abonnement. Un code statique n’a pas d’intermédiaire.',
        ],
        free: [
          'Puis-je utiliser un QR code gratuit pour mon entreprise ?',
          'Oui. La norme est libre d’utilisation, et les codes créés ici peuvent aller sur des produits, des menus ou des publicités sans rien payer ni citer personne. « QR Code » est une marque déposée de Denso Wave, l’entreprise qui l’a inventé.',
        ],
        'app-to-scan': [
          'Faut-il une application pour scanner un QR code ?',
          'Pas sur un téléphone récent : ouvrez l’appareil photo, visez le code et touchez le message qui s’affiche. Sur un téléphone plus ancien, Google Lens ou un lecteur de QR codes fait la même chose.',
        ],
        offline: [
          'Un QR code marche-t-il sans internet ?',
          'La lecture, oui : le contenu est dans le motif. Un texte, un accès Wi-Fi ou une fiche contact s’utilisent entièrement hors ligne. Un lien se lit aussi, mais la page qu’il ouvre demande une connexion.',
        ],
      },
    },
    creating: {
      title: 'Créer un code',
      items: {
        link: [
          'Comment créer un QR code pour un lien ?',
          'Collez l’adresse dans le générateur et téléchargez l’image : le code apparaît pendant la saisie. Gardez une adresse courte : le code est plus simple et se scanne de plus loin.',
        ],
        'wifi-code': [
          'Comment créer un QR code pour mon Wi-Fi ?',
          'Saisissez le nom du réseau et le mot de passe à l’identique, majuscules comprises, et choisissez la sécurité indiquée sur votre box (presque toujours WPA). Vos invités scannent et se connectent sans rien taper.',
        ],
        pdf: [
          'Un QR code peut-il ouvrir un PDF ?',
          'Oui, grâce à un lien. Un PDF est bien trop lourd pour tenir dans le motif : mettez le fichier en ligne, sur votre site ou un espace de stockage, et créez un code pour son adresse.',
        ],
        'change-after-print': [
          'Puis-je changer la destination d’un code imprimé ?',
          'Pas le code, mais la page derrière, oui. Faites pointer le code vers une page de votre propre site, puis modifiez ou redirigez cette page quand vous voulez.',
        ],
        'many-codes': [
          'Comment créer beaucoup de QR codes d’un coup ?',
          'Collez une liste ou ouvrez un fichier CSV dans le générateur en masse : il crée jusqu’à 500 codes dans un même style et vous donne un ZIP. Chaque ligne peut avoir son nom de fichier et son texte.',
        ],
        'count-scans': [
          'Peut-on compter les scans sans payer ?',
          'Oui, si le code ouvre votre propre site. Ajoutez des balises UTM au lien : vos statistiques habituelles montreront les visites venues du code.',
        ],
      },
    },
    design: {
      title: 'Design',
      items: {
        logo: [
          'Puis-je mettre un logo au milieu ?',
          'Oui. Un QR code contient des données de secours et se lit même si une petite partie est cachée. Gardez le logo sous un tiers de la largeur et ne touchez pas aux trois carrés des coins.',
        ],
        colors: [
          'Un QR code peut-il être en couleur ?',
          'Oui, tant que les points restent bien plus foncés que le fond. Bleu marine, vert foncé ou bordeaux sur blanc passent sans souci. Des points jaunes ou pastel, non.',
        ],
        round: [
          'Un QR code peut-il être rond ?',
          'Le code reste carré, mais il peut se placer dans un disque entouré de points décoratifs. Dans le générateur, ouvrez Personnaliser, puis Cadre, et choisissez la forme ronde. Prévoyez plus de place : le code est plus petit dans le disque.',
        ],
        'file-format': [
          'Quel fichier envoyer à un imprimeur ?',
          'Un fichier vectoriel : PDF ou SVG, ou EPS si l’imprimeur le demande. Il s’agrandit jusqu’à la banderole sans devenir flou. Gardez le PNG pour les écrans et les documents de bureau.',
        ],
        'call-to-action': [
          'Faut-il écrire quelque chose à côté du code ?',
          'Oui. Dites ce qu’on y trouve : « Voir le menu », « Se connecter au Wi-Fi ». Un code seul ne donne aucune raison de le scanner, et quelques mots rassurent.',
        ],
      },
    },
    printing: {
      title: 'Impression',
      items: {
        size: [
          'Quelle est la taille minimale d’un code imprimé ?',
          'Environ 2 cm pour un objet tenu en main. Pour le reste, divisez la distance par dix : un code lu à 2 m doit faire 20 cm de large.',
        ],
        margin: [
          'Pourquoi faut-il une marge blanche autour du code ?',
          'L’appareil photo s’en sert pour trouver où commence le code. La norme demande une marge vide de quatre points de chaque côté. Un texte ou une image collés au code sont une cause fréquente d’échec.',
        ],
        stickers: [
          'Comment imprimer des autocollants avec un QR code ?',
          'Créez le code, ouvrez « Kit à imprimer » et choisissez la planche d’autocollants : ronds ou carrés, de 3 à 5 cm, avec lignes de coupe. Imprimez le PDF à 100 % sur papier adhésif, sans « ajuster à la page ».',
        ],
        'test-before-print': [
          'Comment tester un code avant d’imprimer ?',
          'Imprimez un exemplaire à la taille finale, posez-le à sa place et scannez-le avec deux téléphones différents, dans la vraie lumière. Vérifiez que la bonne page s’ouvre, puis imprimez le reste.',
        ],
        'nfc-tag': [
          'Vaut-il mieux un QR code ou un tag NFC ?',
          'Un QR code ne coûte rien et marche sur tous les téléphones, même à distance. Un tag NFC est plus rapide, mais il faut l’acheter et le toucher. Sur une table ou un comptoir, les deux se complètent bien.',
        ],
      },
    },
    safety: {
      title: 'Sécurité et vie privée',
      items: {
        dangerous: [
          'Un QR code peut-il être dangereux ?',
          'Scanner ne fait qu’afficher un contenu : le risque vient de la suite. Des escrocs collent leurs codes par-dessus les vrais, sur des parcmètres ou dans de faux courriers, pour mener à une page qui demande un numéro de carte ou un mot de passe.',
        ],
        'check-a-code': [
          'Comment vérifier un code avant de l’ouvrir ?',
          'Lisez l’adresse affichée par le téléphone avant de toucher. En cas de doute, prenez une photo et ouvrez-la dans notre lecteur : il montre tout le contenu et signale les indices habituels d’arnaque.',
        ],
        'wifi-password': [
          'Peut-on lire mon mot de passe dans un code Wi-Fi ?',
          'Oui. Toute personne qui le scanne peut voir le mot de passe, comme s’il était écrit au mur. Utilisez un réseau invité, et changez le mot de passe si une photo du code circule.',
        ],
        'my-data': [
          'Que sait ce site de mes codes ?',
          'Rien de leur contenu. Les codes sont dessinés par votre navigateur : vous pouvez couper la connexion et continuer à en créer. Les statistiques de visite ne sont recueillies que si vous les acceptez.',
        ],
        'who-sees-scans': [
          'Le créateur d’un code voit-il qui l’a scanné ?',
          'Avec un code statique, seul le site ouvert voit une visite, comme n’importe quelle autre. Avec un code dynamique, le service intermédiaire enregistre aussi l’heure, le lieu approximatif et le type de téléphone.',
        ],
      },
    },
    payments: {
      title: 'Paiements et produits',
      items: {
        'bank-transfer': [
          'Puis-je être payé avec un QR code ?',
          'Oui, sans société de paiement. Un code SEPA remplit un virement en euros dans l’application bancaire du payeur, avec votre IBAN, le montant et la référence. Le payeur vérifie et confirme.',
        ],
        'swiss-bill': [
          'Comment ajouter une QR-facture suisse à une facture ?',
          'Indiquez votre IBAN, votre adresse et le montant, puis téléchargez la section paiement en PDF et placez-la en bas d’une facture A4. Seules les adresses structurées sont acceptées désormais.',
        ],
        'pix-upi': [
          'Pix et UPI utilisent-ils aussi des QR codes ?',
          'Oui. Au Brésil, un code Pix statique contient votre clé ; en Inde, un code UPI contient votre identifiant UPI. Les deux peuvent fixer un montant ou laisser le payeur le saisir.',
        ],
        barcode: [
          'Les QR codes vont-ils remplacer les codes-barres des produits ?',
          'Ils s’y ajoutent d’abord. Partout dans le monde, les magasins préparent leurs caisses à lire les codes 2D d’ici fin 2027. Tant que tous vos points de vente n’y sont pas, gardez aussi le code-barres classique sur l’emballage.',
        ],
      },
    },
  },
};
