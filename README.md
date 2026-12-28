# Meshkanau

Apprendre la langue innu-aimun avec les sons de Uashat Mak Mani-utenam.


Outil web gratuit et non commercial pour apprendre le vocabulaire et les bases de l'**innu-aimun**, à l'école et à la maison. Il s'adresse aux élèves, à leurs familles, aux parents et à toute personne qui veut apprendre la langue ou la transmettre. Les sons proviennent du dialecte de **Uashat mak Mani-utenam**.

**Ouvrir l'application : [onirix42.github.io/meshkanau](https://onirix42.github.io/meshkanau/)**

Le projet est développé au secteur de l'éducation d'Innu Takuaikan Uashat mak Mani-utenam (ITUM). La langue est validée avec des personnes locutrices de la communauté. Les couleurs et la police (Inter) suivent le guide d'identification visuelle d'ITUM 2026.

## Pour qui

- **En classe** : sur tablette, sur ordinateur ou au tableau interactif, au primaire comme au secondaire. Au primaire, on mise sur l'oral (écouter, répéter). Au secondaire, on passe à la lecture et à l'écrit.
- **À la maison** : les parents et les familles, même sans parler l'innu, peuvent explorer les mots avec les enfants, les écouter et relever les défis ensemble.
- **Pour les adultes qui apprennent** : un accès simple au vocabulaire courant, avec des sons de Uashat.

## Activités

- **🔎 Explorer** : toucher les repères ou les mots pour les découvrir et les écouter.
- **🎯 Trouver le repère** : l'application donne un mot innu; on touche le bon endroit sur l'illustration.
- **🧩 Choisir le son / le mot** : un repère est en orange; on choisit le son (mode oral) ou le mot écrit (mode écrit) correspondant.

Les **défis** propres à certaines thématiques sont regroupés sous « Défis » et nommés à l'impératif :

- **🍽️ Prépare le plateau** (cuisine) : on dépose sur son plateau les aliments ou les objets demandés en innu-aimun.
- **🧺 Remplis le panier** (fruits et légumes), **🎒 Prépare ton sac** (école) et **🛶 Prépare le départ** (campement) : même défi, dans un panier, un sac d'école ou un canot. Depuis la branche `defis-ux` (28 déc. 2026), ces quatre défis tiennent sur une seule carte : la commande, un contenant dessiné où les images se déposent vraiment (glisser à la souris ou toucher), les boutons Vérifier et Vider, puis les images à choisir (`js/contenants.js`). Après trois essais, le bon contenu s'affiche et l'on touche les images pour réentendre les mots. Dans la recette des muffins, les ingrédients vont dans un bol et le matériel sur le plateau.
- **🍎 Fruit ou légume ?** (fruits et légumes, oral et écrit) : huit aliments à ranger dans deux paniers étiquetés, Mina · Fruits et Patshitinaun-mitshima · Légumes, sur le modèle de « Trie les noms ». Le classement suit la fiche de la thématique; deux surprises sont expliquées (la citrouille avec les fruits, la tomate avec les légumes).
- **🧁 Prépare les muffins** (cuisine) : on reçoit une commande de muffins avec l'un des 9 petits fruits les plus utilisés dans la cuisine innue (thématique Minisha), on rassemble les ingrédients et le matériel de la recette « Pakueshikanissat », puis on remet les étapes dans l'ordre.
- **🔢 Construis le nombre** (chiffres) : on choisit 2, 3 ou 4 chiffres, puis on écrit le nombre en mots avec ses parties reliées par « ashu ».
- **🕒 L'horloge** (chiffres, oral et écrit, `js/horloge.js`, branche `defi-horloge`, à valider : `docs/horloge-validation.md`) : l'élève revoit les nombres en apprenant à lire une horloge à aiguilles. Trois étapes de six manches : la petite aiguille (les heures), la grande aiguille (les minutes, de 5 en 5), puis les deux. Il règle d'abord l'horloge sur le nombre lu ou entendu, puis lit l'horloge et dit le nombre avec les tuiles et « ashu ». Les heures sont en orange, les minutes en vert. Après la correction, le défi montre la forme de l'heure du dictionnaire (Nishtᵘ → Nishtutipaikana). Il ne forme pas de phrase « heure + minutes » : cette façon de dire reste à valider.
- **🪶 Reconnais le plumage** (oiseaux) : deux images du même oiseau s'affichent; on touche le mâle ou la femelle, le plumage d'été ou d'hiver (à l'oral, la consigne est un pictogramme ♂ ♀ ☀️ ❄️). À l'écrit, on forme ensuite le nom de la version : Nape- (de napeu, un homme) ou Ishkue- (de ishkueu, une femme), puis -ship (gibier d'eau, shiship) ou -neu (perdrix, pineu); pour les saisons, Nipin ou Pipun (ou Uapi-muakᵘ, le huard en hiver).
- **🎨 Nomme la forme et la couleur** (formes et couleurs) : une forme colorée s'affiche, on choisit le mot de la forme, puis celui de la couleur.
- **📅 La date d'aujourd'hui** (calendrier) : on écrit la date du jour en trois parties, jour de la semaine, nombre (relié par « ashu ») et mois, par exemple « Ushkat-atushkan, nishunnu ashu nishtᵘ takuatshi-pishimᵘ » (lundi 23 novembre), puis cinq autres dates.
- **🔍 L'intrus du genre** et **✨ Les surprises** (tuile Animé ou inanimé ?, oral et écrit, `js/langue.js`) : quatre noms d'une même thématique dont un seul n'a pas le même genre; deux choses d'une même thématique, dont une est un objet animé (liste `GENRE_SURPRISES`, à valider : `docs/genre-surprises.md`).
- **👀 Un ou plusieurs ?** et **🔁 Le pluriel dit le genre** (tuile Un ou plusieurs ?, mode écrit, `js/langue.js`) : lire un mot et montrer une ou plusieurs choses; lire un pluriel d'objet et en déduire le genre (-at animé, -a inanimé). Seuls les pluriels validés sont tirés.
- **➕ Le bon pluriel** (mode écrit, thématiques qui ont des noms) : défi en deux étapes, avec une seule bonne réponse par étape. 1. Le nom est-il animé (NA) ou inanimé (NI) ? 2. Il y en a plusieurs (trois images) : l'élève glisse ou touche la tuile -at ou -a au bout du mot. Si l'élève ajoute -a à un nom animé, le jeu explique que cette forme existe (l'obviatif, un ou plusieurs), mais que ce n'est pas le pluriel. Aucun indice « + at / + a » n'est donné avant la réponse. Le bilan sépare les genres trouvés et les pluriels formés. La thématique du corps utilise les détails encerclés de `img/corps_tri/`, comme le défi Trier.
- **🗂️ Trie les noms** (animé ou inanimé ?) : sur une seule planche, deux boîtes en carton, **NA** (nom animé) et **NI** (nom inanimé), et douze tuiles de mots (six animés et six inanimés quand la thématique le permet). On touche une tuile pour entendre le mot, puis on la glisse dans une boîte (ou on touche la boîte). Chaque mot déposé est corrigé tout de suite : ✓ s'il est bien rangé, ✗ s'il ne l'est pas, et il rejoint alors sa bonne boîte. Le pointage (✓ / ✗) avance à chaque tuile et le bilan s'affiche après la douzième. En mode oral, les tuiles montrent l'image sans le mot écrit. Dans la tuile « Animé ou inanimé ? », la partie tire au hasard douze noms (six animés, six inanimés) parmi tous les noms de l'application (481 noms, un seul exemplaire par mot), et un nouveau tirage est fait à chaque partie; le lexique de la tuile liste ces mêmes noms. Depuis le 8 déc. 2026, la tuile n'a plus ses propres planches de 16 mots : les 32 mots de départ ont été reclassés (ceux qui existaient déjà dans une thématique y restent seuls, ce qui évite les doublons dans la recherche; le chat et le chien ouvrent « Les animaux de la maison et de la ferme », la baleine rejoint les poissons, le cadenas les objets de la maison, et Akunishkueun, le chapeau, rejoint les vêtements pour hommes).

### 🔤 Lettres et sons (Innu-kapapeikushteshiti)

Tuile de la section « Comprendre la langue » (branche `phase-alphabet`, à valider; grille dans `docs/alphabet-validation.md`). L'alphabet innu compte 11 lettres (a, e, i, u; h, k, m, n, p, s, t) et des sons qui s'écrivent avec plusieurs lettres (sh, ss, tsh) ou avec le petit ᵘ de la fin. On n'entend jamais une lettre seule : chaque son est donné par des mots entiers enregistrés à Uashat, tirés des fiches de Meshkanau.

- **🔎 Explorer**, mode oral : des cartes réunissent deux images dont le mot commence par le même son, et « Écoute la différence » oppose deux débuts voisins (sh / tsh, m / n…). Aucun mot écrit.
- **🔎 Explorer**, mode écrit : rangées Voyelles (Kauashkamueshiti), Consonnes (Kananapeushteshiti) et Sons combinés; on touche une lettre pour voir trois mots où elle est surlignée, et les écouter. Une deuxième scène, « Les surprises de l'écrit », explique en huit cartes ce qui surprend (u se lit « ou », lettres absentes, voyelles longues invisibles, u qui glisse, petit souffle ᵘ, ń des pronoms…).
- **Défis à l'oreille** (oral et écrit) : 👂 **Le même début** (quels deux mots commencent pareil ?), 👂 **L'intrus à l'oreille** (quel mot ne commence pas comme les autres ?) et 👂 **Quel son entends-tu ?** (un mot mystère caché, on choisit l'image qui commence pareil). Ils se jouent sans savoir lire, et la consigne peut être dite en français par le navigateur.
- **Défis de lecture** (mode écrit) : 🔍 **La chasse aux lettres** (trouver les mots qui contiennent un son), 🧩 **Le son disparu** (choisir le son qui manque) et 🧱 **Mot en morceaux** (reconstruire le mot avec ses sons; tsh, sh et ss comptent pour un seul morceau). Au clavier, w donne ᵘ et n' donne ń.

