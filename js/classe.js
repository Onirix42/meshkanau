/* Meshkanau : mode Classe
   ----------------------------------------------------------------------------
   Fichier partagé par le jeu (index.html) et la page de l'enseignant (classe.html).

   Le mode Classe tient entièrement dans l'adresse :
     index.html?classe&themes=cuisine,fruits&act=find,choose&mode=oral&sans=trad,lex
   act accepte aussi des activités par thématique : act=cuisine.find,cuisine.tray,fruits.choose
   (une thématique sans jeton garde les activités communes, ou toutes s'il n'y en a pas).
   Aucun compte, aucun serveur : l'enseignant prépare l'adresse dans classe.html,
   affiche le code QR, et les élèves le scannent avec l'appareil photo de l'iPad.

   AJOUTER UN RÉGLAGE (singulier/pluriel, possessifs…)
   1. Ajouter une entrée dans CLASSE_REGLAGES ci-dessous. Elle apparaît alors
      automatiquement dans classe.html, dans l'adresse, dans le code QR et dans
      le résumé affiché aux élèves.
   2. Dans index.html, lire la valeur avec CL.<id> (ex. CL.nombre) là où le jeu
      doit en tenir compte. Pour une aide à masquer (type « sans »), il suffit
      souvent d'une règle CSS : body.sans-<option> .element{display:none}.

   Types de réglages
   - themes : choix de thématiques (cartes illustrées), valeurs séparées par des virgules
   - cases  : plusieurs choix possibles, valeurs séparées par des virgules
   - choix  : un seul choix parmi des options (boutons segmentés)
   - sans   : aides que l'enseignant retire; tout est affiché par défaut

   Propriétés utiles
   - param    : nom du paramètre dans l'adresse (court et lisible)
   - defaut   : valeur quand le paramètre est absent (pour « choix »)
   - initial  : valeur proposée au départ dans classe.html (sinon : defaut)
   - pour     : 'oral' ou 'ecrit' si l'option ne sert que dans ce mode
   - pret     : false pour préparer un réglage sans l'afficher encore
   - dans     : id d'un autre réglage qui l'affiche dans son bloc (ex. act dans themes)
   - parTheme : accepte aussi les jetons « thématique.activité » (act=cuisine.tray,fruits.find)
   Un paramètre inconnu ou une valeur invalide est simplement ignoré.
   ---------------------------------------------------------------------------- */

const CLASSE_SESSION_MAX = 3 * 60 * 60 * 1000; // le réglage tient 3 h dans l'onglet
const CLASSE_CLE = 'meshkanau.classe';

