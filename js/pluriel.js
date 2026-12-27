/* Meshkanau : le pluriel des noms (phase 2)
   ----------------------------------------------------------------------------
   Fichier lu par le jeu (index.html). Aucune donnée n'est tirée du dictionnaire
   par script : la règle et les exemples viennent des pages de grammaire
   d'innu-aimun.ca, des fiches G5-f et G6-f d'Yvette Mollen (2017) et de la
   leçon 3 des Leçons d'innu. Chaque forme garde sa source et son statut.

   La règle (innu-aimun.ca, « Le nombre des noms ») :
   - nom animé (NA, NAD)  : on ajoute -at    minush → minushat
   - nom inanimé (NI, NID): on ajoute -a     utapan → utapana
   - le petit u final (ᵘ) se prononce et s'écrit u devant la marque du pluriel :
     atikᵘ → atikuat (animé), mishtikᵘ → mishtikua (inanimé)
   - forme irrégulière connue : ush → uta (embarcation), d'où Utapana / Uta.

   Types renvoyés par Pluriel.info(w)
   - regle    : pluriel calculé avec la règle
   - fiche    : pluriel donné tel quel par une fiche ou une source
   - toujours : le mot s'emploie au pluriel (des lunettes, les ancêtres…)
   - obv      : nom animé possédé par « il, elle » (son, sa) : marque de
                l'obviatif -a, même forme au singulier et au pluriel (fiche G5-f)
   - nc       : nom non comptable (sucre, lait, beurre…) : pas de pluriel
   - sens     : une seule chose par personne (sa tête, ma mère…) : pas de pluriel
                proposé dans le jeu
   - attente  : pluriel à confirmer avec l'équipe avant de l'afficher (dont les
                noms participes NAP et NIP, retirés le 30 nov. 2026)
   - aucun    : mot qui n'est pas un nom (verbe, particule, nombre, couleur…)
   ---------------------------------------------------------------------------- */

const PLURIEL_SRC = {
  regle: 'Règle d’innu-aimun.ca : -at pour un nom animé, -a pour un nom inanimé (fiches G5-f et G6-f d’Yvette Mollen, 2017; Leçons d’innu, leçon 3)',
  url: 'https://innu-aimun.ca/francais/grammaire/noms/le-nombre-des-noms/',
  G5: 'Exemple de la fiche G5-f « Le singulier et le pluriel : noms animés » (Yvette Mollen, 2017)',
  G6: 'Exemple de la fiche G6-f « Le singulier et le pluriel : noms inanimés » (Yvette Mollen, 2017)',
  grammaire: 'Exemple de la page « Le nombre des noms » d’innu-aimun.ca',
  lecon3: 'Leçons d’innu, leçon 3 : ush → uta (forme irrégulière)',
  eric8: 'Confirmé par Eric Boily (équipe Meshkanau), 8 déc. 2026',
  eric: 'Règle confirmée par Eric Boily (équipe Meshkanau), 25 nov. 2026 : les termes de parenté en -a sont animés; le -a final devient -at (Nussima → Nussimat)',
  lexique: 'Lexique de la thématique, complété par Eric Boily (équipe Meshkanau), 25 nov. 2026',
  noella: 'Grille de validation du pluriel revue avec Noëlla Mckenzie (25 nov. 2026)',
  fiche: 'Forme plurielle de la fiche de la thématique (affichée dans le jeu avant le 25 nov. 2026)'
};

/* Thématiques où le sélecteur Singulier | Pluriel est offert */
/* PLURIEL_THEMES (thématiques où le pluriel est offert) est dans js/catalogue.js */

/* Pluriels donnés tels quels par une source (priorité sur la règle).
   audio : enregistrement de la forme plurielle, s'il existe. */
