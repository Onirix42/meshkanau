/* Meshkanau : bulle « Innu-aitun »
   ----------------------------------------------------------------------------
   Bulle culturelle facultative sur certaines fiches : une courte vidéo d'archives
   où des aînés montrent ou racontent ce qui entoure le mot (l'usage, le geste,
   le savoir). La culture a une place bien en vue : sur la fiche, le bouton
   « Innu-aitun » est dans le coin supérieur droit, à l'opposé de la pastille
   « Explorer », et la bulle s'ouvre au-dessus de l'image.
   Elle suit les règles de « Derrière le mot » (js/derriere.js) : elle s'ouvre
   seulement si on la touche, rien ne joue ni ne se charge tout seul, et elle
   n'apparaît jamais pendant une question de défi (seulement après la correction).

   « Derrière le mot » explique d'où vient le mot. « Innu-aitun » montre la
   culture autour du mot. Les deux volets sont indépendants.

   TROIS REGISTRES
   - AI_SOURCES  : les archives (une entrée par archive : détenteur des droits,
                   autorisation obtenue, formule de crédit).
   - AI_CAPSULES : les capsules (une vidéo d'archives, jouée en entier).
   - AI_MOTS     : les liens mot → capsules. Un mot peut avoir plusieurs capsules
                   (le piège, la préparation, la recette…) : la bulle offre alors
                   un choix par sujet. Une capsule peut servir à plusieurs mots.

   AJOUTER UNE CAPSULE
   1. Ajouter une entrée dans AI_CAPSULES :
      - source : clé de AI_SOURCES.
      - sujet  : deux ou trois mots, en français, pour le bouton de choix quand
                 le mot a plusieurs capsules (« Le piège », « La recette »).
      - media  : adresse https de la vidéo (MP4). Les vidéos ne sont pas copiées
                 dans le dépôt : elles sont lues à partir de l'archive.
      - affiche : image d'aperçu (facultatif).
      - page   : page d'origine, pour le lien « Voir sur … ».
      - duree  : durée de la vidéo, en secondes.
      - debut, fin : bornes d'un extrait, en secondes (facultatif). Aucune
                 capsule ne s'en sert : les vidéos jouent en entier, normalement.
                 Quand le passage lié au mot arrive tard, l'amorce dit où il est.
      - avec   : personnes qu'on voit ou qu'on entend, telles que créditées par
                 l'archive.
      - t      : phrase d'amorce du mode 📖 Écrit.
      - o      : phrase d'amorce du mode 👂 Oral, sans mot innu écrit
                 (facultatif : sans « o », on prend « t »).
      - avis   : avertissement affiché avant la vidéo (facultatif).
      - soustitres : adresse du fichier de sous-titres français de l'archive
                 (facultatif). Lancer ensuite `node outils/aitun-sous-titres.js`
                 pour refaire js/aitun-sous-titres.js.
      - statut : 'à valider' tant que les personnes désignées par la communauté
                 n'ont pas confirmé que la capsule convient (parler entendu,
                 convenance pour les élèves, amorce); 'validé' ensuite, avec vsrc
                 (nom complet, date). Tout autre statut ('en réserve', 'retiré')
                 garde la capsule hors de l'application.
   2. Ajouter l'identifiant de la capsule dans AI_MOTS, sous l'id du mot
      (WORDS dans index.html). L'ordre de la liste est l'ordre des boutons.

   L'amorce invite à regarder. Elle n'ajoute aucune explication qui ne vient pas
   de la vidéo ou d'une personne de la communauté.
   ---------------------------------------------------------------------------- */

/* true : les capsules « à valider » sont visibles, avec la mention « Proposition à valider ».
   false : seules les capsules passées à « validé » sont visibles. */
const AI_MODE_REVISION = true;

const AI_SOURCES = {
  NI: {
    nom: 'Nametau innu',
    detenteur: 'Musée régional de la Côte-Nord',
    credit: 'Nametau innu, Musée régional de la Côte-Nord, 2010',
    url: 'https://www.nametauinnu.ca/fr/accueil.html',
    droits: 'https://www.nametauinnu.ca/fr/accueil/droits.html',
    autorisation: 'Confirmée de vive voix par Céline Bellefleur (décembre 2026). Confirmation écrite à obtenir : lecture à partir de l’hébergement actuel, extraits, sous-titres français, images d’aperçu, formule de crédit.'
  }
  /* Prochaines archives : une entrée par archive (ITUM, archives personnelles, familles…),
     avec le détenteur des droits, l'autorisation et, pour les archives non publiées,
     le consentement des personnes filmées ou de leur famille. */
};

const AI_NI_CLIPS = 'https://d3ed8qox9o7fw2.cloudfront.net/FLASH/flash4/projet_web4/streams/Tshakapesh/M1M/clips/1000_VJ00639000_';
const AI_NI_AFFICHES = 'https://www.nametauinnu.ca/images/video/clip/splash/';
const AI_NI_PAGES = 'https://www.nametauinnu.ca/fr/';
const AI_NI_ST = 'https://www.nametauinnu.ca/srt/fr/';

