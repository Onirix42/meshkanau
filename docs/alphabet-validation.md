# Lettres et sons (Innu-kapapeikushteshiti) : grille de validation

Branche `phase-alphabet`. Rien n'est fusionné dans `main` avant la validation ci-dessous.

La tuile n'invente aucune forme : tous les exemples sont des mots déjà présents dans Meshkanau, découpés automatiquement en sons par `js/sons.js` (tsh, puis sh, ss et ᵘ, puis les lettres seules). Seuls les sons de Uashat (Leçons d'innu, dialecte central) sont utilisés, et jamais une lettre isolée : on entend toujours un mot entier.

Sources : [guide orthographique d'innu-aimun.ca](https://innu-aimun.ca/francais/grammaire/orthographe/), pages [« Graphie et prononciation »](https://innu-aimun.ca/francais/grammaire/orthographe/ecriture/graphie-et-prononciation/), [« Voyelles longues / voyelles brèves »](https://innu-aimun.ca/francais/grammaire/orthographe/lettres-et-sons-les-voyelles/voyelles-longues-voyelles-breves/) et [« Voyelles brèves et orthographe »](https://innu-aimun.ca/francais/grammaire/orthographe/lettres-et-sons-les-voyelles/voyelles-breves-et-orthographe/), [guide pédagogique des Leçons d'innu (2020)](https://resources.atlas-ling.ca/media/Guide_pedagogique_innu_2020.pdf), [leçon 1 des Leçons d'innu](https://www.innu-aimun.ca/wp-content/uploads/2021/06/LEC%CC%A7ON-01-e%CC%81dition-2010-traduction-2020.pdf), fiches [P2-f](https://www.innu-aimun.ca/wp-content/uploads/2017/07/P2-f.pdf) (voyelles) et P3 (consonnes) d'Yvette Mollen.

Critère de fusion : un ou une élève qui ne lit pas peut jouer une partie complète de chaque défi d'écoute (👂) en mode oral, sans aide écrite.

## 1. Débuts entendus (Hubert Lessart, à l'oreille)

Les défis « Le même début », « L'intrus à l'oreille » et « Quel son entends-tu ? » regroupent des mots selon le **son entendu au début**, noté à la main dans `DEBUTS` (`js/sons.js`), jamais déduit de l'écrit. Pour chaque groupe : écouter les mots de Uashat et cocher ceux dont le début s'entend vraiment pareil. Retirer ceux qui accrochent (a du début effacé, son trop faible…).

| Groupe | Mot-repère | Mots du groupe | OK ? |
|---|---|---|---|
| m | Mush (orignal) | Mush, Mashkᵘ, Matsheshu, Maikan, Minush, Mitshuap, Mukuman, Mishtikᵘ, Missakᵘ | [ ] |
| n | Nitshikᵘ (loutre) | Nitshikᵘ, Nepissik, Nashiet, Napatat, Neshu, Netamat, Nushkuauat | [ ] |
| p | Pakueshikan (pain) | Pakueshikan, Pishu, Pipunitapan, Patshuianish, Pakuateun, Pitaushkuai, Pishakanassin | [ ] |
| k | Kakᵘ (porc-épic) | Kakᵘ, Kashkuan, Kashiuasht, Kushimash, Kashutshishit, Kakanukatet | [ ] |
| t | Tekanep (crêpe) | Tekanep, Tutushinapui, Tapuepan, Tapishkakan | [ ] |
| sh | Shikakᵘ (moufette) | Shikakᵘ, Shumin, Shatshimeu, Sheuekatshu, Shikuteu, Sheshekatikᵘ, Shapumin | [ ] |
| tsh | Tshinusheu (grand brochet) | Tshinusheu, Tshimuanakup, Tshakaimaun, Tshetshishepaussin, Tshishashteussin, Tshishtaueshu | [ ] |
| u dit comme un w | Uapush (lièvre) | Uapush, Uapishtan, Uau, Uapimin, Uatshinakan, Uinashkᵘ, Uashteshish | [ ] |

Paires « Écoute la différence » (Explorer, mode oral) : sh / tsh, m / n, p / t, t / k, w / m. Sont-elles assez nettes pour de jeunes élèves ?

- [ ] Le groupe **t** n'a que 4 mots : en ajouter si possible.
- [ ] Le **a** n'est jamais proposé comme début (le a du début peut s'effacer). Est-ce le bon choix ?
- [ ] Les mots-vedettes de chaque lettre (Explorer, mode écrit) conviennent-ils ?

## 2. Mots innus de la tuile (Noëlla Mckenzie, Virginie Michel)

| Mot | Sens dans la tuile | Source | OK ? |
|---|---|---|---|
| Innu-kapapeikushteshiti | l'alphabet innu (titre de la tuile) | titre de la fiche O1-i | [ ] |
| Kauashkamueshiti | les voyelles | fiche P2-f (« kauashkamuesht au singulier et kauashkamueshiti au pluriel ») | [ ] |
| Kananapeushteshiti | les consonnes | titre de la fiche P3 | [ ] |

## 3. Les surprises de l'écrit

Huit cartes (scène « Les surprises de l'écrit »). Deux sont marquées « à valider » dans le jeu :

- [ ] **p, t et k plus doux au milieu** : entre deux voyelles, p, t et k se disent souvent presque comme b, d et g (Napatat, Tekanep, Matamekᵘ). Juste pour le parler de Uashat ?
- [ ] **Le a du début qui s'efface** : le a initial se prononce parfois à peine (atikᵘ). Bon exemple ?
- [x] **La voyelle longue invisible** : mitush (tremble ou radeau) et mitshishu (aigle ou il mange), d'après la page « Voyelles longues / voyelles brèves » d'innu-aimun.ca. L'exemple joué est Mitush (le tremble) de la thématique des arbres.
- [ ] Les autres cartes (ça ne se lit pas comme en français, lettres absentes, u qui glisse, petit souffle ᵘ, ń des pronoms) : relecture.

## 4. Enregistrements manquants

Rapport complet : `node outils/couverture-sons.js` → [`docs/alphabet-couverture.md`](alphabet-couverture.md).

- [ ] **h** : un seul mot dans Meshkanau (Kanishishiht), sans son. Enregistrer *ehe* (« oui ») et d'autres mots avec un h entre deux voyelles.
- [ ] **ń** : 12 mots (pronoms), sans enregistrement du mot seul.
- [x] **s** ne s'écrit jamais seul : il apparaît en pointillé dans les rangées, et on montre **ss** dans les sons combinés.

## 5. À l'essai en classe

- [ ] Partie complète de chaque défi 👂 en mode oral, sans lire.
- [ ] Consignes dites en français par le navigateur (🔊 Consigne) : la voix est-elle acceptable sur les tablettes de l'école ?
- [ ] Saisie au clavier (Son disparu, Mot en morceaux) : w pour ᵘ, n' pour ń.
- [ ] Police Andika : lettres lisibles au tableau interactif.

Plus tard (hors de cette phase) : « Les jumeaux », des paires de mots qui ne changent que par un son.
