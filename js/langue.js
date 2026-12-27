/* Meshkanau : défis ajoutés aux tuiles « Animé ou inanimé ? » et « Un ou plusieurs ? »
   (section « Comprendre la langue », 8 déc. 2026).
   ----------------------------------------------------------------------------
   Animé ou inanimé ? (theme 'genre')
   - 🗂️ Trie les noms (déjà dans index.html)
   - 🔍 L'intrus du genre (gint) : quatre noms d'une même thématique, un seul n'a
     pas le même genre que les autres. Oral et écrit.
   - ✨ Les surprises (gsur) : deux objets d'une même thématique, lequel est animé ?
     Un des deux est un objet animé (cuillère, pomme, mitaine…). Oral et écrit.
   Un ou plusieurs ? (theme 'pluriel')
   - 👀 Un ou plusieurs ? (nimg) : lis le mot, montre une chose ou plusieurs. Écrit.
   - ➕ Le bon pluriel (déjà dans index.html)
   - 🔁 Le pluriel dit le genre (nlien) : lis le mot au pluriel; -at, le nom est
     animé, -a, il est inanimé. Écrit.
   Données : le genre des mots du jeu (dictionnaire innu-aimun.ca) et les pluriels
   validés (js/pluriel.js). Seuls les pluriels au statut « validé » sont tirés.
   Les fonctions du jeu (findWord, genreAll, plurAll, sortImg, play, esc, ORAL,
   frOn, shuffle, mark, $, GENRE, Pluriel, Morpho) viennent de index.html. */

const LANGUE_GENRE = ['gint', 'gsur'];
const LANGUE_PLUR = ['nimg', 'nlien'];
const LANGUE_MODES = [...LANGUE_GENRE, ...LANGUE_PLUR];

/* Objets (ou choses) animés : la surprise pour un francophone. Le genre vient du
   jeu (fiche du mot); un mot dont le genre changerait sort tout seul du défi.
   Liste à valider avec Noëlla Mckenzie ou Hubert Lessart (docs/genre-surprises.md). */
const GENRE_SURPRISES = [
  'nail', 'brows', 'nostril', 'fo_star',
  't_toboggan', 't_ship', 't_plane', 't_helicopter',
  've_scarf', 've_mittens', 've_gloves', 've_jeans', 've_longjohns',
  'cu_flour', 'cu_cookie', 'cu_bread', 'cu_bannock', 'cu_pancake', 'cu_donut', 'cu_tablespoon', 'cu_teaspoon', 'cu_kettle', 'cu_coffee',
  'fl_apple', 'fl_pear', 'fl_plum', 'fl_grapes', 'fl_cabbage', 'fl_mushroom', 'fl_onion', 'pf_anushkan',
  'me_groundsnow', 'me_snowman', 'me_ice', 'me_cloud', 'me_rainbow', 'me_sun', 'me_moon',
  'ma_broom', 'te_wave',
  /* Cahier de Virginie Michel (26 déc. 2026) */
  'sp_ball', 'sp_puck', 'sp_ski', 'sp_swimsuit', 'sp_top', 'ca_net', 'ca_bow', 'ca_arrow', 'ca_paddle', 'ca_snowshoe', 'ca_sled', 'mc_thread', 'mb_pacifier', 'mb_rattle', 'cu_chocolate', 'cu_pie', 'cu_cake', 'ma_soap', 'sa_bandage', 'tf_feather', 'tf_cross'
];
/* Thématiques où l'on cherche des intrus : des objets ou des choses de la même famille */
const INTRUS_THEMES = ['corps', 'transport', 'vetements', 'cuisine', 'fruits', 'arbres', 'minisha', 'meteo', 'maison', 'territoire', 'sante', 'sports', 'campement'];