const AI_CAPSULES = {
  /* ---------- Premières capsules : huit vidéos de Nametau innu ---------- */
  'NI-045': { source: 'NI', sujet: 'Son importance',
    media: AI_NI_CLIPS + '045.mp4', affiche: AI_NI_AFFICHES + '48_splash.jpg',
    page: AI_NI_PAGES + 'culture/outil/detail/39/48.html', soustitres: AI_NI_ST + '045.vtt', duree: 173,
    avec: 'Pelashe Mark, M. Aster, Marie-Josette Bellefleur, Kanikuen Grabriel et Antoine Mark',
    t: 'Pourquoi la raquette est-elle si importante en forêt, l’hiver ? Regarde et écoute.',
    statut: 'à valider',
    noteValidation: 'Graphie du nom « Kanikuen Grabriel » reprise telle quelle du site : à vérifier.' },
  'NI-050': { source: 'NI', sujet: 'Son importance',
    media: AI_NI_CLIPS + '050.mp4', affiche: AI_NI_AFFICHES + '53_splash.jpg',
    page: AI_NI_PAGES + 'culture/outil/detail/27/53.html', soustitres: AI_NI_ST + '050.vtt', duree: 34,
    avec: '',
    t: 'Avant de partir vers son territoire, il fallait d’abord fabriquer son canot. Regarde et écoute.',
    statut: 'à valider' },
  'NI-104': { source: 'NI', sujet: 'La neige du lièvre',
    media: AI_NI_CLIPS + '104.mp4', affiche: AI_NI_AFFICHES + '106_splash.jpg',
    page: AI_NI_PAGES + 'culture/outil/detail/44/106.html', soustitres: AI_NI_ST + '104.vtt', duree: 77,
    avec: 'Basile Bellefleur',
    t: 'Il y a plusieurs sortes de neige. Laquelle appelle-t-on la neige du lièvre ? Écoute Basile Bellefleur.',
    statut: 'à valider' },
  'NI-105': { source: 'NI', sujet: 'La neige de la perdrix',
    media: AI_NI_CLIPS + '105.mp4', affiche: AI_NI_AFFICHES + '107_splash.jpg',
    page: AI_NI_PAGES + 'culture/outil/detail/44/107.html', soustitres: AI_NI_ST + '105.vtt', duree: 54,
    avec: 'Basile Bellefleur',
    t: 'Connais-tu la neige de la perdrix ? Écoute Basile Bellefleur.',
    statut: 'à valider' },
  'NI-102': { source: 'NI', sujet: 'Quand les lacs gèlent',
    media: AI_NI_CLIPS + '102.mp4', affiche: AI_NI_AFFICHES + '104_splash.jpg',
    page: AI_NI_PAGES + 'culture/outil/detail/44/104.html', soustitres: AI_NI_ST + '102.vtt', duree: 151,
    avec: 'Basile Bellefleur',
    t: 'À l’automne, les lacs qui gèlent font beaucoup de bruit. Que demandent-ils ? Écoute Basile Bellefleur.',
    statut: 'à valider' },
  'NI-099': { source: 'NI', sujet: 'Le soleil couchant',
    media: AI_NI_CLIPS + '099.mp4', affiche: AI_NI_AFFICHES + '101_splash.jpg',
    page: AI_NI_PAGES + 'culture/outil/detail/44/101.html', soustitres: AI_NI_ST + '099.vtt', duree: 27,
    avec: 'Basile Bellefleur',
    t: 'Que nous apprend le soleil couchant sur la nuit qui vient ? Écoute Basile Bellefleur.',
    statut: 'à valider' },
  'NI-055': { source: 'NI', sujet: 'Le piège',
    media: AI_NI_CLIPS + '055.mp4', affiche: AI_NI_AFFICHES + '58_splash.jpg',
    page: AI_NI_PAGES + 'culture/outil/detail/36/58.html', soustitres: AI_NI_ST + '055.vtt', duree: 94,
    avec: 'Jean-Baptiste Bellefleur',
    t: 'Jean-Baptiste Bellefleur montre un piège à lièvre, une technique apprise d’un aîné.',
    statut: 'à valider' },
  'NI-210': { source: 'NI', sujet: 'Le nom du mois',
    media: AI_NI_CLIPS + '210.mp4', affiche: AI_NI_AFFICHES + '189_splash.jpg',
    page: AI_NI_PAGES + 'visite/detail/79.html', soustitres: AI_NI_ST + '210.vtt', duree: 336,
    avec: 'Messenak et Zacharie Bellefleur',
    t: 'Que veut dire le nom du mois de mai ? La réponse est au tout début de la vidéo, qui raconte ensuite le printemps et la pêche au saumon.',
    statut: 'à valider',
    noteValidation: 'Le passage sur le nom du mois va de 0:09 à 0:15. Le sous-titre de la source écrit « nissi-pishim » : à décider pour le mode oral. Comparer avec la fiche « Derrière le mot » de mai (mois de l’oie).' },

  /* ---------- Suite : les quinze autres paires repérées dans l'analyse ---------- */
  'NI-106': { source: 'NI', sujet: 'La neige ronde',
    media: AI_NI_CLIPS + '106.mp4', affiche: AI_NI_AFFICHES + '108_splash.jpg',
    page: AI_NI_PAGES + 'culture/outil/detail/44/108.html', soustitres: AI_NI_ST + '106.vtt', duree: 37,
    avec: 'Basile Bellefleur',
    t: 'Faut-il toujours des raquettes pour marcher sur la neige ? Écoute Basile Bellefleur.',
    statut: 'à valider' },
  'NI-051': { source: 'NI', sujet: 'Le premier essai',
    media: AI_NI_CLIPS + '051.mp4', affiche: AI_NI_AFFICHES + '54_splash.jpg',
    page: AI_NI_PAGES + 'culture/outil/detail/27/54.html', soustitres: AI_NI_ST + '051.vtt', duree: 102,
    avec: 'Jean-Baptiste Bellefleur',
    t: 'Jean-Baptiste Bellefleur essaie un canot neuf. Quel jour ne faut-il jamais le mettre à l’eau pour la première fois ?',
    statut: 'à valider' },
  'NI-110': { source: 'NI', sujet: 'Le vent du chasseur',
    media: AI_NI_CLIPS + '110.mp4', affiche: AI_NI_AFFICHES + '112_splash.jpg',
    page: AI_NI_PAGES + 'culture/outil/detail/44/112.html', soustitres: AI_NI_ST + '110.vtt', duree: 118,
    avec: 'Basile Bellefleur',
    t: 'Pourquoi le chasseur marche-t-il face au vent ? Écoute Basile Bellefleur.',
    statut: 'à valider' },
  'NI-100': { source: 'NI', sujet: 'L’étoile du jour',
    media: AI_NI_CLIPS + '100.mp4', affiche: AI_NI_AFFICHES + '102_splash.jpg',
    page: AI_NI_PAGES + 'culture/outil/detail/44/102.html', soustitres: AI_NI_ST + '100.vtt', duree: 137,
    avec: 'Basile Bellefleur',
    t: 'Avant le lever du jour, une étoile annonce le soleil. Écoute Basile Bellefleur.',
    statut: 'à valider' },
  'NI-101': { source: 'NI', sujet: 'Lire les nuages',
    media: AI_NI_CLIPS + '101.mp4', affiche: AI_NI_AFFICHES + '103_splash.jpg',
    page: AI_NI_PAGES + 'culture/outil/detail/44/103.html', soustitres: AI_NI_ST + '101.vtt', duree: 157,
    avec: 'Basile Bellefleur',
    t: 'Que disent les nuages sur le temps qu’il fera demain ? Écoute Basile Bellefleur.',
    statut: 'à valider' },
  'NI-103': { source: 'NI', sujet: 'La neige de février',
    media: AI_NI_CLIPS + '103.mp4', affiche: AI_NI_AFFICHES + '105_splash.jpg',
    page: AI_NI_PAGES + 'culture/outil/detail/44/105.html', soustitres: AI_NI_ST + '103.vtt', duree: 133,
    avec: 'Basile Bellefleur',
    t: 'En février tombe une neige qui restera jusqu’au printemps. Écoute Basile Bellefleur.',
    statut: 'à valider',
    noteValidation: 'La vidéo parle de la neige de février, pas de l’origine du nom du mois : à comparer avec l’explication apprise par Virginie et Noëlla.' },
  'NI-038': { source: 'NI', sujet: 'La chasse du printemps',
    media: AI_NI_CLIPS + '038.mp4', affiche: AI_NI_AFFICHES + '41_splash.jpg',
    page: AI_NI_PAGES + 'nomade/detail/30.html', duree: 217,
    avec: '',
    t: 'Au printemps, quand les rivières sont libres de glace, on s’approche des outardes en chaloupe, cachée sous des branches d’épinette. Regarde.',
    avis: 'Cette vidéo montre une chasse aux outardes.',
    statut: 'à valider',
    noteValidation: 'Sans sous-titres. Aucune personne n’est créditée par l’archive.' },
  'NI-054': { source: 'NI', sujet: 'Le collet à perdrix',
    media: AI_NI_CLIPS + '054.mp4', affiche: AI_NI_AFFICHES + '57_splash.jpg',
    page: AI_NI_PAGES + 'culture/outil/detail/36/57.html', duree: 93,
    avec: '',
    t: 'En forêt, une longue racine souple et une perche suffisent pour attraper la perdrix. Regarde.',
    avis: 'Cette vidéo montre la capture d’une perdrix.',
    statut: 'à valider',
    noteValidation: 'Sans sous-titres ni paroles créditées (musique : Rodrigue Fontaine, Bill St-Onge, Luc Bacon). Capsule placée sur Innineu (tétras du Canada, perdrix de savane) plutôt que sur Uapineu (la perdrix blanche), à la demande d’Eric Boily, 27 déc. 2026.' },
  'NI-052': { source: 'NI', sujet: 'Le collet à marmotte',
    media: AI_NI_CLIPS + '052.mp4', affiche: AI_NI_AFFICHES + '55_splash.jpg',
    page: AI_NI_PAGES + 'culture/outil/detail/36/55.html', soustitres: AI_NI_ST + '052.vtt', duree: 211,
    avec: 'Agathe Pietacho',
    t: 'Agathe Pietacho pose un collet à marmotte avec ce qu’elle a sous la main. Regarde et écoute.',
    statut: 'à valider',
    noteValidation: 'À 3 min 18 s, une blague d’adulte (« Il nous reste encore du temps pour faire l’amour ») : à décider avant de montrer la vidéo à des élèves.' },
  'NI-183': { source: 'NI', sujet: 'En canot chez le castor',
    media: AI_NI_CLIPS + '183.mp4', affiche: AI_NI_AFFICHES + '171_splash.jpg',
    page: AI_NI_PAGES + 'culture/territoire/detail/48/171.html', soustitres: AI_NI_ST + '183.vtt', duree: 289,
    avec: 'Brian Bellefleur',
    t: 'Les castors inondent parfois de grandes étendues. On les traverse alors en canot. Regarde bien à partir de 3 minutes.',
    statut: 'à valider',
    noteValidation: 'On ne voit pas l’animal; les canots passent par-dessus ce qui semble être ses barrages (vers 3:00 et 3:40). Brian Bellefleur raconte ses souvenirs d’enfance et la fabrication des canots, pas le castor : lien avec le mot à confirmer.' },
  'NI-212': { source: 'NI', sujet: 'La première chasse',
    media: AI_NI_CLIPS + '212.mp4', affiche: AI_NI_AFFICHES + '191_splash.jpg',
    page: AI_NI_PAGES + 'visite/detail/81.html', soustitres: AI_NI_ST + '212.vtt', duree: 631,
    avec: 'Messenak et Zacharie Bellefleur',
    t: 'Messenak part chasser son premier caribou avec son grand-père, Zacharie Bellefleur. La chasse commence vers 7 min 40 s.',
    avis: 'Cette vidéo montre une tente à suer, puis une chasse au caribou. Le site d’origine prévient que certaines images peuvent heurter la sensibilité.',
    statut: 'à valider',
    noteValidation: 'Avant la chasse : tente à suer (matutishan), tambour, légende de l’aigle et maîtres des animaux. Contenu spirituel : accord des porteurs de savoir à obtenir.' },
  'NI-208': { source: 'NI', sujet: 'La visite au campement',
    media: AI_NI_CLIPS + '208.mp4', affiche: AI_NI_AFFICHES + '187_splash.jpg',
    page: AI_NI_PAGES + 'visite/detail/77.html', soustitres: AI_NI_ST + '208.vtt', duree: 239,
    avec: 'Messenak et Zacharie Bellefleur',
    t: 'Messenak et son grand-père, Zacharie Bellefleur, partent en motoneige rejoindre son arrière-grand-mère à son campement d’hiver.',
    avis: 'Le site d’origine prévient que certaines images peuvent heurter la sensibilité.',
    statut: 'à valider',
    noteValidation: 'Dans la vidéo, le mot désigne l’arrière-grand-mère; la fiche de Meshkanau dit « Ma grand-mère ». On y parle aussi de l’arrière-grand-père décédé, joueur de tambour, et d’un rêve.' },
  'NI-207': { source: 'NI', sujet: 'La maternelle',
    media: AI_NI_CLIPS + '207.mp4', affiche: AI_NI_AFFICHES + '186_splash.jpg',
    page: AI_NI_PAGES + 'visite/detail/76.html', soustitres: AI_NI_ST + '207.vtt', duree: 136,
    avec: 'Messenak',
    t: 'Messenak raconte son entrée à la maternelle, à La Romaine. Aimera-t-il l’école ?',
    statut: 'à valider',
    noteValidation: 'Narration en français. Messenak dit sa peur de devoir partir comme son grand-père, « pensionnaire » : à décider pour les élèves.' },
  'NI-010': { source: 'NI', sujet: 'Monter le campement',
    media: AI_NI_CLIPS + '010.mp4', affiche: AI_NI_AFFICHES + '13_splash.jpg',
    page: AI_NI_PAGES + 'nomade/detail/35/13.html', soustitres: AI_NI_ST + '010.vtt', duree: 192,
    avec: 'Marie-Clara Jourdain et Pelache Mark',
    t: 'Où monter la tente ? Deux choses comptent : le bois de chauffage et l’abri contre le vent. Regarde et écoute.',
    statut: 'à valider',
    noteValidation: 'La tente de toile est montée à partir de 2 min 30 s. Graphie « Pelache Mark » reprise du site (« Pelashe Mark » sur une autre page) : à vérifier.' },
  'NI-074': { source: 'NI', sujet: 'Kashtin en concert',
    media: AI_NI_CLIPS + '074.mp4', affiche: AI_NI_AFFICHES + '77_splash.jpg',
    page: AI_NI_PAGES + 'culture/nation/detail/65/77.html', duree: 507,
    avec: 'le groupe Kashtin',
    t: 'En 1988, le groupe Kashtin chante au festival Innu Nikamu, à Mani-utenam. Tout le monde connaît les chansons par cœur.',
    o: 'En 1988, le groupe Kashtin chante à Mani-utenam. Tout le monde connaît les chansons par cœur.',
    statut: 'à valider',
    noteValidation: 'Concert de 8 min 27 s, sans sous-titres. Les droits sur la musique ne relèvent pas seulement du musée : à vérifier avant toute publication.' },

  /* ---------- Troisième vidéo de Uapush (ajoutée le 27 déc. 2026) ---------- */
  'NI-068': { source: 'NI', sujet: 'La préparation et la recette',
    media: AI_NI_CLIPS + '068.mp4', affiche: AI_NI_AFFICHES + '71_splash.jpg',
    page: AI_NI_PAGES + 'culture/outil/detail/36/71.html', soustitres: AI_NI_ST + '068.vtt', duree: 645,
    avec: 'Zacharie Bellefleur',
    t: 'Zacharie Bellefleur montre à Messenak comment arranger un lièvre, puis le cuisiner.',
    avis: 'Cette vidéo montre de près comment on dépouille et découpe un lièvre. Le site d’origine prévient que certaines images peuvent heurter la sensibilité.',
    statut: 'à valider',
    noteValidation: 'Le site d’origine avertit que certaines images peuvent heurter la sensibilité. Vidéo de 10 min 45 s, jouée en entier : la recette commence vers 9 minutes. Décider du public visé.' },

  /* ---------- Lot 2 : dix vidéos pour vingt mots de plus (ajoutées le 27 déc. 2026) ---------- */
  'NI-069': { source: 'NI', sujet: 'Les baleines d’Essipit',
    media: AI_NI_CLIPS + '069.mp4', affiche: AI_NI_AFFICHES + '72_splash.jpg',
    page: AI_NI_PAGES + 'culture/nation/detail/64/72.html', soustitres: AI_NI_ST + '069.vtt', duree: 284,
    avec: 'Lévis Ross',
    t: 'Lévis Ross, capitaine à Essipit, raconte ses rencontres avec les baleines. Écoute ses histoires.',
    statut: 'à valider',
    noteValidation: 'Vers 3 min 41 s, le capitaine raconte que des gens tiraient autrefois sur les baleines à la carabine : convenance à confirmer.' },
  'NI-108': { source: 'NI', sujet: 'La neige du printemps',
    media: AI_NI_CLIPS + '108.mp4', affiche: AI_NI_AFFICHES + '110_splash.jpg',
    page: AI_NI_PAGES + 'culture/outil/detail/44/110.html', soustitres: AI_NI_ST + '108.vtt', duree: 70,
    avec: 'Basile Bellefleur',
    t: 'Au printemps, quelle neige fait fondre la neige au sol ? Écoute Basile Bellefleur.',
    statut: 'à valider' },
  'NI-178': { source: 'NI', sujet: 'Allumer un feu',
    media: AI_NI_CLIPS + '178.mp4', affiche: AI_NI_AFFICHES + '166_splash.jpg',
    page: AI_NI_PAGES + 'culture/outil.html', soustitres: AI_NI_ST + '178.vtt', duree: 155,
    avec: 'Zacharie Bellefleur',
    t: 'Zacharie Bellefleur montre comment allumer un feu avec du bois et de l’écorce. Regarde bien ses gestes.',
    statut: 'à valider',
    noteValidation: 'L’enfant qu’on voit n’est pas nommé par l’archive.' },
  'NI-035': { source: 'NI', sujet: 'Les grands froids',
    media: AI_NI_CLIPS + '035.mp4', affiche: AI_NI_AFFICHES + '38_splash.jpg',
    page: AI_NI_PAGES + 'nomade/detail/32/38.html', soustitres: AI_NI_ST + '035.vtt', duree: 272,
    avec: 'Antoine Mark, Kanikuen Gabriel et Marie-Josette Bellefleur',
    t: 'Janvier et février sont les mois les plus froids. Au campement, on fête le jour de l’An, puis on s’occupe sous la tente. Regarde et écoute.',
    statut: 'à valider',
    noteValidation: 'On raconte les coups de feu tirés pour les souhaits du jour de l’An; on voit une peau de castor tendue et grattée. Une seule amorce pour trois mots (jour de l’An, janvier, il fait froid).' },
  'NI-145': { source: 'NI', sujet: 'Avec sa petite-fille',
    media: AI_NI_CLIPS + '145.mp4', affiche: AI_NI_AFFICHES + '138_splash.jpg',
    page: AI_NI_PAGES + 'culture/ouverture/detail/58/138.html', soustitres: AI_NI_ST + '145.vtt', duree: 220,
    avec: 'Evelyne St-Onge et Laura Pinette',
    t: 'Evelyne St-Onge rappelle à sa petite-fille, Laura Pinette, ce qu’elles faisaient ensemble en forêt. Écoute.',
    statut: 'à valider',
    noteValidation: 'La grand-mère raconte aussi comment on lui a annoncé la grossesse de sa fille.' },
  'NI-175': { source: 'NI', sujet: 'La chasse aux canards',
    media: AI_NI_CLIPS + '175.mp4', affiche: AI_NI_AFFICHES + '163_splash.jpg',
    page: AI_NI_PAGES + 'nomade/detail/28.html', soustitres: AI_NI_ST + '175.vtt', duree: 233,
    avec: 'Philippe Pietacho',
    t: 'Philippe Pietacho montre où les Innus chassaient le canard au printemps. Comment la chasse se terminait-elle ? Regarde et écoute.',
    avis: 'Cette vidéo parle de la chasse aux canards. On y voit un canard qu’on plume.',
    statut: 'à valider',
    noteValidation: 'La vidéo situe la chasse « en mai », alors que le mois du canard est avril : lien avec Shiship-pishimᵘ à confirmer. Les canards filmés ne sont pas forcément des canards noirs.' },
  'NI-097': { source: 'NI', sujet: 'Lire les branches',
    media: AI_NI_CLIPS + '097.mp4', affiche: AI_NI_AFFICHES + '99_splash.jpg',
    page: AI_NI_PAGES + 'culture/outil/detail/44/99.html', soustitres: AI_NI_ST + '097.vtt', duree: 69,
    avec: 'Basile Bellefleur',
    t: 'En forêt, les branches annoncent le temps qu’il fera. Écoute Basile Bellefleur.',
    statut: 'à valider' },
  'NI-107': { source: 'NI', sujet: 'Les signes de pluie',
    media: AI_NI_CLIPS + '107.mp4', affiche: AI_NI_AFFICHES + '109_splash.jpg',
    page: AI_NI_PAGES + 'culture/outil/detail/44/109.html', soustitres: AI_NI_ST + '107.vtt', duree: 90,
    avec: 'Basile Bellefleur',
    t: 'L’hiver, la neige et les traces d’animaux annoncent la pluie. Écoute Basile Bellefleur.',
    statut: 'à valider' },
  'NI-013': { source: 'NI', sujet: 'Le lac gèle',
    media: AI_NI_CLIPS + '013.mp4', affiche: AI_NI_AFFICHES + '16_splash.jpg',
    page: AI_NI_PAGES + 'nomade/detail/35/16.html', soustitres: AI_NI_ST + '013.vtt', duree: 246,
    avec: 'Antoine Mark',
    t: 'Un bon matin, le lac est gelé : on peut marcher dessus. C’est aussi le temps de fabriquer le toboggan. Regarde et écoute.',
    statut: 'à valider',
    noteValidation: 'Vers 2 min 10 s, une phrase parle des caribous abattus qu’on ramène sur le toboggan (pas d’image de chasse repérée).' },
  'NI-008': { source: 'NI', sujet: 'La route des rivières',
    media: AI_NI_CLIPS + '008.mp4', affiche: AI_NI_AFFICHES + '11_splash.jpg',
    page: AI_NI_PAGES + 'nomade/detail/40/11.html', soustitres: AI_NI_ST + '008.vtt', duree: 269,
    avec: 'Basile Bellefleur, Joseph Bellefleur et Joseph Bernard',
    t: 'Pour monter dans le territoire, on suivait les rivières et les portages. Écoute les noms des lieux.',
    statut: 'à valider',
    noteValidation: 'Beaucoup de noms de lieux, débit soutenu : convenance pour les plus jeunes à confirmer.' }
};

