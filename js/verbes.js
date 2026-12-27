/* Meshkanau : tuile « Les premiers verbes » (section « Comprendre la langue », déc. 2026)
   et défi « Qui fait quoi ? » de la thématique Les métiers.
   ----------------------------------------------------------------------------
   Les verbes viennent du cahier de vocabulaire de Virginie Michel (Uashat mak
   Mani-utenam) et du dictionnaire innu-aimun.ca. Ils sont donnés à la forme du
   dictionnaire : « il ou elle … » (Uiń). Les fiches sont dans WORDS (index.html),
   scènes vb1 à vb9 : Explorer, Trouver le repère et Choisir le mot marchent comme
   dans les autres thématiques.

   AUCUNE FORME N'EST GÉNÉRÉE PAR LE JEU : toutes sont écrites dans VERBES_CONJ.
   - Illustration vb1 (10 verbes), plus Nipau et Ashtueimᵘ : formes Niń / Tshiń / Uiń
     copiées du conjugueur verbe.innu-aimun.ca (indépendant indicatif présent), avec
     son découpage préfixe | radical | suffixe.
   - Illustrations vb2 à vb9 (66 autres verbes) : formes construites une à une sur le
     verbe modèle du conjugueur qui a la même classe (VAI, VTI, VTA) et le même type de
     radical. Le type de radical de chaque verbe est lu dans le dictionnaire
     innu-aimun.ca (« rad : »). Préfixes du conjugueur : ni-, tshi- devant une
     consonne; nit-, tshit- devant a, e, i; n-, tsh- devant u. Verbes VTA : « je le… »,
     « tu le… », « il ou elle le… ». La règle a été vérifiée sur les 41 verbes modèles
     du conjugueur (build : aucun écart).
   - Uteu et Pikutin (VII, « ça bout », « c'est brisé ») n'ont pas de formes Niń / Tshiń.
   Statut de toutes les formes : à valider à Uashat (docs/verbes-validation.md). Le
   conjugueur n'offre pas d'enregistrement du dialecte central : ces formes n'ont
   donc pas de son dans le jeu.

   Défis (theme 'verbes')
   - 👆 Qui le fait ? (vbqui) : on lit la forme, on montre Niń, Tshiń ou Uiń. Écrit.
   - 🗣️ La bonne forme (vbforme) : on voit la personne et l'action, on choisit la forme. Écrit.
   - 🎙️ À toi de dire (vbdire) : on dit la forme à voix haute, puis on vérifie. Écrit.
   - 🎭 Mime l'action (vbmime) : on entend ou on lit le verbe, on fait l'action, puis
     on vérifie avec l'image. Oral et écrit, pensé pour la classe.
   Défi (theme 'metiers')
   - 🧑‍🍳 Qui fait quoi ? (mtqui) : un métier, trois actions; on reconnaît le verbe
     dans le nom du métier (ka- + verbe). Écrit.
   Les fonctions du jeu (findWord, play, esc, ORAL, frOn, sans, shuffle, mark, $,
   mode, setMode, POSS_PERS, POSS_ORDRE) viennent de index.html et js/possessif.js. */

const VERBES_MODES = ['vbqui', 'vbforme', 'vbdire', 'vbmime', 'mtqui'];

const VERBES_SRC = {
  conj: 'Conjugueur innu (verbe.innu-aimun.ca) : verbes VAI, indépendant indicatif présent',
  conj_url: 'https://verbe.innu-aimun.ca/?ps=vai&stm=u%20bref'
};