Les débuts entendus des défis d'écoute sont notés à la main (`DEBUTS` dans `js/sons.js`), jamais déduits de l'écrit. Le rapport `node outils/couverture-sons.js` (→ `docs/alphabet-couverture.md`) compte, pour chaque son, les mots de Meshkanau qui le contiennent et ceux qui ont un son et une image.

### 🔍 Rechercher un mot

Branche `recherche-mots` (déc. 2026, `js/recherche.js`). Un champ « Rechercher un mot… » dans l'en-tête cherche à la fois en innu-aimun et en français, dans toutes les thématiques de mots. Sur téléphone, le bouton « 🔍 Rechercher » ouvre la recherche en plein écran.

- Résultats pendant la saisie : vignette, mot innu, traduction française, thématique, et 🔊 pour écouter sans quitter la liste (🔇 si le son est à venir). Une raquette signale les mots qui ont une capsule « Innu-aitun ». Un clic ouvre la fiche dans Explorer; la recherche reste en mémoire.
- Classement : mot exact, puis début du mot, puis début d'un mot de l'expression, puis ailleurs. Les majuscules, les accents (é, ń), le petit ᵘ, les apostrophes et les traits d'union sont facultatifs; on peut omettre l'article français (« tete » trouve « Sa tête »). Le pluriel connu d'un mot est aussi cherché. Aucune autre équivalence de graphie innu n'est faite : à valider avec la référence linguistique.
- Clavier : « / » place le curseur dans la recherche, ↑ ↓ pour choisir, Entrée pour ouvrir, Échap pour fermer.
- Masquée en mode Classe et pendant un défi ou un jeu, pour ne pas donner la réponse.
- Lien direct vers une fiche (27 déc. 2026) : `index.html#mot=426` ouvre le mot dans Explorer, comme un résultat de recherche. Le numéro est celui du carton (`js/cartes-numeros.js`), qui ne change jamais : c'est l'adresse des codes QR des cartes à collectionner. L'identifiant du mot est aussi accepté (`#mot=a_caribou`). Un numéro inconnu ouvre l'accueil; en mode Classe, le lien est ignoré, comme la recherche.

### 🧭 Interface compacte d'une thématique

Branche `interface-compacte`, fusionnée le 11 déc. 2026 (`js/interface.js`). Aucun bouton n'est retiré : l'essentiel est affiché, le reste est à un toucher.

- **🏅 Défis ▾** ouvre la liste des défis de la thématique; pendant un défi, le bouton prend son nom. Dans « Jouer avec la langue », les jeux restent affichés.
- **⚙️ Réglages ▾** regroupe 👂 Oral | 📖 Écrit, ● Singulier | ●●● Pluriel et 🇫🇷 Aide en français; le bouton résume l'état actuel. Dans la tuile « Un ou plusieurs ? », Singulier | Pluriel reste dans la barre.
- Le menu de l'illustration devient le titre de la planche, avec ‹ › pour passer d'une planche à l'autre.
- Sur téléphone : barre d'activités fixe en bas de l'écran (Explorer, Trouver le repère, Choisir le mot, Défis), recherche réduite à la loupe, sous-titre raccourci.

### 👤 À qui ? (le possessif)

Tuile de la section « Comprendre la langue » (phase 3, 8 déc. 2026, `js/possessif.js`). Niń (mon, ma), Tshiń (ton, ta) et Uiń (son, sa) avec dix noms du corps (NID) et dix noms de la famille (NAD, -a avec Uiń), soit 60 formes, toutes à valider (`docs/possessif-validation.md`).

- **🔎 Explorer** : le sélecteur Niń | Tshiń | Uiń fait apparaître le préfixe sous les yeux de l'élève (`js/morpho.js`). Les fiches du corps et de la famille ont un lien « Niń · Tshiń · Uiń ».
- **Cinq défis** : 👆 À qui ? et 🎙️ À toi de dire (oral et écrit); 🗣️ Le bon mot, 🧩 Le bon préfixe et 🗂️ Range les mots (écrit). Ils sont offerts dans le mode Classe.