const PLURIEL_FORMES = {
  /* Cahier de Virginie Michel (26 déc. 2026) */
  ca_canoe: { pl: 'Uta', src: 'lecon3' },
  /* Titres de la fiche Pineshishat de Virginie Michel (1er déc. 2026) */
  oi_x_pineshish: { pl: 'Pineshishat', src: 'Titre de la fiche Pineshishat de Virginie Michel' }, oi_x_pineu: { pl: 'Pineuat', src: 'Titre de section de la fiche Pineshishat de Virginie Michel' }, oi_x_shiship: { pl: 'Shishipat', src: 'Titre de section de la fiche Pineshishat de Virginie Michel' },
  /* Exemples des fiches de grammaire : la règle est confirmée mot pour mot */
  a_caribou: { pl: 'Atikuat', src: 'grammaire' },
  a_moose: { pl: 'Mushat', src: 'G5' },
  a_fox: { pl: 'Matsheshuat', src: 'G5' },
  g_g1_0: { pl: 'Minushat', src: 'grammaire' },
  g_g1_1: { pl: 'Atimuat', src: 'grammaire' },
  bt_house: { pl: 'Mitshuapa', src: 'G6' },
  /* Petits fruits (30 nov. 2026) : pluriels enregistrés dans les Leçons d'innu */
  pf_uteiminan: { pl: 'Uteiminana', src: 'Leçons d’innu : enregistrement du pluriel, dialecte central', audio: 'uteiminana' },
  pf_shikuteu: { pl: 'Shikuteua', src: 'Leçons d’innu : enregistrement du pluriel, dialecte central', audio: 'shikuteua' },
  pf_anushkan: { pl: 'Anushkanat', src: 'Leçons d’innu : enregistrement du pluriel, dialecte central', audio: 'anushkanat' },
  pf_uishatshimin: { pl: 'Uishatshimina', src: 'Leçons d’innu : enregistrement du pluriel, dialecte central', audio: 'uishatshimina' },
  pf_inniminan: { pl: 'Inniminana', src: 'fiche' },
  /* Thématique des arbres (30 nov. 2026) : le titre du livre donne le pluriel */
  ar_tree: { pl: 'Mishtikuat', src: 'Titre « Mishtikuat » du livre (p. 40 à 42)' },
  /* Thématique des bâtiments (26 nov. 2026) : la maison, l'église et le magasin
     reprennent les formes revues dans « Animé ou inanimé ? » */
  bt_church: { pl: 'Aiamieutshuapa', src: 'noella' },
  bt_store: { pl: 'Atautshuapa', src: 'noella' },
  t_car: { pl: 'Utapana', src: 'grammaire' },
  t_plane: { pl: 'Upashtamakanat', src: 'G5' },
  fl_apple: { pl: 'Uapiminat', src: 'G5' },
  fl_orange: { pl: 'Mishta-mina', src: 'G6' },
  cu_tablespoon: { pl: 'Emikuanat', src: 'G5' },
  fa_obrother: { pl: 'Nishteshat', src: 'grammaire' },
  fa_ysibling: { pl: 'Nishimat', src: 'G5' },
  /* Lexiques des thématiques, complétés par Eric Boily (25 nov. 2026) */
  cu_teaspoon: { pl: 'Emikuanissat', src: 'lexique', genre: 'A' },
  cu_saucepan: { pl: 'Kaushushta', src: 'lexique', genre: 'I' },
  cu_roundpot: { pl: 'Uituessikua', src: 'lexique', genre: 'I' },
  cu_kettle: { pl: 'Katepueshtat', src: 'lexique', genre: 'A' },
  b_beetle: { pl: 'Uetemikuanishuat', src: 'lexique', genre: 'A' },
  b_spider2: { pl: 'Pishku-enikuat', src: 'lexique', genre: 'A' },
  t_shrimpboat: { pl: 'Tshanipautisha', src: 'lexique', genre: 'I' },
  /* Formes données par la grille revue avec Noëlla Mckenzie (25 nov. 2026) */
  t_ship: { pl: 'Ishkuteu-uta', src: 'noella' },
  fl_banana: { pl: 'Ka uakashkuak mina', src: 'noella' },
  fl_peach: { pl: 'Ka minauashit mina', src: 'noella' },
  fl_lemon: { pl: 'Ka uishakak mina', src: 'noella' },
  calf: { pl: 'Utashtana(t)', src: 'noella', note: 'Utashtana si le mot est inanimé, Utashtanat s’il est animé : cela dépend de la phrase.' },
  /* Termes de parenté en -a : le -a final devient -at (Eric Boily, 25 nov. 2026) */
  ve_socks: { pl: 'Mitasha', src: 'eric8' },
  fa_ggmother: { pl: 'Nitanishkutapanukumat', src: 'eric' },
  fa_ggfather: { pl: 'Nitanishkutapanimushumat', src: 'eric' },
  fa_grandchild: { pl: 'Nussimat', src: 'eric' },
  fa_godfather: { pl: 'Nitaiamieutauiat', src: 'eric' },
  fa_godmother: { pl: 'Nitaiamieukauiat', src: 'eric' },
  fa_brotherinlaw: { pl: 'Nishtauat', src: 'eric' },
  fa_sisterinlaw: { pl: 'Nitimuat', src: 'eric' },
  fa_cousin_m: { pl: 'Nishteshikaunat', src: 'eric' },
  fa_cousin_f: { pl: 'Nimishikaunat', src: 'eric' },
  fa_cousin_y: { pl: 'Nishimikaunat', src: 'eric' },

  /* Embarcations : ush → uta (Leçons d'innu, leçon 3; titre « Utapana / Uta ») */
  t_canoe: { pl: 'Innu-uta', src: 'lecon3' },
  t_birchcanoe: { pl: 'Ushkuai-uta', src: 'lecon3' },

  /* Formes plurielles qui étaient affichées dans le jeu (fiches), avant le passage
     au singulier du 25 nov. 2026 */
  hair: { pl: 'Pishkueuna', src: 'fiche' },
  t_train: { pl: 'Ishkuteutapana', src: 'G6' },
  fa_child: { pl: 'Nitauassimat', src: 'fiche', audio: 'https://www.atlas-ling.ca/sounds/Uashat-DVollant/family/These%20are%20my%20children-Uashat-DVollant.mp3', audioNote: 'Phrase enregistrée à Uashat : « Nitauassimat utshenat. » (Ce sont mes enfants.)', phrase: true },
  ve_gloves: { pl: 'Ninikashtishat', src: 'fiche' },
  ve_mittens: { pl: 'Ashtishat', src: 'fiche' },
  ve_pishakan: { pl: 'Pishakanassina', src: 'fiche' },
  ve_mushuian: { pl: 'Mushuianassina', src: 'fiche' },
  ve_atikuian: { pl: 'Atikuianassina', src: 'fiche' },
  ve_atshikuian: { pl: 'Atshikuianassina', src: 'fiche' },
  ve_minauatshikuian: { pl: 'Minau-atshikuianassina', src: 'fiche' },
  ve_moccasin: { pl: 'Uakunassina', src: 'fiche' },
  ve_kamik: { pl: 'Katshekuashueussina', src: 'fiche' },
  ve_manituian: { pl: 'Manituianassina', src: 'fiche' },
  ve_uashkakun: { pl: 'Uashkakunassina', src: 'fiche' },
  ve_winterboot: { pl: 'Pipunassina', src: 'fiche' },
  ve_safety: { pl: 'Atusseussina', src: 'fiche' },
  ve_rubber: { pl: 'Pakupeutasha', src: 'fiche' },
  ve_boots: { pl: 'Kuekuatsheutasha', src: 'fiche' },
  ve_sneakers: { pl: 'Patshuianassina', src: 'fiche' },
  ve_dressshoes: { pl: 'Mishtikushiussina', src: 'fiche' },
  ve_slippers: { pl: 'Tshetshishepaussina', src: 'fiche' },
  ve_sandals: { pl: 'Tshishashteussina', src: 'fiche' },
  ve_clogs: { pl: 'Mishtikussina', src: 'fiche' },
  ve_overshoes: { pl: 'Shashapiussina', src: 'fiche' },
};