/* Liens mot → capsules. L'ordre de la liste est l'ordre des boutons de choix. */
const AI_MOTS = {
  ca_snowshoe: ['NI-045', 'NI-106'],   /* Asham · une raquette */
  ca_canoe: ['NI-050', 'NI-051'],      /* Ush · un canot */
  ca_tent: ['NI-010'],                 /* Patshuianitshuap · une tente de toile */
  me_groundsnow: ['NI-104', 'NI-105'], /* Kun · la neige au sol */
  me_ice: ['NI-102'],                  /* Mishkumi · de la glace */
  me_sun: ['NI-099'],                  /* Tshishikau-pishimᵘ · le soleil */
  me_wind: ['NI-110'],                 /* Nutin · il vente */
  me_star: ['NI-100'],                 /* Utshekatakᵘ · une étoile */
  me_cloud: ['NI-101'],                /* Kashkuan · un nuage */
  m02: ['NI-103'],                     /* Epishiminishkueu · février */
  m05: ['NI-210'],                     /* Nissi-pishimᵘ · mai */
  a_hare: ['NI-055', 'NI-104', 'NI-068'], /* Uapush · lièvre */
  a_marmot: ['NI-052'],                /* Uinashkᵘ · marmotte */
  a_beaver: ['NI-183'],                /* Amishkᵘ · castor */
  a_caribou: ['NI-212'],               /* Atikᵘ · caribou */
  oi_nishk: ['NI-038'],                /* Nishk · outarde */
  oi_innineu: ['NI-054'],              /* Innineu · tétras du Canada (perdrix de savane) */
  fa_grandmother: ['NI-208', 'NI-145'], /* Nukum · ma grand-mère */
  bt_school: ['NI-207'],               /* Katshishkutamatsheutshuap · une école */
  mt_singer: ['NI-074'],               /* Kanikamusht · un chanteur */
  /* Lot 2 (27 déc. 2026) */
  g_g1_7: ['NI-069'],                  /* Mishtamekᵘ · une baleine */
  me_spring: ['NI-108'],               /* Shikuan · c'est le printemps */
  te_campfire: ['NI-178'],             /* Ishkuteu · un feu */
  ca_firewood: ['NI-178'],             /* Mit · un morceau de bois de chauffage */
  ar_bark: ['NI-178'],                 /* Unatsheshkᵘ · l'écorce */
  tf_newyear: ['NI-035'],              /* Utshemitunan · le jour de l'An */
  m01: ['NI-035'],                     /* Tshishe-pishimᵘ · janvier */
  me_cold: ['NI-035'],                 /* Takau · il fait froid */
  fa_grandchild: ['NI-145'],           /* Nussima · mon petit-fils ou ma petite-fille */
  oi_inniship: ['NI-175'],             /* Inniship · canard noir */
  m04: ['NI-175'],                     /* Shiship-pishimᵘ · avril */
  ar_branch: ['NI-097'],               /* Utikuan · une branche */
  me_rain: ['NI-107'],                 /* Tshimuan · il pleut */
  t_toboggan: ['NI-013'],              /* Utapanashkᵘ · tabagane */
  te_lake: ['NI-013'],                 /* Shakaikan · un lac */
  te_river: ['NI-008'],                /* Shipu · une rivière */
  te_road: ['NI-008'],                 /* Meshkanau · un chemin, un sentier */
  /* Capsules déjà en ligne, reliées à un mot de plus */
  ca_snare: ['NI-052', 'NI-054'],      /* Nakuakan · un collet */
  ca_trap: ['NI-055'],                 /* Tishunakan · un piège */
  fa_ggmother: ['NI-208']              /* Nitanishkutapanukuma · mon arrière-grand-mère */
};

