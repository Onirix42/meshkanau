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
   - AI_CAPSULES : les capsules (une vidéo ou un extrait de vidéo).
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
      - duree  : durée de la vidéo complète, en secondes.
      - debut, fin : pour un extrait, en secondes (facultatif). Viser de
                 30 secondes à 3 minutes.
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
  /* ---------- Pilote : huit capsules de Nametau innu ---------- */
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
    debut: 8, fin: 30,
    avec: 'Zacharie Bellefleur',
    t: 'Zacharie Bellefleur dit ce que veut dire le nom du mois de mai.',
    statut: 'à valider',
    noteValidation: 'Le sous-titre de la source écrit « nissi-pishim » : à décider pour le mode oral. Comparer avec la fiche « Derrière le mot » de mai (mois de l’oie).' },

  /* ---------- En réserve : capsules repérées, hors de l'application ---------- */
  'NI-068': { source: 'NI', sujet: 'La préparation et la recette',
    media: AI_NI_CLIPS + '068.mp4', affiche: '',
    page: AI_NI_PAGES + 'culture/outil/detail/36/71.html', soustitres: AI_NI_ST + '068.vtt', duree: 645,
    avec: 'Zacharie Bellefleur',
    t: 'Zacharie Bellefleur montre à Messenak comment arranger un lièvre, puis le cuisiner.',
    avis: 'Cette vidéo montre la préparation d’un animal pour le repas.',
    statut: 'en réserve',
    noteValidation: 'Le site d’origine avertit que certaines images peuvent heurter la sensibilité. Vidéo de 10 min 45 s : choisir un ou deux extraits (la préparation, la recette) et décider du public visé.' }
};

/* Liens mot → capsules. L'ordre de la liste est l'ordre des boutons de choix. */
const AI_MOTS = {
  ca_snowshoe: ['NI-045'],             /* Asham · une raquette */
  ca_canoe: ['NI-050'],                /* Ush · un canot */
  me_groundsnow: ['NI-104', 'NI-105'], /* Kun · la neige au sol */
  me_ice: ['NI-102'],                  /* Mishkumi · de la glace */
  me_sun: ['NI-099'],                  /* Tshishikau-pishimᵘ · le soleil */
  a_hare: ['NI-055', 'NI-104', 'NI-068'], /* Uapush · lièvre */
  m05: ['NI-210']                      /* Nissi-pishimᵘ · mai */
};

/* Dessin au trait du bouton (viewBox 0 0 40 40), comme les dessins de « Derrière le mot » : une tente et son feu. */
const AI_PIC = '<path d="M4 33L20 8l16 25M2 33h36M20 8l-3-4M20 8l3-4"/><path d="M20 33c-2.6 0-4.4-1.8-4.4-4.2 0-2.6 2.4-3.8 3-6.8 3 1.8 5.8 4.2 5.8 7 0 2.2-1.8 4-4.4 4z"/>';

/* Capsules visibles d'un mot, dans l'ordre de AI_MOTS. */
function aitunCapsules(id) {
  return (AI_MOTS[id] || []).filter(c => {
    const d = AI_CAPSULES[c];
    return d && (d.statut === 'validé' || (d.statut === 'à valider' && AI_MODE_REVISION));
  });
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
      + '<div class="ai aizone" data-oral="' + (oral ? 1 : 0) + '"><div class="aibulle" hidden>' + corps + '</div></div>';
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

if (typeof module !== 'undefined') module.exports = { AI_SOURCES, AI_CAPSULES, AI_MOTS, AI_MODE_REVISION, aitunCapsules, aitunHTML };