/* Mots qui s'emploient au pluriel (exceptions au passage au singulier) */
const PLURIEL_TOUJOURS = {
  glasses: 'Comme en français, on dit des lunettes : le mot est au pluriel (-a, nom inanimé).',
  ve_suspenders: 'Comme en français, on dit des bretelles : le mot est au pluriel (-a, nom inanimé).',
  fa_ancestors: 'Les ancêtres : le mot est au pluriel (-at, nom animé).',
  fa_children: 'Mes enfants : pluriel de Nitauassim (mon enfant), avec -at.',
  fa_relatives: 'Ma parenté, mes proches : le mot est au pluriel (-at, nom animé).',
  cu_flour: 'Nushkuauat (la farine) a la forme d’un pluriel animé (-at), mais il désigne une matière : il ne se compte pas.',
  cu_tea: 'Nipisha (le thé) est le pluriel de nipish (une feuille) : le thé, ce sont des feuilles.'
};
/* Partie du mot qui porte la marque du pluriel, pour la mettre en évidence */
const PLURIEL_MARQUE = { glasses: 'a', ve_suspenders: 'a', fa_ancestors: 'at', fa_children: 'at', fa_relatives: 'at', cu_flour: 'at', cu_tea: 'a' };

/* Noms non comptables : pas de pluriel */
const PLURIEL_NC = ['me_groundsnow', 'te_earth', 'cu_soup', 'cu_meat', 'cu_sugar', 'cu_bakingpowder', 'cu_bakingsoda', 'cu_yeast', 'cu_salt', 'cu_milk', 'cu_butter', 'cu_lard', 'cu_honey', 'cu_jam', 'cu_molasses', 'cu_coffee', 'cu_saltshaker', 'cu_pepper', 'cu_butterdish',
  'ar_moss', 'ar_bark', 'ar_glowwood',
  /* Cahier de Virginie Michel (26 déc. 2026) */ 'ec_glue', 'mc_thread', 'mc_wool', 'mc_cloth', 'mc_money', 'cu_chocolate', 'sa_blood'];

/* Une seule chose ou une seule personne : le pluriel n'est pas proposé dans le jeu */
const PLURIEL_SENS = ['me_sun', 'me_moon', 'me_sky', 'head', 'face', 'chest', 'body_all', 'neck', 'back', 'lower_back', 'forehead', 'nose', 'mouth', 'tongue', 'chin', 'left_hand', 'right_hand',
  'fa_mother', 'fa_father', 'fa_husband', 'fa_wife', 'fa_sweetheart', 'fa_eldest', 'fa_youngest',
  /* Cahier de Virginie Michel (26 déc. 2026) */ 'sa_brain', 'sa_stomach', 'sa_belly'];

/* Grille de validation revue avec Noëlla Mckenzie le 25 nov. 2026 : toutes les
   formes sont validées. Ajouter ici l'id d'un mot dont le pluriel serait à revoir. */