/* Section « Innu-aitun » de l'accueil : les mots qui ont une capsule, rangés en quatre catégories.
   L'accueil montre une tuile par catégorie (aitunAccueilHTML); les mots s'ouvrent ensuite un à un,
   avec une navigation ‹ mot › dans la fiche (aitunNavHTML).
   - ids  : les mots de la catégorie; l'ordre des listes est l'ordre de la navigation.
   - image : illustration de la tuile (640 × 360, dessinée dans le style des tuiles de thématiques).
   - couv : trois mots dont les images illustrent la tuile quand il n'y a pas d'illustration
            (à défaut, les trois premiers mots offerts).
   Un mot de AI_MOTS absent de ces listes est ajouté à la fin, dans « Autres mots » : aucun mot relié
   à une capsule n'est oublié. */
const AI_GROUPES = [
  { nom: 'Le temps et les saisons',
    ids: ['me_groundsnow', 'me_ice', 'me_cold', 'me_wind', 'me_rain', 'me_cloud', 'me_sun', 'me_star', 'ar_branch',
          'me_spring', 'tf_newyear', 'm01', 'm02', 'm04', 'm05'],
    image: 'img/themes/aitun_temps.webp', couv: ['me_groundsnow', 'me_sun', 'me_wind'] },
  { nom: 'Le campement et les déplacements',
    ids: ['ca_tent', 'te_campfire', 'ca_firewood', 'ar_bark', 'ca_snowshoe', 'ca_canoe', 't_toboggan',
          'te_road', 'te_river', 'te_lake'],
    image: 'img/themes/aitun_campement.webp', couv: ['ca_tent', 'ca_snowshoe', 'ca_canoe'] },
  { nom: 'Les animaux, la chasse et la trappe',
    ids: ['a_caribou', 'a_hare', 'a_marmot', 'a_beaver', 'oi_nishk', 'oi_innineu', 'oi_inniship', 'g_g1_7',
          'ca_snare', 'ca_trap'],
    image: 'img/themes/aitun_animaux.webp', couv: ['a_caribou', 'a_hare', 'oi_nishk'] },
  { nom: 'La famille et la communauté',
    ids: ['fa_grandmother', 'fa_grandchild', 'fa_ggmother', 'bt_school', 'mt_singer'],
    image: 'img/themes/aitun_famille.webp', couv: ['fa_grandmother', 'bt_school', 'mt_singer'] }
];