const Langue = (() => {
  let G = null;
  const N = { gint: 6, gsur: 6, nimg: 8, nlien: 8 };
  const NOMS = { gint: '🔍 L’intrus du genre', gsur: '✨ Les surprises', nimg: '👀 Un ou plusieurs ?', nlien: '🔁 Le pluriel dit le genre' };
  const TITRES = { gint: 'Animé ou inanimé ?', gsur: 'Animé ou inanimé ?', nimg: 'Un ou plusieurs ?', nlien: 'Un ou plusieurs ?' };
  const CONSIGNES = {
    gint: () => ORAL() ? 'Écoute les quatre mots. Trois ont le même genre, un seul est différent. Touche l’intrus, puis vérifie.' : 'Lis les quatre noms. Trois ont le même genre (animé ou inanimé), un seul est différent. Touche l’intrus, puis vérifie.',
    gsur: () => 'Deux choses de la même famille. Une seule est un nom animé, comme un être vivant. Laquelle ?',
    nimg: () => 'Lis le mot. Parle-t-il d’une seule chose ou de plusieurs ? Touche la bonne image.',
    nlien: () => 'Lis le mot au pluriel. Regarde sa fin : le nom est-il animé (NA) ou inanimé (NI) ?'
  };
  const themeDe = m => LANGUE_GENRE.includes(m) ? 'genre' : LANGUE_PLUR.includes(m) ? 'pluriel' : '';
  const tid = w => (themeOf(w.scene) || {}).id;
  const imgOf = w => (w && (w.img || w.simg || sortImg(w))) || '';
  const twin = (a, b) => a.id === b.id || imgOf(a) === imgOf(b) || a.innu.toLowerCase() === b.innu.toLowerCase();
  function distinct(ws, n, avoid) { const out = []; for (const w of shuffle(ws)) { if (out.length >= n) break; if (![...out, ...(avoid || [])].some(x => twin(x, w))) out.push(w); } return out; }
  const oralOK = w => !ORAL() || !!w.audio;
  const say = id => { const w = findWord(id); if (w && w.audio) play(id, false, 'sg'); };
  const gnom = g => g === 'A' ? 'animé' : 'inanimé';
  const gbadge = g => `<span class="gbadge ${GENRE[g].cls}">N${g} · ${GENRE[g].name}</span>`;
  const fb = (ok, txt) => `<p class="afb ${ok === true ? 'ok' : ok === false ? 'bad' : ''}" role="status"><span aria-hidden="true">${ok === true ? '✅' : ok === false ? '🔁' : ''}</span> ${txt}</p>`;
  const nextBtn = () => `<button class="primary anext" onclick="Langue.next()" aria-label="Suivant">➜ Suivant</button>`;
  const motTxt = w => ORAL() ? '' : `<b lang="moe">${esc(w.innu)}</b>${frOn() ? ` (${esc(w.fr.toLowerCase())})` : ''}`;
  const fan = (im, n) => n > 1 ? `<span class="lfan"><img class="l0" src="${im}" alt=""><img class="l2" src="${im}" alt=""><img class="l1" src="${im}" alt=""></span>` : `<span class="lfan"><img class="l1 seul" src="${im}" alt=""></span>`;

  /* ======================= Bassins de mots ======================= */
  const nomsGenre = () => genreAll().filter(w => GENRE[w.genre] && imgOf(w) && oralOK(w));
  function plurInfo(w) {
    const i = Pluriel.info(w);
    if (!['regle', 'fiche'].includes(i.type) || !i.pl || i.pl.status !== 'validé' || !i.d || i.d.irr || !['A', 'I'].includes(i.g)) return null;
    return i;
  }
  const nomsPluriel = () => plurAll().filter(w => imgOf(w) && plurInfo(w) && !/\s/.test(plurInfo(w).pl.innu));
  /* La fin du pluriel dit-elle bien le genre ? (-at animé, -a inanimé) */
  const finOK = (w, i) => i.g === 'A' ? /at$/.test(i.pl.innu) : /a$/.test(i.pl.innu) && !/at$/.test(i.pl.innu);

  /* ======================= Préparation des manches ======================= */
  function init(m) {
    G = { m, step: 0, ok: 0, tries: 0, pick: null, done: false, msg: '', rounds: [], vide: false };
    if (m === 'gint') {
      const P = nomsGenre(), parT = {};
      P.forEach(w => { const t = tid(w); if (INTRUS_THEMES.includes(t)) (parT[t] = parT[t] || []).push(w); });
      const cas = [];
      Object.entries(parT).forEach(([t, ws]) => { const A = ws.filter(w => w.genre === 'A'), I = ws.filter(w => w.genre === 'I'); if (I.length >= 3 && A.length) cas.push({ t, maj: I, min: A }); if (A.length >= 3 && I.length) cas.push({ t, maj: A, min: I }); });
      const ordre = shuffle(cas);
      for (let i = 0; i < N.gint * 3 && G.rounds.length < N.gint && ordre.length; i++) {
        const c = ordre[i % ordre.length], meme = distinct(c.maj, 3), intr = distinct(c.min, 1, meme)[0];
        if (meme.length < 3 || !intr || G.rounds.some(r => r.intrus === intr.id)) continue;
        G.rounds.push({ t: c.t, meme: meme.map(w => w.id), intrus: intr.id, cartes: shuffle([...meme, intr].map(w => w.id)) });
      }
    } else if (m === 'gsur') {
      const P = nomsGenre(), ids = new Set(P.map(w => w.id));
      const sur = GENRE_SURPRISES.map(findWord).filter(w => w && w.genre === 'A' && imgOf(w) && oralOK(w) && (ids.has(w.id) || P.some(x => x.innu.toLowerCase() === w.innu.toLowerCase())));
      /* Une thématique différente à chaque manche, tant qu'on peut */
      const vus = new Set(), pile = shuffle(sur);
      const tour = [...pile.filter(w => { const t = tid(w); if (vus.has(t)) return false; vus.add(t); return true; }), ...pile];
      for (const w of tour) {
        if (G.rounds.length >= N.gsur) break;
        if (G.rounds.some(r => r.a === w.id)) continue;
        const contre = distinct(P.filter(x => x.genre === 'I' && tid(x) === tid(w)), 1, [w])[0];
        if (!contre) continue;
        G.rounds.push({ a: w.id, i: contre.id, cartes: shuffle([w.id, contre.id]) });
      }
    } else if (m === 'nimg') {
      const P = nomsPluriel().filter(w => !/a$|at$/i.test(w.innu));
      distinct(P, N.nimg).forEach((w, k) => G.rounds.push({ w: w.id, pl: k % 2 === 0 }));
      G.rounds = shuffle(G.rounds);
    } else if (m === 'nlien') {
      /* Des objets d'abord : c'est la fin du mot, pas l'image d'un être vivant, qui doit donner la réponse */
      const tous = nomsPluriel().filter(w => finOK(w, plurInfo(w))), obj = tous.filter(w => [...INTRUS_THEMES, 'batiments'].includes(tid(w)));
      const P = obj.filter(w => plurInfo(w).g === 'A').length >= N.nlien / 2 ? obj : tous;
      const A = distinct(P.filter(w => plurInfo(w).g === 'A'), N.nlien / 2), I = distinct(P.filter(w => plurInfo(w).g === 'I'), N.nlien / 2, A);
      G.rounds = shuffle([...A, ...I]).map(w => ({ w: w.id }));
    }
    if (G.rounds.length < 3) G.vide = true;
    G.N = G.rounds.length;
    if (ORAL() && !G.vide && m === 'gint') setTimeout(() => { if (G && G.m === m && G.step === 0) jouer(); }, 300);
  }

  /* ======================= Rendu général ======================= */
  function render() {
    const D = $('drawing');
    D.classList.add('adraw', 'ldraw'); D.classList.remove('gdraw', 'pdraw', 'sdraw', 'wide', 'caldays', 'calmonths');
    $('sceneWrap').hidden = true;
    if (!G || G.m !== mode) init(mode);
    $('sceneTitle').textContent = mode === 'nimg' ? NOMS.nimg : TITRES[mode] + ' · ' + NOMS[mode];
    if (G.vide) { renderVide(); return; }
    if (G.step >= G.N) { bilan(); return; }
    ({ gint: rIntrus, gsur: rSurprise, nimg: rNombre, nlien: rLien })[mode]();
  }
  function entete() {
    return `<span class="pill">${NOMS[G.m]} · ${G.step + 1} / ${G.N}</span><div class="progress"><div style="width:${G.step / G.N * 100}%"></div></div><p class="aconsigne-t">${CONSIGNES[G.m]()}</p>`;
  }
  function renderVide() {
    $('drawing').innerHTML = '';
    $('drawingHelp').textContent = '';
    $('panel').innerHTML = `<span class="pill">${NOMS[mode]}</span><h2>Pas encore assez de mots</h2><p>${ORAL() ? 'Ce défi a besoin de mots enregistrés à Uashat, avec une image. Essaie le mode 📖 Écrit.' : 'Ce défi a besoin de plus de mots validés, avec une image.'}</p><button class="primary" onclick="setMode('explore')">🔎 Explorer</button>`;
  }
  function bilan() {
    $('drawing').innerHTML = `<div class="abilan"><b>${G.ok} / ${G.N}</b><span aria-hidden="true">${G.ok === G.N ? '🌟' : G.ok >= G.N / 2 ? '👍' : '🔎'}</span></div>`;
    $('drawingHelp').textContent = 'Défi terminé !';
    $('panel').innerHTML = `<span class="pill">Défi terminé</span><h2 class="word">${G.ok} / ${G.N}</h2><p>Bonnes réponses au premier essai.</p><p class="small">Un score ne prouve pas la maîtrise. Retourne voir les mots dans 🔎 Explorer, puis rejoue.</p><button class="primary" onclick="setMode(mode)" aria-label="Rejouer">🔁 Rejouer</button> <button onclick="setMode('explore')" aria-label="Explorer">🔎 Explorer</button>`;
  }
  function next() { G.step++; G.tries = 0; G.pick = null; G.done = false; G.msg = ''; render(); if (ORAL() && G.m === 'gint' && G.step < G.N) setTimeout(jouer, 250); }
  /* Joue les mots d'une manche, un à la fois */
  let seqId = 0;
  function seq(ids) {
    const my = ++seqId, L = ids.filter(id => (findWord(id) || {}).audio); let i = 0;
    const nx = () => { if (my !== seqId || i >= L.length) return; say(L[i++]); if (typeof player !== 'undefined' && player) player.addEventListener('ended', () => setTimeout(nx, 380), { once: true }); };
    nx();
  }
  function jouer() { const r = G && G.rounds[G.step]; if (r && r.cartes) seq(r.cartes); }

  /* Carte d'un nom (image, mot écrit en mode écrit, genre une fois corrigé) */
  function carte(id, i, cls, done) {
    const w = findWord(id);
    return `<button class="acard lcard ${cls}" onclick="Langue.tap('${id}')" aria-pressed="${G.pick === id}" aria-label="${ORAL() ? 'Image ' + (i + 1) : esc(w.innu + (frOn() ? ' — ' + w.fr : ''))}"><img src="${imgOf(w)}" alt="" loading="lazy">${w.audio ? '<i aria-hidden="true">🔊</i>' : ''}${ORAL() ? '' : `<span class="acw" lang="moe">${esc(w.innu)}${frOn() ? `<small>${esc(w.fr)}</small>` : ''}</span>`}${done ? `<span class="lg ${GENRE[w.genre].cls}">N${w.genre}</span>` : ''}</button>`;
  }
  function tap(id) {
    if (G.done) return;
    say(id);
    if (G.m === 'gint' || G.m === 'gsur') { G.pick = G.pick === id ? null : id; G.msg = ''; render(); }
  }

  /* ======================= 🔍 L'intrus du genre ======================= */
  function rIntrus() {
    const r = G.rounds[G.step];
    $('drawingHelp').textContent = ORAL() ? 'Touche une image pour entendre le mot et la choisir.' : 'Touche une carte pour la choisir. 🔊 : le mot a un son.';
    $('drawing').innerHTML = `<div class="acards n4">${r.cartes.map((id, i) => { let cls = G.pick === id ? 'on' : ''; if (G.done) cls = id === r.intrus ? 'good' : (G.pick === id ? 'bad' : ''); return carte(id, i, cls, G.done); }).join('')}</div>`;
    $('panel').innerHTML = `${entete()}<p class="abtns">${ORAL() ? '<button onclick="Langue.jouer()" aria-label="Écouter tous les mots">▶ 🔊 Tous les mots</button>' : ''}</p>${G.done ? '' : `<p><button class="primary acheck" onclick="Langue.verif()" ${G.pick ? '' : 'disabled'} aria-label="Vérifier">✓ Vérifier</button></p>`}${G.msg}${G.done ? nextBtn() : ''}`;
  }
  function verifIntrus() {
    const r = G.rounds[G.step], ok = G.pick === r.intrus, wi = findWord(r.intrus), gm = findWord(r.meme[0]).genre;
    G.tries++;
    const expl = `${ORAL() ? 'L’intrus' : motTxt(wi)} est ${gnom(wi.genre)}; les trois autres sont ${gnom(gm)}s.`;
    if (ok || G.tries >= 2) { if (ok && G.tries === 1) G.ok++; G.done = true; mark(r.intrus, ok && G.tries === 1); G.msg = fb(ok, (ok ? 'Bravo ! ' : 'L’intrus est en vert. ') + expl + (GENRE_SURPRISES.includes(r.intrus) && wi.genre === 'A' ? ' Surprise : en innu-aimun, cet objet est animé.' : '')); render(); say(r.intrus); return; }
    G.pick = null; G.msg = fb(false, 'Pas tout à fait. ' + (ORAL() ? 'Écoute encore les mots.' : 'Pense au genre de chaque nom.') + ' Essaie de nouveau.'); render();
  }

  /* ======================= ✨ Les surprises ======================= */
  function rSurprise() {
    const r = G.rounds[G.step];
    $('drawingHelp').textContent = 'Touche une image pour la choisir' + (ORAL() ? ' et entendre le mot.' : '.');
    $('drawing').innerHTML = `<div class="acards lduo">${r.cartes.map((id, i) => { let cls = G.pick === id ? 'on' : ''; if (G.done) cls = id === r.a ? 'good' : (G.pick === id ? 'bad' : ''); return carte(id, i, cls, G.done); }).join('')}</div>`;
    $('panel').innerHTML = `${entete()}<p class="small">${GENRE.A.name} : ${esc(GENRE.A.hint)}.</p>${G.done ? '' : `<p><button class="primary acheck" onclick="Langue.verif()" ${G.pick ? '' : 'disabled'} aria-label="Vérifier">✓ Vérifier</button></p>`}${G.msg}${G.done ? nextBtn() : ''}`;
  }
  function verifSurprise() {
    const r = G.rounds[G.step], ok = G.pick === r.a, wa = findWord(r.a), wi = findWord(r.i);
    G.tries++;
    if (ok || G.tries >= 2) {
      if (ok && G.tries === 1) G.ok++; G.done = true; mark(r.a, ok && G.tries === 1);
      const expl = ORAL() ? 'Surprise ! Celui-là est un nom animé, comme un être vivant. L’autre est inanimé.' : `Surprise ! ${motTxt(wa)} est un nom animé, comme un être vivant. ${motTxt(wi)} est inanimé.`;
      G.msg = fb(ok, (ok ? 'Bravo ! ' : 'L’animé est en vert. ') + expl) + '<p class="small">En français, ces choses n’ont pas de vie. En innu-aimun, le genre ne suit pas toujours la vie : il faut l’apprendre avec le mot.</p>';
      render(); say(r.a); return;
    }
    G.pick = null; G.msg = fb(false, 'Non, celui-là est inanimé. Essaie l’autre.'); render();
  }

  /* ======================= 👀 Un ou plusieurs ? ======================= */
  function rNombre() {
    const r = G.rounds[G.step], w = findWord(r.w), i = plurInfo(w), forme = r.pl ? i.pl.innu : w.innu, son = r.pl ? i.pl.audio : w.audio, im = imgOf(w);
    $('drawingHelp').textContent = 'Lis le mot, puis touche l’image qui va avec : une seule chose, ou plusieurs.';
    const opt = (pl, k) => { const on = G.pick === k; let cls = on ? 'on' : ''; if (G.done) cls = pl === r.pl ? 'good' : (on ? 'bad' : 'dim'); return `<button class="lnb ${cls}" onclick="Langue.nb('${k}')" aria-pressed="${on}" aria-label="${pl ? 'Plusieurs' : 'Un seul'}">${fan(im, pl ? 3 : 1)}<span class="pcount ${pl ? 'pl' : ''}">${pl ? '●●● Plusieurs' : '● Un'}</span></button>`; };
    $('drawing').innerHTML = `<div class="lnbw"><p class="aword big lmot" lang="moe">${G.done && r.pl ? Morpho.html(i.d.pl) : esc(forme)}</p>${frOn() && G.done ? `<p class="small">${esc(r.pl ? i.pl.fr : w.fr)}</p>` : ''}<div class="lnbs">${opt(false, 'un')}${opt(true, 'pl')}</div></div>`;
    $('panel').innerHTML = `${entete()}${son ? `<p class="abtns"><button onclick="Langue.son('${r.w}',${r.pl})" aria-label="Écouter le mot">🔊 Écouter</button></p>` : ''}${G.done ? '' : `<p><button class="primary acheck" onclick="Langue.verif()" ${G.pick ? '' : 'disabled'} aria-label="Vérifier">✓ Vérifier</button></p>`}${G.msg}${G.done ? nextBtn() : ''}`;
  }
  function verifNombre() {
    const r = G.rounds[G.step], w = findWord(r.w), i = plurInfo(w), ok = (G.pick === 'pl') === r.pl;
    G.tries++;
    if (ok || G.tries >= 2) {
      if (ok && G.tries === 1) G.ok++; G.done = true; mark(r.w, ok && G.tries === 1);
      const sfx = (i.d.pl.find(p => p.k === 'sfx') || {}).t || (i.g === 'A' ? 'at' : 'a');
      const expl = r.pl ? `Plusieurs : la marque <b>-${esc(sfx)}</b> s’ajoute au bout du mot (nom ${gnom(i.g)}).` : `Un seul : le mot n’a pas de marque. Au pluriel, on écrit <b lang="moe">${esc(i.pl.innu)}</b>.`;
      G.msg = fb(ok, (ok ? 'Bravo ! ' : 'La bonne image est en vert. ') + expl); render(); return;
    }
    G.pick = null; G.msg = fb(false, 'Regarde bien la fin du mot. Essaie de nouveau.'); render();
  }

  /* ======================= 🔁 Le pluriel dit le genre ======================= */
  function rLien() {
    const r = G.rounds[G.step], w = findWord(r.w), i = plurInfo(w), im = imgOf(w);
    $('drawingHelp').textContent = 'Le mot est au pluriel. Sa fin (-at ou -a) montre son genre.';
    const box = g => { const on = G.pick === g; let cls = on ? 'on' : ''; if (G.done) cls = g === i.g ? 'good' : (on ? 'bad' : 'dim'); return `<button class="lbox ${GENRE[g].cls} ${cls}" onclick="Langue.gen('${g}')" aria-pressed="${on}"><b>N${g}</b><span>${GENRE[g].name}</span><small>${g === 'A' ? 'au pluriel : -at' : 'au pluriel : -a'}</small></button>`; };
    $('drawing').innerHTML = `<div class="lnbw"><div class="lnb solo">${fan(im, 3)}<span class="pcount pl">●●● Plusieurs</span></div><p class="aword big lmot" lang="moe">${G.done ? Morpho.html(i.d.pl) : esc(i.pl.innu)}</p>${frOn() ? `<p class="small">${esc(i.pl.fr)}</p>` : ''}</div>`;
    $('panel').innerHTML = `${entete()}${i.pl.audio ? `<p class="abtns"><button onclick="Langue.son('${r.w}',true)" aria-label="Écouter le mot">🔊 Écouter</button></p>` : ''}<div class="lboxes">${box('A')}${box('I')}</div>${G.done ? '' : `<p><button class="primary acheck" onclick="Langue.verif()" ${G.pick ? '' : 'disabled'} aria-label="Vérifier">✓ Vérifier</button></p>`}${G.msg}${G.done ? nextBtn() : ''}`;
  }
  function verifLien() {
    const r = G.rounds[G.step], w = findWord(r.w), i = plurInfo(w), ok = G.pick === i.g;
    G.tries++;
    if (ok || G.tries >= 2) {
      if (ok && G.tries === 1) G.ok++; G.done = true; mark(r.w, ok && G.tries === 1);
      const expl = i.g === 'A' ? `Le mot finit par <b>-at</b> : le nom est animé. Un seul : <b lang="moe">${esc(w.innu)}</b>.` : `Le mot finit par <b>-a</b> : le nom est inanimé. Un seul : <b lang="moe">${esc(w.innu)}</b>.`;
      G.msg = fb(ok, (ok ? 'Bravo ! ' : 'La bonne boîte est en vert. ') + expl); render(); return;
    }
    G.pick = null; G.msg = fb(false, 'Regarde les dernières lettres : -at ou seulement -a ? Essaie de nouveau.'); render();
  }

  function verif() { ({ gint: verifIntrus, gsur: verifSurprise, nimg: verifNombre, nlien: verifLien })[G.m](); }
  function son(id, pl) { const w = findWord(id), i = Pluriel.info(w); if (pl && i.pl && i.pl.audio) play(id, false, 'pl'); else say(id); }

  /* Pour la page À propos (points à valider) */
  function points() {
    const sur = GENRE_SURPRISES.map(findWord).filter(w => w && w.genre === 'A');
    return [
      `Faire valider avec Noëlla Mckenzie ou Hubert Lessart les ${sur.length} objets animés du défi ✨ Les surprises (liste dans docs/genre-surprises.md). Un mot dont le genre change dans sa fiche sort tout seul du défi.`,
      'Défis 👀 Un ou plusieurs ? et 🔁 Le pluriel dit le genre : seuls les pluriels au statut « validé » sont tirés (grille revue avec Noëlla Mckenzie le 25 nov. 2026). Les formes irrégulières (ush → uta), les noms en ka- et les obviatifs en sont exclus.'
    ];
  }

  /* Styles propres à ces défis */
  const css = `.acards.n4:has(.lcard),.acards.lduo{grid-template-columns:repeat(2,minmax(0,1fr))}.acard.lcard{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-width:0;min-height:0;overflow:hidden}.acard.lcard img{flex:1 1 0;min-height:0;height:0;width:100%;max-width:100%;object-fit:contain}.acard.lcard .acw{flex:0 0 auto;max-width:100%;overflow-wrap:anywhere;text-align:center}.lcard .acw small{display:block;font-weight:500;font-size:13px;color:#4b5550}.lcard .lg{position:absolute;top:6px;left:8px;font-weight:700;font-size:14px;border-radius:999px;padding:2px 9px;border:2px solid}.lcard .lg.ga{background:#eaedea;color:#17541b;border-color:#17541b}.lcard .lg.gi{background:#f1e2d7;color:#7a3d1c;border-color:#a8552b}.acards.lduo{max-width:560px;margin:0 auto}
.lnbw{display:flex;flex-direction:column;align-items:center;gap:12px;background:#eaedea;border-radius:22px;padding:18px 12px}.lmot{margin:0;font-size:clamp(28px,5vw,42px);text-align:center}.lnbs{display:grid;grid-template-columns:1fr 1fr;gap:14px;width:100%;max-width:560px}
.lnb{display:flex;flex-direction:column;align-items:center;gap:8px;border:4px solid #d9d3c3;border-radius:20px;background:#fff;padding:10px;transition:transform .15s}.lnb.solo{border:0;background:none;width:min(320px,80%)}.lnb.on{border-color:var(--gold);box-shadow:0 0 0 4px #df7a4955;transform:translateY(-3px)}.lnb.good{border-color:#278347;background:#e0f4e6}.lnb.bad{border-color:#b4532a;border-style:dashed;background:#fff4ee}.lnb.dim{opacity:.55}
.lnb .pcount{font-weight:700;color:#17541b;background:#fff;border:2px solid #17541b;border-radius:999px;padding:4px 14px;font-size:16px}.lnb .pcount.pl{background:#17541b;color:#fff}
.lfan{position:relative;display:block;width:100%;aspect-ratio:4/3}.lfan img{position:absolute;top:50%;left:50%;width:56%;aspect-ratio:1;object-fit:contain;background:#fff;border-radius:16px;padding:6px;box-shadow:0 4px 12px rgba(23,84,27,.16);transform:translate(-50%,-50%)}.lfan img.seul{width:70%}.lfan .l0{transform:translate(-88%,-44%) rotate(-8deg)}.lfan .l2{transform:translate(-12%,-44%) rotate(8deg)}
.lboxes{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:12px 0}.lbox{display:flex;flex-direction:column;align-items:center;gap:2px;border:3px solid;border-radius:16px;padding:12px 8px;min-height:96px;font-size:16px}.lbox b{font-size:24px}.lbox small{font-size:13px;opacity:.85}.lbox.ga{background:#eaedea;border-color:#17541b;color:#17541b}.lbox.gi{background:#f1e2d7;border-color:#a8552b;color:#7a3d1c}.lbox.on{box-shadow:0 0 0 4px var(--gold)}.lbox.good{box-shadow:0 0 0 4px #278347}.lbox.bad{border-style:dashed}.lbox.dim{opacity:.5}
@media(prefers-reduced-motion:reduce){.lnb{transition:none}}`;
  if (typeof document !== 'undefined') { const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s); }

  return {
    render, init, tap, verif, next, jouer, son, points,
    nb: k => { if (G.done) return; G.pick = k; G.msg = ''; render(); },
    gen: g => { if (G.done) return; G.pick = g; G.msg = ''; render(); },
    themeDe, modes: LANGUE_MODES
  };
})();