/* Formes du conjugueur : préfixe | radical | suffixe, pour Niń, Tshiń, Uiń. À valider à Uashat. */
const VERBES_CONJ = {
  vb_nikamu: { f: ['ni|nikamu|n', 'tshi|nikamu|n', '|nikam|u'], fr: ['Je chante', 'Tu chantes', 'Il ou elle chante'] },
  vb_minu: { f: ['ni|min|', 'tshi|min|', '|min|u'], fr: ['Je bois', 'Tu bois', 'Il ou elle boit'] },
  vb_atusseu: { f: ['nit|atusse|n', 'tshit|atusse|n', '|atusse|u'], fr: ['Je travaille', 'Tu travailles', 'Il ou elle travaille'] },
  vb_shiuenu: { f: ['ni|shiueń|', 'tshi|shiueń|', '|shiueń|u'], fr: ['J’ai faim', 'Tu as faim', 'Il ou elle a faim'], note: 'Le conjugueur écrit ń, comme dans Niń : Shiueńu. C’est le même mot que Shiuenu, la graphie du dictionnaire.' },
  vb_takushinu: { f: ['ni|takushin|', 'tshi|takushin|', '|takushin|u'], fr: ['J’arrive', 'Tu arrives', 'Il ou elle arrive'] },
  vb_akushu: { f: ['nit|akushi|n', 'tshit|akushi|n', '|akush|u'], fr: ['Je suis malade', 'Tu es malade', 'Il ou elle est malade'],
    note: 'Nitakushin s’écrit comme « j’arrive » (takushinu) : c’est la phrase qui dit lequel.' },
  vb_shikatshu: { f: ['ni|shikatshi|n', 'tshi|shikatshi|n', '|shikatsh|u'], fr: ['J’ai froid', 'Tu as froid', 'Il ou elle a froid'] },
  vb_tshishishu: { f: ['ni|tshishishu|n', 'tshi|tshishishu|n', '|tshishish|u'], fr: ['J’ai chaud', 'Tu as chaud', 'Il ou elle a chaud'] },
  vb_puamu: { f: ['ni|puamu|n', 'tshi|puamu|n', '|puam|u'], fr: ['Je rêve', 'Tu rêves', 'Il ou elle rêve'] },
  vb_natau: { f: ['ni|natau|n', 'tshi|natau|n', '|nata|u'], fr: ['Je chasse', 'Tu chasses', 'Il ou elle chasse'] },
  /* Illustrations vb2 à vb9 (26 déc. 2026). r : type de radical lu dans le dictionnaire (« rad : »).
     mod : verbe modèle du conjugueur, de même classe et de même type de radical, sur lequel la
     forme est construite. c : 1 quand le verbe est lui-même un modèle du conjugueur (forme copiée). */
  vb_nipau: { f: ['ni|nipa|n', 'tshi|nipa|n', '|nipa|u'], fr: ['Je dors', 'Tu dors', 'Il ou elle dort'], r: 'a long', c: 1 },
  vb_apishikushu: { f: ['nit|apishikushi|n', 'tshit|apishikushi|n', '|apishikush|u'], fr: ['Je me réveille', 'Tu te réveilles', 'Il ou elle se réveille'], r: 'i bref', mod: 'akushu' },
  vb_tshishuashpishu: { f: ['ni|tshishuashpishu|n', 'tshi|tshishuashpishu|n', '|tshishuashpish|u'], fr: ['Je m’habille', 'Tu t’habilles', 'Il ou elle s’habille'], r: 'u bref', mod: 'tshishishu' },
  vb_tshishtapunitishu: { f: ['ni|tshishtapunitishu|n', 'tshi|tshishtapunitishu|n', '|tshishtapunitish|u'], fr: ['Je me lave', 'Tu te laves', 'Il ou elle se lave'], r: 'u bref', mod: 'tshishishu' },
  vb_mitshishu: { f: ['ni|mitshishu|n', 'tshi|mitshishu|n', '|mitshish|u'], fr: ['Je mange', 'Tu manges', 'Il ou elle mange'], r: 'u bref', mod: 'tshishishu' },
  vb_piminueu: { f: ['ni|piminue|n', 'tshi|piminue|n', '|piminue|u'], fr: ['Je cuisine', 'Tu cuisines', 'Il ou elle cuisine'], r: 'e long', mod: 'atusseu' },
  vb_apu: { f: ['nit|api|n', 'tshit|api|n', '|ap|u'], fr: ['Je suis assis', 'Tu es assis', 'Il ou elle est assis'], r: 'i bref', mod: 'akushu' },
  vb_uapanitshakumau: { f: ['n|uapanitshakuma|n', 'tsh|uapanitshakuma|n', '|uapanitshakuma|u'], fr: ['Je me regarde dans le miroir', 'Tu te regardes dans le miroir', 'Il ou elle se regarde dans le miroir'], r: 'a long', mod: 'nipau' },
  vb_nauetshinashu: { f: ['ni|nauetshinashu|n', 'tshi|nauetshinashu|n', '|nauetshinash|u'], fr: ['Je plie du linge pour le ranger', 'Tu plies du linge pour le ranger', 'Il ou elle plie du linge pour le ranger'], r: 'u bref', mod: 'tshishishu' },
  vb_mitshimashu: { f: ['ni|mitshimashu|n', 'tshi|mitshimashu|n', '|mitshimash|u'], fr: ['Je fais mon épicerie', 'Tu fais ton épicerie', 'Il ou elle fait son épicerie'], r: 'u bref', mod: 'tshishishu' },
  vb_tshishaitsheu: { f: ['ni|tshishaitshe|n', 'tshi|tshishaitshe|n', '|tshishaitshe|u'], fr: ['Je passe le balai', 'Tu passes le balai', 'Il ou elle passe le balai'], r: 'e long', mod: 'atusseu' },
  vb_aiamiau: { f: ['nit|aiamia|n', 'tshit|aiamia|n', '|aiamia|u'], fr: ['Je prie', 'Tu pries', 'Il ou elle prie'], r: 'a long', mod: 'nipau' },
  vb_kuashkutu: { f: ['ni|kuashkuti|n', 'tshi|kuashkuti|n', '|kuashkut|u'], fr: ['Je saute', 'Tu sautes', 'Il ou elle saute'], r: 'i bref', mod: 'mishishtu' },
  vb_uitshauiu: { f: ['n|uitshaui|n', 'tsh|uitshaui|n', '|uitshaui|u'], fr: ['Je cours', 'Tu cours', 'Il ou elle court'], r: 'i long', mod: 'ueńutishiu' },
  vb_pakashimu: { f: ['ni|pakashimu|n', 'tshi|pakashimu|n', '|pakashim|u'], fr: ['Je me baigne, je nage', 'Tu te baignes, tu nages', 'Il ou elle se baigne, nage'], r: 'u bref', mod: 'nikamu' },
  vb_shushukueu: { f: ['ni|shushukue|n', 'tshi|shushukue|n', '|shushukue|u'], fr: ['Je glisse sur une pente', 'Tu glisses sur une pente', 'Il ou elle glisse sur une pente'], r: 'e long', mod: 'atusseu' },
  vb_pimishkau: { f: ['ni|pimishka|n', 'tshi|pimishka|n', '|pimishka|u'], fr: ['J’avironne, je me déplace en canot', 'Tu avironnes, tu te déplaces en canot', 'Il ou elle avironne, se déplace en canot'], r: 'a long', mod: 'nipau' },
  vb_tashkamuteu: { f: ['ni|tashkamute|n', 'tshi|tashkamute|n', '|tashkamute|u'], fr: ['Je traverse à pied', 'Tu traverses à pied', 'Il ou elle traverse à pied'], r: 'e long', mod: 'atusseu' },
  vb_tshiueuiu: { f: ['ni|tshiueui|n', 'tshi|tshiueui|n', '|tshiueui|u'], fr: ['Je me retourne sur moi-même', 'Tu te retournes sur toi-même', 'Il ou elle se retourne sur lui-même'], r: 'i long', mod: 'ueńutishiu' },
  vb_mutshitshipanu: { f: ['ni|mutshitshipan|', 'tshi|mutshitshipan|', '|mutshitshipan|u'], fr: ['Je tombe la tête la première', 'Tu tombes la tête la première', 'Il ou elle tombe la tête la première'], r: 'n/ń', mod: 'tshiuepańu' },
  vb_kusseu: { f: ['ni|kusse|n', 'tshi|kusse|n', '|kusse|u'], fr: ['Je pêche à la ligne', 'Tu pêches à la ligne', 'Il ou elle pêche à la ligne'], r: 'e long', mod: 'atusseu' },
  vb_akushiu: { f: ['nit|akushi|n', 'tshit|akushi|n', '|akushi|u'], fr: ['Je monte, je grimpe', 'Tu montes, tu grimpes', 'Il ou elle monte, grimpe'], r: 'i long', mod: 'ueńutishiu', note: 'Nitakushin s’écrit aussi comme « je suis malade » (akushu) et « j’arrive » (takushinu) : c’est la phrase qui dit lequel.' },
  vb_nitapakushiu: { f: ['ni|nitapakushi|n', 'tshi|nitapakushi|n', '|nitapakushi|u'], fr: ['Je descends l’escalier', 'Tu descends l’escalier', 'Il ou elle descend l’escalier'], r: 'i long', mod: 'ueńutishiu' },
  vb_amatshueu: { f: ['nit|amatshue|n', 'tshit|amatshue|n', '|amatshue|u'], fr: ['Je monte la côte', 'Tu montes la côte', 'Il ou elle monte la côte'], r: 'e long', mod: 'atusseu' },
  vb_pinashueu: { f: ['ni|pinashue|n', 'tshi|pinashue|n', '|pinashue|u'], fr: ['Je descends la côte', 'Tu descends la côte', 'Il ou elle descend la côte'], r: 'e long', mod: 'atusseu' },
  vb_pitutsheu: { f: ['ni|pitutshe|n', 'tshi|pitutshe|n', '|pitutshe|u'], fr: ['J’entre', 'Tu entres', 'Il ou elle entre'], r: 'e long', mod: 'atusseu' },
  vb_unuiu: { f: ['n|unui|n', 'tsh|unui|n', '|unui|u'], fr: ['Je sors', 'Tu sors', 'Il ou elle sort'], r: 'i long', mod: 'ueńutishiu' },
  vb_mashinaitsheu: { f: ['ni|mashinaitshe|n', 'tshi|mashinaitshe|n', '|mashinaitshe|u'], fr: ['J’écris', 'Tu écris', 'Il ou elle écrit'], r: 'e long', mod: 'atusseu' },
  vb_itashinaitsheu: { f: ['nit|itashinaitshe|n', 'tshit|itashinaitshe|n', '|itashinaitshe|u'], fr: ['Je dessine', 'Tu dessines', 'Il ou elle dessine'], r: 'e long', mod: 'atusseu' },
  vb_peshaitsheu: { f: ['ni|peshaitshe|n', 'tshi|peshaitshe|n', '|peshaitshe|u'], fr: ['Je peins, je colorie', 'Tu peins, tu colories', 'Il ou elle peint, colorie'], r: 'e long', mod: 'atusseu' },
  vb_tshishkutamatishu: { f: ['ni|tshishkutamatishu|n', 'tshi|tshishkutamatishu|n', '|tshishkutamatish|u'], fr: ['J’étudie', 'Tu étudies', 'Il ou elle étudie'], r: 'u bref', mod: 'tshishishu' },
  vb_tshishkutamatsheu: { f: ['ni|tshishkutamatshe|n', 'tshi|tshishkutamatshe|n', '|tshishkutamatshe|u'], fr: ['J’enseigne', 'Tu enseignes', 'Il ou elle enseigne'], r: 'e long', mod: 'atusseu' },
  vb_atuaitsheu: { f: ['nit|atuaitshe|n', 'tshit|atuaitshe|n', '|atuaitshe|u'], fr: ['Je montre du doigt', 'Tu montres du doigt', 'Il ou elle montre du doigt'], r: 'e long', mod: 'atusseu' },
  vb_tepueu: { f: ['ni|tepue|n', 'tshi|tepue|n', '|tepue|u'], fr: ['Je crie', 'Tu cries', 'Il ou elle crie'], r: 'e long', mod: 'atusseu' },
  vb_metueu: { f: ['ni|metue|n', 'tshi|metue|n', '|metue|u'], fr: ['Je joue, je m’amuse', 'Tu joues, tu t’amuses', 'Il ou elle joue, s’amuse'], r: 'e long', mod: 'atusseu' },
  vb_kanieu: { f: ['ni|kanieu|n', 'tshi|kanieu|n', '|kanie|u'], fr: ['Je gagne', 'Tu gagnes', 'Il ou elle gagne'], r: 'u long', mod: 'tshiueu' },
  vb_tshimutu: { f: ['ni|tshimuti|n', 'tshi|tshimuti|n', '|tshimut|u'], fr: ['Je vole, je triche', 'Tu voles, tu triches', 'Il ou elle vole, triche'], r: 'i bref', mod: 'mishishtu' },
  vb_shunashkuateimu: { f: ['ni|shunashkuatei|n', 'tshi|shunashkuatei|n', '|shunashkuatei|mᵘ'], fr: ['Je patine, je joue au hockey', 'Tu patines, tu joues au hockey', 'Il ou elle patine, joue au hockey'], r: 'ai/ei', mod: 'tshipaimᵘ' },
  vb_assimataitsheu: { f: ['nit|assimataitshe|n', 'tshit|assimataitshe|n', '|assimataitshe|u'], fr: ['Je tricote', 'Tu tricotes', 'Il ou elle tricote'], r: 'e long', mod: 'atusseu' },
  vb_mau: { f: ['ni|ma|n', 'tshi|ma|n', '|ma|u'], fr: ['Je pleure', 'Tu pleures', 'Il ou elle pleure'], r: 'a long', mod: 'nipau' },
  vb_tshishuapu: { f: ['ni|tshishuapi|n', 'tshi|tshishuapi|n', '|tshishuap|u'], fr: ['Je suis fâché', 'Tu es fâché', 'Il ou elle est fâché'], r: 'i bref', mod: 'tshitimu' },
  vb_ushtuenitamu: { f: ['n|ushtuenit|en', 'tsh|ushtuenit|en', '|ushtuenit|amᵘ'], fr: ['J’ai de la peine', 'Tu as de la peine', 'Il ou elle a de la peine'], r: 'consonne', mod: 'uapatamᵘ' },
  vb_mashkatenitamu: { f: ['ni|mashkatenit|en', 'tshi|mashkatenit|en', '|mashkatenit|amᵘ'], fr: ['Je suis surpris', 'Tu es surpris', 'Il ou elle est surpris'], r: 'consonne', mod: 'tshitapatamᵘ' },
  vb_mamitunenitamu: { f: ['ni|mamitunenit|en', 'tshi|mamitunenit|en', '|mamitunenit|amᵘ'], fr: ['Je pense, je réfléchis', 'Tu penses, tu réfléchis', 'Il ou elle pense, réfléchit'], r: 'consonne', mod: 'tshitapatamᵘ' },
  vb_uitimushiutshenitamu: { f: ['n|uitimushiutshenit|en', 'tsh|uitimushiutshenit|en', '|uitimushiutshenit|amᵘ'], fr: ['Je me sens amoureux', 'Tu te sens amoureux', 'Il ou elle se sent amoureux'], r: 'consonne', mod: 'uapatamᵘ' },
  vb_kushtatshikushu: { f: ['ni|kushtatshikushi|n', 'tshi|kushtatshikushi|n', '|kushtatshikush|u'], fr: ['Je fais un cauchemar', 'Tu fais un cauchemar', 'Il ou elle fait un cauchemar'], r: 'i bref', mod: 'akushu' },
  vb_animu: { f: ['nit|animu|n', 'tshit|animu|n', '|anim|u'], fr: ['J’éternue', 'Tu éternues', 'Il ou elle éternue'], r: 'u bref', mod: 'nikamu' },
  vb_shaniku: { f: ['ni|shaniku|n', 'tshi|shaniku|n', '|shanik|u'], fr: ['Je me mouche', 'Tu te mouches', 'Il ou elle se mouche'], r: 'u bref', mod: 'nikamu' },
  vb_pakumu: { f: ['ni|pakumu|n', 'tshi|pakumu|n', '|pakum|u'], fr: ['Je vomis', 'Tu vomis', 'Il ou elle vomit'], r: 'u bref', mod: 'puamu' },
  vb_nanamipanu: { f: ['ni|nanamipan|', 'tshi|nanamipan|', '|nanamipan|u'], fr: ['Je tremble', 'Tu trembles', 'Il ou elle tremble'], r: 'n/ń', mod: 'tshiuepańu' },
  vb_tshishkuepanu: { f: ['ni|tshishkuepan|', 'tshi|tshishkuepan|', '|tshishkuepan|u'], fr: ['J’ai un étourdissement', 'Tu as un étourdissement', 'Il ou elle a un étourdissement'], r: 'n/ń', mod: 'tshiuepańu' },
  vb_ushikuitishu: { f: ['n|ushikuitishu|n', 'tsh|ushikuitishu|n', '|ushikuitish|u'], fr: ['Je me blesse', 'Tu te blesses', 'Il ou elle se blesse'], r: 'u bref', mod: 'tshishishu' },
  vb_uinatshikueu: { f: ['n|uinatshikue|n', 'tsh|uinatshikue|n', '|uinatshikue|u'], fr: ['J’ai la morve au nez', 'Tu as la morve au nez', 'Il ou elle a la morve au nez'], r: 'e long', mod: 'atusseu' },
  vb_ashuapamaushu: { f: ['nit|ashuapamaushu|n', 'tshit|ashuapamaushu|n', '|ashuapamaush|u'], fr: ['Je suis enceinte', 'Tu es enceinte', 'Elle est enceinte'], r: 'u bref', mod: 'tshishishu' },
  vb_uauitshieu: { f: ['n|uauitshi|au', 'tsh|uauitshi|au', '|uauitshi|eu'], fr: ['Je l’aide', 'Tu l’aides', 'Il ou elle l’aide'], r: 'i', mod: 'uitshieu', note: 'Ce verbe se dit quand on fait l’action à quelqu’un : à lui ou à elle.' },
  vb_shuenimeu: { f: ['ni|shuenim|au', 'tshi|shuenim|au', '|shuenim|eu'], fr: ['Je le chéris, je l’embrasse', 'Tu le chéris, tu l’embrasses', 'Il ou elle le chérit, l’embrasse'], r: 'm', mod: 'uapameu', note: 'Ce verbe se dit quand on fait l’action à quelqu’un : à lui ou à elle.' },
  vb_tapitsheimueu: { f: ['ni|tapitsheimu|au', 'tshi|tapitsheimu|au', '|tapitsheimu|eu'], fr: ['Je le peigne', 'Tu le peignes', 'Il ou elle le peigne'], r: 'u(a)', mod: 'petueu', note: 'Ce verbe se dit quand on fait l’action à quelqu’un : à lui ou à elle.' },
  vb_nashueu: { f: ['ni|nashu|au', 'tshi|nashu|au', '|nashu|eu'], fr: ['Je le poursuis', 'Tu le poursuis', 'Il ou elle le poursuit'], r: 'shu', mod: 'peshueu', note: 'Ce verbe se dit quand on fait l’action à quelqu’un : à lui ou à elle.' },
  vb_shiukapishtueu: { f: ['ni|shiukapishtu|au', 'tshi|shiukapishtu|au', '|shiukapishtu|eu'], fr: ['Je lui fais un clin d’œil', 'Tu lui fais un clin d’œil', 'Il ou elle lui fait un clin d’œil'], r: 'u(a)', mod: 'petueu', note: 'Ce verbe se dit quand on fait l’action à quelqu’un : à lui ou à elle.' },
  vb_nushanieu: { f: ['ni|nushani|au', 'tshi|nushani|au', '|nushani|eu'], fr: ['Je l’allaite', 'Tu l’allaites', 'Elle l’allaite'], r: 'i', mod: 'uitshieu', note: 'Ce verbe se dit quand on fait l’action à quelqu’un : à lui ou à elle.' },
  vb_pamitatshimaushu: { f: ['ni|pamitatshimaushu|n', 'tshi|pamitatshimaushu|n', '|pamitatshimaush|u'], fr: ['Je promène un enfant', 'Tu promènes un enfant', 'Il ou elle promène un enfant'], r: 'u bref', mod: 'tshishishu' },
  vb_uakameu: { f: ['n|uakam|au', 'tsh|uakam|au', '|uakam|eu'], fr: ['Je l’agace', 'Tu l’agaces', 'Il ou elle l’agace'], r: 'm', mod: 'uapameu', note: 'Ce verbe se dit quand on fait l’action à quelqu’un : à lui ou à elle.' },
  vb_shashkaimu: { f: ['ni|shashkai|n', 'tshi|shashkai|n', '|shashkai|mᵘ'], fr: ['J’allume', 'Tu allumes', 'Il ou elle allume'], r: 'ai/ei', mod: 'tashkaimᵘ' },
  vb_ashtueimu: { f: ['nit|ashtuei|n', 'tshit|ashtuei|n', '|ashtuei|mᵘ'], fr: ['J’éteins', 'Tu éteins', 'Il ou elle éteint'], r: 'ai/ei', c: 1 },
  vb_utshikutau: { f: ['n|utshikuta|n', 'tsh|utshikuta|n', '|utshikuta|u'], fr: ['Je fais couler quelque chose', 'Tu fais couler quelque chose', 'Il ou elle fait couler quelque chose'], r: 'a long', mod: 'apashtau' },
  vb_pitshipimeu: { f: ['ni|pitshipime|n', 'tshi|pitshipime|n', '|pitshipime|u'], fr: ['Je mets de l’essence', 'Tu mets de l’essence', 'Il ou elle met de l’essence'], r: 'e long', mod: 'atusseu' },
  vb_uepimitamu: { f: ['n|uepimit|en', 'tsh|uepimit|en', '|uepimit|amᵘ'], fr: ['Je lance quelque chose', 'Tu lances quelque chose', 'Il ou elle lance quelque chose'], r: 'consonne', mod: 'uapatamᵘ' },
  vb_akunamu: { f: ['nit|akun|en', 'tshit|akun|en', '|akun|amᵘ'], fr: ['Je photographie', 'Tu photographies', 'Il ou elle photographie'], r: 'consonne', mod: 'tshiminamᵘ' }
};