/* Dessin au trait du bouton (viewBox 0 0 40 40), comme les dessins de « Derrière le mot » : une raquette (asham),
   avec son cadre, ses deux traverses et son tressage. */
const AI_PIC = '<g transform="rotate(45 20 20)"><path d="M20 1c7 0 10 5.5 10 11.5 0 7.5-6 12-10 20.5-4-8.5-10-13-10-20.5C10 6.5 13 1 20 1z"/><path d="M10.8 9h18.4M12.3 19.5h15.4"/><path stroke-width="3.2" d="M20 33.5v4.5"/><path stroke-width="1.1" d="M12 9l10.5 10.5M17 9l10 10M22 9l7 7M28 9L17.5 19.5M23 9L13 19M18 9l-7 7M15.5 9L20 4l4.5 5M15 19.5l5 8 5-8"/></g>';

/* Capsules visibles d'un mot, dans l'ordre de AI_MOTS. */
function aitunCapsules(id) {
  return (AI_MOTS[id] || []).filter(c => {
    const d = AI_CAPSULES[c];
    return d && (d.statut === 'validé' || (d.statut === 'à valider' && AI_MODE_REVISION));
  });
}

/* Pastille de la raquette pour un résultat de recherche (js/recherche.js) : signale qu'un mot a
   au moins une capsule visible. Simple repère, sans action : le résultat ouvre la fiche, où se trouve la bulle. */
