# Phase 3 · Le possessif : formes à valider

Tuile « À qui ? » de la section « Comprendre la langue », placée après « Un ou plusieurs ? ».
Trois personnes seulement : **Niń** (mon, ma), **Tshiń** (ton, ta), **Uiń** (son, sa).
Données : `js/possessif.js` (aucune forme n'est fabriquée par le jeu, chacune est écrite à la main).

Toutes les formes sont **à valider** (Hubert Lessart, Noëlla Mckenzie, Virginie Michel).
Quand une forme est confirmée, ajouter `id:personne` (par exemple `head:nin`) dans
`POSS_VALIDE` de `js/possessif.js` et inscrire le nom de la personne dans la dernière colonne.

## Ce qu'on enseigne

- 3A, le corps : nom inanimé dépendant (NID). Seul le début change : ni-, tshi-, u-. Rien à la fin avec Uiń.
- 3B, la famille : nom animé dépendant (NAD). Avec Uiń, le nom prend aussi **-a** (obviatif).
- Devant un mot qui commence par u : ni- devient n-, tshi- devient tsh-, et le u- de Uiń se fond dans le mot (nutaui, tshutaui, utauia).
- Devant une autre voyelle : nit-, tshit-, ut- (nitauassim, tshitauassim, utauassima).
- Personnages : ceux de la famille et des pronoms. La fillette au chandail orange parle (Niń), le garçon est la personne à qui elle parle (Tshiń), la femme au chandail sarcelle est la personne dont elle parle (Uiń).

## Les cinq défis

| Défi | Mode | Ce que fait l'élève |
|---|---|---|
| 👆 À qui ? | oral et écrit | entend ou lit une forme, montre Niń, Tshiń ou Uiń |
| 🗣️ Le bon mot | écrit | voit la personne et l'image, choisit parmi les trois formes |
| 🧩 Le bon préfixe | écrit | place ni-, tshi- ou u- devant le mot; pour la famille avec Uiń, choisit aussi -a ou rien |
| 🗂️ Range les mots | écrit | range six formes (deux mots × trois personnes) sous Niń, Tshiń ou Uiń |
| 🎙️ À toi de dire | oral et écrit | dit la forme à voix haute, puis vérifie (son de Uashat, mot écrit ou enseignant) et s'évalue |

Les séries équilibrent les trois personnes. « Le bon préfixe » n'utilise que les mots où le préfixe est exactement ni-, tshi-, u- (tout le corps; dans la famille : mère, grand-père, grand frère, grande sœur, petit frère ou petite sœur, tante).

## 3A · Uiau · Le corps (noms inanimés dépendants, NID)

| id | sens | Niń (mon, ma) | Tshiń (ton, ta) | Uiń (son, sa) | genre | source | son de Uashat | statut | validé par |
|---|---|---|---|---|---|---|---|---|---|
| head | la tête | Nishtikuan | Tshishtikuan | Ushtikuan | NID | nd | Uiń | à valider | |
| eye | l’œil | Nissishikᵘ | Tshissishikᵘ | Ussishikᵘ | NID | g8 | Uiń | à valider | |
| ear | l’oreille | Nitukai | Tshitukai | Utukai | NID | g8 | Uiń | à valider | |
| nose | le nez | Nishkush | Tshishkush | Ushkush | NID | g8 | Uiń | à valider | |
| mouth | la bouche | Nitun | Tshitun | Utun | NID | sc | Uiń | à valider | |
| tongue | la langue | Nitenni | Tshitenni | Utenni | NID | g8 | Uiń | à valider | |
| arm | le bras | Nishpitun | Tshishpitun | Ushpitun | NID | g8 | Uiń | à valider | |
| leg | la jambe | Nishkat | Tshishkat | Ushkat | NID | g8 | Uiń | à valider | |
| foot | le pied | Nishit | Tshishit | Ushit | NID | gl, g8 | Uiń | à valider | |
| back | le dos | Nishpishkun | Tshishpishkun | Ushpishkun | NID | g8 | Uiń | à valider | |

## 3B · Kautishkuemit · La famille (noms animés dépendants, NAD)

| id | sens | Niń (mon, ma) | Tshiń (ton, ta) | Uiń (son, sa) | genre | source | son de Uashat | statut | validé par |
|---|---|---|---|---|---|---|---|---|---|
| fa_mother | la mère | Nikaui | Tshikaui | Ukauia | NAD | g8, l6 | Niń | à valider | |
| fa_father | le père | Nutaui | Tshutaui | Utauia | NAD | g8, l6 | Niń | à valider | |
| fa_grandmother | la grand-mère | Nukum | Tshukum | Ukuma | NAD | g8 | Niń | à valider | |
| fa_grandfather | le grand-père | Nimushum | Tshimushum | Umushuma | NAD | py, g8 | Niń | à valider | |
| fa_obrother | le grand frère | Nishtesh | Tshishtesh | Ushtesha | NAD | g9 | Niń | à valider | |
| fa_osister | la grande sœur | Nimish | Tshimish | Umisha | NAD | nd | Niń | à valider | |
| fa_ysibling | le petit frère ou la petite sœur | Nishim | Tshishim | Ushima | NAD | g9 | Niń | à valider | |
| fa_uncle | l’oncle | Nukumish | Tshukumish | Ukumisha | NAD | g8 | Niń | à valider | |
| fa_aunt | la tante | Nituss | Tshituss | Utussa | NAD | g8 | Niń | à valider | |
| fa_child | l’enfant | Nitauassim | Tshitauassim | Utauassima | NAD | im | Niń | à valider | |

## Sources (codes de la colonne « source »)

- **nd** : innu-aimun.ca, [Noms dépendants](https://innu-aimun.ca/francais/grammaire/noms/noms-dependants/) (nimish, tshimish, umisha; nishtikuan, tshishtikuan, ushtikuan)
- **im** : innu-aimun.ca, [Possessif du nom animé avec -im](https://www.innu-aimun.ca/francais/grammaire/noms/possessif/na-avec-im/) (nitauassim, tshitauassim, utauassima)
- **sc** : [Structures comparées de l'innu et du français](https://www.innu-aimun.ca/wp-content/uploads/2019/10/Structures_compare%CC%81es_Innu_French_2018.pdf) (nitun, tshitun, utun)
- **gl** : [Glossaire des termes linguistiques](https://www.innu-aimun.ca/wp-content/uploads/2021/06/09-Glossary-of-terms-September-7-2010.pdf) (nishit)
- **g8** : préfixe choisi selon la [fiche G8-f](https://www.innu-aimun.ca/wp-content/uploads/2017/07/G8-f.pdf), à partir du mot déjà validé dans la thématique. **Forme déduite de la règle, pas trouvée telle quelle : à confirmer en priorité.**
- **g9** : [fiche G9-f, Les noms animés dépendants](https://www.innu-aimun.ca/wp-content/uploads/2017/07/G9-f.pdf)
- **l6** : [Leçons d'innu, leçon 6](https://www.innu-aimun.ca/wp-content/uploads/2021/06/LEC%CC%A7ON-06-e%CC%81dition-2010-traduction-2020.pdf) (ûtâuia, son père)
- **py** : P.-Y. Comtois, [Tshekuan etutamin](https://pycomtois.com/2016/11/16/4-tshekuan-etutamin/) (nimushum, tshimushum, umushuma)
- Possessif en général : [innu-aimun.ca, Possessif](https://www.innu-aimun.ca/francais/grammaire/noms/possessif/); obviatif : [innu-aimun.ca, Obviation](https://innu-aimun.ca/francais/grammaire/noms/obviation/)

## Questions pour l'équipe

1. Les formes marquées **g8** (déduites de la règle) sont-elles celles qu'on dit à Uashat ? En particulier Nissishikᵘ, Nitenni, Nishpishkun, Ukumisha, Utussa.
2. Le -a de Uiń (Ukauia, Umushuma…) : une note « Pourquoi -a ? » l’explique dans l’Explorer et dans « Le bon préfixe » (source : [innu-aimun.ca, L’obviation](https://innu-aimun.ca/francais/grammaire/noms/obviation/)). Le mot « obviatif » et le texte de la note conviennent-ils aux élèves ? La note se cache avec le réglage « Indices grammaticaux » du mode Classe.
3. Nishim (petit frère ou petite sœur) et Nukumish (oncle) : la traduction française convient-elle ?
4. Enregistrements à faire à Uashat : Niń et Tshiń pour le corps (20), Tshiń et Uiń pour la famille (20). Les sons actuels sont ceux de la thématique (Uiń pour le corps, Niń pour la famille).
5. Les images des trois personnes (recadrées des images des pronoms) et l’illustration de la tuile (la fillette se montre du doigt, entre le garçon et la femme) sont-elles claires pour les élèves ?
