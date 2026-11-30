/* Meshkanau : lettres et sons de l'innu-aimun (tuile « Lettres et sons », section « Comprendre la langue »).
   Partagé par le jeu (index.html, js/alphabet.js) et l'outil de couverture (outils/couverture-sons.js).

   - SONS : les 11 lettres de l'alphabet innu (4 voyelles, 7 consonnes) et les 4 sons combinés
     (sh, ss, tsh, ᵘ). Source : guide orthographique d'innu-aimun.ca et guide pédagogique des
     Leçons d'innu (Atlas linguistique, 2019-2020).
   - Sons.decouper(mot) : découpe un mot écrit en sons, dans l'ordre tsh → sh → ss → ᵘ → lettres seules.
     Le s n'est jamais seul : il fait toujours partie de sh, ss ou tsh.
   - DEBUTS : début de mot RÉELLEMENT ENTENDU (champ debut_entendu), rempli à la main pour les défis
     d'écoute. Une lettre écrite ne s'entend pas toujours (voyelles brèves, a du début qui s'efface) :
     les paires d'écoute ne sont donc jamais générées à partir de l'écrit. Tout est « à valider à
     l'oreille » (Hubert Lessart) tant que valide:false.
   ---------------------------------------------------------------------------------------------- */

const SONS = [
  /* ---------- Voyelles (kauashkamueshiti) ---------- */
  { id: 'a', g: 'a', aff: 'A a', type: 'v', coul: '#17541b',
    ecrit: 'Une voyelle. Elle peut être longue ou brève : l’écrit ne montre pas la différence.',
    oral: 'Un son de voyelle qu’on entend dans beaucoup de mots. Il peut être long ou très court.',
    piege: 'Au début d’un mot, le a se prononce parfois à peine, ou pas du tout, selon la personne (atikᵘ).',
    vedettes: ['a_bear', 'cu_knife', 'fl_potato'] },
  { id: 'e', g: 'e', aff: 'E e', type: 'v', coul: '#17541b',
    ecrit: 'Une voyelle, toujours longue. Elle se dit comme « é » ou « è » en français, jamais comme le e muet.',
    oral: 'Un son de voyelle toujours long, un peu comme « é ».',
    piege: 'Ne se lit pas comme le e muet de « le » : neshu, pas « n’shu ».',
    vedettes: ['b_spider', 'cu_tablespoon', 'fl_cabbage'] },
  { id: 'i', g: 'i', aff: 'I i', type: 'v', coul: '#17541b',
    ecrit: 'Une voyelle, longue ou brève. Brève, elle s’entend parfois à peine.',
    oral: 'Un son de voyelle, comme « i ». Parfois très court.',
    piege: '', vedettes: ['pf_inniminan', 'a_otter', 'ar_tree'] },
  { id: 'u', g: 'u', aff: 'U u', type: 'v', coul: '#17541b',
    ecrit: 'Une voyelle qui se dit « ou » (ou « o »). Devant une autre voyelle, elle se dit souvent comme un w : uapush.',
    oral: 'Un son « ou ». Au début de certains mots, il glisse vers la voyelle suivante, comme un w.',
    piege: 'Se lit « ou », jamais comme le u français de « lune ». Kuei s’écrit avec u, pas avec w.',
    vedettes: ['cu_egg', 'a_hare', 'fl_grapes'] },
  /* ---------- Consonnes (kananapeushteshiti) ---------- */
  { id: 'h', g: 'h', aff: 'H h', type: 'c', coul: '#a8552b',
    ecrit: 'Une consonne rare : un petit souffle, presque seulement entre deux voyelles (ehe, « oui »). Ailleurs, on la voit dans sh et tsh.',
    oral: 'Un petit souffle entre deux voyelles. Il est rare.',
    piege: 'Très peu de mots de Meshkanau ont un h seul : il en faut d’autres, avec un son de Uashat.',
    vedettes: [] },
  { id: 'k', g: 'k', aff: 'K k', type: 'c', coul: '#a8552b',
    ecrit: 'Une consonne, comme « k ». Entre deux voyelles, elle est souvent plus douce, presque un « g ».',
    oral: 'Un son « k ». Entre deux voyelles, il est plus doux, presque « g ».',
    piege: 'Il n’y a pas de c ni de q : on écrit toujours k (kakᵘ).',
    vedettes: ['a_porcupine', 've_scarf', 'fl_pumpkin'] },
  { id: 'm', g: 'm', aff: 'M m', type: 'c', coul: '#a8552b',
    ecrit: 'Une consonne, comme « m ».', oral: 'Un son « m », les lèvres fermées.',
    piege: '', vedettes: ['a_moose', 'a_bear', 'g_g1_0'] },
  { id: 'n', g: 'n', aff: 'N n', type: 'c', coul: '#a8552b',
    ecrit: 'Une consonne, comme « n ». Dans quelques mots, elle s’écrit ń (niń, « moi ») : c’est un son qui varie selon les communautés.',
    oral: 'Un son « n ».',
    piege: 'Le ń (n accent aigu) des pronoms n’est pas une lettre de plus : c’est un n qui se dit autrement selon les communautés.',
    vedettes: ['fl_tomato', 'a_otter', 'cu_plate'] },
  { id: 'p', g: 'p', aff: 'P p', type: 'c', coul: '#a8552b',
    ecrit: 'Une consonne, comme « p ». Entre deux voyelles, elle est souvent plus douce, presque un « b ».',
    oral: 'Un son « p ». Entre deux voyelles, il est plus doux, presque « b ».',
    piege: 'Il n’y a pas de b : on écrit p, même quand on entend presque un b.',
    vedettes: ['a_lynx', 'cu_bread', 't_snowmobile'] },
  { id: 's', g: 's', aff: 'S s', type: 'c', coul: '#a8552b',
    ecrit: 'Le s ne s’écrit jamais seul : il fait toujours partie de sh, ss ou tsh.',
    oral: '', seul: false,
    piege: 'Un s seul n’existe pas en innu-aimun écrit : on écrit ss pour le son « s ».',
    vedettes: [] },
  { id: 't', g: 't', aff: 'T t', type: 'c', coul: '#a8552b',
    ecrit: 'Une consonne, comme « t ». Entre deux voyelles, elle est souvent plus douce, presque un « d ».',
    oral: 'Un son « t ». Entre deux voyelles, il est plus doux, presque « d ».',
    piege: 'Il n’y a pas de d : on écrit t. Attention, le t de tsh ne se dit pas seul.',
    vedettes: ['cu_pancake', 'cu_pepper', 'cu_milk'] },
  /* ---------- Sons combinés : plusieurs lettres, un seul son ---------- */
  { id: 'sh', g: 'sh', aff: 'sh', type: 'x', coul: '#2f6fb0',
    ecrit: 'Deux lettres, un seul son : « ch » comme dans « chat ».',
    oral: 'Un son « ch », comme dans « chat ».',
    piege: 'Se lit « ch », jamais « s » puis « h ». Devant p, t ou k, il se dit parfois « s ».',
    vedettes: ['a_skunk', 'fl_grapes', 'b_mosquito'] },
  { id: 'ss', g: 'ss', aff: 'ss', type: 'x', coul: '#2f6fb0',
    ecrit: 'Deux lettres, un seul son : « s » comme dans « soie ». C’est la seule façon d’écrire le son « s ».',
    oral: 'Un son « s », comme un serpent.',
    piege: 'Jamais « z » : massin se dit « massine », pas « mazine ».',
    vedettes: ['b_horsefly', 'ar_cedar', 'ar_jackpine'] },
  { id: 'tsh', g: 'tsh', aff: 'tsh', type: 'x', coul: '#2f6fb0',
    ecrit: 'Trois lettres, un seul son : « tch » comme dans « tchèque ».',
    oral: 'Un son « tch », comme un éternuement : « tchoum ».',
    piege: 'On ne lit pas t, puis s, puis h : c’est un seul son.',
    vedettes: ['f_pike', 'cu_fork', 've_raincoat'] },
  { id: 'ᵘ', g: 'ᵘ', aff: 'ᵘ', type: 'x', coul: '#2f6fb0',
    ecrit: 'Le petit u en haut, seulement à la fin d’un mot, après k, m, sh ou t : un petit souffle, comme un u presque dit (kakᵘ). Au pluriel, il grandit : atikᵘ → atikuat.',
    oral: 'À la fin de certains mots, un tout petit souffle, comme un « ou » presque dit.',
    piege: 'Ce n’est pas une faute de frappe : il fait partie du mot. Sur un clavier qui ne l’a pas, on tape w : atikw.',
    vedettes: ['a_porcupine', 'a_caribou', 'a_bear'] }
];
/* Rangées de la planche (écrit) */
const SONS_RANGEES = [
  { id: 'v', titre: 'Voyelles', innu: 'Kauashkamueshiti', ids: ['a', 'e', 'i', 'u'] },
  { id: 'c', titre: 'Consonnes', innu: 'Kananapeushteshiti', ids: ['h', 'k', 'm', 'n', 'p', 's', 't'] },
  { id: 'x', titre: 'Sons combinés', innu: '', ids: ['sh', 'ss', 'tsh', 'ᵘ'] }
];