### 🔗 Les mots qui relient

Tuile de la section « Comprendre la langue » (déc. 2026, `js/liens.js`, à valider : `docs/liens-validation.md`). Cinq particules qui relient des noms déjà connus : mak, ashit, kie (les deux), kie ma (l'un ou l'autre) et mukᵘ (seulement).

- **🧺 Prépare le panier** : glisser dans le panier ce que dit la commande (avec kie ma, l'un ou l'autre est accepté).
- **👀 Lequel ?** : toucher l'image qui montre le sens de la phrase.
- Huit manches, à l'oral comme à l'écrit. Les particules n'ont pas encore de son : l'enseignant dit alors la commande.

### Jouer avec la langue

Section de l'accueil sous « Comprendre la langue » (1er déc. 2026, `js/jeux.js`). Six jeux réinvestissent les mots illustrés de toutes les thématiques; l'élève choisit une thématique de mots ou toutes. Les quatre derniers (série 2, 26 déc. 2026, branche `jeux-serie-2`) ont trois tailles : petit, moyen, grand.

- **🃏 Trouve les paires** (`#memoire`) : jeu de mémoire. 🔤 Image ↔ mot (mode écrit) ou 🔊 Image ↔ son (oral et écrit, avec les sons de Uashat). De 3 à 12 paires : 3 ou 4 pour les plus jeunes, 6 ou 8 au primaire, 10 ou 12 au secondaire. Bilan avec les mots trouvés.
- **🟩 Devine le mot** (`#devine`) : le mot mystère en six essais, à la manière de Wordle (mode écrit). Une case par son, comme dans Mot en morceaux : tsh, sh et ss comptent pour un seul son, le petit ᵘ a sa case. Vert : bien placé; orange : ailleurs dans le mot; gris : absent. Mots courts (4–5 sons), moyens (6–7) ou longs (8–9); clavier innu à l'écran ou clavier physique (w → ᵘ); indices facultatifs (image, son). Un essai qui forme un autre mot de Meshkanau est signalé.
- **🧩 Mots croisés** (`#croises`, mode écrit) : les définitions sont des images. L'élève se rappelle le mot de chaque image et l'écrit son par son (une case par son, clavier innu ou clavier physique). ✓ Vérifier montre les cases justes, 💡 donne un son, 🔊 fait entendre le mot. 4, 6 ou 9 mots.
- **🔎 Mots cachés** (`#caches`, mode écrit) : la liste des mots à trouver est faite d'images; il faut se rappeler le mot et son écriture avant de le chercher dans la grille de sons (toucher la première et la dernière case, ou glisser). Aides : 🔊 Écouter, 👁 Voir le mot, 💡 Première case. Grille de 6, 8 ou 10 cases de côté (diagonales dans la grande).
- **🎲 Loto des sons** (`#loto`, oral et écrit) : jeu d'écoute, sans lecture. Un mot est dit, l'élève pose un jeton sur son image; certains mots appelés ne sont pas sur la carte (🚫 Pas sur ma carte). Une ligne de 3, carte de 9 ou carte de 16.
- **⚡ Vite, l'image !** (`#vite`) : jeu de rapidité pour automatiser la reconnaissance des mots. 🔊 Mot entendu (oral et écrit) ou 🔤 Mot écrit (mode écrit) : toucher vite la bonne image parmi 4, 6 ou 9. Le chrono part quand le son commence. Bilan : temps moyen par mot, mot le plus rapide, mots trouvés du premier coup, mots à revoir (ratés ou lents). Le record (meilleur temps moyen) est gardé sur l'appareil (`localStorage`, clé `meshkanau.vite`), par type de jeu et par taille, et ne compte que si au moins quatre mots sur cinq sont trouvés du premier coup.

Les jeux utilisent tous les mots des fiches, y compris ceux dont la graphie et le son sont encore à valider. Les titres en innu-aimun des six jeux restent à trouver avec Virginie Michel.

### ● Un · ●●● Plusieurs (le pluriel)

Les mots du jeu sont donnés au singulier (un mocassin, un bleuet, une mitaine), sauf ceux qui s'emploient toujours au pluriel (des lunettes, les ancêtres, mes enfants…). Dans les thématiques qui ont des noms (corps, famille, animaux, poissons, bestioles, transport, bâtiments, vêtements, cuisine, fruits, animé ou inanimé), le sélecteur « ● Singulier | ●●● Pluriel » et le bouton « ● Un | ●●● Plusieurs » de la fiche font passer le mot au pluriel.