/* Actions faciles à mimer en classe (🎭 Mime l'action) */
const VERBES_MIME = ['vb_nikamu', 'vb_minu', 'vb_shiuenu', 'vb_shikatshu', 'vb_tshishishu', 'vb_natau',
  'vb_nipau', 'vb_apishikushu', 'vb_tshishuashpishu', 'vb_tshishtapunitishu', 'vb_mitshishu', 'vb_piminueu', 'vb_apu', 'vb_tshishaitsheu', 'vb_aiamiau',
  'vb_kuashkutu', 'vb_uitshauiu', 'vb_pakashimu', 'vb_pimishkau', 'vb_tshiueuiu', 'vb_kusseu', 'vb_akushiu', 'vb_pitutsheu', 'vb_unuiu',
  'vb_mashinaitsheu', 'vb_itashinaitsheu', 'vb_peshaitsheu', 'vb_atuaitsheu', 'vb_tepueu', 'vb_metueu', 'vb_shunashkuateimu', 'vb_assimataitsheu',
  'vb_mau', 'vb_tshishuapu', 'vb_mashkatenitamu', 'vb_mamitunenitamu', 'vb_animu', 'vb_shaniku', 'vb_nanamipanu', 'vb_shiukapishtueu', 'vb_uepimitamu', 'vb_akunamu'];