/* Lettres absentes de l'alphabet innu */
const SONS_ABSENTES = ['b', 'c', 'd', 'f', 'g', 'j', 'l', 'o', 'q', 'r', 'v', 'w', 'x', 'y', 'z'];

/* ---------- Débuts réellement entendus (défis d'écoute) ----------
   Clé : identifiant du groupe de début (le son entendu au début du mot).
   ref : mot-repère du groupe (son médaillon à l'oral). mots : mots dont le début entendu est ce son.
   Proposition de travail : seuls des mots enregistrés à Uashat, avec une image, qui commencent par une
   consonne (pas de voyelle initiale, qui peut s'effacer à l'oral). w = u écrit devant une voyelle.
   À VALIDER À L'OREILLE avant la fusion dans main (docs/alphabet-validation.md). */
const DEBUTS = {
  m:   { g: 'm',   ref: 'a_moose',     valide: false, mots: ['a_moose', 'a_bear', 'a_fox', 'a_wolf', 'g_g1_0', 'bt_house', 'cu_knife', 'ar_tree', 'b_horsefly'] },
  n:   { g: 'n',   ref: 'a_otter',     valide: false, mots: ['a_otter', 't_bicycle', 'cu_plate', 'fl_potato', 'fl_cabbage', 'fl_tomato', 'cu_flour'] },
  p:   { g: 'p',   ref: 'cu_bread',    valide: false, mots: ['cu_bread', 'a_lynx', 't_snowmobile', 've_shirt', 've_belt', 'ar_paperbirch', 've_pishakan'] },
  k:   { g: 'k',   ref: 'a_porcupine', valide: false, mots: ['a_porcupine', 've_scarf', 'cu_sugar', 'fl_pumpkin', 't_tractor', 'b_bigmosq'] },
  t:   { g: 't',   ref: 'cu_pancake',  valide: false, mots: ['cu_pancake', 'cu_milk', 'cu_pepper', 'g_g2_2'] },
  sh:  { g: 'sh',  ref: 'a_skunk',     valide: false, mots: ['a_skunk', 'fl_grapes', 'b_mosquito', 'b_dragonfly', 'pf_shikuteu', 'ar_blackspruce', 'pf_shapumin'] },
  tsh: { g: 'tsh', ref: 'f_pike',      valide: false, mots: ['f_pike', 've_raincoat', 'cu_fork', 've_slippers', 've_sandals', 'b_wasp'] },
  w:   { g: 'u',   ref: 'a_hare',      valide: false, mots: ['a_hare', 'a_marten', 'cu_egg', 'fl_apple', 'ar_larch', 'a_marmot', 'b_firefly'] }
};
/* Groupes voisins : ceux qu'on confond le plus à l'oreille (servent d'intrus). */
const DEBUTS_VOISINS = { sh: ['tsh', 'k', 'm'], tsh: ['sh', 't', 'k'], m: ['n', 'p', 'w'], n: ['m', 't', 'tsh'], p: ['t', 'k', 'm'], t: ['p', 'k', 'tsh'], k: ['t', 'p', 'sh'], w: ['m', 'p', 'n'] };
/* Contrastes à écouter dans Explorer (oral) */
const DEBUTS_CONTRASTES = [['sh', 'tsh'], ['m', 'n'], ['p', 't'], ['t', 'k'], ['w', 'm']];

