import type { GuidesContent } from './types.ts';

export const fr: GuidesContent = {
  ui: {
    title: 'Guides des QR codes',
    description:
      'Des guides courts et pratiques : à quelle taille imprimer un QR code, quelles couleurs se scannent, statique ou dynamique, partager son Wi-Fi.',
    intro: 'Des réponses courtes aux questions qu’on se pose avant d’imprimer un QR code.',
  },
  guides: {
    'print-size': {
      title: 'À quelle taille imprimer un QR code ?',
      description:
        'La règle du 10 pour 1 : un QR code doit mesurer au moins un dixième de la distance de scan. Tailles pour cartes, menus, affiches et panneaux.',
      h1: 'À quelle taille imprimer un QR code ?',
      intro:
        'Le code doit mesurer au moins un dixième de la distance à laquelle on le scanne : 2 cm pour une carte de visite tenue en main, 10 cm pour une affiche lue à 1 m, 30 cm pour un panneau à 3 m.',
      sections: [
        {
          title: 'C’est quoi la règle du 10 pour 1 ?',
          paragraphs: [
            'L’appareil photo d’un téléphone lit un QR code sans peine quand sa largeur vaut environ un dixième de la distance entre le téléphone et le code. Deux fois plus loin, il faut deux fois plus grand.',
          ],
          list: [
            'Carte de visite ou étiquette, scannée en main (20 cm) : 2 cm.',
            'Chevalet de table ou menu (30 à 50 cm) : 3 à 5 cm.',
            'Flyer ou affiche à bout de bras (1 m) : 10 cm.',
            'Vitrine ou panneau (3 m) : 30 cm.',
          ],
        },
        {
          title: 'Le contenu change-t-il la taille nécessaire ?',
          paragraphs: [
            'Oui. Plus le code contient d’informations, plus il a de points, et plus chaque point est petit à taille égale. Un lien court donne un code simple, une fiche contact complète un code dense. Pour un code dense, ajoutez 30 à 50 % aux tailles ci-dessus.',
          ],
        },
        {
          title: 'Quelle marge blanche faut-il autour ?',
          paragraphs: [
            'Gardez une marge vide d’au moins quatre points autour du code, dans une couleur claire. Sans elle, l’appareil photo trouve mal les bords. QRevermore l’ajoute par défaut : ne la rognez pas dans votre maquette.',
          ],
        },
        {
          title: 'PNG ou SVG pour l’impression ?',
          paragraphs: [
            'Le SVG reste net à toutes les tailles, c’est ce que préfèrent les imprimeurs. Si vous utilisez le PNG, téléchargez-le en 2048 ou 4096 pixels pour les grands formats, et n’agrandissez jamais une petite image.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Créer un QR code' },
    },
    colors: {
      title: 'Couleurs de QR code : ce qui se scanne',
      description:
        'Quelles couleurs pour un QR code : points foncés sur fond clair, assez de contraste, attention au logo. Comment personnaliser sans le casser.',
      h1: 'Quelles couleurs pour un QR code ?',
      intro:
        'Toutes les couleurs marchent tant que les points sont nettement plus foncés que le fond. Visez un contraste d’au moins 4,5 pour 1, gardez un fond clair, et testez le code avant d’imprimer.',
      sections: [
        {
          title: 'Pourquoi les points doivent-ils être plus foncés que le fond ?',
          paragraphs: [
            'Les lecteurs cherchent des modules foncés sur un fond clair. Beaucoup de téléphones lisent aussi les codes inversés (points clairs sur fond foncé), mais pas certains lecteurs ou applis plus anciens : c’est un pari risqué pour l’impression.',
          ],
        },
        {
          title: 'Quel contraste suffit ?',
          paragraphs: [
            'Un rapport de contraste de 4,5:1 ou plus est sûr. Bleu marine, vert foncé, bordeaux ou violet profond sur blanc passent ; des points jaunes, gris clair ou pastel, non. QRevermore affiche le rapport et vous prévient sous le seuil sûr.',
          ],
          list: [
            'Bien : #111827 sur blanc (17:1), #064e3b sur blanc (10:1).',
            'Risqué : #9ca3af sur blanc (2,5:1), des couleurs pastel sur fond crème.',
          ],
        },
        {
          title: 'Puis-je ajouter mon logo ?',
          paragraphs: [
            'Oui, jusqu’à environ 30 % de la largeur du code. Le logo masque des points : utilisez la correction d’erreur maximale (H), que QRevermore active automatiquement dès que vous ajoutez un logo. Une plaque blanche derrière le logo aide la lecture.',
          ],
        },
        {
          title: 'Qu’est-ce qui casse encore un code personnalisé ?',
          paragraphs: [
            'Une image de fond chargée, un dégradé qui devient trop clair d’un côté, et des coins (les trois grands carrés) de couleur pâle. Vérifiez que le code se scanne après chaque changement : QRevermore le relit sur votre appareil et propose une correction si besoin.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Personnaliser un QR code' },
    },
    'static-vs-dynamic': {
      title: 'QR code statique ou dynamique : que choisir ?',
      description:
        'Un QR code statique contient l’information et n’expire jamais. Un dynamique passe par un service et peut s’arrêter. Quand choisir l’un ou l’autre.',
      h1: 'QR code statique ou dynamique : quelle différence ?',
      intro:
        'Un QR code statique contient l’information elle-même et marche pour toujours. Un QR code dynamique contient un lien court vers un service qui redirige : vous pouvez changer la destination, mais le code ne marche que tant que le service existe.',
      sections: [
        {
          title: 'C’est quoi un QR code statique ?',
          paragraphs: [
            'Le lien, le texte ou les infos Wi-Fi sont écrits dans le motif. Aucun serveur n’intervient au scan : rien ne peut expirer, être suspendu ou suivre le scan. Pour changer le contenu, on crée un nouveau code.',
          ],
        },
        {
          title: 'C’est quoi un QR code dynamique ?',
          paragraphs: [
            'Le code pointe vers une adresse courte appartenant à un service de QR codes, qui renvoie vers votre vrai lien. Vous pouvez modifier la destination après l’impression et compter les scans. Mais si l’abonnement s’arrête ou si le service ferme, tous les codes imprimés cessent de marcher.',
          ],
        },
        {
          title: 'Pourquoi certains QR codes « gratuits » cessent-ils de marcher ?',
          paragraphs: [
            'Beaucoup de générateurs créent des codes dynamiques par défaut, gratuits pendant un essai. À la fin de l’essai, la redirection est coupée ou affiche une publicité jusqu’au paiement. Restaurants et commerces le découvrent souvent après avoir imprimé des centaines d’exemplaires.',
          ],
        },
        {
          title: 'Lequel choisir ?',
          paragraphs: [
            'Choisissez le statique quand le contenu ne change pas : Wi-Fi, carte de visite, page de menu que vous gérez, adresse. Choisissez le dynamique seulement si vous devez vraiment changer la destination ou compter les scans, chez un service qui ne prend jamais vos codes imprimés en otage.',
          ],
          list: [
            'Astuce : pour garder la souplesse d’un code dynamique avec un code statique, pointez vers une page de votre propre site et modifiez cette page.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Créer un QR code statique' },
    },
    'wifi-security': {
      title: 'QR code Wi-Fi : est-ce sûr ? Bien le partager',
      description:
        'Un QR code Wi-Fi contient votre mot de passe en clair. Qui peut le lire, pourquoi un réseau invité est plus sûr, et que faire en changeant de mot de passe.',
      h1: 'Est-ce sûr de partager son Wi-Fi avec un QR code ?',
      intro:
        'Un QR code Wi-Fi est aussi sûr qu’un mot de passe écrit sur une carte : toute personne qui le scanne ou le photographie peut se connecter. Partagez un réseau invité, placez le code là où seuls vos invités le voient, et réimprimez-le quand le mot de passe change.',
      sections: [
        {
          title: 'Que contient un QR code Wi-Fi ?',
          paragraphs: [
            'Le nom du réseau, le type de sécurité et le mot de passe, en clair. N’importe quel lecteur de QR code les affiche : traitez le code comme le mot de passe lui-même.',
          ],
        },
        {
          title: 'Comment partager son Wi-Fi en sécurité ?',
          paragraphs: ['Quelques habitudes gardent votre réseau principal privé :'],
          list: [
            'Créez un réseau invité sur votre box et ne partagez que celui-là.',
            'Utilisez la sécurité WPA2 ou WPA3 avec un mot de passe long.',
            'Affichez le code à l’intérieur, pas en vitrine ni en ligne.',
            'Changez de temps en temps le mot de passe invité, et imprimez un nouveau code.',
          ],
        },
        {
          title: 'Un réseau masqué est-il plus sûr ?',
          paragraphs: [
            'Pas vraiment. Un réseau masqué émet assez pour être trouvé par qui le cherche. Le code peut quand même s’y connecter : QRevermore a une option « Réseau masqué » pour ça.',
          ],
        },
        {
          title: 'QRevermore voit-il mon mot de passe Wi-Fi ?',
          paragraphs: [
            'Non. Le code est créé dans votre navigateur et rien n’est envoyé à un serveur. Le lien de design que vous pouvez copier laisse aussi le mot de passe de côté : partager un lien ne partage jamais votre Wi-Fi.',
          ],
        },
      ],
      cta: { type: 'wifi', label: 'Créer un QR code Wi-Fi' },
    },
    'qr-code-not-working': {
      title: 'Pourquoi mon QR code ne marche plus ?',
      description:
        'Un QR code qui ne marche plus était souvent dynamique : son service a coupé la redirection. Vérifiez le vôtre et remplacez-le par un code permanent.',
      h1: 'Pourquoi mon QR code ne fonctionne plus ?',
      intro:
        'Le plus souvent, le code était dynamique : il passait par un service de QR code qui redirigeait vers votre page, et la redirection s’est arrêtée à la fin de l’essai ou de l’abonnement. Un code statique contient votre lien lui-même : personne ne peut le couper.',
      sections: [
        {
          title: 'Mon code était-il dynamique ?',
          paragraphs: [
            'Scannez-le, ou ouvrez une photo dans un lecteur de QR code, et regardez l’adresse avant de l’ouvrir. Si elle commence par le domaine d’un service de QR code ou d’un raccourcisseur plutôt que par votre site, chaque scan dépend de ce service.',
          ],
          list: [
            'Un code dynamique affiche une adresse courte sur le domaine de quelqu’un d’autre.',
            'Un code statique affiche votre propre adresse, ou directement le réseau Wi-Fi, le contact ou le texte.',
          ],
        },
        {
          title: 'Qu’est-ce qui peut encore empêcher un code de marcher ?',
          paragraphs: [
            'Quand l’adresse est la bonne, le problème vient de la page ou de l’impression.',
          ],
          list: [
            'La page a été déplacée ou supprimée : le code ouvre toujours l’ancienne adresse.',
            'Le code est trop petit pour la distance de scan.',
            'Trop peu de contraste, une marge rognée ou un logo qui cache trop.',
          ],
        },
        {
          title: 'Comment réparer sans tout réimprimer ?',
          paragraphs: [
            'Si vous contrôlez encore l’adresse du code, redirigez-la vers la bonne page. Si le code passe par un service que vous ne payez plus, il ne peut pas être modifié : créez un code statique avec l’adresse finale et remplacez les impressions, en commençant par les plus scannées.',
          ],
        },
        {
          title: 'Comment s’assurer que le nouveau code dure ?',
          paragraphs: [
            'Faites-le statique, vers une adresse qui vous appartient, et testez-le avant d’imprimer : QRevermore relit chaque code sur votre appareil et peut simuler un scan de loin, flou ou abîmé.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'Créer un code statique de remplacement',
      },
    },
    'restaurant-menu-qr-code': {
      title: 'Créer un QR code pour un menu de restaurant',
      description:
        'Mettez votre menu en ligne, créez un QR code gratuit qui n’expire jamais, imprimez-le sur un chevalet de table et testez-le. Tailles et conseils.',
      h1: 'Comment créer un QR code pour le menu de mon restaurant ?',
      intro:
        'Mettez votre menu en ligne (une page de votre site ou un PDF que vous hébergez), créez un QR code statique avec son adresse, imprimez-le sur un chevalet d’au moins 3 cm de large, et scannez-le une fois depuis une chaise avant d’imprimer le reste.',
      sections: [
        {
          title: 'Où mettre le menu ?',
          paragraphs: [
            'Sur une adresse que vous contrôlez : une page de votre site, ou un PDF dans votre propre stockage avec un lien stable. Vous pouvez alors changer le menu sans toucher au code, qui fonctionne tant que l’adresse existe.',
          ],
        },
        {
          title: 'À quoi doit ressembler le code ?',
          paragraphs: [
            'Des points foncés sur fond clair, vos couleurs sur le cadre et un appel à l’action comme « Scannez pour le menu ». Le modèle Restaurant de QRevermore règle tout cela en un clic, et le texte sous le code affiche l’adresse pour qui ne peut pas scanner.',
          ],
        },
        {
          title: 'À quelle taille l’imprimer ?',
          paragraphs: [
            'Une table se scanne de 30 à 50 cm : le code doit faire 3 à 5 cm. Un chevalet plié en deux le montre des deux côtés de la table ; un autocollant de vitrine lu depuis la rue demande 15 cm ou plus.',
          ],
          list: [
            'Chevalet ou carte de menu : 3 à 5 cm.',
            'Comptoir ou affiche murale : 10 cm.',
            'Vitrine : 15 à 30 cm.',
          ],
        },
        {
          title: 'Que vérifier avant d’imprimer ?',
          paragraphs: [
            'Scannez une impression test avec deux téléphones différents, sous la lumière du restaurant. La salle sombre est le piège classique : gardez un fort contraste et évitez les plastifications brillantes, qui font des reflets.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'Créer un QR code pour le menu',
      },
    },
    'qr-code-with-logo': {
      title: 'Créer un QR code avec un logo',
      description:
        'Ajoutez un logo à un QR code sans le casser : moins de 30 % de la largeur, correction d’erreurs élevée, un fond clair et un test. Gratuit et privé.',
      h1: 'Comment ajouter un logo à un QR code ?',
      intro:
        'Gardez le logo sous environ 30 % de la largeur du code, montez la correction d’erreurs au niveau H, placez un fond clair derrière et vérifiez que le code se scanne encore. QRevermore règle la correction et fait la vérification pour vous.',
      sections: [
        {
          title: 'Pourquoi un QR code peut-il perdre des points et se scanner ?',
          paragraphs: [
            'Les QR codes contiennent des données redondantes : la correction d’erreurs. Au niveau H, jusqu’à environ 30 % du code peut manquer, le lecteur reconstitue le contenu. Le logo consomme une partie de cette marge, d’où l’intérêt de le garder petit.',
          ],
        },
        {
          title: 'Où placer le logo ?',
          paragraphs: [
            'Au centre. Ne couvrez jamais les trois grands carrés des coins, qui servent au lecteur à trouver le code, et laissez vide la marge autour.',
          ],
        },
        {
          title: 'Quel fichier de logo utiliser ?',
          paragraphs: [
            'Une version carrée, simple et lisible en petit : un symbole ou des initiales plutôt que le nom complet. Un SVG ou un PNG à fond transparent donne le rendu le plus net à l’impression.',
          ],
        },
        {
          title: 'Comment savoir s’il se scanne encore ?',
          paragraphs: [
            'Testez avant d’imprimer. QRevermore relit le code sur votre appareil après chaque changement, et son test de robustesse simule un scan de loin, flou, sous faible lumière ou abîmé. S’il peine, réduisez le logo ou raccourcissez le contenu.',
          ],
        },
      ],
      cta: {
        type: 'url',
        label: 'Ajouter un logo à un QR code',
      },
    },
    'do-qr-codes-expire': {
      title: 'Un QR code expire-t-il ? Vérifiez le vôtre',
      description:
        'Un QR code statique n’expire jamais. Un code d’essai ou dynamique peut s’arrêter avec l’abonnement. Comment les distinguer avant d’imprimer.',
      h1: 'Les QR codes expirent-ils ?',
      intro:
        'Un QR code n’a pas de date d’expiration : c’est un simple motif qui contient du texte. Ce qui peut s’arrêter, c’est le service derrière certains codes. Si le vôtre passe par le lien court d’une entreprise, il ne marche que tant que le compte est actif.',
      sections: [
        {
          title: 'Quels codes peuvent s’arrêter ?',
          paragraphs: [
            'Les codes dynamiques, proposés par défaut par beaucoup de générateurs « gratuits ». Le motif contient une adresse courte qui appartient au service, et qui renvoie ensuite vers votre page. À la fin de l’essai, le service peut couper cette adresse ou afficher sa propre page.',
            'Un code statique contient directement votre adresse. Il n’y a rien entre les deux, donc rien à couper.',
          ],
        },
        {
          title: 'Comment vérifier un code que j’ai déjà ?',
          paragraphs: [
            'Scannez-le et lisez l’adresse avant de l’ouvrir. Si c’est votre propre site, le code est statique. Si vous ne reconnaissez pas l’adresse, il passe par un service.',
            'Notre lecteur le fait pour vous : donnez-lui une photo ou une capture d’écran, il nomme le service s’il le connaît.',
          ],
          href: '/qr-code-reader',
        },
        {
          title: 'Qu’est-ce qui peut encore bloquer un code statique ?',
          paragraphs: ['Le code dure aussi longtemps que ce vers quoi il pointe.'],
          list: [
            'La page a été déplacée ou supprimée : gardez l’adresse, ou redirigez l’ancienne.',
            'Le nom de domaine n’a pas été renouvelé.',
            'Le mot de passe Wi-Fi ou le numéro de téléphone a changé.',
            'L’impression est effacée, rayée ou cachée.',
          ],
        },
        {
          title: 'Et si mon code imprimé ne marche déjà plus ?',
          paragraphs: [
            'Si le compte existe encore, connectez-vous et notez l’adresse vers laquelle le code renvoyait. Créez ensuite un code statique pour cette même adresse et remplacez les exemplaires, ou collez un autocollant par-dessus. Un motif déjà imprimé ne peut pas être modifié.',
          ],
          href: '/guides/qr-code-not-working',
        },
      ],
      cta: { type: 'url', label: 'Créer un code qui n’expire jamais' },
    },
    'track-qr-code-scans': {
      title: 'Suivre les scans d’un QR code gratuitement',
      description:
        'Comptez les visites venues d’un QR code avec des balises UTM et vos propres statistiques : sans abonnement, sans redirection, sans expiration.',
      h1: 'Comment suivre les scans d’un QR code gratuitement ?',
      intro:
        'Ajoutez des balises UTM au lien avant de créer le code. Chaque scan apparaît alors dans vos propres statistiques comme une visite venue de cette affiche, de ce flyer ou de cette table, sans service de suivi entre les deux.',
      sections: [
        {
          title: 'C’est quoi, des balises UTM ?',
          paragraphs: [
            'De courtes étiquettes à la fin d’un lien, que Google Analytics, Matomo ou Plausible lisent à l’arrivée. Elles ne changent pas la page qui s’ouvre.',
          ],
          list: [
            'utm_source : l’endroit où se trouve le code, par exemple « affiche ».',
            'utm_medium : le type de canal. Mettez « qr » partout.',
            'utm_campaign : l’opération, par exemple « menu-ete ».',
          ],
        },
        {
          title: 'Comment les ajouter à mon code ?',
          paragraphs: [
            'Saisissez votre lien dans le générateur, ouvrez « Suivre les scans dans vos statistiques » et choisissez où sera le code. Les balises s’ajoutent toutes seules. Téléchargez le code et scannez-le une fois pour vérifier que la page s’ouvre.',
            'Pour plusieurs endroits, créez un code par endroit en changeant seulement la source : vous verrez lequel marche le mieux.',
          ],
          href: '/url',
        },
        {
          title: 'Où voir le résultat ?',
          paragraphs: [
            'Dans Google Analytics, ouvrez Rapports, Acquisition, Acquisition de trafic, et regardez « Source/Support de la session ». Votre code y apparaît par exemple sous la forme « affiche / qr ». Cela peut prendre une journée.',
          ],
        },
        {
          title: 'Quelles sont les limites ?',
          paragraphs: [
            'Vous comptez des visites, pas des scans : une personne qui ferme la page trop vite, bloque les statistiques ou refuse les cookies n’est pas comptée. Cela ne marche que pour les pages où vos statistiques sont installées, donc pas pour un profil de réseau social ni un code Wi-Fi.',
            'Les balises allongent le lien et rendent le code plus dense. Gardez-les courtes et imprimez un peu plus grand.',
          ],
        },
      ],
      cta: { type: 'url', label: 'Créer un code avec balises' },
    },
    'pdf-qr-code': {
      title: 'Comment créer un QR code pour un PDF',
      description:
        'Mettez le PDF en ligne, copiez son lien et créez un QR code statique. Avec Google Drive, Dropbox ou GitHub, et comment le mettre à jour ensuite.',
      h1: 'Comment créer un QR code pour un PDF qui n’expire jamais ?',
      intro:
        'Un PDF ne tient pas dans un QR code : le code contient donc un lien vers lui. Mettez le fichier à un endroit que vous contrôlez, copiez son lien public et créez un code statique pour ce lien.',
      sections: [
        {
          title: 'Où mettre le PDF ?',
          paragraphs: [
            'Votre propre site est le meilleur choix : l’adresse est à vous et personne ne peut la couper. Sans site, un espace de stockage en ligne suffit.',
          ],
          list: [
            'Google Drive : partagez le fichier avec « Tous les utilisateurs disposant du lien », en lecture, puis copiez le lien.',
            'Dropbox : créez un lien de partage et vérifiez qu’aucune date d’expiration n’est fixée.',
            'GitHub : ajoutez le fichier à un dépôt public avec GitHub Pages activé. Le fichier doit faire moins de 100 Mo.',
          ],
        },
        {
          title: 'Comment créer le code ?',
          paragraphs: [
            'Collez le lien dans le générateur et téléchargez le code. Ouvrez ensuite le lien dans une fenêtre privée, où vous n’êtes pas connecté : s’il demande un compte, le fichier n’est pas encore public.',
          ],
          href: '/url',
        },
        {
          title: 'Puis-je mettre le PDF à jour après l’impression ?',
          paragraphs: [
            'Oui, si le lien reste le même. Dans Google Drive sur ordinateur, passez par « Gérer les versions » et importez le nouveau PDF : ne supprimez pas l’ancien fichier, car un nouveau fichier reçoit un nouveau lien. Sur votre site, remplacez le fichier en gardant son nom. Avec Dropbox, remplacez le fichier puis testez à nouveau le lien.',
          ],
        },
        {
          title: 'Qu’est-ce qui peut encore casser le lien ?',
          paragraphs: [
            'Supprimer le fichier, arrêter le partage ou perdre le compte. Google peut supprimer un compte que personne n’a utilisé depuis deux ans. Et un PDF se lit mal sur un téléphone : pour un menu ou des tarifs, une simple page web convient souvent mieux.',
          ],
          href: '/guides/restaurant-menu-qr-code',
        },
      ],
      cta: { type: 'url', label: 'Créer un code pour mon PDF' },
    },
    'swiss-qr-bill': {
      title: 'Comment créer une QR-facture suisse',
      description:
        'Ce qu’il faut pour une QR-facture suisse : IBAN ou QR-IBAN, adresse structurée, référence, papier perforé. Créez-la gratuitement ici.',
      h1: 'Comment créer une QR-facture suisse ?',
      intro:
        'Il vous faut un IBAN suisse ou du Liechtenstein, votre adresse complète et, si vous le souhaitez, un montant et une référence. Le générateur met en page le récépissé et la section paiement, prêts à placer en bas de votre facture.',
      sections: [
        {
          title: 'Quelles informations faut-il ?',
          paragraphs: [
            'L’adresse doit être structurée : rue, numéro, code postal, localité et pays dans des champs séparés. Les banques n’acceptent plus les anciennes lignes d’adresse.',
          ],
          list: [
            'Votre IBAN (CH ou LI), votre nom et votre adresse.',
            'La monnaie : francs suisses ou euros.',
            'Le montant, ou rien si le payeur décide.',
            'L’adresse du payeur, facultative.',
          ],
        },
        {
          title: 'Quelle référence utiliser ?',
          paragraphs: [
            'Avec un QR-IBAN, la référence QR de 27 chiffres est obligatoire. Avec un IBAN normal, vous pouvez utiliser une référence de créancier qui commence par RF, ou aucune, et écrire un message comme le numéro de facture. C’est la référence qui permet au logiciel comptable de retrouver le paiement.',
          ],
        },
        {
          title: 'Comment la placer sur ma facture ?',
          paragraphs: [
            'Le récépissé et la section paiement occupent toute la largeur d’une page A4 et les 105 mm du bas. Si vous envoyez la facture par la poste, cette partie doit être sur du papier perforé pour être détachée. Si vous envoyez un PDF, la perforation est inutile. Imprimez à 100 %, jamais en « ajuster à la page ».',
          ],
        },
        {
          title: 'Comment vérifier avant l’envoi ?',
          paragraphs: [
            'Ouvrez votre propre application bancaire et scannez la facture comme pour la payer, sans confirmer. Le nom, l’IBAN, le montant et la référence doivent tous être justes.',
          ],
        },
      ],
      cta: { type: 'swiss-qr-bill', label: 'Créer une QR-facture' },
    },
    'gs1-digital-link': {
      title: 'GS1 Digital Link : le QR code des produits',
      description:
        'GS1 Digital Link met le numéro du produit dans une adresse web : un seul QR code pour la caisse et pour les clients. Principe et prérequis.',
      h1: 'QR code sur un produit : c’est quoi, GS1 Digital Link ?',
      intro:
        'C’est une adresse web qui contient le numéro du produit. Le même QR code peut ouvrir une page sur le téléphone d’un client et, à une caisse compatible, identifier le produit comme un code-barres.',
      sections: [
        {
          title: 'Que contient le code ?',
          paragraphs: [
            'Une adresse comme https://id.gs1.org/01/09506000134352. Le « 01 » annonce le GTIN, le numéro sous votre code-barres, écrit sur 14 chiffres. Vous pouvez ajouter le lot, le numéro de série et la date de péremption.',
          ],
        },
        {
          title: 'Remplace-t-il le code-barres ?',
          paragraphs: [
            'Pas encore. L’objectif du commerce, appelé Sunrise 2027, est que les caisses sachent lire les codes 2D d’ici fin 2027. Personne n’est obligé de retirer le code-barres classique, et beaucoup de magasins en ont encore besoin : imprimez les deux pour l’instant.',
          ],
        },
        {
          title: 'Que faut-il pour commencer ?',
          paragraphs: [
            'Un GTIN qui appartient à votre entreprise, délivré par l’organisation GS1 de votre pays. Choisissez ensuite le domaine : id.gs1.org, ou votre propre site s’il sait répondre à ces adresses.',
            'Pour beaucoup de produits, mettez les GTIN dans un fichier CSV et créez tous les codes en une fois.',
          ],
          href: '/batch',
        },
        {
          title: 'Comment l’imprimer ?',
          paragraphs: [
            'Foncé sur clair, avec sa marge blanche, sur une partie plane de l’emballage. Laissez de l’espace entre le QR code et le code-barres pour que le lecteur n’hésite pas. Avant un grand tirage, demandez à vos distributeurs leurs règles de taille et de position.',
          ],
          href: '/guides/print-size',
        },
      ],
      cta: { type: 'gs1-digital-link', label: 'Créer un code produit' },
    },
    'qr-code-or-nfc-tag': {
      title: 'QR code ou tag NFC : lequel choisir ?',
      description:
        'Le QR code est gratuit et marche sur tous les téléphones. Le tag NFC s’ouvre d’un geste mais s’achète. Lequel pour une table ou un autocollant ?',
      h1: 'QR code ou tag NFC : lequel utiliser ?',
      intro:
        'Choisissez un QR code pour une solution gratuite que tous les téléphones savent lire. Ajoutez un tag NFC là où l’on est assez près pour le toucher, comme une table ou un comptoir. Les deux peuvent ouvrir le même lien.',
      sections: [
        {
          title: 'Quelle est la différence ?',
          paragraphs: [
            'Un QR code s’imprime et se lit avec l’appareil photo. Un tag NFC est une petite puce dans un autocollant ou une carte, lue en approchant le téléphone.',
          ],
          list: [
            'Prix : le QR code est gratuit ; un tag est un petit achat pour chaque endroit.',
            'Distance : un QR code se lit d’un bout à l’autre d’une pièce ; un tag, à quelques centimètres.',
            'Téléphones : tous les appareils photo lisent les QR codes ; le NFC dépend du modèle.',
            'Modification : un tag se réécrit ; un code imprimé, non.',
          ],
        },
        {
          title: 'Quels téléphones lisent les tags NFC ?',
          paragraphs: [
            'Côté iPhone, les XS, XR et modèles suivants lisent un tag sans ouvrir d’application, tant que l’écran est allumé. La plupart des Android récents aussi, si le NFC est activé et le téléphone déverrouillé. Certains modèles d’entrée de gamme n’ont pas de NFC : imprimez toujours un QR code à côté du tag.',
          ],
        },
        {
          title: 'Lequel pour une table ou un autocollant ?',
          paragraphs: [
            'Sur une table de restaurant, mettez les deux : le code pour tout le monde, le tag pour la rapidité. Sur une affiche, une vitrine ou un emballage, choisissez le QR code, car personne n’ira le toucher. Sur du métal, les tags ordinaires ne marchent pas : demandez des tags « on-metal ».',
          ],
        },
        {
          title: 'Comment écrire un tag ?',
          paragraphs: [
            'Avec Chrome sur un téléphone Android, créez votre code ici et touchez « Écrire sur un tag NFC ». Sur iPhone, utilisez une application NFC et écrivez le même lien. Verrouillez ensuite le tag s’il reste dans un lieu public, sinon n’importe qui pourrait remplacer son contenu.',
          ],
          href: '/url',
        },
      ],
      cta: { type: 'url', label: 'Créer le QR code' },
    },
  },
};