const PLURIEL_A_VALIDER = [/* Pineshishat (1er déc. 2026) : pluriels des oiseaux calculés par la règle, à valider */ 'oi_innineu', 'oi_kashkanat', 'oi_uapineu', 'oi_pashpassu', 'oi_nishk', 'oi_apishtiss', 'oi_uapishk', 'oi_kakatshiship', 'oi_muak', 'oi_ashimuak', 'oi_inniship', 'oi_mishikushk', 'oi_ushik', 'oi_mishtashik', 'oi_ahaueu', 'oi_nutshi', 'oi_kuaikan', 'oi_kuishku', 'oi_umamuk', 'oi_missip', 'oi_ueuinni', 'oi_pashpashteu', 'oi_uishkatshan', 'oi_uapitshiminikush', 'oi_shakuekanish', 'oi_pipitsheu', 'oi_kakatshu', 'oi_ahashu', 'oi_mukamishu', 'oi_tshiashku', 'oi_uhumishu', 'oi_papanatshishish', 'oi_uapakanu', 'oi_mitshishu', 'oi_nutshineueshu',
  'bt_school', 'bt_hospital', 'bt_postoffice', 'bt_recreation',
  'ar_blackspruce', 'ar_whitespruce', 'ar_fir', 'ar_jackpine', 'ar_pine', 'ar_cedar', 'ar_larch', 'ar_birch', 'ar_paperbirch', 'ar_heartbirch', 'ar_aspen', 'ar_ash', 'ar_cherry', 'ar_top', 'ar_conebranch', 'ar_branch', 'ar_cone', 'ar_root', 'ar_outerwood', 'ar_pith', 'ar_burnt', 'ar_drywhitespruce', 'ar_dryjackpine', 'ar_drylarch', 'ar_marker', 'ar_driftree', 'ar_driftwood', 'ar_greenstump', 'ar_oldstump', 'ar_axestump', 'ar_chip', 'ar_tree',
  'pf_inniminan', 'pf_massekuminan', 'pf_assimin', 'pf_nissimin', 'pf_shapumin', 'pf_innitshimin', 'pf_kakumin', 'pf_upueiminan', 'pf_mushumin', 'pf_kakatshimin', 'pf_pineminanish', 'pf_shashakuminan', 'pf_anikutshashimin', 'pf_uapushimin', 'pp_inniminan', 'pp_shikuteu', 'pp_uishatshimin', 'pp_anushkan', 'pp_uteiminan', 'pp_massekuminan', 'pp_assimin', 'pp_nissimin', 'pp_shapumin', 'pp_innitshimin', 'pp_kakumin', 'pp_upueiminan', 'pp_mushumin', 'pp_kakatshimin', 'pp_pineminanish', 'pp_shashakuminan', 'pp_anikutshashimin', 'pp_uapushimin',
  /* Cahier de Virginie Michel (26 déc. 2026) : pluriels calculés par la règle, à valider */
  'ec_book', 'ec_pencil', 'ec_eraser', 'ec_sharpener', 'ec_paper', 'ec_bag', 'ec_color', 'ec_ruler', 'ec_blackboard', 'ec_boarderaser', 'ec_bell', 'ec_homework', 'ec_bus', 'mt_doctor', 'mt_nursef', 'mt_nursem', 'mt_mail', 'mt_chief', 'mt_pilot', 'sa_medicine', 'sa_syringe', 'sa_bandage', 'sa_thermo', 'sa_crutch', 'sa_bone', 'sa_lung', 'sa_vein', 'sa_skeleton', 'sa_beard', 'sa_buttock', 'sp_ball', 'sp_puck', 'sp_stick', 'sp_skate', 'sp_helmet', 'sp_ski', 'sp_swimsuit', 've_swimsuit_f', 'sp_toy', 'sp_doll', 'sp_swing', 'sp_bilboquet', 'sp_top', 'sp_balloon', 'sp_bat', 'ca_tent', 'ca_firewood', 'ca_rope', 'ca_lighter', 'ca_backpack', 'ca_gun', 'ca_snare', 'ca_trap', 'ca_net', 'ca_rod', 'ca_hook', 'ca_bow', 'ca_arrow', 'ca_paddle', 'ca_snowshoe', 'ca_sled', 'ca_crookedknife', 'tf_tree', 'tf_gift', 'tf_feather', 'tf_cross', 'tf_cemetery', 'mb_bottle', 'mb_babybottle', 'mb_nipple', 'mb_diaper', 'mb_pacifier', 'mb_rattle', 'mb_stroller', 'mb_hammock', 'mb_carrier', 'mc_button', 'mc_tablecloth', 'mc_fencepost', 'ma_soap', 'cu_pie', 'cu_cake', 'cu_bowl', 'a_mouse', 'a_turtle', 'a_monkey', 'f_clam', 've_skirt'];

/* Pluriels à confirmer avant de les afficher (raison donnée à l'équipe) */
/* Pluriel montré selon le genre du jeu, mais retiré du défi « Le bon pluriel » tant que l'équipe n'a pas tranché */
const PLURIEL_DOUTE = {};
const PLURIEL_ATTENTE = {
  me_storm: 'Nanimissuat finit déjà par -at : c’est peut-être déjà une forme du pluriel (les tonnerres). À vérifier avec Noëlla Mckenzie.',
  ar_drystanding: 'Pashteu-mit est formé de deux parties : où se place la marque du pluriel ?',
  mt_teacherf: 'Katshishkutamatsheshishkueu commence par ka- : son pluriel est à travailler avec les locuteurs, comme pour les autres noms en ka-.',
  mt_secretary: 'Kamashinaitsheshishkueu commence par ka- : son pluriel est à travailler avec les locuteurs, comme pour les autres noms en ka-.',
  ec_computer: 'Atusseu-katshitapatakanit se termine par une forme en ka- : son pluriel est à travailler avec les locuteurs.',
  tf_christmas: 'le nom d’une fête se met-il au pluriel ?',
  tf_newyear: 'le nom d’une fête se met-il au pluriel ?',
  tf_halloween: 'le nom d’une fête se met-il au pluriel ?',
  tf_easter: 'le nom d’une fête se met-il au pluriel ?',
  tf_valentine: 'le nom d’une fête se met-il au pluriel ?',
  tf_santa: 'il n’y a qu’un père Noël; le mot désigne aussi un personnage costumé.'
};