const CLASSE_REGLAGES = [
  { id: 'mode', param: 'mode', type: 'choix', titre: 'Mode de jeu', defaut: 'libre', initial: 'oral',
    aide: 'Oral : écouter et répéter, sans mots écrits. Écrit : lire les mots en innu-aimun. Le sélecteur Oral | Écrit est caché aux élèves, sauf avec « Au choix ».',
    options: [
      { id: 'oral', label: '👂 Oral' },
      { id: 'ecrit', label: '📖 Écrit' },
      { id: 'libre', label: 'Au choix de l’élève' }
    ] },

  { id: 'themes', param: 'themes', type: 'themes', titre: 'Thématiques et activités',
    aide: 'Touche une thématique pour la choisir : ses activités s’affichent en haut, toutes cochées. Décoche celles que tu ne veux pas offrir. Une seule thématique ouvre directement l’activité; une seule activité ouvre directement l’exercice. Aucune thématique choisie : l’élève les voit toutes.' },

  { id: 'act', param: 'act', type: 'cases', titre: 'Activités', dans: 'themes', parTheme: true,
    aide: 'Seules les activités cochées sont offertes. Aucune cochée : toutes. Une seule activité avec une seule thématique : l’élève arrive directement dans l’exercice.',
    options: () => [
      ...ACTIVITES.map(a => ({ id: a.id, label: a.label, note: a.note, themes: a.themes, pour: WRITTEN_ONLY.includes(a.id) ? 'ecrit' : '' })),
      ...Object.entries(DEFIS).flatMap(([t, ds]) => ds.map(d => ({ id: d[0], label: d[0] === 'tray' ? '🍽️ Plateau / 🧺 Panier / 🎒 Sac / 🛶 Départ' : d[1], note: d[0] === 'tray' ? 'Prépare ce que dit la commande' : d[2], themes: d[0] === 'tray' ? Object.keys(DEFIS).filter(k => DEFIS[k].some(x => x[0] === 'tray')) : [t], pour: WRITTEN_ONLY.includes(d[0]) ? 'ecrit' : '' })))
    ].filter((o, i, a) => a.findIndex(x => x.id === o.id) === i) },

  { id: 'nombre', param: 'nombre', type: 'choix', titre: 'Singulier ou pluriel', defaut: 'tous',
    aide: 'Pour les noms des thématiques qui ont un pluriel (corps, famille, animaux, vêtements, cuisine…). Singulier ou Pluriel : le sélecteur est caché aux élèves. Au choix : l’élève bascule d’un mot à plusieurs et voit les marques du pluriel s’ajouter.',
    options: [ { id: 'sg', label: '● Singulier' }, { id: 'pl', label: '●●● Pluriel' }, { id: 'tous', label: 'Au choix de l’élève' } ] },

  { id: 'sans', param: 'sans', type: 'sans', titre: 'Aides affichées',
    aide: 'Décoche une aide pour la retirer pendant l’activité.',
    options: [
      { id: 'trad', label: '🇫🇷 Traductions en français', note: 'Interrupteur « Aide en français » et bouton « Afficher la traduction »', pour: 'ecrit', resume: 'traductions' },
      { id: 'consignes', label: '💬 Consignes en français', note: 'Textes d’aide sous l’image et sous les mots, « Comment jouer ? »', resume: 'consignes' },
      { id: 'lex', label: '📖 Lexique de la thématique', note: 'Le tableau des mots, avec le français, en bas de page', resume: 'lexique' },
      { id: 'gram', label: '🏷️ Indices grammaticaux', note: 'Étiquettes Animé / Inanimé (NA, NI…) et encadré « Comment reconnaître le genre ? »', resume: 'indices grammaticaux' },
      { id: 'mot', label: '🔤 « Afficher ce mot » en mode oral', note: 'Pour les images dont le son est à venir', pour: 'oral', resume: 'mot écrit' },
      { id: 'nom', label: '🔬 Nom scientifique', note: 'Nom latin sous l’image des oiseaux, des arbres, des petits fruits, des animaux et des poissons', pour: 'ecrit', resume: 'nom scientifique' },
      { id: 'derriere', label: '🔍 « Derrière le mot »', note: 'Petit dessin et explication facultative sur la provenance du mot (couleurs, mois, jours)', resume: 'Derrière le mot' },
      { id: 'aitun', label: '🎬 Bulle « Innu-aitun »', note: 'Courte vidéo d’archives facultative sur la culture, liée à certains mots; elle demande une connexion Internet. Retire aussi la section « Innu-aitun » de l’accueil', resume: 'Innu-aitun' }
    ] }

  /* Jeux de la section « Jouer avec la langue » (js/jeux.js) : un seul bloc dans classe.html (groupe: 'jeux'),
     affiché seulement si un jeu est offert. jeu : le réglage ne sert qu'à ce jeu. */
  ,{ id: 'jmots', param: 'jmots', type: 'cases', groupe: 'jeux', titre: 'Mots utilisés dans les jeux', prefixe: 'Mots des jeux : ', vide: 'Toutes les thématiques de mots',
    aide: 'Les jeux tirent leurs mots de ces thématiques. Aucune cochée : les thématiques de mots choisies plus haut, sinon toutes. L’élève peut aussi choisir une seule de ces thématiques.',
    options: () => JEUX_SOURCES.map(id => { const t = THEMES.find(x => x.id === id); return { id, label: t ? t.name : id }; }) }

  ,{ id: 'paires', param: 'paires', type: 'choix', groupe: 'jeux', jeu: 'memoire', titre: '🃏 Trouve les paires : nombre de paires', defaut: 'libre',
    aide: '3 ou 4 paires pour les plus jeunes, 6 ou 8 au primaire, 10 ou 12 au secondaire. Au choix : l’élève choisit.',
    options: [
      { id: '3', label: '3', resume: '3 paires' }, { id: '4', label: '4', resume: '4 paires' }, { id: '6', label: '6', resume: '6 paires' },
      { id: '8', label: '8', resume: '8 paires' }, { id: '10', label: '10', resume: '10 paires' }, { id: '12', label: '12', resume: '12 paires' },
      { id: 'libre', label: 'Au choix de l’élève', resume: 'paires au choix' }
    ] }

  ,{ id: 'longueur', param: 'long', type: 'choix', groupe: 'jeux', jeu: 'devine', pour: 'ecrit', titre: '🟩 Devine le mot : longueur du mot', defaut: 'libre',
    aide: 'Le nombre de sons (de cases) du mot mystère. tsh, sh et ss comptent pour un seul son. Se joue en mode écrit.',
    options: [
      { id: 'court', label: 'Court · 4 ou 5 sons', resume: 'mots courts' }, { id: 'moyen', label: 'Moyen · 6 ou 7 sons', resume: 'mots moyens' },
      { id: 'long', label: 'Long · 8 ou 9 sons', resume: 'mots longs' }, { id: 'libre', label: 'Au choix de l’élève', resume: 'longueur au choix' }
    ] }

  ,{ id: 'taille', param: 'taille', type: 'choix', groupe: 'jeux', jeu: ['croises', 'caches', 'loto', 'vite'], titre: '🧩 Mots croisés, 🔎 Mots cachés, 🎲 Loto des sons, ⚡ Vite, l’image ! : taille du jeu', defaut: 'libre',
    aide: 'Petit pour les plus jeunes ou pour une partie courte, grand pour les élèves à l’aise. Mots croisés : 4, 6 ou 9 mots. Mots cachés : grille de 6, 8 ou 10 cases de côté. Loto : une ligne, carte de 9 ou carte de 16. Vite, l’image ! : 4, 6 ou 9 images.',
    options: [
      { id: 'petit', label: 'Petit', resume: 'petits jeux' }, { id: 'moyen', label: 'Moyen', resume: 'jeux moyens' },
      { id: 'grand', label: 'Grand', resume: 'grands jeux' }, { id: 'libre', label: 'Au choix de l’élève', resume: 'taille au choix' }
    ] }

  /* Réglages à venir : décommenter et adapter quand le jeu les prendra en charge.
  ,{ id: 'poss', param: 'poss', type: 'choix', titre: 'Possessifs', defaut: 'non', pret: false,
     options: [ { id: 'non', label: 'Sans possessifs' }, { id: 'oui', label: 'Avec possessifs' } ] }
  */
];