function aitunPastille(id) {
  const n = aitunCapsules(id).length;
  if (!n) return '';
  const txt = 'Innu-aitun : ' + (n > 1 ? n + ' vidéos' : 'une vidéo');
  return '<span class="rchai" role="img" aria-label="' + txt + '" title="' + txt + '"><svg viewBox="0 0 40 40" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + AI_PIC + '</svg></span>';
}

const aitunTypo = x => x.replace(/ ([:;»?!])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
const aitunEsc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const aitunTemps = s => s < 60 ? Math.round(s) + ' secondes' : Math.floor(s / 60) + ' min ' + String(Math.round(s % 60)).padStart(2, '0') + ' s';

/* Contenu d'une capsule. La vidéo n'est pas dans la page : elle est ajoutée à l'ouverture de la bulle (aitunOuvrir). */
function aitunCapsuleHTML(id, oral) {
  const d = AI_CAPSULES[id], s = AI_SOURCES[d.source] || {};
  const extrait = d.fin !== undefined || d.debut !== undefined;
  const longueur = extrait ? (d.fin !== undefined ? d.fin : d.duree) - (d.debut || 0) : d.duree;
  return (d.statut !== 'validé' ? '<p class="dmvalidation"><small>Proposition à valider</small></p>' : '')
    + '<p class="aiamorce">' + aitunTypo(aitunEsc(oral && d.o ? d.o : d.t)) + '</p>'
    + (d.avis ? '<p class="aiavis">' + aitunTypo(aitunEsc(d.avis)) + '</p>' : '')
    + '<div class="aimedia" data-cap="' + id + '"></div>'
    + '<p class="dmsrc">' + (extrait ? 'Extrait de ' : 'Vidéo de ') + aitunTemps(longueur)
    + (d.avec ? ' · Avec ' + aitunEsc(d.avec) : '')
    + ' · ' + aitunEsc(s.credit || '')
    + (d.page ? '<span class="ailien"> · <a href="' + d.page + '" target="_blank" rel="noopener">' + (extrait ? 'Voir la vidéo complète' : 'Voir sur ' + aitunEsc(s.nom || 'le site d’origine')) + '</a></span>' : '')
    + '</p>';
}

/* Rendu de la bulle.
   ctx = 'fiche' (exploration) : bouton bien en vue dans le coin supérieur droit de la fiche, à l'opposé de
         la pastille « Explorer »; la bulle s'ouvre juste dessous, au-dessus de l'image. À placer tout de
         suite après la pastille.
   ctx = 'apres' (après la correction d'un défi) : volet replié sous la correction, comme « Derrière le mot ». */
function aitunHTML(w, oral, ctx) {
  const caps = w ? aitunCapsules(w.id) : [];
  if (!caps.length) return '';
  const pic = '<svg class="dmpic" viewBox="0 0 40 40" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + AI_PIC + '</svg>';
  const nb = caps.length > 1 ? '<span class="ainb" aria-label="' + caps.length + ' vidéos">' + caps.length + '</span>' : '';
  const choix = caps.length > 1
    ? '<div class="aichoix" role="group" aria-label="Choisir une vidéo">' + caps.map((c, i) =>
        '<button type="button" class="aichip" aria-pressed="' + (i === 0) + '" onclick="aitunChoisir(this,\'' + c + '\')">' + aitunEsc(AI_CAPSULES[c].sujet) + '</button>').join('') + '</div>'
    : '';
  const corps = choix + '<div class="aicap">' + aitunCapsuleHTML(caps[0], oral) + '</div>';
  if (ctx === 'fiche')
    return '<button type="button" class="ai aibtn" aria-expanded="false" onclick="aitunBascule(this)">' + pic + '<span class="dmlabel">Innu-aitun</span>' + nb + '</button>'
      + '<div class="ai aizone" data-oral="' + (oral ? 1 : 0) + '">' + aitunNavHTML(w, oral) + '<div class="aibulle" hidden>' + corps + '</div></div>';
  return '<details class="dm ai dm-' + ctx + '" data-oral="' + (oral ? 1 : 0) + '" ontoggle="aitunOuvrir(this,this.open)"><summary>' + pic
    + '<span class="dmlabel">Innu-aitun</span>' + nb + '</summary>'
    + '<div class="dmbody">' + corps + '</div></details>';
}

/* La vidéo est créée seulement quand la bulle est ouverte : rien ne se charge avant.
   preload="none" : le fichier n'est demandé qu'au moment où l'on appuie sur lecture. */
function aitunVideo(boite) {
  const id = boite.dataset.cap, d = AI_CAPSULES[id];
  if (!d || boite.firstChild) return;
  const deb = d.debut || 0, fin = d.fin !== undefined ? d.fin : 0;
  const frag = (deb || fin) ? '#t=' + deb + (fin ? ',' + fin : '') : '';
  boite.innerHTML = '<video class="aivid" controls playsinline preload="none" controlslist="nodownload"'
    + (d.affiche ? ' poster="' + d.affiche + '"' : '')
    + ' data-debut="' + deb + '" data-fin="' + fin + '" onplay="aitunBornes(this,true)" ontimeupdate="aitunBornes(this,false)" onerror="aitunErreur(this)">'
    + '<source src="' + d.media + frag + '" type="video/mp4" onerror="aitunErreur(this.parentNode)"></video>';
  const v = boite.firstChild;
  const st = (typeof AI_SOUS_TITRES !== 'undefined' && AI_SOUS_TITRES[id]) || [];
  const Cue = window.VTTCue || window.TextTrackCue;
  if (st.length && v.addTextTrack && Cue) {
    try {
      const piste = v.addTextTrack('subtitles', 'Français', 'fr');
      st.forEach(c => { if (c[1] > deb && (!fin || c[0] < fin)) piste.addCue(new Cue(c[0], c[1], c[2])); });
      piste.mode = 'showing';
    } catch (e) { /* sans sous-titres, la vidéo reste lisible */ }
  }
}

/* Un extrait commence à « debut » et s'arrête à « fin ». */
function aitunBornes(v, depart) {
  const deb = +v.dataset.debut, fin = +v.dataset.fin;
  if (depart) { if (v.currentTime < deb - .25 || (fin && v.currentTime >= fin - .05)) v.currentTime = deb; }
  else if (fin && v.currentTime >= fin) { v.pause(); v.currentTime = deb; }
}

function aitunErreur(v) {
  const boite = v && v.parentNode;
  if (!boite || !boite.classList.contains('aimedia')) return;
  boite.innerHTML = '<p class="aierr">La vidéo ne se charge pas. Vérifie la connexion Internet, puis rouvre la bulle.</p>';
}

/* Ouverture ou fermeture de la bulle : on crée la vidéo à l'ouverture, on l'arrête à la fermeture. */
function aitunOuvrir(boite, ouvert) {
  if (ouvert) boite.querySelectorAll('.aimedia').forEach(aitunVideo);
  else boite.querySelectorAll('video').forEach(v => v.pause());
}

/* Bouton du coin de la fiche : ouvre ou referme la bulle placée juste dessous. */
function aitunBascule(btn) {
  const zone = btn.nextElementSibling, bulle = zone && zone.querySelector('.aibulle');
  if (!bulle) return;
  const ouvert = bulle.hidden;
  bulle.hidden = !ouvert;
  btn.setAttribute('aria-expanded', String(ouvert));
  aitunOuvrir(zone, ouvert);
}

/* Choix d'une autre capsule du même mot. */
function aitunChoisir(btn, id) {
  const boite = btn.closest('.ai');
  if (!boite || !AI_CAPSULES[id]) return;
  boite.querySelectorAll('video').forEach(v => v.pause());
  boite.querySelectorAll('.aichip').forEach(b => b.setAttribute('aria-pressed', String(b === btn)));
  boite.querySelector('.aicap').innerHTML = aitunCapsuleHTML(id, boite.dataset.oral === '1');
  aitunOuvrir(boite, true);
}

/* ---------- Section « Innu-aitun » de l'accueil ---------- */

const aitunPic = cls => '<svg' + (cls ? ' class="' + cls + '"' : '') + ' viewBox="0 0 40 40" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + AI_PIC + '</svg>';

/* Catégories offertes, refaites à chaque rendu de l'accueil : [{ nom, ids }] avec seulement les mots offerts
   (le mode Classe peut en retirer). La navigation de la fiche s'en sert. */
let AI_LISTES = [];
/* Catégorie ouverte à partir de l'accueil (indice dans AI_LISTES), ou -1. */
let AI_NAV = -1;

const aitunNb = (n, un, plusieurs) => n + ' ' + (n > 1 ? plusieurs : un);

/* Tuile d'une catégorie : son illustration (ou, à défaut, trois images de ses mots), la raquette avec le nombre
   de vidéos, le nom et le compte. */
function aitunCategorie(g, i, ws, videos) {
  const offerts = new Set(ws.map(w => w.id));
  const couv = (g.couv || []).filter(id => offerts.has(id)).map(id => ws.find(w => w.id === id))
    .concat(ws.filter(w => !(g.couv || []).includes(w.id))).filter(w => w.img || w.simg).slice(0, 3);
  const compte = aitunNb(videos, 'vidéo', 'vidéos') + ' · ' + aitunNb(ws.length, 'mot', 'mots');
  return '<div class="aicat"><button type="button" class="aicmain" data-aig="' + i + '" onclick="aitunGroupe(' + i + ')" aria-label="'
    + aitunEsc(g.nom) + ' : ' + compte + '">'
    + (g.image
      ? '<span class="aicart aicimg"><img src="' + g.image + '" alt="" width="640" height="360" loading="lazy" decoding="async">'
      : '<span class="aicart" style="--k:' + (couv.length || 1) + '">' + couv.map(w => '<img src="' + (w.img || w.simg) + '" alt="" loading="lazy" decoding="async">').join(''))
    + '<span class="aitnb" aria-hidden="true">' + aitunPic() + videos + '</span></span>'
    + '<span class="aictxt"><b>' + aitunEsc(g.nom) + '</b><small>' + compte + '</small></span></button></div>';
}

/* Rendu de la section, placée au bas de l'accueil (buildHome, index.html) : une tuile par catégorie.
   trouver(id) renvoie la fiche du mot, ou rien si le mot ne doit pas être offert (mode Classe).
   Les mots ne sont pas affichés à l'accueil : la section garde la même taille quand le nombre de mots augmente. */
function aitunAccueilHTML(trouver) {
  const ranges = new Set(AI_GROUPES.flatMap(g => g.ids));
  const autres = Object.keys(AI_MOTS).filter(id => !ranges.has(id));
  const groupes = autres.length ? AI_GROUPES.concat([{ nom: 'Autres mots', ids: autres }]) : AI_GROUPES;
  const vus = new Set(); let mots = 0;
  AI_LISTES = [];
  const html = groupes.map(g => {
    const ws = g.ids.filter(id => aitunCapsules(id).length).map(trouver).filter(Boolean);
    if (!ws.length) return '';
    const caps = new Set();
    ws.forEach(w => { mots++; aitunCapsules(w.id).forEach(c => { vus.add(c); caps.add(c); }); });
    AI_LISTES.push({ nom: g.nom, ids: ws.map(w => w.id) });
    return aitunCategorie(g, AI_LISTES.length - 1, ws, caps.size);
  }).join('');
  if (!mots) return '';
  return '<section class="zone zaitun" id="zaitun" data-videos="' + vus.size + '" aria-labelledby="zai-titre"><div class="zhead">'
    + '<h2 id="zai-titre">' + aitunPic('zaipic') + '<span>Innu-aitun · La culture innue</span></h2>'
    + '<p>' + aitunTypo('Des vidéos d’archives qui montrent et racontent la culture innue, reliées aux mots du jeu. Choisis un sujet, puis passe d’un mot à l’autre pour regarder ses vidéos.') + '</p>'
    + '<p class="zaitotal">' + aitunNb(vus.size, 'vidéo', 'vidéos') + ' · ' + aitunNb(mots, 'mot', 'mots') + '</p>'
    + '</div><div class="aicats" style="--n:' + AI_LISTES.length + '">' + html + '</div></section>';
}

/* Navigation entre les mots d'une catégorie, dans la fiche, comme le sélecteur d'illustrations d'une thématique :
   flèches ‹ ›, menu des mots et position. Elle est offerte seulement quand la fiche a été ouverte à partir
   d'une tuile de la section et que le mot affiché fait partie de la catégorie. À l'oral, le menu n'écrit aucun mot. */
function aitunNavHTML(w, oral) {
  const L = AI_LISTES[AI_NAV];
  if (!L || !w) return '';
  const k = L.ids.indexOf(w.id), N = L.ids.length;
  if (k < 0 || N < 2) return '';
  const fr = typeof frOn === 'function' ? frOn() : true;
  const fl = (d, lab, car) => '<button type="button" class="snav" aria-label="' + lab + '"'
    + (k + d < 0 || k + d >= N ? ' disabled' : ' onclick="aitunAller(\'' + L.ids[k + d] + '\')"') + '>' + car + '</button>';
  const opts = L.ids.map((id, i) => {
    const m = typeof findWord === 'function' ? findWord(id) : null, n = aitunCapsules(id).length;
    const nom = oral || !m ? 'Mot ' + (i + 1) + ' sur ' + N : (i + 1) + '. ' + m.innu + (fr ? ' · ' + m.fr : '');
    return '<option value="' + id + '"' + (i === k ? ' selected' : '') + '>' + aitunEsc(nom) + (n > 1 ? ' (' + n + ' vidéos)' : '') + '</option>';
  }).join('');
  return '<div class="ainav" role="group" aria-label="Innu-aitun : ' + aitunEsc(L.nom) + '">'
    + '<p class="ainavt">' + aitunPic() + '<b>' + aitunEsc(L.nom) + '</b><span>' + (k + 1) + ' / ' + N + '</span></p>'
    + '<div class="ainavr">' + fl(-1, 'Mot précédent', '‹')
    + '<label class="ainsel"><span class="sr">Choisir un mot</span><select onchange="aitunAller(this.value)">' + opts + '</select></label>'
    + fl(1, 'Mot suivant', '›') + '</div></div>';
}

/* Raccourci du haut de l'accueil, à côté de « Comment jouer ? » (bouton #aiAcces, index.html).
   buildHome l'appelle après avoir refait l'accueil : le raccourci n'est montré que si la section existe. */
function aitunAcces() {
  const b = document.getElementById('aiAcces'), z = document.getElementById('zaitun');
  if (!b) return;
  b.hidden = !z;
  if (!z) return;
  const n = +z.dataset.videos || 0, nb = n > 1 ? n + ' vidéos' : 'une vidéo';
  b.innerHTML = aitunPic() + '<span class="dmlabel">Innu-aitun</span><span class="ainb" aria-hidden="true">' + n + '</span>';
  b.setAttribute('aria-label', 'Innu-aitun, la culture innue : ' + nb + '. Aller à la section, au bas de la page');
  b.title = 'La culture innue : ' + nb + ', au bas de la page';
}

/* Descend jusqu'à la section. */
function aitunVoir() {
  const z = document.getElementById('zaitun'), h = document.getElementById('zai-titre');
  if (!z) return;
  const doux = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion:reduce)').matches);
  z.scrollIntoView({ behavior: doux ? 'smooth' : 'auto', block: 'start' });
  if (h) { h.tabIndex = -1; try { h.focus({ preventScroll: true }); } catch (e) {} }
}

