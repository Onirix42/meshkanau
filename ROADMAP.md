# Meshkanau : feuille de route

Dernière mise à jour : 28 décembre 2026

Outil web gratuit et non commercial pour apprendre le vocabulaire et les bases
grammaticales de l'innu-aimun (dialecte de Uashat mak Mani-utenam), en classe
et à la maison.

- Site des élèves : https://onirix42.github.io/meshkanau/
- Sources et crédits : https://onirix42.github.io/meshkanau/#apropos
- Dépôt : Onirix42/meshkanau
- Validation de la langue : Noëlla Mckenzie (traductrice), Hubert Lessart (école Manikanetish), Virginie Michel
  (coordonnatrice des programmes, recherche et développement, ITUM)
- Direction de l'éducation d'ITUM : Yan-Daniel Vollant

## Principes

- On termine d'abord la base : genre, pluriel, possessifs, noms animés et
  inanimés, mots de liaison, verbes.
- On n'invente aucune donnée linguistique. Chaque forme a une source et un
  statut : « validé » ou « à valider ».
- Le matériel existant passe avant le programme : le classement reste souple,
  sans niveaux scolaires imposés.
- Sons du dialecte de Uashat seulement, sans synthèse vocale.
- Images : aucune image trouvée sur le Web. Illustrations produites dans le
  style de l'appli, et photos d'objets culturels innus prises par Eric Boily.
- `main` n'affiche que ce qui est prêt pour les élèves.

---

## Phase 0 — Stabilisation, droits et règles de travail (immédiat)

### Règles de travail
- [ ] Toujours faire `git pull` avant de modifier un fichier, localement ou sur GitHub.
- [ ] Ne jamais travailler directement sur `main` : une branche par chantier
      (`chantier-grammaire`, `chantier-virginie`, etc.).
- [ ] Fusionner dans `main` seulement après test et confirmation.
- [x] Changer le numéro `?v=` des scripts `js/*.js` dans `index.html` et
      `classe.html` à chaque modification d'un fichier `js/` : sinon le
      navigateur garde l'ancien fichier en cache et le jeu peut n'afficher que
      l'en-tête (incident de la fusion de la famille, 24 nov. 2026).
- [x] Ajouter `ROADMAP.md` à `main` (sans effet sur le site des élèves).
- [ ] Attendre le retour d'innu-aimun.ca avant toute saisie linguistique
      (genre, catégorie, pluriel).
- [ ] Ne jamais extraire le contenu d'innu-aimun.ca par script (extraction interdite).

### Droits d'utilisation et autorisations
- [x] Page #apropos en ligne : sources, sons lus depuis leurs sites d'origine,
      illustrations générées par IA.
- [x] Présenter le courriel de demande à Yan-Daniel Vollant (rencontre de la
      semaine prochaine).
- [ ] Avec Yan-Daniel, vérifier ce que couvre l'entente sur l'éducation entre
      ITUM et Tshakapesh.
- [ ] Obtenir une autorisation écrite pour les sons :
  - [ ] Leçons d'innu (Institut Tshakapesh, Université Carleton / atlas-ling.ca,
        Université Memorial)
  - [ ] Atlas linguistique algonquien (phrases de Doris Vollant) : même équipe
        que les Leçons (atlas-ling.ca, Carleton), dans la même demande. Si l'Atlas
        n'est pas autorisé, retirer ces sons et mettre à jour #apropos.
  - [ ] Demander comment les créditer et si on peut copier les fichiers pour
        le mode hors ligne
  - [ ] Demander quels autres titulaires de droits consulter
- [ ] Conserver les réponses écrites dans le dossier du projet.
- [ ] Ne pas copier les MP3 dans le dépôt et ne pas les mettre en cache avant
      l'autorisation.
- [ ] Décider avec Yan-Daniel si le dépôt reste dans le compte personnel ou
      passe sous ITUM.
- [x] Illustrations des affiches de Virginie : trouvées sur Google. Elles ne vont
      ni dans l'appli, ni dans le dépôt, ni dans les instructions données à l'IA.
- [x] Ne pas mettre les PDF des affiches dans le dépôt ni sur le site public.
- [ ] Vérifier l'origine des illustrations qui ne sont pas indiquées comme faites
      par IA (couleurs, chiffres, calendrier).
- [ ] Vérifier que les conditions de l'outil de génération permettent de publier
      les images.