/* Métier → verbe que l'on reconnaît dans le nom (dictionnaire innu-aimun.ca). À valider. */
const VERBES_METIERS = [
  ['mt_cook', 'vb_piminueu'], ['mt_singer', 'vb_nikamu'], ['mt_painter', 'vb_peshaitsheu'], ['mt_hunter', 'vb_natau'],
  ['mt_fisher', 'vb_kusseu'], ['mt_janitor', 'vb_tshishaitsheu'], ['mt_teacherm', 'vb_tshishkutamatsheu'], ['mt_secretary', 'vb_mashinaitsheu']
];

const Verbes = (() => {
  let Q = null;
  const N = 8;
  const NOMS = { vbqui: '👆 Qui le fait ?', vbforme: '🗣️ La bonne forme', vbdire: '🎙️ À toi de dire', vbmime: '🎭 Mime l’action', mtqui: '🧑‍🍳 Qui fait quoi ?' };
  const themeDe = m => m === 'mtqui' ? 'metiers' : VERBES_MODES.includes(m) ? 'verbes' : '';
  const iP = p => POSS_ORDRE.indexOf(p);
  const cap = s => s ? s[0].toUpperCase() + s.slice(1) : s;
  const img = w => (w && w.img) || '';

  /* ======================= Formes ======================= */
  function forme(id, p) {
    const c = VERBES_CONJ[id], [pf, b, sf] = c.f[iP(p)].split('|');
    return { pf, b, sf, innu: cap(pf + b + sf), fr: c.fr[iP(p)] };
  }
  /* Forme avec le préfixe de la personne et la fin du verbe en évidence */
  function html(id, p) {
    const f = forme(id, p), g = POSS_PERS[p].g;
    const pf = f.pf ? `<span class="mp mp-pfx mp-${g}">${esc(cap(f.pf))}</span>` : '';
    return `${pf}<span class="mp">${esc(f.pf ? f.b : cap(f.b))}</span>${f.sf ? `<span class="mp vbsf">${esc(f.sf)}</span>` : ''}`;
  }
  const motLong = (id, p) => `<b class="mword" lang="moe">${html(id, p)}</b>${frOn() ? ' : ' + esc(forme(id, p).fr.toLowerCase()) : ''}`;
  function persCard(p, opt = {}) {
    const P = POSS_PERS[p];
    return `<span class="pspers ${P.g}${opt.petit ? ' petit' : ''}"><img src="${P.img}" alt="" loading="lazy"><span class="pslab"><b lang="moe">${P.pron}</b><small>${P.fr}${opt.qui ? ' · ' + P.qui : ''}</small></span></span>`;
  }
  const RAPPEL = 'Niń : le verbe commence par ni- (je). Tshiń : par tshi- (tu). Uiń : pas de préfixe (il ou elle). Devant a, e ou i, on ajoute un t : nit-, tshit-. Devant u : n-, tsh-.';

  /* ======================= Préparation ======================= */
  const conjugues = () => Object.keys(VERBES_CONJ).map(findWord).filter(w => w && img(w));
  function file() {
    const vs = shuffle(conjugues()).slice(0, N), out = [];
    let ps = [];
    vs.forEach(w => { if (!ps.length) ps = shuffle(POSS_ORDRE); out.push({ id: w.id, p: ps.pop() }); });
    return out;
  }
  const mimables = () => VERBES_MIME.map(findWord).filter(w => w && img(w) && (!ORAL() || w.audio));
  const paires = () => VERBES_METIERS.map(([m, v]) => ({ m: findWord(m), v: findWord(v) })).filter(x => x.m && x.v && img(x.m) && img(x.v));
  function init(md) {
    Q = { m: md, queue: [], i: 0, ok: 0, rep: false, ordre: {}, vu: false };
    if (md === 'vbqui' || md === 'vbforme' || md === 'vbdire') Q.queue = file();
    if (md === 'vbmime') Q.queue = shuffle(mimables()).slice(0, N).map(w => ({ id: w.id }));
    if (md === 'mtqui') {
      const P = paires();
      Q.queue = shuffle(P).slice(0, N).map(x => {
        const autres = shuffle(P.filter(y => y.v.id !== x.v.id)).slice(0, 2).map(y => y.v.id);
        return { id: x.m.id, v: x.v.id, choix: shuffle([x.v.id, ...autres]) };
      });
    }
  }

  /* ======================= Éléments communs ======================= */
  const tete = lab => { const n = Q.queue.length; return `<span class="pill">${lab} · ${Math.min(Q.i + 1, n)} / ${n}</span><div class="progress"><div style="width:${Q.i / n * 100}%"></div></div>`; };
  const suiteBtn = () => `<p><button id="vbnext" class="primary" hidden onclick="Verbes.suivant()">${Q.i === Q.queue.length - 1 ? 'Voir le bilan' : 'Suivant'}</button></p>`;
  function fb(ok, h) { const f = $('vbfb'); if (f) { f.className = 'feedback ' + (ok ? 'good' : 'bad'); f.innerHTML = h; } const n = $('vbnext'); if (n) { n.hidden = false; n.focus(); } }
  const suivant = () => { Q.i++; Q.rep = false; Q.vu = false; render(); };
  function bilan(titre, quoi, txt) {
    const n = Q.queue.length;
    $('drawing').innerHTML = `<div class="jset"><div class="jbilan"><h2>${titre}</h2><p><b>${Q.ok} / ${n}</b> ${quoi}.</p><p class="small">${txt}</p><p class="jacts"><button class="primary" onclick="setMode('${Q.m}')">🔀 Nouveau défi</button><button onclick="setMode('explore')">🔎 Explorer les mots</button></p></div></div>`;
    $('panel').innerHTML = '';
    const b = document.querySelector('.jbilan .primary'); if (b) b.focus();
  }
  function vide(txt) {
    $('drawing').innerHTML = `<div class="jset"><p class="soonmsg">${txt}</p><p class="jacts"><button class="primary" onclick="setMode('explore')">🔎 Explorer</button></p></div>`;
    $('panel').innerHTML = '';
  }
  const aide = t => { $('drawingHelp').textContent = sans('consignes') ? '' : t; };

  /* --- 1. Qui le fait ? (écrit) : on lit la forme, on montre la personne --- */
  function rQui() {
    if (Q.i >= Q.queue.length) { bilan('Bravo !', 'bonnes réponses du premier coup', RAPPEL); return; }
    const { id, p } = Q.queue[Q.i], w = findWord(id), f = forme(id, p);
    aide('Lis le mot, puis touche la personne qui fait l’action. Regarde bien le début du mot.');
    $('drawing').innerHTML = `<div class="jset psq">${tete(NOMS.vbqui)}<div class="psduo"><img class="psimg" src="${img(w)}" alt=""></div>
      <h2 class="word" lang="moe">${esc(f.innu)}</h2>
      <h3 class="psask">Qui le fait ?</h3>
      <div class="pschoix" role="group" aria-label="Choisis la personne">${POSS_ORDRE.map(x => `<button type="button" data-p="${x}" onclick="Verbes.quiRep('${x}')">${persCard(x, { qui: true })}</button>`).join('')}</div>
      <div id="vbfb" class="feedback" role="status" aria-live="polite">Niń, Tshiń ou Uiń ?</div>${suiteBtn()}</div>`;
    $('panel').innerHTML = '';
  }
  function quiRep(x) {
    if (Q.rep) return; Q.rep = true;
    const { id, p } = Q.queue[Q.i], ok = x === p, P = POSS_PERS[p], f = forme(id, p);
    if (ok) Q.ok++; mark(id, ok);
    document.querySelectorAll('.pschoix button').forEach(b => { b.disabled = true; if (b.dataset.p === p) b.classList.add('good'); else if (b.dataset.p === x) b.classList.add('wrong'); });
    fb(ok, `${ok ? '<strong>Oui !</strong>' : `<strong>Pas tout à fait.</strong> C’est <b lang="moe">${P.pron}</b> (${P.fr}).`} ${motLong(id, p)}. ${f.pf ? `Le mot commence par <b>${esc(f.pf)}-</b>.` : 'Le mot n’a pas de préfixe : c’est la forme pour Uiń.'}`);
  }

  /* --- 2. La bonne forme (écrit) : on voit la personne et l'action, on choisit la forme --- */
  function rForme() {
    if (Q.i >= Q.queue.length) { bilan('Bien joué !', 'bonnes réponses du premier coup', RAPPEL); return; }
    const { id, p } = Q.queue[Q.i], w = findWord(id);
    aide('Regarde qui fait l’action, puis choisis le mot qui le dit.');
    const ord = Q.ordre[Q.i] || (Q.ordre[Q.i] = shuffle(POSS_ORDRE));
    $('drawing').innerHTML = `<div class="jset psq">${tete(NOMS.vbforme)}<div class="psduo">${persCard(p, { qui: true })}<img class="psimg" src="${img(w)}" alt=""></div>
      <h3 class="psask">${frOn() ? `Comment dit-on « ${esc(forme(id, p).fr.toLowerCase())} » ?` : 'Quel mot va avec cette personne ?'}</h3>
      <div class="psmots" role="group" aria-label="Choisis le mot">${ord.map(x => `<button type="button" data-p="${x}" lang="moe" onclick="Verbes.formeRep('${x}')">${esc(forme(id, x).innu)}</button>`).join('')}</div>
      <div id="vbfb" class="feedback" role="status" aria-live="polite">Pense au début du mot : ni-, tshi- ou rien ?</div>${suiteBtn()}</div>`;
    $('panel').innerHTML = '';
  }
  function formeRep(x) {
    if (Q.rep) return; Q.rep = true;
    const { id, p } = Q.queue[Q.i], ok = x === p, X = POSS_PERS[x];
    if (ok) Q.ok++; mark(id, ok);
    document.querySelectorAll('.psmots button').forEach(b => { b.disabled = true; if (b.dataset.p === p) { b.classList.add('good'); b.innerHTML = html(id, p); } else if (b.dataset.p === x) b.classList.add('wrong'); });
    fb(ok, ok ? `<strong>Oui !</strong> ${motLong(id, p)}.` : `<strong>Pas tout à fait.</strong> <b lang="moe">${esc(forme(id, x).innu)}</b> va avec ${X.pron}${frOn() ? ' : ' + esc(forme(id, x).fr.toLowerCase()) : ''}. Le bon mot : ${motLong(id, p)}.`);
  }

  /* --- 3. À toi de dire (écrit) : on dit la forme, puis on vérifie --- */
  function rDire() {
    if (Q.i >= Q.queue.length) { bilan('Bravo !', 'mots bien dits', 'Tu as dit ' + Q.queue.length + ' mots. ' + RAPPEL); return; }
    const { id, p } = Q.queue[Q.i], w = findWord(id);
    aide('Regarde qui fait l’action. Dis le mot à voix haute, puis touche « Vérifier ».');
    $('drawing').innerHTML = `<div class="jset psq">${tete(NOMS.vbdire)}<div class="psduo">${persCard(p, { qui: true })}<img class="psimg" src="${img(w)}" alt=""></div>
      <h3 class="psask">${frOn() ? `Dis « ${esc(forme(id, p).fr.toLowerCase())} » en innu-aimun.` : 'Dis le mot à voix haute.'}</h3>
      <p id="vbverif"><button class="primary" onclick="Verbes.direVoir()">✓ Vérifier</button></p>
      <div id="vbfb" class="feedback" role="status" aria-live="polite">Le verbe : <b lang="moe">${esc(w.innu)}</b>. Pense au début du mot : ni-, tshi- ou rien ?</div>
      <p id="vbauto" class="jacts" hidden><button class="primary" onclick="Verbes.auto(true)">👍 Je l’ai bien dit</button><button onclick="Verbes.auto(false)">🔁 À revoir</button></p></div>`;
    $('panel').innerHTML = '';
  }
  function direVoir() {
    const { id, p } = Q.queue[Q.i];
    $('vbverif').innerHTML = `<span class="word mword" lang="moe">${html(id, p)}</span>`;
    const f = $('vbfb'); f.className = 'feedback';
    f.innerHTML = 'Compare avec ce que tu as dit.' + (frOn() ? ' (' + esc(forme(id, p).fr) + ')' : '') + ' Son à venir : demande à ton enseignant si tu l’as bien dit.';
    $('vbauto').hidden = false; const b = document.querySelector('#vbauto .primary'); if (b) b.focus();
  }
  function auto(ok) { const { id } = Q.queue[Q.i]; if (ok) Q.ok++; mark(id, ok); suivant(); }

  /* --- 4. Mime l'action (oral et écrit, en classe) : on entend ou on lit le verbe, on fait l'action --- */
  function rMime() {
    if (Q.queue.length < 3) { vide(ORAL() ? 'Ce défi a besoin de verbes enregistrés à Uashat. Essaie le mode 📖 Écrit.' : 'Pas encore assez de verbes pour ce défi.'); return; }
    if (Q.i >= Q.queue.length) { bilan('Bravo !', 'actions bien mimées', 'Rejoue pour mimer d’autres actions. En classe : un élève mime, les autres disent le verbe.'); return; }
    const { id } = Q.queue[Q.i], w = findWord(id), oral = ORAL();
    aide(oral ? 'Écoute le verbe, puis fais l’action avec ton corps. Touche ensuite « Voir l’image » pour vérifier.' : 'Lis le verbe, puis fais l’action avec ton corps. Touche ensuite « Voir l’image » pour vérifier.');
    const mot = oral ? `<p class="audio psbig"><button class="primary" onclick="play('${id}')">🔊 Écouter le verbe</button> <button onclick="play('${id}',true)" aria-label="Écouter lentement">🐢</button></p>`
      : `<h2 class="word" lang="moe">${esc(w.innu)}</h2>${w.audio ? `<p class="audio"><button onclick="play('${id}')">🔊 Écouter</button></p>` : ''}`;
    $('drawing').innerHTML = `<div class="jset psq">${tete(NOMS.vbmime)}${mot}
      <h3 class="psask">Fais l’action, sans parler.</h3>
      <div id="vbverif"><p><button class="primary" onclick="Verbes.mimeVoir()">👀 Voir l’image</button></p></div>
      <div id="vbfb" class="feedback" role="status" aria-live="polite">Prends ton temps : il n’y a pas de chrono.</div>
      <p id="vbauto" class="jacts" hidden><button class="primary" onclick="Verbes.auto(true)">👍 C’était la bonne action</button><button onclick="Verbes.auto(false)">🔁 À revoir</button></p></div>`;
    $('panel').innerHTML = '';
    if (oral && w.audio && !Q.vu) setTimeout(() => { if (Q && Q.m === 'vbmime' && !Q.vu) play(id); }, 250);
  }
  function mimeVoir() {
    const { id } = Q.queue[Q.i], w = findWord(id); Q.vu = true;
    $('vbverif').innerHTML = `<div class="psduo"><img class="psimg vbgrand" src="${img(w)}" alt=""></div>${ORAL() ? '' : frOn() ? `<p class="translation">${esc(w.fr)}</p>` : ''}`;
    const f = $('vbfb'); f.className = 'feedback'; f.textContent = 'Regarde l’image : as-tu fait la même action ?';
    $('vbauto').hidden = false; const b = document.querySelector('#vbauto .primary'); if (b) b.focus();
  }

  /* --- 5. Qui fait quoi ? (écrit, Les métiers) : on reconnaît le verbe dans le nom du métier --- */
  /* Découpe le nom du métier : ka + partie commune avec le verbe + fin */
  function dansLeNom(nom, verbe) {
    const n = nom.toLowerCase(), v = verbe.toLowerCase();
    if (!n.startsWith('ka')) return null;
    let k = 0; while (k < v.length && n[2 + k] === v[k]) k++;
    if (k < 3) return null;
    return { ka: nom.slice(0, 2), radical: nom.slice(2, 2 + k), fin: nom.slice(2 + k) };
  }
  function rMetier() {
    if (Q.queue.length < 3) { vide('Pas encore assez de métiers pour ce défi.'); return; }
    if (Q.i >= Q.queue.length) { bilan('Bravo !', 'bonnes réponses du premier coup', 'Beaucoup de noms de métiers commencent par ka- : ils disent ce que fait la personne. On y reconnaît un verbe.'); return; }
    const r = Q.queue[Q.i], m = findWord(r.id);
    aide('Regarde le métier et lis son nom. Quelle action fait cette personne ? Cherche le verbe caché dans le nom.');
    $('drawing').innerHTML = `<div class="jset psq">${tete(NOMS.mtqui)}<div class="psduo"><img class="psimg" src="${img(m)}" alt=""></div>
      <h2 class="word" lang="moe">${esc(m.innu)}</h2>${frOn() ? `<p class="translation">${esc(m.fr)}</p>` : ''}
      <h3 class="psask">Que fait cette personne ?</h3>
      <div class="vbcartes" role="group" aria-label="Choisis l’action">${r.choix.map(v => { const w = findWord(v); return `<button type="button" class="vbcarte" data-v="${v}" onclick="Verbes.metierRep('${v}')"><img src="${img(w)}" alt="" loading="lazy"><b lang="moe">${esc(w.innu)}</b>${frOn() ? `<small>${esc(w.fr)}</small>` : ''}</button>`; }).join('')}</div>
      <div id="vbfb" class="feedback" role="status" aria-live="polite">Lis bien le nom du métier : quel verbe y reconnais-tu ?</div>${suiteBtn()}</div>`;
    $('panel').innerHTML = '';
  }
  function metierRep(v) {
    if (Q.rep) return; Q.rep = true;
    const r = Q.queue[Q.i], ok = v === r.v, m = findWord(r.id), w = findWord(r.v), d = dansLeNom(m.innu, w.innu);
    if (ok) Q.ok++; mark(r.id, ok);
    document.querySelectorAll('.vbcarte').forEach(b => { b.disabled = true; if (b.dataset.v === r.v) b.classList.add('good'); else if (b.dataset.v === v) b.classList.add('wrong'); });
    const nom = d ? `<b class="mword" lang="moe">${esc(d.ka)}<span class="mp vbrad">${esc(d.radical)}</span>${esc(d.fin)}</b>` : `<b lang="moe">${esc(m.innu)}</b>`;
    fb(ok, `${ok ? '<strong>Oui !</strong>' : '<strong>Pas tout à fait.</strong>'} Dans ${nom}, on reconnaît <b lang="moe">${esc(w.innu)}</b>${frOn() ? ' (' + esc(w.fr.toLowerCase()) + ')' : ''}.`);
    if (w.audio) play(r.v);
  }

  /* ======================= Rendu ======================= */
  function render() {
    const D = $('drawing');
    D.classList.remove('gdraw', 'pdraw', 'sdraw', 'adraw', 'ldraw', 'wide', 'caldays', 'calmonths', 'psdraw', 'lidraw', 'tadraw');
    D.classList.add('jdraw');
    document.querySelector('main .grid').classList.add('solo');
    $('sceneWrap').hidden = true;
    if (!Q || Q.m !== mode) init(mode);
    $('sceneTitle').textContent = NOMS[mode].replace(/^\S+\s/, '');
    ({ vbqui: rQui, vbforme: rForme, vbdire: rDire, vbmime: rMime, mtqui: rMetier })[mode]();
  }

  /* Fiche ajoutée dans l'Explorer : les trois formes d'un verbe, ou le verbe caché dans un métier */
  function fiche(w) {
    if (!w || ORAL()) return '';
    if (VERBES_CONJ[w.id]) {
      const c = VERBES_CONJ[w.id];
      return `<div class="vbfiche"><p class="vbft">Niń, Tshiń, Uiń : qui le fait ?</p><table class="vbtab">${POSS_ORDRE.map(p => `<tr><th scope="row">${persCard(p, { petit: true })}</th><td><b class="mword" lang="moe">${html(w.id, p)}</b></td>${frOn() ? `<td class="small">${esc(forme(w.id, p).fr)}</td>` : ''}</tr>`).join('')}</table>${c.note ? `<p class="small">${esc(c.note)}</p>` : ''}<p class="small">${c.mod ? `Formes construites sur le modèle du conjugueur innu-aimun.ca (comme <span lang="moe">${esc(c.mod)}</span>), à valider à Uashat. Son à venir.` : 'Formes du conjugueur innu-aimun.ca, à valider à Uashat. Son à venir.'}</p></div>`;
    }
    const pr = VERBES_METIERS.find(x => x[0] === w.id);
    if (pr) {
      const v = findWord(pr[1]), d = v && dansLeNom(w.innu, v.innu);
      if (!v || !d) return '';
      return `<p class="vblien small">Dans <b class="mword" lang="moe">${esc(d.ka)}<span class="mp vbrad">${esc(d.radical)}</span>${esc(d.fin)}</b>, on reconnaît le verbe <b lang="moe">${esc(v.innu)}</b>${frOn() ? ' (' + esc(v.fr.toLowerCase()) + ')' : ''}.</p>`;
    }
    return '';
  }

  /* Pour la page À propos (points à valider) */
  function points() {
    return [
      `Faire valider à Uashat les formes Niń / Tshiń / Uiń des ${Object.keys(VERBES_CONJ).length} verbes (docs/verbes-validation.md). ${Object.values(VERBES_CONJ).filter(c => !c.mod).length} sont copiées du conjugueur verbe.innu-aimun.ca; les ${Object.values(VERBES_CONJ).filter(c => c.mod).length} autres sont construites sur le verbe modèle du conjugueur de même type de radical (type lu dans le dictionnaire). Aucune forme n’est générée par le jeu.`,
      'Verbes VTA (Uauitshieu, Shuenimeu, Tapitsheimueu, Nashueu, Shiukapishtueu, Nushanieu, Uakameu) : les formes données sont « je le… », « tu le… », « il ou elle le… ». À confirmer en priorité.',
      'Nitakushin s’écrit de la même façon pour « j’arrive » (takushinu), « je suis malade » (akushu) et « je monte » (akushiu). À confirmer.',
      'Le conjugueur offre des enregistrements des dialectes de l’Ouest et de l’Est seulement : les formes conjuguées n’ont pas de son dans le jeu. Enregistrements de Uashat à faire, ou choix d’un dialecte à trancher avec Hubert Lessart.',
      `Défi 🧑‍🍳 Qui fait quoi ? : faire valider les ${VERBES_METIERS.length} liens entre un métier et son verbe (Kapiminuesht et piminueu, Kanataut et natau…).`
    ];
  }

  const css = `.vbsf{color:#6b756f}.vbrad{color:#8a3d12;background:#fff1e3;border-radius:.18em;box-shadow:inset 0 -.09em 0 #df7a49}
.vbcartes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.6rem;margin:.4rem 0}.vbcarte{display:flex;flex-direction:column;align-items:center;gap:4px;padding:.45rem;border:3px solid #d9d3c3;border-radius:16px;background:#fff;min-width:0}.vbcarte img{width:100%;max-width:150px;aspect-ratio:1;object-fit:contain}.vbcarte b{font-size:1.05rem;overflow-wrap:anywhere;text-align:center}.vbcarte small{font-size:.8rem;color:#4b5550;text-align:center}.vbcarte.good{border-color:#17541b;background:#e3f1e3}.vbcarte.wrong{border-color:#b42318;background:#fde7e5}
.psimg.vbgrand{width:220px;height:220px}
.vbfiche{margin:.6rem 0;padding:.6rem .7rem;border:1px solid #d8ddd9;border-radius:14px;background:#fbfaf6}.vbft{margin:0 0 .35rem;font-weight:700}.vbtab,.vbtab tbody{display:block;width:100%}.vbtab tr{display:grid;grid-template-columns:7.2rem minmax(0,1fr);column-gap:.6rem;align-items:center;padding:.2rem 0}.vbtab th{grid-row:1/span 2;padding:0;border:0}.vbtab td{display:block;grid-column:2;min-width:0;padding:0;border:0;text-align:left}.vbtab td b{display:block;white-space:nowrap;font-size:1.25rem;line-height:1.25}.vbtab td.small{align-self:start}.vblien{margin:.5rem 0}
@media(max-width:520px){.vbcartes{gap:.35rem}.vbcarte{padding:.3rem}.vbcarte b{font-size:.92rem}.psimg.vbgrand{width:170px;height:170px}}`;
  if (typeof document !== 'undefined') { const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s); }

  return { render, init, themeDe, fiche, points, suivant, quiRep, formeRep, direVoir, auto, mimeVoir, metierRep, forme, dansLeNom, modes: VERBES_MODES };
})();