- Le mot se transforme sous les yeux de l'élève : la partie commune reste en place, la marque s'ajoute en couleur (vert pour -at, nom animé; terre cuite pour -a, nom inanimé) et le petit ᵘ final grandit en u (atikᵘ → atikuat). Des pastilles expliquent ce qui s'est ajouté.
- Les formes irrégulières connues sont montrées comme un changement (innu-ush → innu-uta). Les noms sans pluriel dans le jeu (une seule tête, le sucre…) et les pluriels à confirmer l'indiquent clairement.
- Les pluriels formés avec la règle restent « à valider »; ceux d'une fiche ou d'un enregistrement le disent. Les pluriels seront enregistrés plus tard.
- Le choix est conservé sur l'appareil. `?pluriel` ouvre l'application au pluriel; le mode Classe peut l'imposer (`nombre=sg` ou `nombre=pl`).
- La tuile **Un ou plusieurs ?** (section « Comprendre la langue », à droite d'Animé ou inanimé ?) rassemble des mots de toutes les thématiques en trois planches : « Animé : + at », « Inanimé : + a » et « Les surprises du pluriel » (mots qui changent, toujours au pluriel, obviatif, sans pluriel). Le sélecteur transforme tous les mots de la planche en même temps; 🔀 tire d'autres mots. D'autres tuiles de ce genre suivront (possessifs, etc.).
- Le défi « ➕ Pluriel » est aussi offert directement sur les cartes de la page d'accueil (mode écrit).
- Les enregistrements de Uashat sont prononcés au singulier, même quand le nom du fichier est au pluriel (uteiminana, atusseussina…).
- La visualisation est générique (`js/morpho.js`) : elle servira aussi aux préfixes et suffixes des possessifs et des verbes.

Les règles, les formes attestées, les exceptions et leurs sources sont dans `js/pluriel.js`; la grille de validation est dans `docs/pluriel-validation.md`.

### 🔍 Derrière le mot

Sur les fiches des couleurs, des mois et des jours, un petit dessin au trait et le bouton « Derrière le mot » ouvrent une courte explication sur la provenance du mot : le vert et la mer (*shipekᵘ*), l'orange et le feu (*ishkuteu*), avril et le canard, août et l'envol, lundi « premier jour de travail », vendredi « on mange du poisson »…

- C'est facultatif : rien ne s'ouvre ni ne joue tout seul. La pastille de couleur reste intacte; le dessin est à côté du bouton, jamais dans la pastille.
- Le volet n'apparaît jamais pendant une question de défi, seulement après la correction (🎯 Trouver le repère, 🧩 Choisir le son / le mot, 🎨 Nomme la forme et la couleur).
- En mode oral, l'explication est en français, sans mot innu écrit; en mode écrit, elle montre les mots innus apparentés.
- Les explications viennent des fiches de langue innue d'Yvette Mollen (2017) et de la liste « Months of the Year » d'innu-aimun.ca. Les sources sont citées dans la page À propos, pas dans le volet; les explications restent « à valider » tant qu'une personne locutrice de Uashat ne les a pas confirmées.
- Certains mots n'ont volontairement pas de dessin (jaune, rouge vin, brun, rose, noir, février, mars, juillet, novembre, dimanche) : l'explication suffit.
- Le mode Classe permet de retirer le volet (`sans=derriere`).

**Ajouter une explication** (pour d'autres thématiques) : ajouter une entrée dans `DM_MOTS` (`js/derriere.js`) avec l'identifiant du mot, le texte écrit (`t`), le texte oral (`o`), la source et, au besoin, un dessin de `DM_PICS`. Rien d'autre à modifier.

### Innu-aitun (à l'essai)

Sur certaines fiches, le bouton « Innu-aitun » ouvre une bulle culturelle : une courte vidéo d'archives où des aînés montrent ou racontent ce qui entoure le mot (la raquette en forêt, le piège à lièvre, les sortes de neige…). « Derrière le mot » explique d'où vient le mot; « Innu-aitun » montre la culture autour du mot.

- La culture a une place bien en vue : sur la fiche, le bouton « Innu-aitun » est dans le coin supérieur droit, à l'opposé de la pastille « Explorer », et la bulle s'ouvre juste dessous, au-dessus de l'image. Après la correction d'un défi, c'est un volet replié sous la correction, comme « Derrière le mot ».
- C'est facultatif : rien ne s'ouvre, ne joue ni ne se charge tout seul. La vidéo n'est demandée qu'au moment où l'on appuie sur lecture.
- La bulle n'apparaît jamais pendant une question de défi, seulement en exploration et après la correction.
- Un mot peut avoir plusieurs vidéos (pour le lièvre : le piège, la neige du lièvre, la préparation et la recette). La bulle offre alors un bouton par sujet. Une même vidéo peut servir à plusieurs mots.
- Chaque vidéo joue en entier, normalement, dans la bulle (de 27 secondes à 10 minutes), avec les sous-titres français de l'archive quand ils existent, le nom des personnes qu'on voit ou qu'on entend, le crédit et un lien vers la page d'origine (masqué en mode Classe). Quand le passage lié au mot arrive tard, l'amorce dit où il est. Un avis précède les vidéos de chasse et de préparation du gibier.
- Le symbole des capsules culturelles est une raquette (asham), sur le bouton. La même raquette signale, dans les résultats de la recherche, les mots qui ont une capsule.
- Au bas de l'accueil, la section « Innu-aitun · La culture innue » présente quatre tuiles, une par catégorie (`AI_GROUPES`) : le temps et les saisons; le campement et les déplacements; les animaux, la chasse et la trappe; la famille et la communauté (28 déc. 2026; avant, les 40 mots étaient affichés un à un). Chaque tuile montre une illustration dessinée pour elle, dans le style des tuiles de thématiques (`image`, fichiers `img/themes/aitun_*.webp`, 640 × 360; sans illustration, la tuile montre trois images de ses mots, `couv`), le nombre de ses vidéos sur une raquette et le nombre de ses mots : la section garde la même taille quand des mots s'ajoutent. Un toucher ouvre le premier mot de la catégorie, avec la bulle déjà ouverte (rien ne joue tout seul). Dans la fiche, une navigation ‹ mot › avec un menu des mots, comme le sélecteur d'illustrations des thématiques, fait passer d'un mot à l'autre, même quand le mot suivant est dans une autre thématique; à l'oral, le menu n'écrit aucun mot (« Mot 3 sur 15 »). Au retour à l'accueil, on revient à la tuile de la catégorie, et la catégorie se rouvre au mot où l'on était rendu. Une vidéo reliée à des mots de deux catégories est comptée dans chacune : la somme des tuiles peut dépasser le total de la section. Dans le haut de l'accueil, à côté de « Comment jouer ? », un bouton vert « Innu-aitun » (la raquette et le nombre de vidéos) descend jusqu'à la section. Un mot relié à une capsule mais absent des groupes apparaît dans « Autres mots ». En mode Classe, la section ne montre que les mots des thématiques de la séance, et disparaît avec le réglage qui retire la bulle.
- Toutes les vidéos sont gardées, y compris les scènes de chasse et de préparation du gibier : ce sont des vidéos culturelles, à conserver pour la mémoire innue (décision d'Eric Boily, 27 déc. 2026).
- Les vidéos ne sont pas copiées dans le dépôt : elles sont lues à partir de l'archive, comme les sons. Elles demandent une connexion Internet.
- À l'essai : 34 capsules tirées de [Nametau innu](https://www.nametauinnu.ca/fr/accueil.html) (Musée régional de la Côte-Nord, 2010), pour 40 mots. Premier lot, 20 mots : Asham, Ush, Patshuianitshuap, Kun, Mishkumi, Tshishikau-pishimᵘ, Nutin, Utshekatakᵘ, Kashkuan, Epishiminishkueu, Nissi-pishimᵘ, Uapush, Uinashkᵘ, Amishkᵘ, Atikᵘ, Nishk, Innineu, Nukum, Katshishkutamatsheutshuap et Kanikamusht. Deuxième lot (27 déc. 2026), 20 mots et dix vidéos de plus : Mishtamekᵘ, Shikuan, Ishkuteu, Mit, Unatsheshkᵘ, Utshemitunan, Tshishe-pishimᵘ, Takau, Nussima, Inniship, Shiship-pishimᵘ, Utikuan, Tshimuan, Utapanashkᵘ, Shakaikan, Shipu, Meshkanau, Nakuakan, Tishunakan et Nitanishkutapanukuma. Toutes sont « à valider » (`docs/innu-aitun-validation.md`).
- Le mode Classe permet de retirer la bulle (`sans=aitun`).

Le contenu est dans `js/aitun.js`, en trois registres : les archives (`AI_SOURCES` : détenteur des droits, autorisation, crédit), les capsules (`AI_CAPSULES`) et les liens mot → capsules (`AI_MOTS`). D'autres archives (ITUM, archives personnelles, familles) s'ajoutent comme de nouvelles sources, sans toucher au vocabulaire.

**Ajouter une capsule** : ajouter une entrée dans `AI_CAPSULES` (source, sujet, adresse de la vidéo, amorce, personnes, statut), ajouter son identifiant sous l'id du mot dans `AI_MOTS`, ranger le mot dans un groupe de `AI_GROUPES` (section de l'accueil), puis lancer `node outils/aitun-sous-titres.js` pour refaire les sous-titres (`js/aitun-sous-titres.js`). Une capsule « à valider » n'est visible que si `AI_MODE_REVISION` est à `true`; tout autre statut que « à valider » ou « validé » (par exemple « en réserve ») la garde hors de l'application.

### Mode oral (par défaut)

Au primaire, on travaille la langue parlée; l'écrit arrive au secondaire. Par défaut, Meshkanau masque donc les mots écrits en innu-aimun, la traduction française et les indications grammaticales (NA, NI…) : l'élève regarde, écoute, répète et reconnaît.

- En exploration, toucher une image fait entendre le mot, sans le révéler à l'écrit.
- Les défis se jouent à l'oreille : « Trouver le repère » fait entendre le mot à trouver, « Choisir le son », « Nomme la forme et la couleur » et « Remplis le panier / Prépare le plateau » proposent des choix sonores, et « Animé ou inanimé ? » fait entendre le nom à ranger. Seuls les mots enregistrés à Uashat y sont utilisés.
- Les défis de lecture (🧁 Prépare les muffins, 🔢 Construis le nombre, 📅 La date d'aujourd'hui) n'apparaissent qu'en mode 📖 Écrit.
- Le bouton « Défis » porte le nombre de défis offerts dans la thématique; ce nombre suit le mode (oral ou écrit) et les choix du mode Classe.
- Le sélecteur « 👂 Oral | 📖 Écrit » s'applique à toute l'application et le choix est conservé sur l'appareil. En mode écrit, « 🇫🇷 Aide en français » affiche ou cache la traduction.
- En mode oral, 🔇 marque les images dont le son de Uashat est à venir.
- Pour ouvrir l'application directement en mode écrit (au secondaire, par exemple), ajouter `?ecrit` à l'adresse, éventuellement suivi d'une thématique : `?ecrit#cuisine`. `?oral` force le mode oral.
- Le lexique reste toujours écrit : c'est l'outil de référence.

Chaque mot enregistré peut être écouté à vitesse normale ou ralentie.

### 🔬 Nom scientifique

À l'écrit, la fiche de l'Explorer affiche le nom scientifique (latin) des oiseaux, des arbres, des petits fruits, des animaux, des poissons et des bestioles : « Nom scientifique : *Rangifer tarandus* ». Il vient du dictionnaire innu-aimun.ca quand celui-ci le donne, sinon de la taxinomie courante (à valider). Le mode Classe peut le retirer (`sans=nom`).

### Mode Classe (pour les enseignants)

La page [`classe.html`](https://onirix42.github.io/meshkanau/classe.html) prépare une activité pour toute la classe, sans compte ni serveur. L'enseignant choisit :

- les **thématiques** (une seule ouvre directement l'activité; plusieurs : l'élève choisit parmi elles);
- les **activités** offertes (une seule activité avec une seule thématique : l'élève arrive directement dans l'exercice);
- le **mode** : 👂 Oral, 📖 Écrit ou au choix de l'élève;
- le **nombre** : ● Singulier, ●●● Pluriel ou au choix de l'élève;
- les **aides** à retirer : traductions et bouton « Afficher la traduction », consignes en français, lexique, indices grammaticaux, « Afficher ce mot » en mode oral, nom scientifique (`sans=nom`).

La page affiche un code QR (créé dans le navigateur, sans service externe) à projeter au tableau; les élèves le scannent avec l'appareil photo de l'iPad. Tout le réglage tient dans l'adresse, par exemple :

```
?classe&themes=cuisine,fruits&act=find,tray&mode=oral&sans=consignes,lex
```

La page enseignant compte quatre blocs : 1. Mode de jeu, 2. Thématiques et activités (chaque thématique choisie affiche ses activités, toutes cochées; on décoche celles qu'on ne veut pas, avec un raccourci pour toutes les thématiques à la fois), 3. Singulier ou pluriel, 4. Aides affichées. Les activités réglées pour une thématique s'écrivent `thématique.activité`, par exemple `act=cuisine.find,cuisine.tray,fruits.choose`; une thématique sans jeton garde toutes ses activités. Les anciennes adresses (`act=find,tray`, activités communes à toutes les thématiques) restent valables.

Un bandeau « 🏫 Mode Classe » rappelle le réglage. Le réglage tient 3 heures dans l'onglet, même si l'élève recharge la page; pour le quitter avant, garder le doigt appuyé 3 secondes sur « 🔒 Quitter ». Le mode Classe ne modifie pas les réglages enregistrés sur l'iPad. Un paramètre inconnu est ignoré.

Pour les jeux, un bloc « Jeux · Jouer avec la langue » (affiché seulement si un jeu est offert) règle le nombre de paires (`paires=3…12`), la longueur du mot mystère (`long=court|moyen|long`, mode écrit), la taille des mots croisés, des mots cachés, du loto et de Vite, l'image ! (`taille=petit|moyen|grand`) et les thématiques de mots des jeux (`jmots=animaux,oiseaux`; sinon les thématiques de mots choisies, sinon toutes). Exemple : `?classe&themes=memoire,devine&paires=4&long=court`.

**Ajouter un réglage** (possessifs…) : ajouter une entrée dans `CLASSE_REGLAGES` (`js/classe.js`). Elle apparaît alors automatiquement dans `classe.html`, dans l'adresse, dans le code QR et dans le résumé; il reste à en tenir compte dans le jeu (`CL.<id>` dans `index.html`).

### Cartons à imprimer (pour jouer sans écran)

La page [`cartes.html`](https://onirix42.github.io/meshkanau/cartes.html) prépare des cartons carrés à découper, comme ceux d'un jeu de mémoire : 12 cartons de 63,5 mm par feuille Lettre, à imprimer recto verso (retourner sur le bord long, à 100 %). L'enseignant ou le parent choisit :

- les **thématiques** (29, soit 797 cartons en tout; une feuille ne mélange jamais deux thématiques);
- le **type de carton** : 1. image et fiche (au verso : le mot, son genre, la traduction, le pluriel, le nom scientifique); 2. image et dos Meshkanau (jeu de mémoire, jeux à l'oral); 3. image, mot et dos Meshkanau; 4. carte à collectionner (voir plus bas);
- les **options** : chaque carton en double (paires du jeu de mémoire), recto seulement.

Les feuilles s'affichent à l'écran avant l'impression, puis le PDF est créé dans le navigateur, sans serveur. Le réglage tient dans l'adresse, par exemple `cartes.html?t=corps,famille&type=1&double=1` (`t=tout` pour tout choisir, `recto=1` pour le recto seulement).

Chaque carton porte un numéro, de 1 à 797, pour le rangement. Ces numéros sont fixés une fois pour toutes dans `js/cartes-numeros.js` : `node outils/cartes-numeros.js` ajoute les nouveaux mots à la suite sans jamais changer un numéro déjà imprimé. Repères de genre : rond vert pour un nom animé (NA), carré brun pour un nom inanimé (NI), losange bleu pour un autre mot (verbe, pronom, particule, expression).

Les mots, les genres, les pluriels et les images sont lus directement dans le jeu (`index.html`, `js/pluriel.js`, `js/tanite.js`) : une correction faite dans le jeu se retrouve dans les cartons. La mise en page (`js/cartes.js`) est décrite une seule fois et sert à l'aperçu comme au PDF. Deux différences avec le jeu : les parties du corps utilisent les illustrations en haute définition de `img/corps_carte/`, et les jours et les mois sont dessinés pour le carton (une semaine ou une année, avec le jour ou le mois en doré). Les mots sans image (les chiffres) affichent leur étiquette en grand.

**Cartes à collectionner (type 4).** Une carte plus haute, de 63,5 × 88,5 mm, 9 par feuille Lettre, au dos Meshkanau. Le recto porte la thématique, le repère de genre, l'image, le mot, la traduction, le pluriel, le nom scientifique en italique et le numéro de carton (« N° 426 »), qui ne change jamais. La carte ne porte ni rang ni total par thématique : ces chiffres perdraient leur sens quand de nouveaux mots s'ajoutent. Un code QR ouvre la fiche du mot dans le jeu (`index.html#mot=426`), pour l'entendre. Quand le jeu a une chronique « Derrière le mot » pour ce mot (`js/derriere.js`), elle est imprimée dans un encadré sous la traduction, et l'image est un peu plus petite; la règle est celle du jeu (fiche suspendue : rien; proposition à valider : imprimée avec cette mention tant que `DM_MODE_REVISION` est actif). Le cadre prend la couleur du genre et déborde de 1,5 mm autour de la grille; la coupe se fait d'un repère à l'autre, dans les marges. Exemple : `cartes.html?t=animaux&type=4`. Les règles de trois jeux simples (« Le mot appelé », « La carte disparue », « Animé ou inanimé ? ») sont dans [`docs/Meshkanau_Jouer-avec-les-cartes_3-jeux.pdf`](docs/Meshkanau_Jouer-avec-les-cartes_3-jeux.pdf), en lien sous les types de carton.

## Thématiques

Le corps (Uiau), la famille (Kautishkuemit : parents, grands-parents, fratrie, famille élargie, enfants et liens du cœur), les formes et les couleurs (Eshinakunihk tshekuana mak Atishauiana), les chiffres (Atshitashuna), les animaux de la forêt (Aueshishat), les oiseaux (Pineshishat : Pineuat, les perdrix; Shishipat, le gibier d'eau; et les autres oiseaux, 35 oiseaux en six illustrations d'après la fiche de Virginie Michel, avec des vignettes pour le mâle et la femelle ou le plumage d'été et d'hiver), les poissons (Nameshat : eau douce et eau salée), les bestioles (Manitushat : insectes, araignées, grenouilles et couleuvres), les animaux de la maison et de la ferme (chat, chaton, chien, chiot, vache, cochon, mouton, cheval, poule, d'après innu-aimun.ca et le Wiktionnaire, titre innu et validation à venir), les arbres (Mishtikuat : conifères, feuillus, parties de l'arbre, intérieur du tronc, arbres secs ou morts, souches, bois échoué et copeaux, d'après les pages 40 à 42 du livre « Mishtikuat »), les petits fruits (Minisha : 18 petits fruits et les 18 plantes qui les donnent, en deux illustrations, les plus utilisés dans la cuisine innue et les autres, avec un sélecteur illustré « Le petit fruit / La plante »), le calendrier (Tshishtekaikan), les pronoms, les lettres et les sons (Innu-kapapeikushteshiti : l'alphabet innu, ses 11 lettres et ses sons combinés), animé ou inanimé, les moyens de transport (Utapana), les bâtiments (Eshinakuaki mitshuapa : maison, école, magasin, restaurant, hôpital, bureau de poste, cinéma, centre récréatif, église), les vêtements (Matshunisha), la cuisine (Mitshim : aliments, vaisselle et chaudrons), les fruits et les légumes (Mina mak patshitinaun-mitshima), à quel endroit ? (Tanite : douze mots de position du cahier de Virginie Michel, takut, shipa, nikan, utat, pitashue, unuitimit, tashtuit, pessish, katakᵘ, upime, minun et nashpat; la fillette au chandail orange se place par rapport à une boîte; 🎯 Trouver le repère et 🧩 Choisir le son / le mot se jouent sur la planche des douze images, comme dans les autres thématiques de mots, et quatre défis s'ajoutent : 🧍 Place la fillette, 👀 Où est-elle ?, 🔊 Quel mot ? et 📦 Bouge !, voir `docs/tanite-validation.md`; ses mots servent aussi dans Trouve les paires et Devine le mot), les objets de la maison (pièces, meubles, objets de tous les jours, ménage et outils), la météo et les saisons (Eshi-tshishikat : saisons, temps qu'il fait, ciel) et le territoire et les paysages (Innu-assi : l'eau, la terre, le chemin et le feu, avec la fiche Meshkanau, « le chemin, le sentier, la route »). Les trois dernières viennent du cahier de vocabulaire de Virginie Michel (30 nov. 2026), qui a aussi complété la cuisine, les animaux, les poissons (nouvelle planche « D'autres animaux de la mer ») et les bâtiments. Au total, 27 thématiques (22 thématiques de mots et 5 tuiles « Comprendre la langue » : Lettres et sons, Animé ou inanimé ?, Un ou plusieurs ?, À qui ? et Les mots qui relient), 2 jeux et 571 fiches de mots, dont 331 avec un enregistrement de Uashat. Ces chiffres sont recalculés par l'application dans la page À propos. Les défis « Trie les noms » et « Le bon pluriel » sont offerts dans les trois nouvelles thématiques. Dans l'entête, la bulle « le chemin » explique le nom Meshkanau et fait entendre « meshkanau », lu par Virginie Michel (depuis le 28 déc. 2026; avant : « meshkanat », sur la route, enregistré par Doris Vollant). Dans le défi « Trie les noms », chaque tuile montre une image : pour le corps, un détail de la photo de la thématique avec un cercle doré sur la partie nommée (`img/corps_tri/`); pour le calendrier, un petit calendrier dessiné qui met en évidence le mois ou le jour.

On peut ouvrir directement une thématique avec l'adresse `index.html#corps`, `#famille`, `#couleurs`, `#chiffres`, `#animaux`, `#oiseaux`, `#poissons`, `#bestioles`, `#arbres`, `#minisha`, `#domestiques`, `#calendrier`, `#pronoms`, `#alphabet`, `#genre`, `#pluriel`, `#possessif`, `#liens`, `#transport`, `#batiments`, `#vetements`, `#cuisine`, `#fruits`, `#tanite`, `#maison`, `#meteo`, `#territoire`, `#sante`, `#campement`, `#ecole`, `#metiers`, `#sports`, `#fetes` ou `#verbes`, et pour les jeux `#memoire` ou `#devine`.

**Ajouts du 26 décembre 2026 (cahier de vocabulaire de Virginie Michel, branche `cahier-virginie-2`).** 226 mots, vérifiés un à un dans le dictionnaire innu-aimun.ca, et sept nouvelles tuiles : L'école (Katshishkutamatsheutshuap : le sac d'école et la classe, avec le défi 🎒 Prépare ton sac), Les métiers (25 métiers, avec le défi 🧑‍🍳 Qui fait quoi ?, où l'on reconnaît le verbe dans le nom du métier), La santé (chez le médecin et d'autres mots du corps), Les sports et les jeux (Metueuna : le hockey, les jeux et les jouets), Au campement (Kauitshinanut : la tente, la chasse, la pêche, les déplacements, avec le défi 🛶 Prépare le départ), Les fêtes et les traditions (les fêtes, sept souhaits comme « Minu-nipaiamia ! » et quelques mots des traditions) et, dans « Comprendre la langue », **Les premiers verbes** (80 verbes en neuf illustrations, à la forme du dictionnaire « il ou elle… »; dix d'entre eux montrent leurs formes Niń, Tshiń et Uiń, copiées du conjugueur verbe.innu-aimun.ca, avec les défis 👆 Qui le fait ?, 🗣️ La bonne forme, 🎙️ À toi de dire et 🎭 Mime l'action). Les thématiques existantes reçoivent aussi des mots : Les objets de la maison (le bébé, la couture et d'autres objets), La cuisine (desserts et boissons), Les animaux, Les poissons, La météo et Les vêtements. Les nouveaux noms entrent dans « Animé ou inanimé ? », « Un ou plusieurs ? », la recherche, les six jeux et le mode Classe. Aucune image du cahier n'est reprise; aucun son n'est copié dans le dépôt (les mots sans enregistrement du dialecte central affichent « Son à venir »). Tout est à valider : `docs/cahier-virginie-validation.md` et `docs/verbes-validation.md`.

**Sons de Virginie Michel (28 décembre 2026, en ligne; à valider à l'oreille).** Virginie Michel a lu à haute voix les mots de son cahier dans une vidéo. La vidéo a été découpée mot par mot : 181 fiches reçoivent sa voix (172 qui affichaient « Son à venir » et 9 dont l'enregistrement donnait une variante ou deux formes). Les fiches avec un enregistrement passent de 378 à 537 sur 783; les fiches qui avaient déjà un enregistrement du mot lui-même gardent leur voix. Les clips sont dans `sons/virginie/` : ce sont les seuls sons conservés dans le dépôt. Rien n'a encore été validé à l'oreille : la liste des clips, les six clips retirés après réécoute et les deux mots de Tanite à réenregistrer (pitashue, minun) sont dans `docs/sons-virginie-validation.md`.

Une page **À propos** (`index.html#apropos`), accessible depuis l'accueil et le bas de page, regroupe le mode d'emploi, les sources, les notes par thématique, la liste des points à valider avec une personne locutrice (dont les mots sans enregistrement) et les crédits. Les pages d'activités n'affichent que le lexique de la thématique ouverte.

## Prochaines étapes

Le détail est dans la [feuille de route](ROADMAP.md). En bref :

- genre (animé ou inanimé) et noms dépendants : pastilles NA, NI, NAD, NID ajoutées là où le dictionnaire innu-aimun.ca a été consulté (en cours);
- pluriel des noms (phase 2) et possessif (phase 3, tuile « À qui ? ») : en ligne; les 60 formes du possessif restent à valider et 40 d'entre elles à enregistrer à Uashat. Ensuite : objets familiers (-im), puis nous, vous, leur;
- verbes : 80 premiers verbes en ligne (26 déc. 2026), dont dix avec leurs formes Niń, Tshiń et Uiń, à valider et à enregistrer à Uashat; ensuite, phrases courtes, avec le son du mot puis une phrase d'exemple (cinq mots qui relient sont déjà en ligne);
- mots du cahier de Virginie Michel : 226 mots et sept tuiles ajoutés le 26 déc. 2026, à valider (`docs/cahier-virginie-validation.md`); photos à fournir pour le campement et les objets de tradition;
- achat des domaines meshkanau.ca et meshkanau.com;
- photos d'objets culturels innus; capsules sur l'innu-aitun : bulle à l'essai dans `main` depuis le 27 déc. 2026, avec 34 capsules de Nametau innu pour 40 mots, à valider;
- enregistrements faits à Uashat, avec le consentement des personnes enregistrées : premiers sons de Virginie Michel en ligne depuis le 28 déc. 2026, à valider à l'oreille; pitashue et minun à réenregistrer;
- plus tard, un jeu de dés coopératif pour la classe et la famille.

## Utilisation

L'application tient dans le fichier `index.html`, accompagné des dossiers `img/`, `fonts/`, `js/` et `sons/` (mots lus par Virginie Michel). Le dossier `js/` contient le catalogue des thématiques et des défis (`catalogue.js`), partagé par le jeu et la page du mode Classe, le registre des réglages du mode Classe (`classe.js`), les explications de « Derrière le mot » (`derriere.js`), les capsules de la bulle « Innu-aitun » (`aitun.js`) et leurs sous-titres (`aitun-sous-titres.js`), le pluriel des noms (`pluriel.js`), la visualisation des préfixes et suffixes (`morpho.js`), les lettres et les sons de l'innu (`sons.js` : alphabet, découpage des mots en sons, débuts entendus) et leurs activités (`alphabet.js`), les défis de genre et de pluriel des tuiles de langue (`langue.js`), le possessif (`possessif.js`), les mots qui relient (`liens.js`), les mots de position (`tanite.js`), les oiseaux (`oiseaux.js`), le calendrier (`calendrier.js`), les jeux (`jeux.js`), la recherche de mots (`recherche.js`), l'interface compacte des thématiques (`interface.js`), et la bibliothèque de codes QR [qrcode-generator](https://github.com/kazuhikoarase/qrcode-generator) de Kazuhiko Arase (licence MIT, `qrcode.js`). Il n'y a rien à installer : on ouvre `index.html` dans un navigateur, ou on publie le dépôt avec GitHub Pages. Une connexion Internet est nécessaire pour les sons, qui sont lus depuis leurs sites d'origine. La page des cartons à imprimer (`cartes.html`, `js/cartes.js`, `js/cartes-numeros.js`) crée ses PDF avec [pdf-lib](https://pdf-lib.js.org/) et [@pdf-lib/fontkit](https://github.com/Hopding/fontkit) d'Andrew Dillon (licence MIT, `js/vendor/`) et avec des versions réduites des polices Andika et Inter (`fonts/cartes/`). Le dossier `outils/` contient des scripts Node pour l'équipe (rapport de couverture des sons, numéros des cartons), qui ne sont pas chargés par l'application.

Aucun compte, aucun classement, aucune donnée recueillie : la progression s'efface à la fermeture de la page. Seuls trois choix d'affichage sont conservés dans le navigateur de l'appareil : oral ou écrit, singulier ou pluriel, petit fruit ou plante.

## Sources

- [Leçons d'innu (innu-aimun.ca)](https://lessons.innu.atlas-ling.ca/) : enregistrements du dialecte de Uashat mak Mani-utenam, genre des noms.
- [Atlas linguistique algonquien](https://www.atlas-ling.ca/) : phrases enregistrées par Doris Vollant (Uashat mak Mani-utenam) pour les pronoms et la famille; guide [Innu-aimitutau!](https://www.atlas-ling.ca/pdf/Innu_Conversation_dialectes_Quebec.pdf) pour les termes de parenté.
- [Dictionnaire innu-aimun.ca](https://dictionary.innu-aimun.ca/) : genre et catégorie des mots, consultés mot par mot; graphie, traduction, genre et enregistrements du dialecte central pour la thématique des arbres.
- [Grammaire d'innu-aimun.ca](https://www.innu-aimun.ca/francais/grammaire/) : pronoms personnels, genre et [pluriel des noms](https://innu-aimun.ca/francais/grammaire/noms/le-nombre-des-noms/).
- Fiches d'Yvette Mollen [G5-f](https://www.innu-aimun.ca/wp-content/uploads/2017/07/G5-f.pdf) (pluriel et obviatif des noms animés) et [G6-f](https://www.innu-aimun.ca/wp-content/uploads/2017/07/G6-f.pdf) (pluriel des noms inanimés), et [leçon 3 des Leçons d'innu](https://www.innu-aimun.ca/wp-content/uploads/2021/06/LEC%CC%A7ON-03-e%CC%81dition-2010-traduction-2020.pdf) (ush → uta) : pluriel des noms (détail dans `docs/pluriel-validation.md`).
- [Fiches de langue innue d'Yvette Mollen (2017)](https://www.innu-aimun.ca/fiches-a-telecharger/) : « Les couleurs » (V6-f), « Mois de l'année » (V4-f) et « Jour de la semaine » (V3-f), pour « Derrière le mot ».
- [Liste « Months of the Year »](https://www.innu-aimun.ca/english/dictionaries/vocabulary-lists/months-of-the-year/) d'innu-aimun.ca : sens littéral des mois.
- [Radio-Canada, « Kautishkuemit – La famille »](https://ici.radio-canada.ca/nouvelle/1173803/langue-innue-kautishkuemit-la-famille), fiches G8-b, G9-f et G10-b d'Yvette Mollen, livre de leçons de Sheshatshiu et [lexique de la Saint-Valentin du Nord-Côtier](https://lenord-cotier.com/2023/02/14/le-lexique-de-la-saint-valentin-en-innu-aimun/) : termes de la famille (détail dans `docs/famille-validation.md`).
- [Guide orthographique d'innu-aimun.ca](https://innu-aimun.ca/francais/grammaire/orthographe/) (dont [« Voyelles longues / voyelles brèves »](https://innu-aimun.ca/francais/grammaire/orthographe/lettres-et-sons-les-voyelles/voyelles-longues-voyelles-breves/)), [guide pédagogique des Leçons d'innu](https://resources.atlas-ling.ca/media/Guide_pedagogique_innu_2020.pdf), [leçon 1 des Leçons d'innu](https://www.innu-aimun.ca/wp-content/uploads/2021/06/LEC%CC%A7ON-01-e%CC%81dition-2010-traduction-2020.pdf) et fiches O1, P2 et P3 d'Yvette Mollen : lettres, sons combinés et prononciation, pour « Lettres et sons » (détail dans `docs/alphabet-validation.md`).
- Livre « Mishtikuat » (pages 40 à 42, fournies par Eric Boily) : mots de la thématique des arbres.
- Tableau « Minisha » de Virginie Michel (Mani-utenam) : noms des petits fruits et de leurs plantes, vérifiés dans le dictionnaire innu-aimun.ca.
- Fiches papier de vocabulaire, dont la recette « Pakueshikanissat » (muffins) et la fiche des fruits et des légumes.
- Cahier de vocabulaire innu-aimun de Virginie Michel (Uashat mak Mani-utenam), lu à haute voix par Virginie Michel (vidéo de décembre 2026) : 180 enregistrements de mots (détail dans `docs/sons-virginie-validation.md`).

## Droits

- Les enregistrements des Leçons d'innu, du dictionnaire et de l'Atlas linguistique appartiennent à leurs auteurs et à leurs producteurs. Ils ne sont pas copiés dans ce dépôt. Une autorisation écrite est en cours de demande.
- Les mots lus par Virginie Michel (`sons/virginie/`, décembre 2026) sont les seuls enregistrements conservés dans le dépôt. Son accord écrit pour la publication de sa voix reste à confirmer.
- Aucune image trouvée sur le Web n'est utilisée. Les illustrations des animaux, des oiseaux (d'après le nom scientifique donné par le dictionnaire; aucune image de la fiche n'est reprise), des poissons, des bestioles, des arbres (dont les coupes du tronc), des petits fruits et de leurs plantes, des moyens de transport, des bâtiments, des vêtements, de la cuisine, des fruits et légumes, des objets de la maison, de la météo, du territoire, de la famille, l'illustration des yeux, les images du défi « Trie les noms » (chat, chien, baleine, cadenas, sourcil, tête, bouche, œil) et les scènes des tuiles de l'accueil (`img/themes/`) ont été générées par IA dans le style de l'application. Les images du cahier de Virginie Michel ne sont jamais reprises : le cahier sert seulement de liste de mots. Les objets culturels innus seront photographiés par Eric Boily, avec l'accord des personnes qui les prêtent.
- Les photos de la thématique du corps montrent Maïté et Ezechiel Michel-Fontaine (enfants de Virginie Michel) ainsi que les mains de Stéphane Fontaine. Elles sont publiées avec leur accord; les logos de marque des vêtements ont été retirés. Les vignettes des parties du corps (défis, jeux et recherche) sont des illustrations générées par IA pour ce jeu, avec la fillette et le garçon de la thématique de la famille.

## Avertissement

Les formes, traductions et explications sont une transcription de travail. Elles sont validées progressivement avec des personnes locutrices de Uashat mak Mani-utenam. Seules les formes validées sont destinées à être présentées en classe.

## Crédits

Application conçue par Eric Boily, conseiller pédagogique en technopédagogie à ITUM, avec l'aide de l'IA générative.

Police des lettres de « Lettres et sons » : [Andika](https://software.sil.org/andika/) de SIL International (licence SIL Open Font License, `fonts/LICENSE-Andika.txt`), réduite aux caractères utiles.

Validation et collaboration : Hubert Lessart (école Manikanetish), Virginie Michel (coordonnatrice des programmes, recherche et développement, ITUM) et Noëlla Mckenzie, traductrice.