- [ ] Photos d'objets culturels : obtenir l'accord écrit de l'équipe de Virginie
      Michel (ou du propriétaire de l'objet) pour photographier et publier
      chaque objet, et savoir comment le créditer.
- [ ] Demander quels objets ne doivent pas être photographiés ni diffusés
      (objets sacrés, de cérémonie ou personnels).
- [ ] Préparer un formulaire de consentement pour les futurs enregistrements
      faits à Uashat.
- [ ] Compléter #apropos :
  - [ ] nommer les producteurs des sons (Tshakapesh, Carleton, Memorial);
  - [ ] ajouter « outil éducatif gratuit et non commercial »;
  - [ ] préciser qui a fourni les fiches papier;
  - [ ] indiquer l'origine des illustrations restantes (fruits et légumes…);
  - [ ] ajouter une mention pour les photos d'objets culturels
        (« Photo : Eric Boily. Objet : [prêteur ou collection] »);
  - [x] ajouter #fruits aux adresses directes;
  - [ ] ajouter « utilisés avec l'autorisation de… » une fois l'autorisation reçue.

### Document pour Virginie
- [ ] Remplacer le passage sur le programme par le paragraphe « Enrichir
      l'application à partir du matériel existant ».
- [ ] Ajouter la signature, puis l'envoyer.

---

### Refonte de la page d'accueil (branche `refonte-accueil`)
- [x] Retirer les encadrés d'activités qui ressemblaient à des boutons.
- [x] Bandeau court avec « Comment jouer ? » (fenêtre d'aide) et « Pour les enseignants ».
- [x] Thématiques en premier, regroupées en sections.
- [x] Nom innu et nombre de mots sur chaque carte (tirés des données).
- [x] Défis propres à un thème lancés directement depuis la carte
      (Plateau, Muffins, Panier, Trier).
- [x] Faire valider les noms des sections avec Virginie (et leur version innue).
- [x] Tester avec des élèves (Hubert), sur tableau interactif et sur tablette.
- [x] Fusionner dans `main` (30 octobre 2026).
- [ ] Plus tard : recherche de mots, quand le matériel de Virginie sera intégré.

### Nouveau nom : Meshkanau (branche `nom-meshkanau`)
- [x] Titre « Meshkanau » (« chemin »), sous-titre « Apprendre la langue
      innu-aimun avec les sons de Uashat Mak Mani-utenam ».
- [x] Retirer « Missions » partout dans l'appli : le mot rappelle les missions
      religieuses pour certains Innus. Les activités s'appellent « défis ».
- [x] Faire confirmer la graphie et le sens de « Meshkanau » par Hubert et
      Virginie (usage à Uashat).
- [x] Acheter les domaines meshkanau.ca et meshkanau.com.
  - [ ] Décider avec Yan-Daniel au nom de qui les enregistrer (Eric ou ITUM).
  - [ ] Relier le domaine principal à GitHub Pages (fichier `CNAME`, HTTPS) et
        rediriger l'autre domaine vers lui.
- [x] Renommer le dépôt `missions-innu-aimun` : c'est maintenant `meshkanau`
      (onirix42.github.io/meshkanau).

### Mode Classe (directement dans `main`, 20 novembre 2026)
Demande d'Hubert : garder les élèves concentrés sur l'exercice voulu.
- [x] Réglage dans l'adresse : `?classe&themes=…&act=…&mode=oral|ecrit&sans=…`,
      sans compte ni serveur. Le paramètre `?ecrit` reste valable hors du mode Classe.
- [x] Une thématique ouvre directement l'activité; plusieurs : accueil filtré.
      Une seule thématique et une seule activité : l'élève arrive dans l'exercice.
- [x] Page enseignant en quatre blocs (30 nov. 2026) : Mode de jeu, Thématiques et activités
      (fusionnés, activités réglables thématique par thématique : `act=cuisine.find,…`),
      Singulier ou pluriel, Aides affichées. Les anciennes adresses restent valables.
- [x] Aides retirables une à une : traductions et bouton « Afficher la traduction »,
      consignes en français, lexique, indices grammaticaux, « Afficher ce mot » (oral).
- [x] Bandeau « 🏫 Mode Classe »; réglage gardé 3 h dans l'onglet; sortie par appui
      de 3 secondes sur « 🔒 Quitter ». Les réglages de l'iPad ne sont pas modifiés.
- [x] Page `classe.html` (même look) : cartes des thématiques, activités, mode, aides,
      code QR créé sur place (qrcode-generator, MIT), plein écran pour le TBI,
      « Copier le lien », « Essayer ».
- [x] Registre `CLASSE_REGLAGES` (`js/classe.js`) et catalogue partagé
      (`js/catalogue.js`) : un nouveau réglage s'ajoute à un seul endroit.
- [x] Tester avec Hubert : Cuisine → 🎯 Trouver le repère → Oral → sans consignes,
      sur deux iPad (son sur le Wi-Fi de l'école, aucun texte français visible).
- [x] Valider avec Hubert la liste des aides et ce que couvrent les « consignes ».
- [ ] Ajouter les réglages singulier/pluriel et possessifs quand les phases 2 et 3
      seront prêtes.
- [ ] Ne pas imprimer de codes QR avant le passage au domaine meshkanau.ca
      (l'adresse github.io changera); les projeter au tableau en attendant.
- [ ] Plus tard : réglages enregistrés dans `classe.html` (favoris de l'enseignant).
- [ ] Proposer aux techniciens l'Accès guidé de l'iPad pour garder l'élève dans Safari.

### Mode Classe, version 2 (branche `classe-v2`, 26 décembre 2026)

- [x] Page réordonnée pour les enseignants : le mode de jeu, puis les thématiques, puis
      les activités offertes sous les thématiques choisies. Les options avancées sont
      repliées. Même format d'adresse et de code QR : les anciens liens restent valables.
- [x] Défis de lecture en mode Oral (27 décembre 2026) : ils restent visibles sous la
      thématique, grisés et marqués « mode Écrit », avec un bouton pour passer au mode
      Écrit ou Au choix. La liste des activités suit exactement celle du jeu (`TRAY_ORAL`
      dans `js/catalogue.js` pour « Prépare… » en mode oral).
- [ ] Essai par Hubert Lessart et les enseignants au retour de janvier 2027.

### Cartons à imprimer (branche `cartons-imprimables`, fusionnée dans `main` le 27 décembre 2026)

- [x] Page `cartes.html` : choix des thématiques, du type de carton (image et fiche,
      image et dos Meshkanau, image, mot et dos Meshkanau) et des options (en double,
      recto seulement); aperçu des feuilles avant l'impression; PDF créé dans le navigateur.
- [x] 797 cartons numérotés de 1 à 797 (`js/cartes-numeros.js`), 12 par feuille Lettre,
      63,5 mm de côté, une thématique à la fois. Un numéro attribué ne change plus.
- [x] Jours et mois dessinés pour les cartons (les images du jeu ne sont pas modifiées).
- [ ] Essai d'impression sur papier cartonné : alignement recto verso, netteté des images.
- [x] Lien vers `cartes.html` depuis l'accueil (pied de page et « Comment jouer ? »).
- [x] Lien vers `cartes.html` au bas de la page du mode Classe (`classe.html`).
- [x] Lien direct vers la fiche d'un mot par son numéro de carton (`index.html#mot=426`,
      `Recherche.lien` dans `js/recherche.js`), pour les codes QR des cartes à collectionner.
- [x] Quatrième type, « Carte à collectionner » (branche `cartes-a-collectionner`) : carte de
      63,5 × 88,5 mm, 9 par feuille, avec le numéro de carton, le code QR vers la fiche du mot
      et le dos Meshkanau; règles de trois jeux en PDF dans `docs/`. Décision : pas de rang ni de
      total par thématique sur la carte (« N° 6 de 22 »), qui perdraient leur sens à l'ajout de mots.
- [x] Chronique « Derrière le mot » sur la carte à collectionner, quand le jeu en a une (branche
      `cartes-derriere-le-mot`, fusionnée dans `main` le 27 décembre 2026) : encadré sous la traduction, 69 cartes au 27 décembre 2026,
      dont 38 propositions à valider.
- [ ] Essai d'impression des cartes à collectionner : coupe aux repères, lecture des codes QR
      sur papier, alignement recto verso.
- [ ] Retirer la mention « Test, mots à valider » du pied de page après la validation
      de Noëlla Mckenzie, Hubert Lessart et Virginie Michel.
- [ ] À décider : mots présents dans deux thématiques (Mishtikᵘ, Utshekatakᵘ, Shiutakan,
      Tutush-pimi, Katakumakanishit, Pakashimu-anakapeshakan…), qui donnent deux cartons.

### Défis et activités : interface revue (branche `defis-ui`, 26 décembre 2026)

- [x] Glisser-déposer partagé (`js/glisser.js`) pour les défis où l'on place, trie ou
      range; toucher reste toujours possible. Sur téléphone, le glisser est désactivé
      là où la page doit défiler.
- [x] Pas de mode « Grand écran » : sur ordinateur et au TBI, la taille se règle avec le zoom
      du navigateur (Ctrl ou Cmd + et −). L'affichage ne dépend jamais de la hauteur de la
      fenêtre sur ordinateur, pour que ce zoom agisse toujours.
- [x] Cibles tactiles d'au moins 44 px, tailles de texte minimales, mots longs ajustés
      à la ligne, consignes « Glisse ou touche… » harmonisées.
- [ ] Essai sur de vrais appareils (iPad, téléphone, TBI) : les tests ont été faits dans
      un navigateur simulé.

### Défis à contenant et « Fruit ou légume ? » (branche `defis-ux`, 28 décembre 2026)

Demande d'Eric : revoir les défis les moins soignés, avec un vrai contenant où
l'on dépose les images, dans l'esprit de « Prépare le panier » (Les mots qui
relient) et de « Trie les noms ». Branche à essayer; pas encore fusionnée.

- [x] Plateau (cuisine), panier (fruits et légumes), sac (école) et canot
      (campement) : une seule carte avec la commande, le contenant dessiné, les
      boutons et les images à choisir (`js/contenants.js`). Les images se glissent
      dans le contenant ou se touchent; on les retire en les touchant ou en les
      glissant dehors. L'ancien encadré pointillé avec vignettes est retiré.
- [x] Quatre illustrations générées au crayon de couleur : `img/ct_plateau.webp`,
      `img/ct_sac.webp`, `img/ct_canot.webp`, `img/ct_bol.webp`. Le panier
      reprend `img/li_panier.webp`.
- [x] Campement : le défi parle maintenant du canot (« Ton canot est prêt »).
      Le canot et le sac d'école ne sont plus demandés dans les commandes, puisqu'ils
      servent de contenant.
- [x] Après trois essais, le bon contenu s'affiche dans le contenant; on touche
      les images pour réentendre les mots.
- [x] Prépare les muffins : les ingrédients vont dans un bol et le matériel sur
      le plateau. Le contenant et le bouton Vérifier sont placés au-dessus de la
      liste, pour rester à l'écran.
- [x] Nouveau défi 🍎 Fruit ou légume ? (thématique Les fruits et les légumes,
      oral et écrit) : huit aliments, deux paniers étiquetés. Il remplace
      l'ancienne branche `thematique-fruits-legumes`, supprimée.
- [x] Sur téléphone : toucher seulement, contenant et boutons gardés en haut
      de l'écran pendant que la page défile.
- [x] Défis laissés tels quels après revue : Trie les noms, Prépare le panier
      (Les mots qui relient), Place la fillette, Le bon pluriel, Construis le
      nombre, La date d'aujourd'hui, Nomme la forme et la couleur, Reconnais le
      plumage, les défis des lettres et les six jeux.
- [ ] Valider les quatre illustrations (plateau, sac, canot, bol).
- [ ] Valider le classement fruit ou légume : il suit la fiche (citrouille avec
      les fruits, tomate avec les légumes). Les noms des deux catégories n'ont
      pas d'enregistrement.
- [ ] Essai sur de vrais appareils (iPad, téléphone, TBI) : les tests ont été
      faits dans un navigateur simulé.

### Défi « L'horloge » (28 décembre 2026, fusionné dans `main`)

Lire l'heure sur une horloge à aiguilles en revoyant les nombres (thématique Les
chiffres, `js/horloge.js`).

- [x] Trois étapes de six manches : petite aiguille (heures), grande aiguille
      (minutes, de 5 en 5), les deux aiguilles. « Règle l'horloge », puis « Lis
      l'horloge ». Heures en orange, minutes en vert.
- [x] Oral et écrit. À l'oral, seuls les nombres enregistrés sont demandés.
- [x] Corrections qui nomment l'erreur : heure suivante lue trop tôt, aiguilles
      inversées, nombre de l'horloge lu au lieu de compter par 5.
- [x] Après la correction, forme de l'heure du dictionnaire (1 à 10), midi,
      minuit, demi-heure. Aucune phrase « heure + minutes » n'est formée.
- [x] Bouton « Défis » : nombre de défis offerts dans la thématique.
- [x] À propos, « Utiliser l'appli en classe » : ramené à l'essentiel; le détail
      de chaque défi reste dans « Comment jouer ? ».
- [x] Fusionné dans `main` le 28 décembre 2026, à la demande d'Eric (branche
      `defi-horloge`).
- [ ] Essai sur iPad et au TBI.
- [ ] Validation : `docs/horloge-validation.md` (dire l'heure avec les minutes,
      11 et 12 heures, nom de la petite aiguille).
- [ ] Après validation : faire construire « Nishtutipaikana takuan », puis
      l'heure avec les minutes.

### « Derrière le mot » (directement dans `main`, 24 novembre 2026)
Volet facultatif des fiches : un petit dessin au trait et une courte explication
sur la provenance du mot. Il enrichit la fiche sans nuire au jeu.
- [x] Couleurs (13 fiches), mois (12) et jours (7), d'après les fiches V6-f, V4-f
      et V3-f d'Yvette Mollen (2017) et la liste « Months of the Year ».
- [x] Explorer : bouton « Derrière le mot » sous la fiche, fermé par défaut, sans son.
      Défis : jamais pendant la question, seulement après la correction.
- [x] Texte oral (sans mot innu écrit) et texte écrit (avec les mots apparentés).
- [x] Dessins au trait monochromes, hors de la pastille; pas de dessin quand il
      serait trompeur ou délicat (vésicule biliaire, tabac, sang du rouge vin…).
- [x] Réglage du mode Classe pour retirer le volet (`sans=derriere`).
- [x] Contenu dans `js/derriere.js` : une entrée par mot, réutilisable pour
      d'autres thématiques.
- [ ] Faire valider les explications à Uashat (Noëlla, Hubert, Virginie) et passer
      le statut à « validé ». Questions ouvertes : septembre (deux explications),
      origine d'Epishiminishkueu, dimanche (minashtau).
- [ ] Tester avec Hubert : les élèves ouvrent-ils le volet? Le dessin distrait-il?
- [ ] Plus tard : courtes paroles enregistrées par des personnes de la communauté
      (avec consentement), et d'autres thématiques mot par mot.
- [ ] Plus tard : volet après la correction du défi « La date d'aujourd'hui ».

### Bulle « Innu-aitun » (branche `bulle-innu-aitun`, fusionnée dans `main` le 27 décembre 2026)
Bulle culturelle facultative sur certaines fiches : une courte vidéo d'archives liée
au mot. Meshkanau relie ainsi un mot à ce que la communauté a filmé à son sujet.
- [x] Bulle sur le modèle de « Derrière le mot » : fermée par défaut, rien ne joue
      ni ne se charge tout seul; jamais pendant une question de défi, seulement
      en exploration et après la correction.
- [x] Bien en vue sur la fiche : bouton vert « Innu-aitun » dans le coin supérieur
      droit, à l'opposé de la pastille « Explorer »; la bulle s'ouvre dessous,
      au-dessus de l'image. Après un défi : volet replié sous la correction.
- [x] Plusieurs vidéos pour un même mot, avec un bouton par sujet; une même vidéo
      peut servir à plusieurs mots.
- [x] Chaque vidéo joue en entier, normalement, dans la bulle. Quand le passage
      lié au mot arrive tard, l'amorce dit où il est; un avis précède les
      vidéos de chasse et de préparation du gibier.
- [x] Symbole des capsules culturelles : une raquette (asham), sur le bouton.
- [x] La raquette signale aussi, dans les résultats de la recherche, les mots
      qui ont une capsule.
- [x] Sous-titres français de l'archive (`node outils/aitun-sous-titres.js`).
- [x] Crédit sous chaque vidéo; source citée dans #apropos.
- [x] Réglage du mode Classe pour retirer la bulle (`sans=aitun`); lien vers le
      site d'origine masqué en mode Classe.
- [x] Contenu dans `js/aitun.js` : archives, capsules et liens mot → capsules.
- [x] Premières capsules : huit vidéos de Nametau innu pour sept mots (Asham,
      Ush, Kun, Mishkumi, Tshishikau-pishimᵘ, Uapush, Nissi-pishimᵘ).
- [x] Suite : les quinze autres paires de l'analyse, soit 23 capsules pour
      20 mots (Patshuianitshuap, Nutin, Utshekatakᵘ, Kashkuan, Epishiminishkueu,
      Uinashkᵘ, Amishkᵘ, Atikᵘ, Nishk, Innineu, Nukum,
      Katshishkutamatsheutshuap, Kanikamusht; deuxième vidéo pour Asham et Ush).
- [x] Le collet à perdrix passe de Uapineu (la perdrix blanche) à Innineu
      (la perdrix de savane), 27 déc. 2026.
- [x] Uapush : troisième vidéo, « La préparation et la recette » (10 min 45 s),
      avec un avis; 24 capsules en tout. Fusion dans `main` à la demande
      d'Eric Boily, les capsules restant « à valider ».
- [x] Lot 2 (27 déc. 2026, directement dans `main` à la demande d'Eric Boily) :
      dix vidéos de plus pour vingt mots de plus, soit 34 capsules pour
      40 mots. Nouvelles vidéos : baleines d'Essipit (Mishtamekᵘ), neige du
      printemps (Shikuan), allumer un feu (Ishkuteu, Mit, Unatsheshkᵘ), grands
      froids (Utshemitunan, Tshishe-pishimᵘ, Takau), petite-fille (Nussima,
      deuxième vidéo de Nukum), chasse aux canards (Inniship,
      Shiship-pishimᵘ), branches (Utikuan), signes de pluie (Tshimuan),
      passage à l'hiver (Utapanashkᵘ, Shakaikan), itinéraire (Shipu,
      Meshkanau). Vidéos déjà en ligne reliées à un mot de plus : Nakuakan
      (collets à marmotte et à perdrix), Tishunakan (piège à lièvre),
      Nitanishkutapanukuma (visite à l'arrière-grand-mère).
- [ ] Obtenir la confirmation écrite de Céline Bellefleur : lecture à partir de
      l'hébergement actuel, sous-titres français, images d'aperçu,
      formule de crédit, copie de sauvegarde; vérifier si l'accord du Musée
      régional de la Côte-Nord ou de l'ONF est aussi nécessaire.
- [ ] Faire valider les 34 capsules (Virginie, Noëlla, Hubert) : parler entendu,
      convenance pour les élèves, amorces (`docs/innu-aitun-validation.md`).
- [x] Décision d'Eric Boily (27 déc. 2026) : toutes les vidéos sont gardées, y
      compris les scènes de chasse et de préparation du gibier; ce sont des
      vidéos culturelles, à conserver pour la mémoire innue.
- [ ] À faire confirmer par l'équipe (parler, amorces, droits) : chasse au caribou et tente à suer (Atikᵘ), chasse
      aux outardes (Nishk), capture de la perdrix (Innineu), blague d'adulte à
      la fin du collet à marmotte (Uinashkᵘ), mention du pensionnat (école),
      droits sur la musique du concert de Kashtin (Kanikamusht), images de la
      préparation du lièvre (Uapush). Lot 2 : canard plumé (Inniship,
      Shiship-pishimᵘ), récit de tirs à la carabine sur les baleines
      (Mishtamekᵘ), chasse située « en mai » pour le mois d'avril, peau de
      castor grattée (grands froids), récit d'une grossesse (Nussima).
- [ ] Essayer sur iPad et sur le réseau de l'école (lecture, sous-titres, débit).
- [ ] Après validation : passer les capsules à « validé » et mettre
      `AI_MODE_REVISION` à `false`.
- [ ] Ensuite : les autres vidéos de l'archive (deuxièmes vidéos pour Asham,
      Ush, Patshuianitshuap, Nutin et Atikᵘ; phoque, fruits de mer,
      communautés), puis les archives
      d'ITUM, d'Eric Boily et de membres de la communauté (une entrée par
      archive dans `AI_SOURCES`, avec l'autorisation et le consentement des
      personnes filmées ou de leur famille).
- [x] Section « Innu-aitun · La culture innue » au bas de l'accueil (27 déc. 2026,
      directement dans `main` à la demande d'Eric Boily) : les mots qui ont une
      capsule, en petites tuiles (image, raquette et nombre de vidéos), rangés en
      quatre groupes : le temps et les saisons; le campement et les déplacements;
      les animaux, la chasse et la trappe; la famille et la communauté. Un toucher
      ouvre la fiche avec la bulle ouverte; le retour ramène à la tuile. En mode
      Classe : seulement les mots des thématiques de la séance, rien si la bulle
      est retirée.
- [x] Raccourci vers la section dans le haut de l'accueil, à côté de « Comment
      jouer ? » : bouton vert « Innu-aitun », avec la raquette et le nombre de
      vidéos (27 déc. 2026, fusionné dans main).
- [x] Section revue (28 déc. 2026, fusionné dans main) : l'accueil ne montre plus les 40 mots, mais quatre tuiles, une par
      catégorie, avec une illustration, le nombre de vidéos et le nombre de mots. La
      section garde la même taille quand des mots s'ajoutent.
- [x] Dans la fiche ouverte à partir d'une tuile : navigation ‹ mot › avec un menu
      des mots de la catégorie, comme le sélecteur d'illustrations. Le retour à
      l'accueil ramène à la tuile de la catégorie.
- [x] Une illustration dessinée par tuile, dans le style des thématiques
      (28 déc. 2026, `img/themes/aitun_*.webp`) : un grand-père montre le ciel du
      soir à sa petite-fille; un homme en raquettes tire une tabagane chargée
      devant la tente; un grand-père montre un collet à lièvre à un garçon; une
      grand-mère raconte une histoire aux enfants, l'été, devant l'école.
- [ ] Faire valider les quatre illustrations (personnes, vêtements, tente,
      tabagane, collet, village) avec les capsules, pour le 4 janv. 2027.
- [ ] Plus tard : parcourir les capsules par vidéo (une vidéo, les mots qu'elle
      illustre).

## Phase 1 — Modèle de données : genre et noms dépendants

- [x] Ajouter à chaque mot : identifiant unique, catégorie, source, statut
      (9 nov. 2026, statut « à valider » pour tous).
- [x] Prévoir pour chaque mot des champs séparés : audio du mot, phrase
      d'exemple (innu), traduction, audio de la phrase, source et statut de la
      phrase (champs vides jusqu'à la phase 5). (fait, champ `ex`)
- [x] Remplir le genre (animé ou inanimé) à partir du dictionnaire innu-aimun.ca
      (9 et 10 nov. 2026) : 244 mots sur 321. Restent les mots introuvables ou
      à genre double, listés dans « Pour les enseignants ».
- [x] Règle des noms à deux genres (30 nov. 2026) : quand le dictionnaire écrit
      « NA/NI GEN ni, MUSH na », on garde la valeur GEN (usage général). Appliquée à
      11 mots; Shapumin (pas de GEN) et Utashtan (E na, O ni, validé par Noëlla)
      restent à deux genres.
- [x] Repérer les noms dépendants (parties du corps, parenté) : pastille
      « Nom dépendant » (NAD, NID). Parenté : à faire avec une future thématique.
- [x] Trancher ushkush / ussun (« son nez ») : on garde ushkush (rencontre
      avec les enseignants d’innu-aimun, 2 nov. 2026).
- [x] Valider les mots en attente de Fruits et légumes (dont ka uishakak min et
      kushimash, présents dans le cahier de Virginie). Traductions confirmées
      dans le dictionnaire le 10 nov. 2026; validation de Noëlla Mckenzie le 18 nov. 2026
      (une question reste sur la carotte).
- [x] Étendre « Animé ou inanimé ? » aux thématiques dont le genre est connu :
      corps, calendrier, transport, bâtiments, arbres, petits fruits, vêtements, cuisine, fruits et légumes
      (genre « à valider » par l'équipe).
- [x] Sons du dialecte central du dictionnaire pour les mots qui en avaient
      (24 mots ajoutés le 10 nov. 2026). Les autres mots restent à enregistrer.

## Phase 2 — Pluriels

Branche `phase2-pluriel` (25 nov. 2026), à tester et à valider avant la fusion.

- [x] Mots du jeu standardisés au singulier (chaussures, petits fruits, mitaines,
      gants, bas, cheveux), sauf les mots toujours au pluriel (lunettes, bretelles,
      ancêtres, jumeaux, mes enfants, ma parenté, farine, thé).
- [x] Ajouter le pluriel de chaque nom : règle -at / -a d'innu-aimun.ca et fiches
      G5-f, G6-f (`js/pluriel.js`), sans extraction du dictionnaire. Formes « à valider ».
- [x] Pluriels validés au complet avec Noëlla Mckenzie le 25 nov. 2026 (`docs/pluriel-validation.md`).
- [x] Gestion intelligente du pluriel dans toutes les thématiques : noms sans pluriel
      (parties uniques du corps, non comptables), obviatif (son sourcil), formes
      irrégulières (ush → uta), pluriels à confirmer.
- [x] Visualisation des marques : animation du mot (● Un ↔ ●●● Plusieurs), ajout en
      couleur, petit ᵘ qui devient u; module générique `js/morpho.js`, réutilisable
      pour les possessifs et les verbes.
- [x] Réglage « Singulier ou pluriel » du mode Classe.
- [x] Tuile « Un ou plusieurs ? » dans « Comprendre la langue » (planches + at, + a et
      surprises), défi « ➕ Pluriel » sur les cartes de l'accueil et dans « Comment jouer ? ».
- [ ] Autres tuiles « Comprendre la langue » : possessifs, verbes…
- [ ] Clarifier avec Virginie les terminaisons entre parenthèses du cahier
      ((an), (i), (a)).
- [x] Mode d'entraînement singulier ↔ pluriel : défi « ➕ Le bon pluriel » (mode écrit).
- [x] « ➕ Le bon pluriel » repensé (26 nov. 2026) : étape 1 le genre (NA ou NI), étape 2 la
      tuile -at ou -a à glisser au bout du mot. Rétroaction sur l'obviatif quand un nom animé
      reçoit -a (la forme existe, mais ce n'est pas le pluriel). Images de détail du corps.
- [ ] Niveau suivant du pluriel : image d'un ou de trois personnages, ou phrase avec un verbe
      (ex. « je les vois »), à valider avec Noëlla avant de l'ajouter.
- [ ] Faire valider par Noëlla l'explication de l'obviatif affichée dans le défi.
- [ ] Enregistrer les pluriels à Uashat (seuls quelques-uns le sont).
- [x] Noms participes en ka- (NAP, NIP) : pluriel retiré du jeu le 30 nov. 2026 (remarque de
      Hubert Lessart : ils ne suivent pas la règle -at / -a). Plus de bouton Un | Plusieurs ni de
      défi pour ces mots; Kashkanamekush (capelan) retiré aussi. Formes remises « à valider »
      dans `docs/pluriel-validation.md` (directement dans `main`).
- [ ] Travailler avec les locuteurs une règle de pluriel pour les NAP et les NIP, puis remettre
      les formes validées dans `js/pluriel.js`.
- [ ] Adapter les défis existants (plateau, panier, muffins) au pluriel. Fait pour les
      muffins (les petits fruits restent au pluriel, comme dans la recette).

## Lettres et sons (branche `phase-alphabet`, 30 novembre 2026)

Tuile « Lettres et sons » (Innu-kapapeikushteshiti) dans « Comprendre la langue »,
en une seule phase, sans attendre la fiche de Virginie. Grille de validation :
`docs/alphabet-validation.md`.

- [x] Données : `js/sons.js` (11 lettres et 4 sons combinés : sh, ss, tsh, ᵘ),
      découpage des mots de Meshkanau en sons, débuts entendus notés à la main,
      rapport `node outils/couverture-sons.js`. Sons de Uashat seulement.
- [x] Explorer : paires d'images à écouter (oral); rangées Voyelles, Consonnes et
      Sons combinés avec trois mots surlignés (écrit); « Les surprises de l'écrit ».
- [x] Défis à l'oreille : Le même début, L'intrus à l'oreille, Quel son entends-tu ?
- [x] Défis de lecture : La chasse aux lettres, Le son disparu, Mot en morceaux.
- [x] Accueil, Comment jouer, mode Classe, sources dans #apropos, police Andika,
      ᵘ jamais mis en majuscule, saisie w → ᵘ et n' → ń.
- [ ] Hubert valide à l'oreille les débuts entendus et les mots-vedettes.
- [ ] Noëlla ou Virginie valident Innu-kapapeikushteshiti, Kauashkamueshiti et
      Kananapeushteshiti, et les surprises marquées « à valider ».
- [ ] Critère de fusion : une partie complète de chaque défi d'écoute, jouable
      sans lire.
- [ ] Enregistrements manquants : mots avec h (ehe…) et pronoms en ń.
- [ ] Illustration de la tuile (`img/themes/alphabet.webp`).
- [ ] Plus tard : « Les jumeaux » (paires de mots qui ne changent que par un son).

## Jouer avec la langue (directement dans `main`, 1er décembre 2026)

- [x] Section d'accueil « Jouer avec la langue » sous « Comprendre la langue », avec deux tuiles et le mode Classe (`paires=`, `long=`, `jmots=`).
- [x] 🃏 Trouve les paires : Image ↔ mot, Image ↔ son, 3 à 12 paires, une thématique ou toutes.
- [x] 🟩 Devine le mot : six essais, une case par son (tsh, sh, ss, ᵘ), trois longueurs.
- [x] Bouton Retour du navigateur : accueil, thématiques, jeux et À propos sont des pages de l'historique; un lien direct vers une thématique place l'accueil dessous.
- [ ] Premier essai en classe (primaire et secondaire) et retours des élèves.
- [ ] Titres en innu-aimun des jeux avec Virginie Michel; ne garder que les mots validés quand la liste sera assez longue.
- [x] Série 2 (branche `jeux-serie-2`, fusionnée dans `main` le 26 déc. 2026) : quatre jeux avec trois tailles (`taille=` en mode Classe).
  - [x] 🧩 Mots croisés : les définitions sont des images, une case par son.
  - [x] 🔎 Mots cachés : les mots à trouver sont des images, grille de sons.
  - [x] 🎲 Loto des sons : jeu d'écoute avec mots intrus.
  - [x] ⚡ Vite, l'image ! : jeu de rapidité (mot entendu ou écrit), temps moyen et record sur l'appareil.
- [ ] Série 2 : essai en classe; vérifier que le chrono motive sans stresser les plus jeunes.

## Phase 3 — Possessifs

- [x] Tuile « À qui ? » dans « Comprendre la langue », après « Un ou plusieurs ? »
      (branche `phase3-possessif`, 8 déc. 2026) : Niń, Tshiń, Uiń seulement.
  - [x] 3A : dix noms du corps (NID); 3B : dix noms de la famille (NAD, -a avec Uiń).
  - [x] Mêmes personnages que la famille et les pronoms (img/ps_*.webp, recadrés de img/pr_*.webp).
  - [x] Explorer avec sélecteur Niń | Tshiń | Uiń (animation du préfixe, js/morpho.js).
  - [x] Cinq défis : À qui ? et À toi de dire (oral et écrit); Le bon mot,
        Le bon préfixe, Range les mots (écrit). Offerts dans le mode Classe.
  - [x] Lien « Niń · Tshiń · Uiń » dans l'Explorer des thématiques corps et famille.
- [ ] Faire valider les 60 formes : docs/possessif-validation.md (toutes « à valider »).
- [ ] Enregistrer à Uashat les 40 formes sans son.
- [ ] Ensuite : objets familiers (-im), puis nous, vous, leur.

## Phase 4 — Matériel de Virginie et nouvelles thématiques

- [ ] Transcrire le cahier (94 pages, environ 400 mots) dans le tableur :
      page | innu | fr | thème(s) | déjà dans l'appli ? | catégorie | pluriel |
      provenance et autorisation | audio Uashat ? | statut | notes
- [ ] Repérer les doublons dans le cahier et avec les mots de l'appli, sans
      fusion automatique.
- [ ] Questions pour Virginie :
  - [ ] traductions françaises;
  - [ ] graphies (kaipitshiminet / kaiapitshiminet,
        kamitshinanusht / kaminnanusht);
  - [ ] prononciation de Uashat.
- [ ] Ranger les mots dans les thèmes existants, dans de nouveaux thèmes ou dans
      la réserve « À classer ».
- [ ] Thématiques candidates : nombres (construction avec ashu), formes (à
      confirmer), animaux, village et école, saisons et météo.
- [x] Nouvelle thématique Manitushat (les bestioles), cahier p. 38-39 : 16 mots
      illustrés et 2 mots dans le lexique, genre et sons vérifiés dans le
      dictionnaire (19 nov. 2026). Reste la validation par l'équipe.
  - [x] Kakanukatet = maringouin; Shatshimeu, mot général pour les
        moustiques qui piquent, garde l'image de la tipule; ajout de Kapeshkutshemuess (mouche
        noire) et Pikush (brûlot), précisions de l'équipe du 19 nov. 2026.
  - [x] Genre de Kapeshkutshemuess (NAP) et de Pikush (NA), vérifié dans le
        dictionnaire le 19 nov. 2026.
  - [ ] Son de Uashat de Kapeshkutshemuess et de Pikush : aucun
        enregistrement dans le dictionnaire ni dans les Leçons d'innu; à
        enregistrer à Uashat.
- [x] Cahier de Virginie, premier lot (branche `chantier-virginie`, 30 nov. 2026) :
      nouvelles thématiques « Les objets de la maison » (39 mots), « La météo et
      les saisons » (Eshi-tshishikat, 20 mots) et « Le territoire et les
      paysages » (Innu-assi, 12 mots, dont la fiche Meshkanau, « le chemin »);
      ajouts en cuisine (4), animaux (3), poissons (« D'autres animaux de la
      mer », 4) et bâtiments (piscine). Bulle « le chemin » dans l'entête avec
      le son « meshkanat » (Atlas linguistique, Doris Vollant, Uashat).
      Sections de l'accueil revues : À la maison, Le territoire, Les animaux,
      Dans la communauté (bâtiments et transport). Sons : Leçons d'innu et
      Atlas linguistique seulement; aucune image du cahier n'est reprise.
  - [ ] Validation par Noëlla Mckenzie : sens, graphie et genre des mots
        (le cahier n'a pas de traduction), titre innu des objets de la maison.
  - [ ] Sons à enregistrer à Uashat pour les mots sans enregistrement, dont
        « meshkanau » seul pour la bulle de l'entête.
  - [ ] Verbes et actions du cahier : plus tard (phase 5).
- [x] Pineshishat · Les oiseaux (`main`, 1er déc. 2026) : 35 oiseaux de la fiche
      de Virginie Michel en six illustrations (Pineuat, Shishipat, Pineshishat),
      tous NA (dictionnaire innu-aimun.ca). Vignettes des versions dans
      l'Explorer (♂ Napeship / ♀ Ishkueship, ♂ Napeneu / ♀ Ishkueneu, ☀️ Nipin /
      ❄️ Pipun; 4 versions pour Ahaueu). Le bon pluriel offert; pas de « Trie
      les noms » (comme les autres animaux). Nouveau défi « 🪶 Reconnais le
      plumage » (oral et écrit). Grille : `docs/oiseaux-validation.md`.
  - [ ] Validation (Virginie Michel, Noëlla Mckenzie, Hubert Lessart) : écarts
        de la fiche (Ahaueu, Ashi-muakᵘ, macreuses), espèces incertaines,
        pluriels par la règle.
  - [ ] Sons de Uashat pour 31 oiseaux, Napeship, Ishkueship, Napeneu, Ishkueneu.
  - [ ] Plus tard, dans Innu-assi : le nid, l'œuf, la plume (signes du territoire).
- [x] Comparer les couleurs du cahier avec la thématique actuelle.
- [x] Mode oral prioritaire (on parle → on lit), 19 nov. 2026 : les mots
      écrits, la traduction et les indications grammaticales sont masqués par
      défaut; réglage global « Afficher les mots / Masquer les mots » conservé
      sur l'appareil; défis joués à l'oreille avec les mots enregistrés; défis
      de lecture (muffins, nombres) offerts avec les mots affichés; lexique
      inchangé.
- [x] Révision des libellés de navigation, 20 nov. 2026 : sélecteur
      « 👂 Oral | 📖 Écrit » (libellés fixes, mode actif en surbrillance,
      `role="radiogroup"`) au lieu de « Afficher / Masquer les mots »;
      activités de base à l'infinitif (Explorer, Trouver, Choisir) et défis à
      l'impératif regroupés sous « Défis »; « 🧩 Choisir le son » à l'oral;
      🍽️ pour le plateau; « Explorer » remplace « Découverte libre »;
      bouton « ← Thématiques »; cibles tactiles de 44 px; 🔇 son à venir;
      paramètre `?ecrit` / `?oral` dans l'adresse.
  - [ ] Consignes audio (en innu-aimun ou en français) pour l'élève qui ne
        lit pas encore.
  - [ ] Enregistrements manquants : les illustrations sans assez de sons
        (ex. pronoms de priorité) ne permettent pas encore les défis à l'oral.
- [x] Les pronoms : nouveau look d'après la feuille d'Hubert Lessart (26 nov.
      2026). Les 15 cartes reprennent les personnages de la famille; la
      fillette au chandail orange parle (nin, au centre, avec la bulle), tshin
      est à gauche, uin à droite et nenua derrière le pointillé. Personnes
      désignées en couleur, autres pâlies; l'étoile veut dire « d'abord ».
      Les 8 pronoms suivent l'ordre de la feuille d'Hubert.
- [x] Nouvelle thématique Kautishkuemit (la famille), fusionnée dans `main`
      le 24 nov. 2026 : 32 mots en 5 illustrations, 12 avec un son de Uashat. Le 25 nov. 2026,
      Nikanish est remplacé par trois mots (cousin aîné, cousine aînée,
      cousin·e cadet·te) regroupés dans « La famille élargie » : 34 mots.
      Grille dans `docs/famille-validation.md`.
  - [x] 8 mots fournis par Noëlla et Virginie (arrière-grands-parents,
        jumeaux, aîné, benjamin, petit-enfant, parrain, marraine), avec leur
        genre (NAD, NAP, NA); fusionnés dans `main` le 24 nov. 2026.
  - [x] Tshiashinnuat (les ancêtres) ajouté; Nishtamushan et Mashtenushan
        valent pour une fille comme pour un garçon (24 nov. 2026).
  - [x] Genre de Tshiashinnuat : NA.
  - [ ] Nishtaua (mon beau-frère) et Nitimua (ma belle-sœur) ajoutés le
        24 nov. 2026 : genre à indiquer.
  - [ ] Mot en attente, illustration prête : ma famille.
  - [ ] Sons à enregistrer à Uashat : 9 mots de départ et les 8 mots ajoutés.
- [x] Chiffre 10 : Kutunnu au lieu de Peikunnu (choix de l'équipe, 24 nov.
      2026), aussi pour 11 à 15, 10 000 et les défis « Construis le nombre » et
      « La date »; Peikunnu reste en variante. Le son était déjà Kutunnu.
- [x] « Construis le nombre » : niveaux 5 et 6 chiffres retirés (24 nov.
      2026); le défi s'arrête à 4 chiffres (jusqu'à 9 999).
- [x] « Animé ou inanimé ? » : 3e série « Au hasard dans toute l'appli »
      (24 nov. 2026). Seize noms (8 animés, 8 inanimés) tirés parmi tous les
      mots dont le genre et le son sont connus, renouvelés à chaque ouverture,
      à chaque « Nouveau défi » et avec le bouton « D'autres mots ». Les deux
      séries fixes de 16 mots restent inchangées.
- [x] Nom scientifique dans l'Explorer pour les oiseaux, les arbres, les petits
      fruits, les animaux, les poissons et les bestioles (1er déc. 2026), à l'écrit
      seulement; le mode Classe peut le retirer (`sans=nom`). Les noms absents du
      dictionnaire sont à valider (`docs/noms-scientifiques.md`).
- [x] Mention « Enregistrement du dictionnaire innu-aimun.ca, dialecte central »
      retirée des fiches et du lexique (1er déc. 2026).
- [x] « Reconnais le plumage » : plus d'étape 2 pour les manches de saison
      (1er déc. 2026). Nipin / Pipun nomment la saison, pas le plumage; seule la
      version d'hiver du huard (Uapi-muakᵘ) garde l'étape 2 en saison.
- [ ] Affichage d'une planche de 9 mots sur le tableau interactif.
- [ ] Nouvelles thématiques tirées du plan de cours annuel d'Hubert.
- [ ] Tanite · À quel endroit ? (branche `theme-tanite`, 11 déc. 2026) : douze mots de
      position du cahier de Virginie (nikan = devant, utat = derrière la boîte, correction de
      Virginie), la fillette au chandail orange et une boîte, deux illustrations (les positions;
      La boîte : shenakanu, tshipaikanu, verbes hors défis) et quatre défis à l'oral comme à
      l'écrit (🧍 Place la fillette, 👀 Où est-elle ?, 🔊 Quel mot ?, 📦 Bouge !). À valider :
      `docs/tanite-validation.md`.
  - [x] 🎯 Trouver le repère et 🧩 Choisir le son / le mot sur la planche des douze images,
        comme les autres thématiques de mots (11 déc. 2026, dans `main`).

- [x] Mots du cahier de vocabulaire de Virginie Michel (branche `cahier-virginie-2`,
      26 déc. 2026) : 226 mots vérifiés un à un dans le dictionnaire innu-aimun.ca
      (consultations faites dans le cadre de l'entente entre ITUM et l'Institut Tshakapesh).
  - [x] Six nouvelles thématiques de mots : L'école, Les métiers, La santé, Les sports et
        les jeux, Au campement, Les fêtes et les traditions. Mots ajoutés aux objets de la
        maison, à la cuisine, aux animaux, aux poissons, à la météo et aux vêtements.
  - [x] Défis : 🎒 Prépare ton sac (école), 🛶 Prépare le départ (campement, écrit),
        🧑‍🍳 Qui fait quoi ? (métiers). Trie les noms et Le bon pluriel là où ils s'appliquent.
  - [x] Nouveaux noms dans Animé ou inanimé ? (21 surprises de plus), Un ou plusieurs ?
        (pluriels à valider), la recherche, les six jeux et le mode Classe.
  - [x] Illustrations générées par IA, un objet par image; aucune image du cahier.
        Objets sacrés ou de tradition (teueikan, makushan…) : au lexique seulement, sans image.
  - [x] Sons : enregistrements du dialecte central lus en ligne (56 mots); aucun fichier
        sonore dans le dépôt; les autres mots affichent « Son à venir ».
  - [x] Titre de l'illustration dans le menu ‹ › : plus petit et sur deux lignes au besoin,
        pour qu'il se lise en entier. Accueil : cinq tuiles au plus par rangée.
  - [ ] Validation par Virginie Michel, Hubert Lessart et Noëlla Mckenzie :
        `docs/cahier-virginie-validation.md` (mots, écarts cahier-dictionnaire, sons à faire).
  - [ ] Photos du campement et des objets de tradition à fournir par la communauté.

### Images et photos
- [x] Thématique du corps : photos de Maïté et Ezechiel Michel-Fontaine et des
      mains de Stéphane Fontaine (avec leur accord), plus une illustration IA des
      yeux (sourcil, cils, larme, lunettes). Crédits dans #apropos.
- [x] Vignettes des parties du corps (`img/corps_tri/`) : illustrations IA avec la
      fillette et le garçon de la famille, en alternance; les grandes images
      restent les photos, logos de marque retirés (27 déc. 2026).
- [x] Mollet (Utashtan) : vignette illustrée ajoutée (`img/corps_tri/calf.webp`);
      le mot reste hors du tri NA ou NI, puisqu'il est NAD ou NID selon la phrase.
- [x] Sourcil (Umamama) : cercle doré remonté sur le sourcil (`img/corps_tri/brows.webp`);
      il chevauchait le sourcil et la peau au-dessous, ce qui pouvait se lire comme la paupière.
- [ ] Trouver ou enregistrer les sons de Maunapui et Ussishikukauna.
- [ ] Créer STYLE-IMAGES.md : instructions de base, palette, cadrage, 3 ou 4 images
      de référence tirées de l'appli, et ce qu'il faut éviter (texte dans l'image,
      personnages connus, symboles autochtones génériques).
- [ ] Produire les illustrations par lots à partir de descriptions écrites, en
      commençant par les séries prioritaires (nombres, formes, animaux).
- [ ] Dessiner dans le code (SVG) les formes, les couleurs et les chiffres.
- [ ] Ne pas générer par IA les objets culturels innus : utiliser les photos
      prises par Eric Boily avec l'équipe de Virginie Michel.
- [ ] Séance photo des objets culturels :
  - [ ] dresser la liste des objets disponibles avec l'équipe de Virginie
        (nom innu, nom français, thème, prêteur);
  - [ ] cadrage uniforme : fond neutre, lumière douce, objet entier et centré,
        même format que les cartes de l'appli;
  - [ ] une photo principale par objet, plus des détails au besoin (matériaux,
        motifs);
  - [ ] retirer les métadonnées de localisation (GPS) avant la publication;
  - [ ] garder les originaux hors du dépôt; seules les versions web optimisées
        vont dans `img/`.
- [ ] Faire valider le nom innu, le sens et la présentation de chaque objet par
      Virginie ou Hubert (et par une personne qui connaît l'objet).
- [ ] Prévoir pour chaque objet une courte capsule culturelle (usage, matériaux),
      rédigée ou validée par l'équipe de Virginie, pour l'innu-aitun.
- [ ] Choisir la licence des photos d'Eric Boily (droits d'auteur conservés, ou
      licence libre non commerciale) et l'indiquer dans #apropos.
- [ ] Ajouter au tableur une colonne « image » : type (illustration / photo /
      SVG), à produire / produite / validée, crédit et autorisation.
- [ ] Plus tard : produire un cahier imprimable (planches de 9 mots, « on parle /
      on lit ») avec les images de l'appli, pour remplacer les affiches actuelles.

## Phase 5 — Verbes, mots de liaison et phrases

- [x] Corrections du 26 déc. 2026 : Netupiss (autobus) passe de L'école aux moyens de
      transport, à côté de Katshishkutamatsheutapan, affiché « Autobus scolaire »; le
      maillot de bain passe des sports aux vêtements, avec un modèle pour homme et un
      modèle pour femme (même mot).
- [x] Tuile « Les premiers verbes » dans « Comprendre la langue » (branche
      `cahier-virginie-2`, 26 déc. 2026, `js/verbes.js`) : 80 verbes du cahier et du
      dictionnaire en neuf illustrations, à la forme du dictionnaire (« il ou elle… »).
  - [x] Dix verbes avec leurs formes Niń, Tshiń et Uiń, copiées du conjugueur
        verbe.innu-aimun.ca. Aucune forme n'est générée par le jeu.
  - [x] Encart Niń, Tshiń, Uiń pour les 78 verbes illustrés qui se disent d'une personne
        (26 déc. 2026) : 12 copiés du conjugueur, 66 construits sur le verbe modèle de
        même classe et de même type de radical (type lu dans le dictionnaire), tous à
        valider. Les défis de la tuile tirent dans les 78 verbes.
  - [x] Défis : 👆 Qui le fait ?, 🗣️ La bonne forme, 🎙️ À toi de dire (écrit) et
        🎭 Mime l'action (oral et écrit). 🧑‍🍳 Qui fait quoi ? dans Les métiers.
  - [ ] Faire valider les 80 verbes, les formes des 78 verbes et les huit liens métier-verbe :
        `docs/verbes-validation.md`.
  - [ ] Enregistrer à Uashat les formes conjuguées (le conjugueur n'a que l'Ouest et l'Est).
  - [ ] Décider du sort de cinq verbes du cahier gardés au lexique seulement.
- [x] Tuile « Les mots qui relient » dans « Comprendre la langue », après « À qui ? »
      (branche `liens-particules`, 11 déc. 2026), choisie avec Hubert : mak, ashit, kie,
      kie ma, mukᵘ, entre des noms connus (fruits et légumes), sans verbe.
  - [x] Explorer avec sélecteur des cinq particules : les deux, l'un ou l'autre, seulement.
  - [x] Deux défis, à l'oral comme à l'écrit : 🧺 Prépare le panier (glisser-déposer)
        et 👀 Lequel ?. Offerts dans le mode Classe.
- [ ] Faire valider les particules et les phrases : docs/liens-validation.md.
- [ ] Enregistrer à Uashat les cinq particules et des phrases modèles.
- [ ] Ensuite, avec les verbes : uesh, tshetshi, ekue, ishpish, tshishpin, mukᵘ (« mais »).
- [ ] Premières phrases courtes.
- [ ] Modèle « mot + phrase courte » : on entend le mot, puis une phrase d'exemple.
- [ ] Bouton « écouter la phrase » à côté de 🔊 et 🐢.
- [ ] Faire des phrases de l'Atlas (Doris Vollant) les premiers exemples,
      quand elles correspondent au mot.
- [ ] Écrire et valider les phrases avec Hubert et Virginie (dialecte de Uashat),
      en suivant une même structure par thématique.
- [ ] Jeu de dés (nombres, sujets, verbes).

## Phase 6 — Hors ligne et enregistrements locaux

### Sons de Virginie Michel (28 décembre 2026, fusionnés dans `main`)

- [x] Vidéo de Virginie Michel lisant son cahier de vocabulaire (11 min 48 s)
      découpée mot par mot : 401 clips.
- [x] 181 fiches branchées (180 clips dans `sons/virginie/`) : 172 sons ajoutés,
      9 remplacés (variante ou deux formes dans l'ancien enregistrement, dont
      « meshkanau » pour la bulle de l'entête). Fiches avec son : 378 → 537 sur 783.
- [x] Les fiches qui ont déjà un enregistrement du mot lui-même gardent leur voix.
- [x] Tanite : shipa, tashtuit, upime, shenakanu et tshipaikanu ont leur son.
- [x] `audioUrl` accepte les chemins `sons/…`; première exception à la règle
      « aucun son copié dans le dépôt » (les sons des sites restent lus en ligne).
- [x] Grille : `docs/sons-virginie-validation.md`.
- [ ] Faire écouter les 180 clips (Virginie, Hubert, Noëlla) : aucun n'a été
      validé à l'oreille; 22 sont à écouter d'abord.
- [ ] Trancher les six clips retirés (Itashinaitsheu, Tshakunau, Utenikuma,
      Shunashkuateimᵘ, Shunashkuateussin, Kamashkutshit) : Virginie semble dire
      autre chose que le mot de la fiche.
- [ ] Réenregistrer pitashue et minun (la vidéo dit « Pitishu » et « Uminun »).
- [ ] Confirmer par écrit l'accord de Virginie pour la publication de sa voix.
- [ ] Décider si l'on veut la voix de Virginie aussi pour les 175 fiches qui
      gardent leur enregistrement actuel.
- [x] Fusionné dans `main` le 28 décembre 2026, à la demande d'Eric (branche
      `sons-virginie`). La validation à l'oreille reste à faire.

- [ ] Enregistrements de Uashat faits avec Hubert, Virginie ou d'autres
      locuteurs, avec un consentement signé.
- [ ] Enregistrer le mot et sa phrase dans la même séance, avec la même voix.
- [ ] Le formulaire de consentement couvre les mots et les phrases.
- [ ] Mode hors ligne (PWA), seulement pour les sons autorisés par écrit ou
      dont ITUM détient les droits.
- [ ] Remplacer progressivement les liens externes par des fichiers autorisés.

## Module complémentaire — moteur de jeu de dés Désire-moi

- [ ] À commencer une fois la base solide (phases 1 à 3).
- [ ] Réunir les deux projets GitHub pour Uashat et la Côte-Nord.
- [ ] Réutiliser le modèle de données et la gestion du pluriel.

---

## En attente

- Liste des objets culturels à photographier et accord de leurs prêteurs.
- Autorisations écrites pour les sons, demandées par Yan-Daniel Vollant.
- Portée de l'entente ITUM–Tshakapesh.