/* Tuile d'une catégorie : ouvre son premier mot (ou le mot où l'on était rendu dans cette catégorie). */
let AI_RENDU = {};
function aitunGroupe(g) {
  const L = AI_LISTES[g];
  if (!L || !L.ids.length) return;
  AI_NAV = g;
  aitunAller(L.ids.includes(AI_RENDU[g]) ? AI_RENDU[g] : L.ids[0]);
}

/* Ouvre la fiche d'un mot (Explorer), avec la bulle déjà ouverte. Rien ne joue tout seul.
   Quand le mot est sur l'illustration déjà affichée, la fiche change sans recharger la thématique
   ni faire défiler la page : on passe d'un mot à l'autre sans perdre la navigation de vue. */
function aitunAller(id) {
  if (typeof Recherche === 'undefined') return;
  const w = typeof findWord === 'function' ? findWord(id) : null, t = w && themeOf(w.scene);
  const surPlace = w && t && !document.body.classList.contains('home') && !document.body.classList.contains('about')
    && mode === 'explore' && theme === t.id && scene === w.scene && t.id !== 'tanite';
  if (surPlace) tap(id); else Recherche.fiche(id);
  if (AI_NAV >= 0) AI_RENDU[AI_NAV] = id;
  const btn = document.querySelector('#panel .aibtn') || document.querySelector('.aibtn');
  if (btn && btn.getAttribute('aria-expanded') !== 'true') aitunBascule(btn);
}

/* Retour à l'accueil (goHome, index.html) : si la fiche encore choisie fait partie de la catégorie ouverte
   depuis la section, on revient à la tuile de la catégorie plutôt qu'au haut de la page. */
function aitunRetour() {
  const g = AI_NAV, L = AI_LISTES[g]; AI_NAV = -1;
  if (!L || typeof selected === 'undefined' || !selected || !L.ids.includes(selected.id)) return;
  const t = document.querySelector('#zaitun .aicmain[data-aig="' + g + '"]');
  if (!t) return;
  t.scrollIntoView({ block: 'center' });
  try { t.focus({ preventScroll: true }); } catch (e) {}
}

if (typeof module !== 'undefined') module.exports = { AI_SOURCES, AI_CAPSULES, AI_MOTS, AI_GROUPES, AI_MODE_REVISION, aitunCapsules, aitunHTML, aitunPastille, aitunAccueilHTML, aitunNavHTML };