/* Noms participes (NAP, NIP) : retirés du pluriel le 30 nov. 2026.
   Hubert Lessart a fait remarquer que ces mots en ka- (formés d'un verbe au
   conjonctif) ne suivent pas la règle -at / -a. Aucun pluriel n'est montré
   (bouton Un | Plusieurs, « Le bon pluriel », exemples) tant qu'une règle n'a pas
   été travaillée avec les locuteurs. Les formes retirées restent dans
   docs/pluriel-validation.md, au statut « à valider ».
   Les noms qui ne se comptent pas (sucre, poudre à pâte) restent sans pluriel. */
const PLURIEL_PARTICIPE_TAGS = ['NAP', 'NIP'];
/* Mots en ka- classés NA ou NI dans le jeu, retirés aussi (exemple donné par Hubert) */
const PLURIEL_PARTICIPE_MOTS = {
  f_capelin: 'Kashkanamekush (capelan) est classé NA dans le jeu; Hubert Lessart le range avec les noms en ka- qui ne suivent pas la règle -at / -a.'
};
const participe = w => PLURIEL_PARTICIPE_TAGS.includes(w.tag) || !!PLURIEL_PARTICIPE_MOTS[w.id];

/* Traductions françaises au pluriel, quand la règle simple ne suffit pas */
const PLURIEL_FR = {
  /* Cahier de Virginie Michel (26 déc. 2026) */
  ec_sharpener: 'Des taille-crayons', ec_color: 'Des couleurs', ca_backpack: 'De petits sacs à dos', sp_balloon: 'Des ballons de baudruche (des ballounes)',
  oi_ahaueu: 'Hareldes kakawi (canards kakawi)', oi_uishkatshan: 'Geais du Canada (mésangeais)', oi_tshiashku: 'Goélands, mouettes',
  eye: 'Ses yeux', eye_white: 'Blancs des yeux', eye_skin: 'Peau qui entoure les yeux',
  hair: 'Des cheveux', lashes: 'Des cils', tears: 'Des larmes', glasses: 'Des lunettes',
  brows: 'Ses sourcils', nostril: 'Ses narines', nail: 'Ses ongles',
  femur: 'Têtes de fémur', hock: 'Ses jarrets (arrière du genou)', ankle: 'Chevilles (ses poignets)',
  palm: 'Paumes des mains', big_toe: 'Gros orteils',
  a_lynx: 'Loups-cervier, lynx', a_muskrat: 'Rats musqués', a_porcupine: 'Porcs-épics',
  f_brooktrout2: 'Truites mouchetées, ombles de fontaine', f_laketrout: 'Touladis, truites grises',
  f_sucker: 'Carpes noires, meuniers noirs', f_burbot: 'Lottes', f_eel: 'Anguilles d’Amérique', f_whitefish: 'Corégones',
  f_salmon: 'Saumons atlantiques', f_seatrout: 'Truites de mer', f_cod: 'Morues franches',
  f_tomcod: 'Des poissons des chenaux, poulamons atlantiques', f_flounder: 'Plies ou flétans', f_pike: 'Grands brochets',
  b_mosquito: 'Moustiques (insectes qui piquent)', b_wasp: 'Guêpes des conifères', b_horsefly: 'Taons, bourdons',
  b_firefly: 'Lucioles, mouches à feu', b_snake: 'Couleuvres, serpents',
  t_police: 'Voitures de police', t_firetruck: 'Camions de pompier', t_atv: 'Véhicules tout terrain',
  t_birchcanoe: 'Canots en écorce', t_sailship: 'Navires à voiles', t_ship: 'Bateaux à moteur, à vapeur',
  ve_wintercap: 'Tuques, chapeaux d’hiver', ve_beanie: 'Tuques de laine', ve_parka: 'Vestes d’hiver',
  ve_sweater: 'Chandails, vestes de laine', ve_vest: 'Vestes sans manches', ve_shirt: 'Chemises, t-shirts',
  ve_socks: 'Bas', ve_longjohns: 'Caleçons longs, caleçons', ve_blouse: 'Blouses, chemisiers',
  ve_mittens: 'Mitaines ou gants', ve_gloves: 'Gants',
  ve_pishakan: 'Mocassins en peau', ve_mushuian: 'Mocassins en peau d’orignal', ve_atikuian: 'Mocassins en peau de caribou',
  ve_atshikuian: 'Bottes ou mocassins en peau de phoque', ve_minauatshikuian: 'Mocassins en fourrure de phoque',
  ve_moccasin: 'Mocassins ou bottes couvrant la cheville', ve_kamik: 'Bottes inuites', ve_manituian: 'Bottillons de feutre',
  ve_uashkakun: 'Bottes montant à la cheville', ve_winterboot: 'Bottes d’hiver', ve_safety: 'Bottes de sécurité',
  ve_rubber: 'Bottes de caoutchouc', ve_boots: 'Bottes', ve_sneakers: 'Espadrilles, souliers de toile',
  ve_dressshoes: 'Souliers chics du dimanche', ve_slippers: 'Pantoufles', ve_sandals: 'Sandales', ve_clogs: 'Sabots',
  ve_overshoes: 'Couvre-chaussures, claques',
  cu_egg: 'Œufs', cu_bannockpan: 'Banniques cuites sur le poêlon', cu_grandperes: 'Grands-pères, pâtes molles',
  cu_soupbowl: 'Bols à soupe', cu_cup: 'Verres, tasses', cu_tablespoon: 'Cuillères à soupe', cu_knife: 'Couteaux',
  cu_pot: 'Casseroles', cu_waterpail: 'Seaux pour puiser l’eau', cu_fryingpan: 'Poêlons', cu_breadpan: 'Moules à pain',
  cu_dutchoven: 'Chaudrons de fonte', cu_teapot: 'Théières',
  fl_potato: 'Pommes de terre (patates)', fl_cabbage: 'Choux', fl_grapes: 'Raisins', fl_plum: 'Prunes',
  fa_child: 'Mes enfants', fa_ysibling: 'Mes petits frères ou mes petites sœurs',
  fa_obrother: 'Mes grands frères', fa_osister: 'Mes grandes sœurs', fa_grandmother: 'Mes grands-mères', fa_grandfather: 'Mes grands-pères',
  fa_baby: 'Des bébés', f_smelt: 'Éperlans arc-en-ciel', cu_saucepan: 'Casseroles à manche (UASH)', b_beetle: 'Des sortes de coléoptères aquatiques (coccinelles)',
  b_spider2: 'Des sortes d’araignées', fa_ggmother: 'Mes arrière-grands-mères', fa_ggfather: 'Mes arrière-grands-pères',
  fa_grandchild: 'Mes petits-enfants', fa_godfather: 'Mes parrains', fa_godmother: 'Mes marraines',
  fa_brotherinlaw: 'Mes beaux-frères', fa_sisterinlaw: 'Mes belles-sœurs', fa_cousin_m: 'Mes cousins aînés',
  fa_cousin_f: 'Mes cousines aînées', fa_cousin_y: 'Mes cousins cadets ou mes cousines cadettes',
  g_g1_13: 'Des chapeaux, des tuques',
  bt_postoffice: 'Des bureaux de poste, des bureaux', bt_recreation: 'Des centres récréatifs, des salles des loisirs', bt_hospital: 'Des hôpitaux',
  ar_cedar: 'Des cèdres (thuyas)', ar_mountainash: 'Des cormiers (sorbiers d’Amérique)', ar_top: 'Des cimes d’arbres',
  ar_conebranch: 'Des branches de conifère (sapinage)', ar_branch: 'Des branches, des branches mortes', ar_outerwood: 'Des couches du bois sous l’écorce',
  ar_pith: 'Des moelles d’arbres (cœurs de billots)', ar_greentree: 'Des arbres verts debout', ar_burnt: 'Des arbres secs dans un brûlis',
  ar_drywhitespruce: 'Des épinettes blanches sèches (mortes debout)', ar_dryjackpine: 'Des pins gris secs', ar_drylarch: 'Des mélèzes secs', ar_marker: 'Des petits conifères plantés comme balises',
  ar_driftree: 'Des arbres échoués sur la rive', ar_driftwood: 'Des morceaux de bois échoué (bois de grève)', ar_greenstump: 'Des souches d’arbres verts',
  ar_oldstump: 'De vieilles souches (sèches ou pourries)', ar_axestump: 'Des souches (arbres coupés à la hache ou à la scie)', ar_chip: 'Des copeaux de bois',
  ar_blackspruce: 'Des épinettes noires', ar_whitespruce: 'Des épinettes blanches', ar_fir: 'Des sapins baumiers', ar_jackpine: 'Des pins gris',
  ar_paperbirch: 'Des bouleaux à papier', ar_heartbirch: 'Des bouleaux à feuilles cordées', ar_aspen: 'Des peupliers faux-trembles',
  pf_inniminan: 'Des bleuets', pf_shikuteu: 'Des chicoutés (plaquebières)', pf_uishatshimin: 'Des graines rouges (airelles vigne-d’Ida)', pf_anushkan: 'Des framboises', pf_uteiminan: 'Des fraises', pf_massekuminan: 'Des atocas (canneberges)', pf_assimin: 'Des graines noires (camarines noires)', pf_nissimin: 'Des airelles des marécages', pf_shapumin: 'Des groseilles', pf_innitshimin: 'Des gadelles rouges', pf_kakumin: 'Des gadelles noires', pf_upueiminan: 'Des merises', pf_mushumin: 'Des pimbinas (fruits de la viorne)', pf_kakatshimin: 'Des baies de genévrier', pf_pineminanish: 'Des fruits du petit thé', pf_shashakuminan: 'Des fruits du quatre-temps', pf_anikutshashimin: 'Des fruits du maïanthème du Canada', pf_uapushimin: 'Des fruits de la salsepareille', pp_inniminan: 'Des plants de bleuets', pp_shikuteu: 'Des plants de chicoutés', pp_uishatshimin: 'Des plants de graines rouges', pp_anushkan: 'Des framboisiers', pp_uteiminan: 'Des fraisiers', pp_massekuminan: 'Des plants d’atocas', pp_assimin: 'Des plants de graines noires (camarine)', pp_nissimin: 'Des plants d’airelles des marécages', pp_shapumin: 'Des groseilliers', pp_innitshimin: 'Des gadelliers glanduleux (gadelles rouges)', pp_kakumin: 'Des gadelliers lacustres (gadelles noires)', pp_upueiminan: 'Des petits merisiers', pp_mushumin: 'Des arbustes de pimbina (viornes)', pp_kakatshimin: 'Des genévriers', pp_pineminanish: 'Des plants de petit thé', pp_shashakuminan: 'Des quatre-temps (cornouillers du Canada)', pp_anikutshashimin: 'Des maïanthèmes du Canada', pp_uapushimin: 'Des salsepareilles'
};