/* Blocs qui réunissent plusieurs réglages dans classe.html */
const CLASSE_GROUPES = { jeux: { titre: 'Jeux · Jouer avec la langue', aide: 'Pour 🃏 Trouve les paires, 🟩 Devine le mot, 🧩 Mots croisés, 🔎 Mots cachés, 🎲 Loto des sons et ⚡ Vite, l’image ! Ce bloc n’apparaît que si un jeu est offert.', jeux: ['memoire', 'devine', 'croises', 'caches', 'loto', 'vite'] } };

const Classe = {
  reglages: () => CLASSE_REGLAGES.filter(r => r.pret !== false),

  options(r) {
    if (r.type === 'themes') return THEMES.map(t => ({ id: t.id, label: t.name }));
    return typeof r.options === 'function' ? r.options() : (r.options || []);
  },

  /* Lit une adresse (URLSearchParams) et renvoie un objet de configuration complet */
  lire(params) {
    const cfg = {};
    for (const r of Classe.reglages()) {
      const ids = Classe.options(r).map(o => o.id);
      const brut = (params.get(r.param) || '').trim();
      if (r.type === 'choix') cfg[r.id] = ids.includes(brut) ? brut : r.defaut;
      else cfg[r.id] = [...new Set(brut.split(',').map(s => s.trim()).filter(v => ids.includes(v) || (r.parTheme && Classe.jeton(v, ids))))];
    }
    return cfg;
  },

  /* Jeton « thématique.activité » (ex. cuisine.tray) : l'activité n'est réglée que pour cette thématique */
  jeton(v, ids) {
    const i = v.indexOf('.');
    return i > 0 && THEMES.some(t => t.id === v.slice(0, i)) && (ids || Classe.options(CLASSE_REGLAGES.find(r => r.id === 'act')).map(o => o.id)).includes(v.slice(i + 1));
  },

  /* Activités réglées pour une thématique : ses jetons, sinon les activités communes; [] = toutes */
  activites(cfg, t) {
    const a = cfg.act || [], sp = a.filter(x => x.startsWith(t + '.')).map(x => x.slice(t.length + 1));
    return sp.length ? sp : a.filter(x => !x.includes('.'));
  },

  /* Valeur de départ dans classe.html */
  initial() {
    const cfg = {};
    for (const r of Classe.reglages()) cfg[r.id] = r.type === 'choix' ? (r.initial || r.defaut) : [];
    return cfg;
  },

  /* Construit la partie « ?… » de l'adresse. Les virgules restent lisibles. */
  ecrire(cfg) {
    const parts = ['classe'];
    for (const r of Classe.reglages()) {
      const v = cfg[r.id];
      if (r.type === 'choix') { if (v && v !== r.defaut) parts.push(r.param + '=' + encodeURIComponent(v)); }
      else if (v && v.length) parts.push(r.param + '=' + v.map(encodeURIComponent).join(','));
    }
    return '?' + parts.join('&');
  },

  /* Résumé lisible, affiché sous le code QR et dans le bandeau des élèves */
  resume(cfg, court) {
    const out = [];
    for (const r of Classe.reglages()) {
      const v = cfg[r.id], opts = Classe.options(r), lab = id => (opts.find(o => o.id === id) || {}).label || id;
      if (r.type === 'themes') {
        const actOpts = Classe.options(CLASSE_REGLAGES.find(x => x.id === 'act')), al = id => ((actOpts.find(o => o.id === id) || {}).label || id);
        out.push(v.length ? v.map(id => {
          const t = THEMES.find(x => x.id === id), sp = (cfg.act || []).filter(x => x.startsWith(id + '.')).map(x => x.slice(id.length + 1));
          return (t ? t.name : id) + (sp.length && !court ? ' (' + sp.map(al).join(', ') + ')' : '');
        }).join(', ') : 'Toutes les thématiques');
      }
      else if (!Classe.sert(r, cfg)) continue;
      else if (r.type === 'cases') { const g = v.filter(x => !x.includes('.')); if (g.length) out.push((r.prefixe || (v.length > g.length ? 'Ailleurs : ' : '')) + g.map(lab).join(', ')); else if (!court && !v.length && r.id === 'act') out.push('Toutes les activités'); }
      else if (r.type === 'choix') { if (v !== r.defaut || !court) out.push(v === 'libre' && r.id === 'mode' ? 'Oral ou écrit au choix' : v === 'tous' && r.id === 'nombre' ? 'Singulier ou pluriel au choix' : ((opts.find(o => o.id === v) || {}).resume || lab(v))); }
      else if (r.type === 'sans') {
        const utiles = v.filter(id => { const o = opts.find(x => x.id === id); return o && Classe.utile(o, cfg); });
        if (utiles.length) out.push('Sans ' + utiles.map(id => opts.find(o => o.id === id).resume || lab(id)).join(', '));
      }
    }
    return out.join(' · ');
  },

  /* Un réglage de jeu ne sert que si ce jeu (ou un des jeux du groupe) est offert */
  sert(r, cfg) {
    const ts = cfg.themes && cfg.themes.length ? cfg.themes : THEMES.map(t => t.id);
    if (r.pour && cfg.mode && cfg.mode !== 'libre' && cfg.mode !== r.pour) return false;
    if (r.jeu) return [].concat(r.jeu).some(j => ts.includes(j));
    if (r.groupe && CLASSE_GROUPES[r.groupe]) return CLASSE_GROUPES[r.groupe].jeux.some(j => ts.includes(j));
    return true;
  },

  /* Une option liée au mode oral ou écrit ne sert que dans ce mode */
  utile(o, cfg) { return !o.pour || cfg.mode === 'libre' || cfg.mode === o.pour; },

  /* Au chargement du jeu : réglage de l'adresse, sinon réglage récent de l'onglet */
  depuisPage() {
    const p = new URLSearchParams(location.search);
    try {
      if (p.has('classe')) {
        sessionStorage.setItem(CLASSE_CLE, JSON.stringify({ q: location.search, t: Date.now() }));
        return Classe.lire(p);
      }
      const s = JSON.parse(sessionStorage.getItem(CLASSE_CLE) || 'null');
      if (s && Date.now() - s.t < CLASSE_SESSION_MAX) return Classe.lire(new URLSearchParams(s.q));
      sessionStorage.removeItem(CLASSE_CLE);
    } catch (e) {
      if (p.has('classe')) return Classe.lire(p);
    }
    return null;
  },

  quitter() { try { sessionStorage.removeItem(CLASSE_CLE); } catch (e) {} }
};
