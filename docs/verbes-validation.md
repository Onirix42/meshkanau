# Les premiers verbes : formes à valider

Tuile « Les premiers verbes » de la section « Comprendre la langue » (branche `cahier-virginie-2`, 26 déc. 2026, `js/verbes.js`). Les 80 verbes et leur traduction sont dans `docs/cahier-virginie-validation.md`.

## Principes

- Chaque verbe est donné à la forme du dictionnaire : « il ou elle … » (Uiń).
- **Aucune forme n’est générée par le jeu.** Toutes les formes sont inscrites une à une dans `js/verbes.js`.
- L’encart « Niń, Tshiń, Uiń : qui le fait ? » s’affiche pour les 78 verbes illustrés qui se disent d’une personne. Uteu (ça bout) et Pikutin (c’est brisé) se disent d’une chose : ils n’ont pas d’encart.
- **12 verbes** ont des formes copiées telles quelles du [conjugueur innu](https://verbe.innu-aimun.ca/) (indépendant indicatif présent) : les dix de la première illustration, Nipau et Ashtueimᵘ, qui sont des verbes modèles du conjugueur.
- **66 verbes** ont des formes construites sur le verbe modèle du conjugueur qui a la même classe (VAI, VTI, VTA) et le même type de radical. Le type de radical de chaque verbe est lu dans sa fiche du [dictionnaire](https://dictionnaire.innu-aimun.ca/) (« rad : … »). L’encart du jeu le dit : « Formes construites sur le modèle du conjugueur innu-aimun.ca (comme …), à valider à Uashat. »
- Les préfixes ni- et tshi- sont ceux de la tuile « À qui ? » (possessif) : l’élève retrouve un repère connu. Devant a, e ou i : nit-, tshit-. Devant u : n-, tsh-.
- Verbes VTA (on fait l’action à quelqu’un) : les formes données sont « je le… », « tu le… », « il ou elle le… ».
- Le conjugueur n’offre des enregistrements que pour l’Ouest et l’Est. **Ils ne sont pas utilisés** : les formes conjuguées affichent « Son à venir ». Les fichiers sont indiqués ci-dessous pour l’écoute de validation seulement.
- Statut de toutes les formes : **à valider** à Uashat (Hubert Lessart, Noëlla Mckenzie, Virginie Michel).

## La règle suivie pour les 66 verbes construits

| Classe et radical (dictionnaire) | Niń, Tshiń | Uiń | Verbe modèle du conjugueur |
|---|---|---|---|
| VAI, a long, e long, i long | ni + radical + n | radical + u | nipau, apashtau, atusseu, ueńutishiu |
| VAI, u bref, u long | ni + forme du dictionnaire + n | forme du dictionnaire | nikamu, puamu, tshishishu, tshiueu |
| VAI, i bref | ni + radical en i + n | radical + u | akushu, mishishtu, tshitimu |
| VAI, n ou ń | ni + radical en n | radical + u | tshiuepańu |
| VTI, ai ou ei | ni + radical + n | radical + mᵘ | ashtueimᵘ, tashkaimᵘ, tshipaimᵘ |
| VTI, consonne | ni + radical + en | radical + amᵘ | uapatamᵘ, tshitapatamᵘ, tshiminamᵘ |
| VTA | ni + radical + au | radical + eu | uitshieu, uapameu, peshueu, petueu |

La règle a été vérifiée par script sur les 41 verbes modèles du conjugueur (VAI, VTI, VTA) : elle redonne leurs formes sans aucun écart. Les graphies gardent le n du dictionnaire; le conjugueur écrit parfois ń (Shiueńu).

## Les dix verbes de la première illustration (copiés du conjugueur)

| Verbe (Uiń) | Français | Niń | Tshiń | Uiń | Découpage (conjugueur) | Fichiers du conjugueur (Ouest / Est) | Valide ? |
|---|---|---|---|---|---|---|---|
| **Nikamu** | Il ou elle chante | Ninikamun · Je chante | Tshinikamun · Tu chantes | Nikamu · Il ou elle chante | [ni]nikamu[n] · [tshi]nikamu[n] · []nikam[u] | `O_vai_01_nikamu_1.mp3` / `E_vai_01_nikamu_1.mp3` (1, 2, 3) | [ ] |
| **Minu** | Il ou elle boit | Nimin · Je bois | Tshimin · Tu bois | Minu · Il ou elle boit | [ni]min · [tshi]min · []min[u] | `O_vai_01_minu_1.mp3` / `E_vai_01_minu_1.mp3` (1, 2, 3) | [ ] |
| **Atusseu** | Il ou elle travaille | Nitatussen · Je travaille | Tshitatussen · Tu travailles | Atusseu · Il ou elle travaille | [nit]atusse[n] · [tshit]atusse[n] · []atusse[u] | `O_vai_01_atusseu_1.mp3` / `E_vai_01_atusseu_1.mp3` (1, 2, 3) | [ ] |
| **Shiuenu** | Il ou elle a faim | Nishiueń · J’ai faim | Tshishiueń · Tu as faim | Shiueńu · Il ou elle a faim | [ni]shiueń · [tshi]shiueń · []shiueń[u] | `O_vai_01_shiuenu_1.mp3` / `E_vai_01_shiuenu_1.mp3` (1, 2, 3) | [ ] |
| **Takushinu** | Il ou elle arrive | Nitakushin · J’arrive | Tshitakushin · Tu arrives | Takushinu · Il ou elle arrive | [ni]takushin · [tshi]takushin · []takushin[u] | `O_vai_01_takushinu_1.mp3` / `E_vai_01_takushinu_1.mp3` (1, 2, 3) | [ ] |
| **Akushu** | Il ou elle est malade | Nitakushin · Je suis malade | Tshitakushin · Tu es malade | Akushu · Il ou elle est malade | [nit]akushi[n] · [tshit]akushi[n] · []akush[u] | `O_vai_01_akushu_1.mp3` / `E_vai_01_akushu_1.mp3` (1, 2, 3) | [ ] |
| **Shikatshu** | Il ou elle a froid | Nishikatshin · J’ai froid | Tshishikatshin · Tu as froid | Shikatshu · Il ou elle a froid | [ni]shikatshi[n] · [tshi]shikatshi[n] · []shikatsh[u] | `O_vai_01_shikatshu_1.mp3` / `E_vai_01_shikatshu_1.mp3` (1, 2, 3) | [ ] |
| **Tshishishu** | Il ou elle a chaud | Nitshishishun · J’ai chaud | Tshitshishishun · Tu as chaud | Tshishishu · Il ou elle a chaud | [ni]tshishishu[n] · [tshi]tshishishu[n] · []tshishish[u] | `O_vai_01_tshishishu_1.mp3` / `E_vai_01_tshishishu_1.mp3` (1, 2, 3) | [ ] |
| **Puamu** | Il ou elle rêve | Nipuamun · Je rêve | Tshipuamun · Tu rêves | Puamu · Il ou elle rêve | [ni]puamu[n] · [tshi]puamu[n] · []puam[u] | `O_vai_01_puamu_1.mp3` / `E_vai_01_puamu_1.mp3` (1, 2, 3) | [ ] |
| **Natau** | Il ou elle chasse | Ninataun · Je chasse | Tshinataun · Tu chasses | Natau · Il ou elle chasse | [ni]natau[n] · [tshi]natau[n] · []nata[u] | `O_vai_01_natau_1.mp3` / `E_vai_01_natau_1.mp3` (1, 2, 3) | [ ] |

Chaque forme a été comparée par script à la copie du conjugueur conservée pour ce travail : les trente concordent.

## Les 68 autres verbes

Colonne **Radical** : type lu dans le dictionnaire. Colonne **Modèle** : verbe du conjugueur sur lequel les formes sont construites; « conjugueur » veut dire que le verbe est lui-même un modèle et que ses formes sont copiées.

### Tous les jours

| Verbe (Uiń) | Français | Classe | Radical | Modèle | Niń | Tshiń | Découpage | Valide ? |
|---|---|---|---|---|---|---|---|---|
| **Nipau** | Il ou elle dort | VAI | a long | conjugueur | Ninipan · Je dors | Tshinipan · Tu dors | [ni]nipa[n] · [tshi]nipa[n] · []nipa[u] | [ ] |
| **Apishikushu** | Il ou elle se réveille | VAI | i bref | akushu | Nitapishikushin · Je me réveille | Tshitapishikushin · Tu te réveilles | [nit]apishikushi[n] · [tshit]apishikushi[n] · []apishikush[u] | [ ] |
| **Tshishuashpishu** | Il ou elle s’habille | VAI | u bref | tshishishu | Nitshishuashpishun · Je m’habille | Tshitshishuashpishun · Tu t’habilles | [ni]tshishuashpishu[n] · [tshi]tshishuashpishu[n] · []tshishuashpish[u] | [ ] |
| **Tshishtapunitishu** | Il ou elle se lave | VAI | u bref | tshishishu | Nitshishtapunitishun · Je me lave | Tshitshishtapunitishun · Tu te laves | [ni]tshishtapunitishu[n] · [tshi]tshishtapunitishu[n] · []tshishtapunitish[u] | [ ] |
| **Mitshishu** | Il ou elle mange | VAI | u bref | tshishishu | Nimitshishun · Je mange | Tshimitshishun · Tu manges | [ni]mitshishu[n] · [tshi]mitshishu[n] · []mitshish[u] | [ ] |
| **Piminueu** | Il ou elle cuisine | VAI | e long | atusseu | Nipiminuen · Je cuisine | Tshipiminuen · Tu cuisines | [ni]piminue[n] · [tshi]piminue[n] · []piminue[u] | [ ] |
| **Apu** | Il ou elle est assis | VAI | i bref | akushu | Nitapin · Je suis assis | Tshitapin · Tu es assis | [nit]api[n] · [tshit]api[n] · []ap[u] | [ ] |
| **Uapanitshakumau** | Il ou elle se regarde dans le miroir | VAI | a long | nipau | Nuapanitshakuman · Je me regarde dans le miroir | Tshuapanitshakuman · Tu te regardes dans le miroir | [n]uapanitshakuma[n] · [tsh]uapanitshakuma[n] · []uapanitshakuma[u] | [ ] |
| **Nauetshinashu** | Il ou elle plie du linge pour le ranger | VAI | u bref | tshishishu | Ninauetshinashun · Je plie du linge pour le ranger | Tshinauetshinashun · Tu plies du linge pour le ranger | [ni]nauetshinashu[n] · [tshi]nauetshinashu[n] · []nauetshinash[u] | [ ] |
| **Mitshimashu** | Il ou elle fait son épicerie | VAI | u bref | tshishishu | Nimitshimashun · Je fais mon épicerie | Tshimitshimashun · Tu fais ton épicerie | [ni]mitshimashu[n] · [tshi]mitshimashu[n] · []mitshimash[u] | [ ] |
| **Tshishaitsheu** | Il ou elle passe le balai | VAI | e long | atusseu | Nitshishaitshen · Je passe le balai | Tshitshishaitshen · Tu passes le balai | [ni]tshishaitshe[n] · [tshi]tshishaitshe[n] · []tshishaitshe[u] | [ ] |
| **Aiamiau** | Il ou elle prie | VAI | a long | nipau | Nitaiamian · Je prie | Tshitaiamian · Tu pries | [nit]aiamia[n] · [tshit]aiamia[n] · []aiamia[u] | [ ] |

### Bouger et aller dehors

| Verbe (Uiń) | Français | Classe | Radical | Modèle | Niń | Tshiń | Découpage | Valide ? |
|---|---|---|---|---|---|---|---|---|
| **Kuashkutu** | Il ou elle saute | VAI | i bref | mishishtu | Nikuashkutin · Je saute | Tshikuashkutin · Tu sautes | [ni]kuashkuti[n] · [tshi]kuashkuti[n] · []kuashkut[u] | [ ] |
| **Uitshauiu** | Il ou elle court | VAI | i long | ueńutishiu | Nuitshauin · Je cours | Tshuitshauin · Tu cours | [n]uitshaui[n] · [tsh]uitshaui[n] · []uitshaui[u] | [ ] |
| **Pakashimu** | Il ou elle se baigne, nage | VAI | u bref | nikamu | Nipakashimun · Je me baigne, je nage | Tshipakashimun · Tu te baignes, tu nages | [ni]pakashimu[n] · [tshi]pakashimu[n] · []pakashim[u] | [ ] |
| **Shushukueu** | Il ou elle glisse sur une pente | VAI | e long | atusseu | Nishushukuen · Je glisse sur une pente | Tshishushukuen · Tu glisses sur une pente | [ni]shushukue[n] · [tshi]shushukue[n] · []shushukue[u] | [ ] |
| **Pimishkau** | Il ou elle avironne, se déplace en canot | VAI | a long | nipau | Nipimishkan · J’avironne, je me déplace en canot | Tshipimishkan · Tu avironnes, tu te déplaces en canot | [ni]pimishka[n] · [tshi]pimishka[n] · []pimishka[u] | [ ] |
| **Tashkamuteu** | Il ou elle traverse à pied | VAI | e long | atusseu | Nitashkamuten · Je traverse à pied | Tshitashkamuten · Tu traverses à pied | [ni]tashkamute[n] · [tshi]tashkamute[n] · []tashkamute[u] | [ ] |
| **Tshiueuiu** | Il ou elle se retourne sur lui-même | VAI | i long | ueńutishiu | Nitshiueuin · Je me retourne sur moi-même | Tshitshiueuin · Tu te retournes sur toi-même | [ni]tshiueui[n] · [tshi]tshiueui[n] · []tshiueui[u] | [ ] |
| **Mutshitshipanu** | Il ou elle tombe la tête la première | VAI | n/ń | tshiuepańu | Nimutshitshipan · Je tombe la tête la première | Tshimutshitshipan · Tu tombes la tête la première | [ni]mutshitshipan[] · [tshi]mutshitshipan[] · []mutshitshipan[u] | [ ] |
| **Kusseu** | Il ou elle pêche à la ligne | VAI | e long | atusseu | Nikussen · Je pêche à la ligne | Tshikussen · Tu pêches à la ligne | [ni]kusse[n] · [tshi]kusse[n] · []kusse[u] | [ ] |

### Monter, descendre, entrer, sortir

| Verbe (Uiń) | Français | Classe | Radical | Modèle | Niń | Tshiń | Découpage | Valide ? |
|---|---|---|---|---|---|---|---|---|
| **Akushiu** | Il ou elle monte, grimpe | VAI | i long | ueńutishiu | Nitakushin · Je monte, je grimpe | Tshitakushin · Tu montes, tu grimpes | [nit]akushi[n] · [tshit]akushi[n] · []akushi[u] | [ ] |
| **Nitapakushiu** | Il ou elle descend l’escalier | VAI | i long | ueńutishiu | Ninitapakushin · Je descends l’escalier | Tshinitapakushin · Tu descends l’escalier | [ni]nitapakushi[n] · [tshi]nitapakushi[n] · []nitapakushi[u] | [ ] |
| **Amatshueu** | Il ou elle monte la côte | VAI | e long | atusseu | Nitamatshuen · Je monte la côte | Tshitamatshuen · Tu montes la côte | [nit]amatshue[n] · [tshit]amatshue[n] · []amatshue[u] | [ ] |
| **Pinashueu** | Il ou elle descend la côte | VAI | e long | atusseu | Nipinashuen · Je descends la côte | Tshipinashuen · Tu descends la côte | [ni]pinashue[n] · [tshi]pinashue[n] · []pinashue[u] | [ ] |
| **Pitutsheu** | Il ou elle entre | VAI | e long | atusseu | Nipitutshen · J’entre | Tshipitutshen · Tu entres | [ni]pitutshe[n] · [tshi]pitutshe[n] · []pitutshe[u] | [ ] |
| **Unuiu** | Il ou elle sort | VAI | i long | ueńutishiu | Nunuin · Je sors | Tshunuin · Tu sors | [n]unui[n] · [tsh]unui[n] · []unui[u] | [ ] |

### À l’école et au jeu

| Verbe (Uiń) | Français | Classe | Radical | Modèle | Niń | Tshiń | Découpage | Valide ? |
|---|---|---|---|---|---|---|---|---|
| **Mashinaitsheu** | Il ou elle écrit | VAI | e long | atusseu | Nimashinaitshen · J’écris | Tshimashinaitshen · Tu écris | [ni]mashinaitshe[n] · [tshi]mashinaitshe[n] · []mashinaitshe[u] | [ ] |
| **Itashinaitsheu** | Il ou elle dessine | VAI | e long | atusseu | Nititashinaitshen · Je dessine | Tshititashinaitshen · Tu dessines | [nit]itashinaitshe[n] · [tshit]itashinaitshe[n] · []itashinaitshe[u] | [ ] |
| **Peshaitsheu** | Il ou elle peint, colorie | VAI | e long | atusseu | Nipeshaitshen · Je peins, je colorie | Tshipeshaitshen · Tu peins, tu colories | [ni]peshaitshe[n] · [tshi]peshaitshe[n] · []peshaitshe[u] | [ ] |
| **Tshishkutamatishu** | Il ou elle étudie | VAI | u bref | tshishishu | Nitshishkutamatishun · J’étudie | Tshitshishkutamatishun · Tu étudies | [ni]tshishkutamatishu[n] · [tshi]tshishkutamatishu[n] · []tshishkutamatish[u] | [ ] |
| **Tshishkutamatsheu** | Il ou elle enseigne | VAI | e long | atusseu | Nitshishkutamatshen · J’enseigne | Tshitshishkutamatshen · Tu enseignes | [ni]tshishkutamatshe[n] · [tshi]tshishkutamatshe[n] · []tshishkutamatshe[u] | [ ] |
| **Atuaitsheu** | Il ou elle montre du doigt | VAI | e long | atusseu | Nitatuaitshen · Je montre du doigt | Tshitatuaitshen · Tu montres du doigt | [nit]atuaitshe[n] · [tshit]atuaitshe[n] · []atuaitshe[u] | [ ] |
| **Tepueu** | Il ou elle crie | VAI | e long | atusseu | Nitepuen · Je crie | Tshitepuen · Tu cries | [ni]tepue[n] · [tshi]tepue[n] · []tepue[u] | [ ] |
| **Metueu** | Il ou elle joue, s’amuse | VAI | e long | atusseu | Nimetuen · Je joue, je m’amuse | Tshimetuen · Tu joues, tu t’amuses | [ni]metue[n] · [tshi]metue[n] · []metue[u] | [ ] |
| **Kanieu** | Il ou elle gagne | VAI | u long | tshiueu | Nikanieun · Je gagne | Tshikanieun · Tu gagnes | [ni]kanieu[n] · [tshi]kanieu[n] · []kanie[u] | [ ] |
| **Tshimutu** | Il ou elle vole, triche | VAI | i bref | mishishtu | Nitshimutin · Je vole, je triche | Tshitshimutin · Tu voles, tu triches | [ni]tshimuti[n] · [tshi]tshimuti[n] · []tshimut[u] | [ ] |
| **Shunashkuateimᵘ** | Il ou elle patine, joue au hockey | VTI | ai/ei | tshipaimᵘ | Nishunashkuatein · Je patine, je joue au hockey | Tshishunashkuatein · Tu patines, tu joues au hockey | [ni]shunashkuatei[n] · [tshi]shunashkuatei[n] · []shunashkuatei[mᵘ] | [ ] |
| **Assimataitsheu** | Il ou elle tricote | VAI | e long | atusseu | Nitassimataitshen · Je tricote | Tshitassimataitshen · Tu tricotes | [nit]assimataitshe[n] · [tshit]assimataitshe[n] · []assimataitshe[u] | [ ] |

### Les émotions

| Verbe (Uiń) | Français | Classe | Radical | Modèle | Niń | Tshiń | Découpage | Valide ? |
|---|---|---|---|---|---|---|---|---|
| **Mau** | Il ou elle pleure | VAI | a long | nipau | Niman · Je pleure | Tshiman · Tu pleures | [ni]ma[n] · [tshi]ma[n] · []ma[u] | [ ] |
| **Tshishuapu** | Il ou elle est fâché | VAI | i bref | tshitimu | Nitshishuapin · Je suis fâché | Tshitshishuapin · Tu es fâché | [ni]tshishuapi[n] · [tshi]tshishuapi[n] · []tshishuap[u] | [ ] |
| **Ushtuenitamᵘ** | Il ou elle a de la peine | VTI | consonne | uapatamᵘ | Nushtueniten · J’ai de la peine | Tshushtueniten · Tu as de la peine | [n]ushtuenit[en] · [tsh]ushtuenit[en] · []ushtuenit[amᵘ] | [ ] |
| **Mashkatenitamᵘ** | Il ou elle est surpris | VTI | consonne | tshitapatamᵘ | Nimashkateniten · Je suis surpris | Tshimashkateniten · Tu es surpris | [ni]mashkatenit[en] · [tshi]mashkatenit[en] · []mashkatenit[amᵘ] | [ ] |
| **Mamitunenitamᵘ** | Il ou elle pense, réfléchit | VTI | consonne | tshitapatamᵘ | Nimamituneniten · Je pense, je réfléchis | Tshimamituneniten · Tu penses, tu réfléchis | [ni]mamitunenit[en] · [tshi]mamitunenit[en] · []mamitunenit[amᵘ] | [ ] |
| **Uitimushiutshenitamᵘ** | Il ou elle se sent amoureux | VTI | consonne | uapatamᵘ | Nuitimushiutsheniten · Je me sens amoureux | Tshuitimushiutsheniten · Tu te sens amoureux | [n]uitimushiutshenit[en] · [tsh]uitimushiutshenit[en] · []uitimushiutshenit[amᵘ] | [ ] |
| **Kushtatshikushu** | Il ou elle fait un cauchemar | VAI | i bref | akushu | Nikushtatshikushin · Je fais un cauchemar | Tshikushtatshikushin · Tu fais un cauchemar | [ni]kushtatshikushi[n] · [tshi]kushtatshikushi[n] · []kushtatshikush[u] | [ ] |

### Le corps et la santé

| Verbe (Uiń) | Français | Classe | Radical | Modèle | Niń | Tshiń | Découpage | Valide ? |
|---|---|---|---|---|---|---|---|---|
| **Animu** | Il ou elle éternue | VAI | u bref | nikamu | Nitanimun · J’éternue | Tshitanimun · Tu éternues | [nit]animu[n] · [tshit]animu[n] · []anim[u] | [ ] |
| **Shaniku** | Il ou elle se mouche | VAI | u bref | nikamu | Nishanikun · Je me mouche | Tshishanikun · Tu te mouches | [ni]shaniku[n] · [tshi]shaniku[n] · []shanik[u] | [ ] |
| **Pakumu** | Il ou elle vomit | VAI | u bref | puamu | Nipakumun · Je vomis | Tshipakumun · Tu vomis | [ni]pakumu[n] · [tshi]pakumu[n] · []pakum[u] | [ ] |
| **Nanamipanu** | Il ou elle tremble | VAI | n/ń | tshiuepańu | Ninanamipan · Je tremble | Tshinanamipan · Tu trembles | [ni]nanamipan[] · [tshi]nanamipan[] · []nanamipan[u] | [ ] |
| **Tshishkuepanu** | Il ou elle a un étourdissement | VAI | n/ń | tshiuepańu | Nitshishkuepan · J’ai un étourdissement | Tshitshishkuepan · Tu as un étourdissement | [ni]tshishkuepan[] · [tshi]tshishkuepan[] · []tshishkuepan[u] | [ ] |
| **Ushikuitishu** | Il ou elle se blesse | VAI | u bref | tshishishu | Nushikuitishun · Je me blesse | Tshushikuitishun · Tu te blesses | [n]ushikuitishu[n] · [tsh]ushikuitishu[n] · []ushikuitish[u] | [ ] |
| **Uinatshikueu** | Il ou elle a la morve au nez | VAI | e long | atusseu | Nuinatshikuen · J’ai la morve au nez | Tshuinatshikuen · Tu as la morve au nez | [n]uinatshikue[n] · [tsh]uinatshikue[n] · []uinatshikue[u] | [ ] |
| **Ashuapamaushu** | Elle est enceinte | VAI | u bref | tshishishu | Nitashuapamaushun · Je suis enceinte | Tshitashuapamaushun · Tu es enceinte | [nit]ashuapamaushu[n] · [tshit]ashuapamaushu[n] · []ashuapamaush[u] | [ ] |

### Avec quelqu’un

| Verbe (Uiń) | Français | Classe | Radical | Modèle | Niń | Tshiń | Découpage | Valide ? |
|---|---|---|---|---|---|---|---|---|
| **Uauitshieu** | Il ou elle l’aide | VTA | i | uitshieu | Nuauitshiau · Je l’aide | Tshuauitshiau · Tu l’aides | [n]uauitshi[au] · [tsh]uauitshi[au] · []uauitshi[eu] | [ ] |
| **Shuenimeu** | Il ou elle le chérit, l’embrasse | VTA | m | uapameu | Nishuenimau · Je le chéris, je l’embrasse | Tshishuenimau · Tu le chéris, tu l’embrasses | [ni]shuenim[au] · [tshi]shuenim[au] · []shuenim[eu] | [ ] |
| **Tapitsheimueu** | Il ou elle le peigne | VTA | u(a) | petueu | Nitapitsheimuau · Je le peigne | Tshitapitsheimuau · Tu le peignes | [ni]tapitsheimu[au] · [tshi]tapitsheimu[au] · []tapitsheimu[eu] | [ ] |
| **Nashueu** | Il ou elle le poursuit | VTA | shu | peshueu | Ninashuau · Je le poursuis | Tshinashuau · Tu le poursuis | [ni]nashu[au] · [tshi]nashu[au] · []nashu[eu] | [ ] |
| **Shiukapishtueu** | Il ou elle lui fait un clin d’œil | VTA | u(a) | petueu | Nishiukapishtuau · Je lui fais un clin d’œil | Tshishiukapishtuau · Tu lui fais un clin d’œil | [ni]shiukapishtu[au] · [tshi]shiukapishtu[au] · []shiukapishtu[eu] | [ ] |
| **Nushanieu** | Elle l’allaite | VTA | i | uitshieu | Ninushaniau · Je l’allaite | Tshinushaniau · Tu l’allaites | [ni]nushani[au] · [tshi]nushani[au] · []nushani[eu] | [ ] |
| **Pamitatshimaushu** | Il ou elle promène un enfant | VAI | u bref | tshishishu | Nipamitatshimaushun · Je promène un enfant | Tshipamitatshimaushun · Tu promènes un enfant | [ni]pamitatshimaushu[n] · [tshi]pamitatshimaushu[n] · []pamitatshimaush[u] | [ ] |
| **Uakameu** | Il ou elle l’agace | VTA | m | uapameu | Nuakamau · Je l’agace | Tshuakamau · Tu l’agaces | [n]uakam[au] · [tsh]uakam[au] · []uakam[eu] | [ ] |

### Avec quelque chose

| Verbe (Uiń) | Français | Classe | Radical | Modèle | Niń | Tshiń | Découpage | Valide ? |
|---|---|---|---|---|---|---|---|---|
| **Shashkaimᵘ** | Il ou elle allume | VTI | ai/ei | tashkaimᵘ | Nishashkain · J’allume | Tshishashkain · Tu allumes | [ni]shashkai[n] · [tshi]shashkai[n] · []shashkai[mᵘ] | [ ] |
| **Ashtueimᵘ** | Il ou elle éteint | VTI | ai/ei | conjugueur | Nitashtuein · J’éteins | Tshitashtuein · Tu éteins | [nit]ashtuei[n] · [tshit]ashtuei[n] · []ashtuei[mᵘ] | [ ] |
| **Utshikutau** | Il ou elle fait couler quelque chose | VAI | a long | apashtau | Nutshikutan · Je fais couler quelque chose | Tshutshikutan · Tu fais couler quelque chose | [n]utshikuta[n] · [tsh]utshikuta[n] · []utshikuta[u] | [ ] |
| **Pitshipimeu** | Il ou elle met de l’essence | VAI | e long | atusseu | Nipitshipimen · Je mets de l’essence | Tshipitshipimen · Tu mets de l’essence | [ni]pitshipime[n] · [tshi]pitshipime[n] · []pitshipime[u] | [ ] |
| **Uepimitamᵘ** | Il ou elle lance quelque chose | VTI | consonne | uapatamᵘ | Nuepimiten · Je lance quelque chose | Tshuepimiten · Tu lances quelque chose | [n]uepimit[en] · [tsh]uepimit[en] · []uepimit[amᵘ] | [ ] |
| **Akunamᵘ** | Il ou elle photographie | VTI | consonne | tshiminamᵘ | Nitakunen · Je photographie | Tshitakunen · Tu photographies | [nit]akun[en] · [tshit]akun[en] · []akun[amᵘ] | [ ] |

Sans encart : **Uteu** (ça bout) et **Pikutin** (c’est brisé), verbes VII qui se disent d’une chose.

## Points à trancher

- [ ] **Formes construites** : valider en priorité les 66 formes Niń et Tshiń qui ne sont pas copiées du conjugueur (tableaux ci-dessus).
- [ ] **Verbes VTA** (Uauitshieu, Shuenimeu, Tapitsheimueu, Nashueu, Shiukapishtueu, Nushanieu, Uakameu) : le jeu donne « je le… » (Nuauitshiau), « tu le… » (Tshuauitshiau). Est-ce la forme à enseigner en premier ?
- [ ] **Nitakushin** s’écrit de la même façon pour « j’arrive » (takushinu), « je suis malade » (akushu) et « je monte » (akushiu). Le jeu l’explique sur les fiches, et l’image de l’action accompagne toujours la forme. Comment l’expliquer aux élèves ?
- [ ] **Shiuenu** : le dictionnaire écrit Shiuenu; le conjugueur écrit Nishiueń, Tshishiueń, Shiueńu. Le jeu garde les formes du conjugueur et le signale sur la fiche. Les verbes construits (Mutshitshipanu, Nanamipanu, Tshishkuepanu) gardent le n du dictionnaire. Quelle graphie à Uashat ?
- [ ] Sons des formes conjuguées : enregistrer à Uashat, ou choisir un dialecte du conjugueur avec Hubert Lessart.
- [ ] Cinq verbes du cahier restent au lexique seulement, sans illustration ni encart : Makumeu, Tatatshishkueu, Utamikueueu, Utamipishkuneueu, Puetshitu.

## Défi 🧑‍🍳 Qui fait quoi ? (Les métiers)

Beaucoup de noms de métiers sont formés de ka- et d’un verbe. Le défi montre un métier et trois actions; la fiche de l’Explorer surligne le verbe dans le nom. Liens à valider :

| Métier | Français | Verbe | Français | Valide ? |
|---|---|---|---|---|
| **Kapiminuesht** | Un cuisinier | Piminueu | Il ou elle cuisine | [ ] |
| **Kanikamusht** | Un chanteur | Nikamu | Il ou elle chante | [ ] |
| **Kapeshaitshesht** | Un peintre | Peshaitsheu | Il ou elle peint, colorie | [ ] |
| **Kanataut** | Un chasseur | Natau | Il ou elle chasse | [ ] |
| **Kakussesht** | Un pêcheur | Kusseu | Il ou elle pêche à la ligne | [ ] |
| **Katshishaitshesht** | Un concierge | Tshishaitsheu | Il ou elle passe le balai | [ ] |
| **Katshishkutamatshesht** | Un enseignant | Tshishkutamatsheu | Il ou elle enseigne | [ ] |
| **Kamashinaitsheshishkueu** | Une secrétaire | Mashinaitsheu | Il ou elle écrit | [ ] |

## Défi 🎭 Mime l’action

42 verbes faciles à mimer sont proposés : Nikamu, Minu, Shiuenu, Shikatshu, Tshishishu, Natau, Nipau, Apishikushu, Tshishuashpishu, Tshishtapunitishu, Mitshishu, Piminueu, Apu, Tshishaitsheu, Aiamiau, Kuashkutu, Uitshauiu, Pakashimu, Pimishkau, Tshiueuiu, Kusseu, Akushiu, Pitutsheu, Unuiu, Mashinaitsheu, Itashinaitsheu, Peshaitsheu, Atuaitsheu, Tepueu, Metueu, Shunashkuateimᵘ, Assimataitsheu, Mau, Tshishuapu, Mashkatenitamᵘ, Mamitunenitamᵘ, Animu, Shaniku, Nanamipanu, Shiukapishtueu, Uepimitamᵘ, Akunamᵘ.