const Pluriel = (() => {
  const SUP = 'ᵘ';
  const TAGS_A = ['NA', 'NAD'], TAGS_I = ['NI', 'NID'];
  const genreDe = w => {
    const f = PLURIEL_FORMES[w.id];
    if (f && f.genre) return f.genre;
    if (TAGS_A.includes(w.tag)) return 'A';
    if (TAGS_I.includes(w.tag)) return 'I';
    return '';
  };
  /* Nom animé dépendant possédé par « il, elle » : Umamama (son sourcil) */
  const obviatif = w => w.tag === 'NAD' && /^(son|sa|ses)\b/i.test(w.fr);

  /* Pluriel régulier d'un nom selon son genre */
  function regle(innu, g) {
    if (!innu || !g) return '';
    const s = g === 'A' ? 'at' : 'a';
    return innu.endsWith(SUP) ? innu.slice(0, -1) + 'u' + s : innu + s;
  }

  /* Découpe deux formes en parties : base commune, u qui se déploie, marque ajoutée.
     Sert à l'animation (js/morpho.js). Générique : marche aussi pour un préfixe. */
  function decoupe(sg, pl, g) {
    const marque = g === 'A' ? 'at' : g === 'I' ? 'a' : '';
    if (sg.endsWith(SUP) && pl === sg.slice(0, -1) + 'u' + pl.slice(sg.length)) {
      const base = sg.slice(0, -1), fin = pl.slice(base.length + 1);
      return {
        sg: [{ t: base, k: 'base' }, { t: SUP, k: 'u' }],
        pl: [{ t: base, k: 'base' }, { t: 'u', k: 'u' }, { t: fin, k: 'sfx', g, regle: fin === marque }]
      };
    }
    /* Nom animé en -a : le -a final devient -at (Nussima → Nussimat) */
    if (g === 'A' && sg.endsWith('a') && pl === sg + 't') {
      const base = sg.slice(0, -1);
      return { sg: [{ t: base, k: 'base' }, { t: 'a', k: 'fin' }], pl: [{ t: base, k: 'base' }, { t: 'at', k: 'sfx', g, regle: true, fusion: true }], fusion: true };
    }
    if (pl.startsWith(sg)) {
      const fin = pl.slice(sg.length);
      return { sg: [{ t: sg, k: 'base' }], pl: [{ t: sg, k: 'base' }, { t: fin, k: 'sfx', g, regle: fin === marque }] };
    }
    /* Changement à l'intérieur du mot (ex. ush → uta) : on garde le début commun */
    let i = 0;
    while (i < sg.length && i < pl.length && sg[i].toLowerCase() === pl[i].toLowerCase()) i++;
    let j = 0;
    while (j < sg.length - i && j < pl.length - i && sg[sg.length - 1 - j] === pl[pl.length - 1 - j]) j++;
    /* On coupe au début de la partie qui change (après un trait d'union : Innu-ush → Innu-uta) */
    const h = sg.lastIndexOf('-', i - 1);
    if (h >= 0) i = h + 1; else if (i > 0) i--;
    const P = sg.slice(0, i), S = j ? sg.slice(sg.length - j) : '';
    const part = (x, mid) => [P && { t: P, k: 'base' }, mid && { t: mid, k: 'chg' }, S && { t: S, k: 'fin' }].filter(Boolean);
    return { sg: part(sg, sg.slice(i, sg.length - j)), pl: part(pl, pl.slice(i, pl.length - j)), irr: true };
  }

  /* Traduction française au pluriel (règle simple, corrigée par PLURIEL_FR) */
  const DET = { un: 'des', une: 'des', son: 'ses', sa: 'ses', mon: 'mes', ma: 'mes', ton: 'tes', ta: 'tes', le: 'les', la: 'les' };
  const STOP = /^(de|d’|d'|du|des|à|au|aux|en|pour|sur|avec|sans|qui|que|dans|par|l’|l')$/i;
  const INV = /^(ou|et|ses|mes|tes|les|des|vos|nos)$/i;
  function motPluriel(m) {
    const low = m.toLowerCase();
    if (/[sxz]$/i.test(m)) return m;
    if (/^(bijou|caillou|chou|genou|hibou|joujou|pou)$/.test(low)) return m + 'x';
    if (low === 'œil') return m[0] === 'Œ' ? 'Yeux' : 'yeux';
    if (/(eau|au|eu)$/i.test(m) && !/^(bleu|pneu)$/i.test(low)) return m + 'x';
    if (/al$/i.test(m) && !/^(bal|festival|chacal|régal)$/i.test(low)) return m.slice(0, -2) + 'aux';
    return m + 's';
  }
  function groupe(txt) {
    let out = [], stop = false;
    for (const tok of txt.split(/(\s+)/)) {
      if (!tok.trim()) { out.push(tok); continue; }
      const low = tok.toLowerCase();
      if (DET[low] && !stop) { const d = DET[low]; out.push(tok[0] === tok[0].toUpperCase() ? d[0].toUpperCase() + d.slice(1) : d); continue; }
      if (STOP.test(tok) || /^(l’|l'|d’|d')/i.test(tok)) { stop = true; out.push(tok); continue; }
      if (stop || INV.test(tok)) { out.push(tok); continue; }
      out.push(tok.split('-').map((p, i, a) => (a.length > 1 && /^(couvre|porte|tire)$/i.test(a[0]) && i === 0) ? p : motPluriel(p)).join('-'));
    }
    return out.join('');
  }
  function frPluriel(w) {
    if (PLURIEL_FR[w.id]) return PLURIEL_FR[w.id];
    return w.fr.split(/(\s*[,;]\s*|\s*\(|\)\s*)/).map(seg => /^[\s,;()]*$/.test(seg) ? seg : groupe(seg)).join('');
  }

  const cache = new Map();
  function info(w) {
    if (!w) return { type: 'aucun' };
    if (cache.has(w.id)) return cache.get(w.id);
    const r = calcule(w);
    cache.set(w.id, r);
    return r;
  }
  const st = id => PLURIEL_A_VALIDER.includes(id) ? 'à valider' : 'validé';
  function calcule(w) {
    const g = genreDe(w), id = w.id;
    if (PLURIEL_TOUJOURS[id]) {
      const m = PLURIEL_MARQUE[id] || '', base = m && w.innu.endsWith(m) ? w.innu.slice(0, -m.length) : w.innu;
      return { type: 'toujours', g, expl: PLURIEL_TOUJOURS[id], parts: m ? [{ t: base, k: 'base' }, { t: m, k: 'sfx', g, regle: true }] : [{ t: w.innu, k: 'base' }] };
    }
    if (PLURIEL_NC.includes(id)) return { type: 'nc', g, expl: 'Ce nom désigne une matière qui ne se compte pas : on ne le met pas au pluriel.' };
    if (PLURIEL_SENS.includes(id)) return { type: 'sens', g, expl: 'Une seule par personne : le jeu ne propose pas de pluriel pour ce mot.' };
    if (participe(w)) return { type: 'attente', g, participe: true, expl: 'Ce mot en ka- ne suit pas la règle -at / -a. Son pluriel sera travaillé avec les locuteurs.' };
    if (PLURIEL_ATTENTE[id]) return { type: 'attente', g, expl: 'Pluriel à confirmer avec l’équipe : ' + PLURIEL_ATTENTE[id] };
    if (obviatif(w)) return {
      type: 'obv', g, pl: { innu: w.innu, fr: frPluriel(w), src: PLURIEL_SRC.G5, status: st(id), audio: w.audio || '', audioNote: w.audioNote || '' },
      expl: 'Son, sa, ses : un nom animé possédé par « il » ou « elle » porte la marque de l’obviatif (-a). La même forme sert pour un ou plusieurs (fiche G5-f : peikᵘ atikua, mitshet atikua).',
      parts: w.innu.endsWith('a') ? [{ t: w.innu.slice(0, -1), k: 'base' }, { t: 'a', k: 'obv' }] : [{ t: w.innu, k: 'base' }]
    };
    const f = PLURIEL_FORMES[id];
    if (f) {
      const d = decoupe(w.innu, f.pl, g);
      return { type: 'fiche', g, d, pl: { innu: f.pl, fr: frPluriel(w), src: PLURIEL_SRC[f.src] || f.src, status: st(id), audio: f.audio || '', audioNote: f.audioNote || '', phrase: !!f.phrase }, cle: f.src, note: f.note || '' };
    }
    const ok = g && ['NA', 'NI', 'NAD', 'NID'].includes(w.tag) && !/\s/.test(w.innu) && !/a$/i.test(w.innu);
    if (!ok) return { type: g ? 'attente' : 'aucun', g, expl: g ? 'Pluriel à confirmer avec l’équipe.' : '' };
    const pl = regle(w.innu, g);
    return { type: 'regle', g, doute: PLURIEL_DOUTE[id] || '', d: decoupe(w.innu, pl, g), pl: { innu: pl, fr: frPluriel(w), src: PLURIEL_SRC.regle, status: st(id), audio: '', audioNote: '' } };
  }

  /* Le mot a-t-il une forme à montrer au pluriel ? */
  const aPluriel = w => ['regle', 'fiche', 'toujours', 'obv'].includes(info(w).type);
  /* Peut-on demander de former le pluriel (défi « Le bon pluriel ») ? */
  const formable = w => { const i = info(w); return !PLURIEL_DOUTE[w.id] && (i.type === 'regle' || i.type === 'fiche') && i.d && !i.d.irr && !i.d.fusion && i.d.pl.some(p => p.k === 'sfx' && p.regle); };

  return { info, regle, decoupe, frPluriel, aPluriel, formable, genreDe, applicable: t => PLURIEL_THEMES.includes(t), SRC: PLURIEL_SRC };
})();