/* Sons voisins à l'écrit : distracteurs du « Son disparu » */
const SONS_VOISINS = { sh: ['tsh', 'ss', 'h'], tsh: ['sh', 't', 'ss'], ss: ['sh', 'tsh', 't'], 'ᵘ': ['u', 'i', 'a'], u: ['i', 'a', 'e'], a: ['e', 'i', 'u'], e: ['a', 'i', 'u'], i: ['e', 'a', 'u'], k: ['t', 'p', 'tsh'], m: ['n', 'p', 'k'], n: ['m', 't', 'k'], p: ['t', 'k', 'm'], t: ['tsh', 'k', 'p'], h: ['sh', 'k', 't'] };

const Sons = (() => {
  const ORDRE = ['tsh', 'sh', 'ss', 'ᵘ'];
  const VOY = 'aeiu';
  /* Découpe un mot écrit en sons. Rend [{g, id, w?}] ; g garde la casse d'origine.
     id : identifiant dans SONS (null pour -, espace…), 'ń' pour le n accent aigu.
     w : true quand un u précède une autre voyelle (souvent dit comme un w, à valider). */
  function decouper(mot) {
    const t = String(mot || '').normalize('NFC'), lo = t.toLowerCase(), out = [];
    let i = 0;
    while (i < t.length) {
      let pris = null;
      for (const u of ORDRE) if (lo.startsWith(u, i)) { pris = u; break; }
      if (pris) { out.push({ g: t.slice(i, i + pris.length), id: pris }); i += pris.length; continue; }
      const c = lo[i];
      if (c === 'ń') out.push({ g: t[i], id: 'ń' });
      else if ('aeiuhkmnpst'.includes(c)) out.push({ g: t[i], id: c });
      else out.push({ g: t[i], id: null });
      i++;
    }
    out.forEach((p, k) => { if (p.id === 'u' && out[k + 1] && VOY.includes(out[k + 1].id || '') && out[k + 1].id !== 'u') p.w = true; });
    return out;
  }
  const ids = mot => decouper(mot).map(p => p.id).filter(Boolean);
  const contient = (mot, id) => ids(mot).includes(id);
  /* Contient les lettres du son, mais pas le son lui-même (le piège de la chasse aux lettres) */
  function piege(mot, id) {
    if (contient(mot, id)) return false;
    const lo = String(mot).toLowerCase();
    if (id === 'ᵘ') return false;
    if (id === 'u') return lo.includes('ᵘ');
    return lo.includes(id);
  }
  const son = id => SONS.find(s => s.id === id);
  /* Mots utilisables : un seul mot (pas de phrase), pas de doublon d'écriture */
  function corpus(words, opts = {}) {
    const vus = new Set();
    return words.filter(w => {
      if (!w || !w.innu || w.phrase || w.lexOnly || /\s/.test(w.innu.trim())) return false;
      if (opts.audio && !w.audio) return false;
      if (opts.img && !w.img) return false;
      const k = w.innu.toLowerCase();
      if (vus.has(k)) return false;
      vus.add(k); return true;
    });
  }
  /* Exemples d'un son : vedettes d'abord, puis mots courts avec son et image */
  function exemples(id, words, n = 3) {
    const s = son(id), c = corpus(words, { audio: true, img: true }).filter(w => contient(w.innu, id));
    const ved = (s && s.vedettes || []).map(v => c.find(w => w.id === v)).filter(Boolean);
    const reste = c.filter(w => !ved.includes(w)).sort((a, b) => a.innu.length - b.innu.length);
    return [...ved, ...reste].slice(0, n);
  }
  /* Rapport de couverture : pour chaque son, nombre de mots, avec son, avec son et image */
  function couverture(words) {
    const c = corpus(words);
    return [...SONS.map(s => s.id), 'ń'].map(id => {
      const ws = c.filter(w => contient(w.innu, id));
      return { id, mots: ws.length, son: ws.filter(w => w.audio).length, sonImg: ws.filter(w => w.audio && w.img).length, exemples: ws.filter(w => w.audio && w.img).slice(0, 5).map(w => w.innu), sansSon: ws.filter(w => !w.audio).map(w => w.innu) };
    });
  }
  /* Saisie au clavier : w → ᵘ (claviers sans u exposant), n' ou n´ → ń */
  function normaliser(t) {
    return String(t || '').normalize('NFC').toLowerCase().replace(/n['’´]/g, 'ń').replace(/w/g, 'ᵘ');
  }
  /* Début entendu d'un mot (null si le mot n'est dans aucun groupe) */
  function debut(id) { for (const k in DEBUTS) if (DEBUTS[k].mots.includes(id)) return k; return null; }
  return { decouper, ids, contient, piege, son, corpus, exemples, couverture, normaliser, debut };
})();

if (typeof module !== 'undefined') module.exports = { SONS, SONS_RANGEES, SONS_ABSENTES, DEBUTS, DEBUTS_VOISINS, DEBUTS_CONTRASTES, SONS_VOISINS, Sons };
