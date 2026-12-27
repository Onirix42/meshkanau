/* Meshkanau : section « Jouer avec la langue » (déc. 2026).
   Deux jeux qui réinvestissent les mots des thématiques :
   - Trouve les paires (memoire) : jeu de mémoire. Une image et son mot écrit (pmot, mode écrit)
     ou une image et son son (pson, oral et écrit). De 3 à 12 paires, d'une thématique ou de toutes.
   - Devine le mot (devine) : le mot mystère en six essais, à la manière de Wordle. Une case par son :
     tsh, sh et ss comptent pour une seule case, comme dans « Mot en morceaux » (Sons.decouper).
   Série 2 (26 déc. 2026) :
   - Mots croisés (croises) : les définitions sont des images; une case par son. Mode écrit.
   - Mots cachés (caches) : retrouver dans une grille de sons les mots des images. Mode écrit.
   - Loto des sons (loto) : jeu d'écoute; on pose un jeton sur l'image du mot entendu. Oral et écrit.
   - Vite, l'image ! (vite) : jeu de rapidité chronométré; mot entendu (vson) ou mot écrit (vmot, mode écrit).
   Le mode Classe règle la taille de ces quatre jeux (taille=).
   Le mode Classe règle le nombre de paires (paires=), la longueur du mot (long=) et les thématiques
   de mots utilisées (jmots=; sinon les thématiques de mots choisies, sinon toutes).
   Les fonctions du jeu ($, esc, ORAL, frOn, shuffle, play, findWord, mark, themeOf, sortImg, CL, sans…)
   viennent de index.html. Les mots viennent des fiches de Meshkanau : transcription de travail à valider. */

const JEUX_SCENES = { jm1: { title: 'Trouve les paires' }, jd1: { title: 'Devine le mot' }, jx1: { title: 'Mots croisés' }, jh1: { title: 'Mots cachés' }, jl1: { title: 'Loto des sons' }, jv1: { title: 'Vite, l’image !' } };
const JEUX_PAIRES = [3, 4, 6, 8, 10, 12];
const JEUX_LONGUEURS = { court: { min: 4, max: 5, label: 'Court', sous: '4 ou 5 sons' }, moyen: { min: 6, max: 7, label: 'Moyen', sous: '6 ou 7 sons' }, long: { min: 8, max: 9, label: 'Long', sous: '8 ou 9 sons' } };
const DEVINE_ESSAIS = 6;
/* Série 2 (mots croisés, mots cachés, loto des sons) : trois tailles, réglables en mode Classe (taille=).
   min : nombre de mots qu'il faut dans la thématique choisie pour offrir cette taille. */
const JEUX_TAILLES = { petit: { label: 'Petit' }, moyen: { label: 'Moyen' }, grand: { label: 'Grand' } };
const CROISES_TAILLES = { petit: { n: 4, max: 6, dim: 8, min: 8, sous: '4 mots' }, moyen: { n: 6, max: 8, dim: 10, min: 12, sous: '6 mots' }, grand: { n: 9, max: 10, dim: 12, min: 18, sous: '9 mots' } };
const CACHES_TAILLES = { petit: { N: 6, n: 4, max: 5, min: 4, dirs: [[1, 0], [0, 1]], sous: '4 mots · grille de 6 sur 6' }, moyen: { N: 8, n: 6, max: 7, min: 6, dirs: [[1, 0], [0, 1]], sous: '6 mots · 8 sur 8' }, grand: { N: 10, n: 8, max: 9, min: 8, dirs: [[1, 0], [0, 1], [1, 1]], sous: '8 mots · 10 sur 10, avec diagonales' } };
const VITE_TAILLES = { petit: { img: 4, n: 8, min: 6, sous: '4 images · 8 mots' }, moyen: { img: 6, n: 10, min: 8, sous: '6 images · 10 mots' }, grand: { img: 9, n: 12, min: 12, sous: '9 images · 12 mots' } };
const LOTO_TAILLES = { petit: { c: 3, plein: false, min: 10, sous: '9 images · une ligne' }, moyen: { c: 3, plein: true, min: 10, sous: '9 images · carte pleine' }, grand: { c: 4, plein: true, min: 17, sous: '16 images · carte pleine' } };
/* Clavier de « Devine le mot » : les 11 lettres (le s n'est jamais seul), les sons combinés et le petit ᵘ */
const DEVINE_CLAVIER = [['a', 'e', 'i', 'u', 'ᵘ'], ['h', 'k', 'm', 'n', 'p', 't'], ['sh', 'ss', 'tsh']];

const Jeux = (() => {
  const estJeu = t => JEUX_THEMES.includes(t);
  const tous = () => [...WORDS];

  /* ---------- Les mots des jeux ---------- */
  function sources() {
    if (typeof CL !== 'undefined' && CL) {
      if (CL.jmots && CL.jmots.length) return JEUX_SOURCES.filter(t => CL.jmots.includes(t));
      const ch = (CL.themes || []).filter(t => JEUX_SOURCES.includes(t));
      if (ch.length) return ch;
    }
    return JEUX_SOURCES;
  }
  const imgDe = w => w.img || w.simg || '';
  /* Mots d'une thématique (ou de toutes : 'tous') utilisables pour le jeu de mémoire */
  function motsMemoire(src, son) {
    const ids = src === 'tous' ? sources() : [src], vusI = new Set(), vusM = new Set();
    return shuffle(WORDS.filter(w => {
      const t = themeOf(w.scene);
      if (!t || !ids.includes(t.id) || !w.innu || w.lexOnly || w.phrase || w.cat === 'expr') return false;
      if (!imgDe(w) && !w.swatch) return false;
      if (son && !w.audio) return false;
      const ki = w.groupeImg || imgDe(w) || w.swatch, km = w.innu.toLowerCase().trim();
      if (vusI.has(ki) || vusM.has(km)) return false;
      vusI.add(ki); vusM.add(km); return true;
    }));
  }
  /* Découpe en sons; null si le mot ne peut pas servir de mot mystère */
  function sonsDe(innu) {
    const p = Sons.decouper(String(innu || '').trim());
    if (!p.length || p.some(x => !x.id || x.id === 'ń' || x.id === 's')) return null;
    return p.map(x => x.id);
  }
  function motsDevine(src, niv) {
    const ids = src === 'tous' ? sources() : [src], L = JEUX_LONGUEURS[niv], vus = new Set();
    return WORDS.filter(w => {
      const t = themeOf(w.scene);
      if (!t || !ids.includes(t.id) || !w.innu || w.lexOnly || w.phrase || /\s/.test(w.innu.trim())) return false;
      const s = sonsDe(w.innu);
      if (!s || (L && (s.length < L.min || s.length > L.max))) return false;
      const k = w.innu.toLowerCase();
      if (vus.has(k)) return false;
      vus.add(k); return true;
    });
  }
  /* Tous les mots écrits de Meshkanau, pour reconnaître un essai qui est un vrai mot */
  let LEX = null;
  function lexique() {
    if (LEX) return LEX;
    LEX = new Map();
    WORDS.forEach(w => { if (w.innu && !w.lexOnly && sonsDe(w.innu)) { const k = sonsDe(w.innu).join('|'); if (!LEX.has(k) || (!LEX.get(k).audio && w.audio)) LEX.set(k, w); } });
    return LEX;
  }
  const nomTheme = id => (THEMES.find(t => t.id === id) || {}).name || id;
  const options = (cur, list, fn) => list.map(o => `<option value="${o.id}" ${cur === o.id ? 'selected' : ''} ${o.n < fn ? 'disabled' : ''}>${esc(o.name)} · ${o.n} mot${o.n > 1 ? 's' : ''}</option>`).join('');
  const consigne = t => sans('consignes') ? '' : `<p class="small jconsigne">${t}</p>`;

  /* ======================= Trouve les paires ======================= */
  let M = { src: 'tous', n: 6, jeu: false };
  const pairesFixe = () => (typeof CL !== 'undefined' && CL && CL.paires && CL.paires !== 'libre') ? +CL.paires : 0;
  function nPaires() { return pairesFixe() || M.n; }

  function memoireListe(son) {
    const l = [{ id: 'tous', name: sources().length === JEUX_SOURCES.length ? 'Toutes les thématiques' : 'Toutes les thématiques choisies', n: motsMemoire('tous', son).length }];
    sources().forEach(t => l.push({ id: t, name: nomTheme(t), n: motsMemoire(t, son).length }));
    return l;
  }
  function memoireDepart() {
    const son = mode === 'pson', ws = motsMemoire(M.src, son), n = Math.min(nPaires(), ws.length);
    const pick = ws.slice(0, n), cards = [];
    pick.forEach((w, i) => { cards.push({ k: i, t: 'img', w }); cards.push({ k: i, t: son ? 'son' : 'mot', w }); });
    M = { ...M, jeu: true, cards: shuffle(cards), up: [], found: new Set(), coups: 0, ratees: 0, msg: '', lock: null, fin: false, vus: new Set() };
  }
  function carteFace(c) {
    const w = c.w;
    if (c.t === 'img') {
      const im = imgDe(w);
      return im ? `<img src="${im}" alt="" draggable="false">` : `<span class="jsw" style="background:${w.swatch}"></span>`;
    }
    if (c.t === 'son') return `<span class="jsnd" aria-hidden="true">🔊</span>`;
    const L = w.innu.length;
    return `<span class="jmot ${L > 16 ? 'xl' : L > 11 ? 'l' : ''}" lang="moe">${esc(w.innu)}</span>`;
  }
  function carteLabel(c, i) {
    const up = M.up.includes(i) || M.found.has(c.k);
    if (!up) return `Tuile ${i + 1}, cachée`;
    const quoi = c.t === 'img' ? (ORAL() ? 'une image' : 'image : ' + c.w.fr) : c.t === 'son' ? 'un son' : 'le mot ' + c.w.innu;
    return `Tuile ${i + 1}, ${quoi}${M.found.has(c.k) ? ', paire trouvée' : ''}`;
  }
  function cols(n) { return n <= 6 ? 3 : n <= 16 ? 4 : n <= 20 ? 5 : 6; }

  function rMemoire() {
    const D = $('drawing'), son = mode === 'pson';
    $('sceneTitle').textContent = son ? 'Trouve les paires · Image ↔ son' : 'Trouve les paires · Image ↔ mot';
    if (!M.jeu) { rMemoireReglages(); return; }
    const n = M.cards.length / 2, trouve = M.found.size;
    $('drawingHelp').textContent = sans('consignes') ? '' : son
      ? 'Retourne deux tuiles : une image et un son. Écoute bien le son, puis trouve l’image qui va avec. Les paires trouvées restent ouvertes : touche-les pour réentendre le mot.'
      : 'Retourne deux tuiles : une image et un mot écrit. Lis le mot, puis trouve l’image qui va avec. Les paires trouvées restent ouvertes : touche-les pour entendre le mot.';
    D.innerHTML = `<div class="jhead"><span class="pill">Paires : <b>${trouve} / ${n}</b></span><span class="pill">Essais : <b>${M.coups}</b></span><span class="jsp"></span><button type="button" class="mini" onclick="Jeux.mRejouer()">🔀 Nouvelles tuiles</button><button type="button" class="mini" onclick="Jeux.mReglages()">⚙️ Réglages</button></div>
      ${M.fin ? rMemoireBilan() : ''}
      <div class="jgrid" style="--c:${cols(M.cards.length)};--cm:${M.cards.length <= 12 ? 3 : 4}" role="group" aria-label="Tuiles du jeu de mémoire">${M.cards.map((c, i) => {
        const up = M.up.includes(i) || M.found.has(c.k), ok = M.found.has(c.k);
        return `<button type="button" class="jcard${up ? ' up' : ''}${ok ? ' ok' : ''}${c.t === 'son' ? ' snd' : c.t === 'mot' ? ' txt' : ''}" data-i="${i}" onclick="Jeux.mTap(${i})" aria-label="${esc(carteLabel(c, i))}"><span class="jin"><span class="jback" aria-hidden="true"><img src="img/logo-meshkanau.webp" alt=""></span><span class="jface">${carteFace(c)}${ok && c.t === 'img' && !ORAL() && son ? `<small class="jcap" lang="moe">${esc(c.w.innu)}</small>` : ''}</span></span></button>`;
      }).join('')}</div>
      <p class="feedback jfb" id="jfb" aria-live="polite">${M.msg || (son ? 'Touche une tuile pour la retourner.' : 'Touche une tuile pour la retourner.')}</p>`;
    $('panel').innerHTML = '';
  }
  function rMemoireReglages() {
    const D = $('drawing'), son = mode === 'pson', liste = memoireListe(son);
    if (!liste.some(o => o.id === M.src && o.n >= 3)) M.src = 'tous';
    const dispo = (liste.find(o => o.id === M.src) || { n: 0 }).n, fixe = pairesFixe();
    $('drawingHelp').textContent = '';
    const typeSeg = ORAL() ? '' : `<div class="jrow"><h3>Quel jeu ?</h3><div class="seg" role="radiogroup" aria-label="Type de paires">${modesPermis('memoire').filter(m => m === 'pmot' || m === 'pson').map(m => `<button type="button" role="radio" aria-checked="${mode === m}" onclick="setMode('${m}')">${m === 'pmot' ? '🔤 Image ↔ mot' : '🔊 Image ↔ son'}</button>`).join('')}</div>${consigne(son ? 'Une image et le son du mot, enregistré à Uashat. Se joue sans savoir lire.' : 'Une image et son mot écrit en innu-aimun.')}</div>`;
    const pairesSeg = fixe ? `<div class="jrow"><h3>Nombre de paires</h3><p><b>${fixe} paires</b> <span class="small">(réglé par ton enseignant)</span></p></div>`
      : `<div class="jrow"><h3>Combien de paires ?</h3><div class="seg" role="radiogroup" aria-label="Nombre de paires">${JEUX_PAIRES.map(n => `<button type="button" role="radio" aria-checked="${M.n === n}" ${n > dispo ? 'disabled' : ''} onclick="Jeux.mNombre(${n})">${n}</button>`).join('')}</div>${consigne('3 ou 4 paires pour les plus jeunes, 6 ou 8 au primaire, 10 ou 12 pour un vrai défi.')}</div>`;
    D.innerHTML = `<div class="jset">
      <div class="jintro"><span class="jbig" aria-hidden="true">🃏</span><div><h2>Trouve les paires</h2>${consigne(son ? 'Retourne deux tuiles à la fois : une image et un son. Si l’image et le son vont ensemble, tu as trouvé une paire !' : 'Retourne deux tuiles à la fois : une image et un mot. Si le mot nomme l’image, tu as trouvé une paire !')}</div></div>
      ${typeSeg}
      <div class="jrow"><h3>Avec quels mots ?</h3><label class="jsel"><select onchange="Jeux.mSource(this.value)" aria-label="Thématique des mots">${options(M.src, liste, 3)}</select></label></div>
      ${pairesSeg}
      <p><button type="button" class="primary jgo" onclick="Jeux.mGo()" ${dispo < 3 ? 'disabled' : ''}>▶ Commencer</button></p>
      ${dispo < 3 ? '<p class="soonmsg">Pas encore assez de mots avec une image' + (son ? ' et un son' : '') + ' dans cette thématique.</p>' : ''}
    </div>`;
    $('panel').innerHTML = '';
  }
  function rMemoireBilan() {
    const n = M.cards.length / 2, parfait = M.coups === n, fr = frOn(), son = mode === 'pson';
    const ws = [...new Map(M.cards.map(c => [c.k, c.w])).values()];
    return `<div class="jbilan"><h2>Bravo ! Les ${n} paires sont trouvées.</h2><p>${parfait ? 'Sans une seule erreur : quelle mémoire !' : `En ${M.coups} essais. Le meilleur score possible : ${n} essais.`}</p>
      <div class="jrecap">${ws.map(w => `<div class="jrw">${imgDe(w) ? `<img src="${imgDe(w)}" alt="">` : `<span class="jsw" style="background:${w.swatch}"></span>`}${ORAL() ? '' : `<b lang="moe">${esc(w.innu)}</b>`}${fr ? `<small>${esc(w.fr)}</small>` : ''}${w.audio ? `<button type="button" class="mini" onclick="play('${w.id}')" aria-label="Écouter ${ORAL() ? 'ce mot' : esc(w.innu)}">🔊</button>` : ''}</div>`).join('')}</div>
      <p class="jacts"><button type="button" class="primary" onclick="Jeux.mRejouer()">🔀 Rejouer avec d’autres mots</button>${!pairesFixe() && M.n < 12 ? `<button type="button" onclick="Jeux.mPlus()">➕ Plus de paires</button>` : ''}<button type="button" onclick="Jeux.mReglages()">⚙️ Réglages</button></p>
      ${son || ORAL() ? '' : '<p class="small">Pour t’exercer à l’oreille, essaie aussi 🔊 Image ↔ son.</p>'}</div>`;
  }
  /* Met à jour les tuiles sans tout redessiner, pour garder l'animation */
  function mMaj() {
    document.querySelectorAll('.jcard[data-i]').forEach(b => {
      const i = +b.dataset.i, c = M.cards[i], up = M.up.includes(i) || M.found.has(c.k);
      b.classList.toggle('up', up); b.classList.toggle('ok', M.found.has(c.k)); b.setAttribute('aria-label', carteLabel(c, i));
    });
    const h = document.querySelector('.jhead'); if (h) h.querySelectorAll('.pill b').forEach((x, j) => x.textContent = j ? M.coups : M.found.size + ' / ' + M.cards.length / 2);
    const f = $('jfb'); if (f) f.innerHTML = M.msg;
  }
  function mTap(i) {
    if (!M.jeu || M.fin) return;
    const c = M.cards[i];
    if (M.found.has(c.k)) { if (c.w.audio) play(c.w.id); return; }
    if (M.up.includes(i)) { if (c.t === 'son') play(c.w.id); return; }
    if (M.up.length === 2) { clearTimeout(M.lock); M.up = []; }
    M.up.push(i);
    if (c.t === 'son') play(c.w.id);
    M.msg = M.up.length === 1 ? (c.t === 'son' ? 'Écoute… Trouve maintenant l’image qui va avec.' : c.t === 'img' ? (mode === 'pson' ? 'Trouve maintenant le son qui va avec cette image.' : 'Trouve maintenant le mot qui va avec cette image.') : 'Trouve maintenant l’image qui va avec ce mot.') : M.msg;
    if (M.up.length === 2) {
      M.coups++;
      const [a, b] = M.up.map(x => M.cards[x]);
      if (a.k === b.k) {
        M.found.add(a.k); M.up = []; mark(a.w.id, !M.vus.has(a.k));
        if (a.w.audio && !(c.t === 'son')) setTimeout(() => play(a.w.id), 150);
        const fr = frOn();
        M.msg = `<strong>Une paire !</strong> ${ORAL() ? 'Répète le mot à voix haute.' : `<b lang="moe">${esc(a.w.innu)}</b>${fr ? ' : ' + esc(a.w.fr.toLowerCase()) : ''}. Dis-le à voix haute.`}`;
        if (M.found.size === M.cards.length / 2) { M.fin = true; setTimeout(() => { render(); const p = document.querySelector('.jbilan .primary'); if (p) p.focus(); }, 900); }
      } else {
        M.ratees++; M.up.forEach(x => M.vus.add(M.cards[x].k));
        M.msg = 'Pas une paire. Retiens bien où sont ces tuiles !';
        const ups = [...M.up];
        M.lock = setTimeout(() => { if (M.up.length === 2 && M.up.every(x => ups.includes(x))) { M.up = []; M.msg = 'Touche une tuile pour la retourner.'; mMaj(); } }, mode === 'pson' ? 1900 : 1500);
      }
    }
    mMaj();
  }

  /* ======================= Devine le mot ======================= */
  let W = { src: 'tous', niv: 'court', jeu: false, joues: 0, gagnes: 0, serie: 0, deja: new Set() };
  const longFixe = () => (typeof CL !== 'undefined' && CL && CL.longueur && CL.longueur !== 'libre') ? CL.longueur : '';
  const niveau = () => longFixe() || W.niv;

  function devineListe(niv) {
    const l = [{ id: 'tous', name: sources().length === JEUX_SOURCES.length ? 'Toutes les thématiques' : 'Toutes les thématiques choisies', n: motsDevine('tous', niv).length }];
    sources().forEach(t => l.push({ id: t, name: nomTheme(t), n: motsDevine(t, niv).length }));
    return l;
  }
  function devineDepart() {
    let ws = motsDevine(W.src, niveau());
    if (!ws.length) return false;
    let neufs = ws.filter(w => !W.deja.has(w.id));
    if (!neufs.length) { W.deja.clear(); neufs = ws; }
    /* On préfère les mots qui ont une image (pour l'indice) et un son */
    const sc = w => (imgDe(w) ? 2 : 0) + (w.audio ? 1 : 0), best = Math.max(...neufs.map(sc));
    const cible = shuffle(neufs.filter(w => sc(w) === best))[0];
    W.deja.add(cible.id);
    W = { ...W, jeu: true, cible, sons: sonsDe(cible.innu), essais: [], cur: [], fin: false, gagne: false, msg: '', indImg: false, indSon: false, anim: -1 };
    return true;
  }
  /* Couleurs d'un essai : ok (bien placé), ail (dans le mot, ailleurs), non (pas dans le mot) */
  function evaluer(g, s) {
    const r = g.map(() => 'non'), reste = {};
    s.forEach((x, i) => { if (g[i] === x) r[i] = 'ok'; else reste[x] = (reste[x] || 0) + 1; });
    g.forEach((x, i) => { if (r[i] !== 'ok' && reste[x]) { r[i] = 'ail'; reste[x]--; } });
    return r;
  }
  function etatsClavier() {
    const e = {}, rang = { non: 1, ail: 2, ok: 3 };
    W.essais.forEach(es => es.g.forEach((x, i) => { const v = es.r[i]; if (!e[x] || rang[v] > rang[e[x]]) e[x] = v; }));
    return e;
  }
  const AFF = id => id;
  const ETAT_TXT = { ok: 'bien placé', ail: 'dans le mot, mais ailleurs', non: 'pas dans le mot' };

  function rDevine() {
    $('sceneTitle').textContent = 'Devine le mot';
    if (ORAL()) { rDevineOral(); return; }
    if (!W.jeu) { rDevineReglages(); return; }
    const D = $('drawing'), N = W.sons.length, fr = frOn(), e = etatsClavier(), w = W.cible;
    $('drawingHelp').textContent = sans('consignes') ? '' : `Écris un mot de ${N} sons, puis touche ✓ Valider. Vert : le son est à la bonne place. Orange : le son est dans le mot, mais ailleurs. Gris : le son n’est pas dans le mot. tsh, sh et ss comptent pour un seul son, et le petit ᵘ aussi a sa case. Au clavier, w donne ᵘ.`;
    const rows = [];
    for (let r = 0; r < DEVINE_ESSAIS; r++) {
      const es = W.essais[r], cur = !es && r === W.essais.length && !W.fin;
      const cells = [];
      for (let i = 0; i < N; i++) {
        const g = es ? es.g[i] : cur ? W.cur[i] : '', st = es ? es.r[i] : '';
        cells.push(`<span class="jdt ${st}${g ? ' plein' : ''}${es && r === W.anim ? ' rev' : ''}" style="--d:${i * 0.12}s" ${es ? `aria-label="${esc(g + ' : ' + ETAT_TXT[st])}"` : ''}>${g ? esc(AFF(g)) : ''}</span>`);
      }
      rows.push(`<div class="jdrow${cur ? ' cur' : ''}${cur && W.secoue ? ' shake' : ''}" style="--n:${N}" role="${es ? 'group' : 'presentation'}" ${es ? `aria-label="Essai ${r + 1} : ${esc(es.g.join(' '))}"` : ''}>${cells.join('')}</div>${es && es.mot ? `<p class="jdvrai">${es.mot.audio ? `<button type="button" class="mini" onclick="play('${es.mot.id}')" aria-label="Écouter ${esc(es.mot.innu)}">🔊</button>` : ''} Tu as écrit un mot de Meshkanau : <b lang="moe">${esc(es.mot.innu)}</b>${fr ? ' (' + esc(es.mot.fr.toLowerCase()) + ')' : ''}</p>` : ''}`);
    }
    W.secoue = false;
    const key = k => `<button type="button" class="jkey ${e[k] || ''}${k.length > 1 && k !== 'ᵘ' ? ' combi' : ''}" onclick="Jeux.dKey('${k}')" aria-label="${k === 'ᵘ' ? 'petit u' : k}${e[k] ? ', ' + ETAT_TXT[e[k]] : ''}" ${W.fin ? 'disabled' : ''}>${esc(k)}</button>`;
    const clavier = `<div class="jkb" role="group" aria-label="Clavier innu">${DEVINE_CLAVIER.map((row, j) => `<div class="jkr">${row.map(key).join('')}${j === 2 ? `<button type="button" class="jkey act" onclick="Jeux.dDel()" aria-label="Effacer le dernier son" ${W.fin ? 'disabled' : ''}>⌫</button><button type="button" class="jkey act ok2" onclick="Jeux.dValider()" ${W.fin ? 'disabled' : ''}>✓ Valider</button>` : ''}</div>`).join('')}</div>`;
    const indices = W.fin ? '' : `<div class="jind"><span class="small"><b>Un indice ?</b></span>${imgDe(w) ? `<button type="button" class="mini" onclick="Jeux.dIndice('img')" ${W.indImg ? 'disabled' : ''}>🖼️ Voir l’image</button>` : ''}${w.audio ? `<button type="button" class="mini" onclick="Jeux.dIndice('son')">🔊 Écouter le mot</button>` : ''}</div>${W.indImg ? `<div class="jdimg"><img src="${imgDe(w)}" alt="${esc(fr ? w.fr : 'L’image du mot mystère')}">${fr ? `<small>${esc(w.fr)}</small>` : ''}</div>` : ''}`;
    D.innerHTML = `<div class="jhead"><span class="pill">Mot mystère : <b>${N} sons</b></span><span class="pill">Essai <b>${Math.min(W.essais.length + 1, DEVINE_ESSAIS)} / ${DEVINE_ESSAIS}</b></span>${W.joues ? `<span class="pill">Trouvés : <b>${W.gagnes} / ${W.joues}</b></span>` : ''}<span class="jsp"></span><button type="button" class="mini" onclick="Jeux.dNouveau()">🔀 Autre mot</button><button type="button" class="mini" onclick="Jeux.dReglages()">⚙️ Réglages</button></div>
      <div class="jdlay"><div class="jdboard" aria-label="Grille des essais">${rows.join('')}</div><div class="jdside">${W.fin ? rDevineFin() : indices + `<p class="feedback jfb" id="jfb" aria-live="polite">${W.msg || `Écris un mot de <b>${N} sons</b>.`}</p>` + clavier}</div></div>`;
    $('panel').innerHTML = '';
    W.anim = -1;
  }
  function rDevineFin() {
    const w = W.cible, fr = frOn(), n = W.essais.length, t = themeOf(w.scene), voir = t && classeThemes().includes(t.id) && !estJeu(t.id);
    return `<div class="jbilan">${W.gagne ? `<h2>Bravo ! Trouvé en ${n} essai${n > 1 ? 's' : ''}.</h2>` : '<h2>Le mot mystère était…</h2>'}
      ${imgDe(w) ? `<img class="jdbig" src="${imgDe(w)}" alt="">` : ''}<p class="word" lang="moe">${esc(w.innu)}</p>${fr ? `<p class="translation">${esc(w.fr)}</p>` : ''}
      ${w.audio ? `<p class="audio"><button type="button" onclick="play('${w.id}')">🔊 Écouter (Uashat)</button> <button type="button" onclick="play('${w.id}',true)" aria-label="Écouter lentement">🐢</button></p>` : '<p class="small">🔇 Son à venir.</p>'}
      <p class="small">Ses ${W.sons.length} sons : ${W.sons.map(x => `<b class="jsonb">${esc(x)}</b>`).join(' ')}${W.indImg || W.indSon ? ` · indice${W.indImg && W.indSon ? 's' : ''} : ${[W.indImg ? 'image' : '', W.indSon ? 'son' : ''].filter(Boolean).join(' et ')}` : ''}</p>
      <p class="jacts"><button type="button" class="primary" onclick="Jeux.dNouveau()">▶ Un autre mot</button>${voir ? `<button type="button" onclick="Jeux.dFiche()">🔎 Voir dans ${esc(t.name.toLowerCase())}</button>` : ''}<button type="button" onclick="Jeux.dReglages()">⚙️ Réglages</button></p></div>`;
  }
  function rDevineReglages() {
    const D = $('drawing'), fixe = longFixe();
    const niv = niveau(), liste = devineListe(niv);
    if (!liste.some(o => o.id === W.src && o.n >= 1)) W.src = 'tous';
    const dispo = (liste.find(o => o.id === W.src) || { n: 0 }).n;
    $('drawingHelp').textContent = '';
    const nivSeg = fixe ? `<div class="jrow"><h3>Longueur du mot</h3><p><b>${JEUX_LONGUEURS[fixe].label} : ${JEUX_LONGUEURS[fixe].sous}</b> <span class="small">(réglé par ton enseignant)</span></p></div>`
      : `<div class="jrow"><h3>Quelle longueur ?</h3><div class="seg" role="radiogroup" aria-label="Longueur du mot">${Object.entries(JEUX_LONGUEURS).map(([k, L]) => { const n = motsDevine(W.src, k).length; return `<button type="button" role="radio" aria-checked="${W.niv === k}" ${n ? '' : 'disabled'} onclick="Jeux.dNiveau('${k}')">${L.label}<small> · ${L.sous}</small></button>`; }).join('')}</div>${consigne('Court pour commencer. Long pour les plus grands : les mots composés de la forêt et des petits fruits !')}</div>`;
    D.innerHTML = `<div class="jset">
      <div class="jintro"><span class="jbig" aria-hidden="true">🟩</span><div><h2>Devine le mot</h2>${consigne('Trouve le mot mystère en six essais. Après chaque essai, les couleurs t’aident : <b class="jex ok">vert</b> le son est à la bonne place, <b class="jex ail">orange</b> il est dans le mot mais ailleurs, <b class="jex non">gris</b> il n’y est pas. tsh, sh et ss comptent pour un seul son.')}</div></div>
      <div class="jrow"><h3>Avec quels mots ?</h3><label class="jsel"><select onchange="Jeux.dSource(this.value)" aria-label="Thématique des mots">${options(W.src, liste, 1)}</select></label></div>
      ${nivSeg}
      <p><button type="button" class="primary jgo" onclick="Jeux.dGo()" ${dispo ? '' : 'disabled'}>▶ Commencer</button></p>
      ${dispo ? '' : '<p class="soonmsg">Pas de mot de cette longueur dans cette thématique. Choisis une autre longueur ou toutes les thématiques.</p>'}
    </div>`;
    $('panel').innerHTML = '';
  }
  function rDevineOral() {
    const fixe = typeof CL !== 'undefined' && CL && CL.mode === 'oral';
    $('drawingHelp').textContent = '';
    $('drawing').innerHTML = `<div class="jset"><div class="jintro"><span class="jbig" aria-hidden="true">📖</span><div><h2>Devine le mot se joue à l’écrit</h2><p>Dans ce jeu, on écrit des mots en innu-aimun, son par son.</p></div></div>${fixe ? '<p class="soonmsg">Ton enseignant a choisi le mode oral : essaie plutôt 🃏 Trouve les paires, avec les sons.</p>' : `<p><button type="button" class="primary jgo" onclick="setMots(true)">📖 Passer en mode écrit</button></p>`}${classeThemes().includes('memoire') ? `<p><button type="button" onclick="startTheme('memoire','pson')">🃏 Trouve les paires (Image ↔ son)</button></p>` : ''}</div>`;
    $('panel').innerHTML = '';
  }
  function dKey(k) {
    if (!W.jeu || W.fin) return;
    const N = W.sons.length, raw = W.cur.join('') + k, p = Sons.decouper(raw).map(x => x.id || x.g);
    if (p.length > N) { W.msg = `Le mot mystère a ${N} sons. Efface (⌫) ou valide.`; rDevine(); return; }
    W.cur = p; W.msg = ''; rDevine();
  }
  function dDel() { if (!W.jeu || W.fin) return; W.cur.pop(); W.msg = ''; rDevine(); }
  function dValider() {
    if (!W.jeu || W.fin) return;
    const N = W.sons.length, g = W.cur;
    if (g.length < N) { W.msg = `Il manque ${N - g.length} son${N - g.length > 1 ? 's' : ''} : le mot mystère en a ${N}.`; W.secoue = true; rDevine(); return; }
    if (g.includes('s')) { W.msg = 'Le s ne s’écrit jamais seul en innu-aimun : c’est <b>sh</b>, <b>ss</b> ou <b>tsh</b>.'; W.secoue = true; rDevine(); return; }
    const r = evaluer(g, W.sons), mot = lexique().get(g.join('|'));
    W.essais.push({ g: [...g], r, mot: mot && mot.id !== W.cible.id ? mot : null }); W.anim = W.essais.length - 1; W.cur = [];
    if (r.every(x => x === 'ok')) { W.fin = true; W.gagne = true; W.joues++; W.gagnes++; W.serie++; mark(W.cible.id, !W.indImg && !W.indSon); if (W.cible.audio) setTimeout(() => play(W.cible.id), 700); }
    else if (W.essais.length >= DEVINE_ESSAIS) { W.fin = true; W.joues++; W.serie = 0; mark(W.cible.id, false); if (W.cible.audio) setTimeout(() => play(W.cible.id), 700); }
    else { const b = r.filter(x => x === 'ok').length, a = r.filter(x => x === 'ail').length; W.msg = b || a ? `${b ? `<b>${b}</b> son${b > 1 ? 's' : ''} bien placé${b > 1 ? 's' : ''}` : ''}${b && a ? ' et ' : ''}${a ? `<b>${a}</b> son${a > 1 ? 's' : ''} ailleurs dans le mot` : ''}. Encore ${DEVINE_ESSAIS - W.essais.length} essai${DEVINE_ESSAIS - W.essais.length > 1 ? 's' : ''}.` : `Aucun de ces sons n’est dans le mot. Encore ${DEVINE_ESSAIS - W.essais.length} essais.`; }
    rDevine();
    if (W.fin) { const p = document.querySelector('.jbilan .primary'); if (p) p.focus(); }
  }
  function dIndice(k) {
    if (k === 'img') W.indImg = true;
    if (k === 'son') { W.indSon = true; play(W.cible.id); }
    rDevine();
  }
  /* Clavier physique : lettres innues, w → ᵘ, Retour arrière, Entrée */
  document.addEventListener('keydown', e => {
    if (typeof theme !== 'undefined' && theme === 'croises' && X.jeu && !X.fin && !ORAL()) {
      if (document.body.classList.contains('home') || document.body.classList.contains('about') || e.metaKey || e.ctrlKey || e.altKey || document.querySelector('dialog[open]')) return;
      const t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'SELECT' || t.tagName === 'TEXTAREA')) return;
      if (e.key === 'Backspace') { e.preventDefault(); xDel(); return; }
      const k = Sons.normaliser(e.key);
      if (k.length === 1 && 'aeiuhkmnpstᵘ'.includes(k)) { e.preventDefault(); xKey(k, true); }
      return;
    }
    if (typeof theme === 'undefined' || theme !== 'devine' || mode !== 'devine' || !W.jeu || W.fin || ORAL()) return;
    if (document.body.classList.contains('home') || document.body.classList.contains('about')) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const t = e.target; if (t && (t.tagName === 'INPUT' || t.tagName === 'SELECT' || t.tagName === 'TEXTAREA')) return;
    if (document.querySelector('dialog[open]')) return;
    if (e.key === 'Enter') { if (t && t.tagName === 'BUTTON') return; e.preventDefault(); dValider(); return; }
    if (e.key === 'Backspace') { e.preventDefault(); dDel(); return; }
    const k = Sons.normaliser(e.key);
    if (k.length === 1 && 'aeiuhkmnpstᵘ'.includes(k)) { e.preventDefault(); dKey(k); }
  });

  /* ======================= Série 2 : mots croisés, mots cachés, loto des sons ======================= */
  /* Taille du jeu : réglée par l'enseignant (taille=) ou choisie par l'élève */
  const tailleFixe = () => (typeof CL !== 'undefined' && CL && CL.taille && CL.taille !== 'libre') ? CL.taille : '';
  const oralFixe = () => typeof CL !== 'undefined' && CL && CL.mode === 'oral';
  const listeDe = (fn, min) => { const l = [{ id: 'tous', name: sources().length === JEUX_SOURCES.length ? 'Toutes les thématiques' : 'Toutes les thématiques choisies', n: fn('tous').length }]; sources().forEach(t => l.push({ id: t, name: nomTheme(t), n: fn(t).length })); return l; };
  const recap = (ws, fr) => `<div class="jrecap">${ws.map(w => `<div class="jrw">${imgDe(w) ? `<img src="${imgDe(w)}" alt="">` : `<span class="jsw" style="background:${w.swatch}"></span>`}${ORAL() ? '' : `<b lang="moe">${esc(w.innu)}</b>`}${fr ? `<small>${esc(w.fr)}</small>` : ''}${w.audio ? `<button type="button" class="mini" onclick="play('${w.id}')" aria-label="Écouter ${ORAL() ? 'ce mot' : esc(w.innu)}">🔊</button>` : ''}</div>`).join('')}</div>`;
  /* Écran de réglages commun : thématique des mots, taille, bouton Commencer */
  function ecranReglages(o) {
    const fixe = tailleFixe(), dispo = (o.liste.find(x => x.id === o.src) || { n: 0 }).n;
    $('drawingHelp').textContent = '';
    const seg = fixe ? `<div class="jrow"><h3>Taille du jeu</h3><p><b>${JEUX_TAILLES[fixe].label} : ${o.tailles[fixe].sous}</b> <span class="small">(réglé par ton enseignant)</span></p></div>`
      : `<div class="jrow"><h3>Quelle taille ?</h3><div class="seg" role="radiogroup" aria-label="Taille du jeu">${Object.keys(JEUX_TAILLES).map(k => `<button type="button" role="radio" aria-checked="${o.taille === k}" ${o.compte(k) >= o.tailles[k].min ? '' : 'disabled'} onclick="Jeux.${o.p}Taille('${k}')">${JEUX_TAILLES[k].label}<small> · ${o.tailles[k].sous}</small></button>`).join('')}</div>${consigne(o.aideTaille)}</div>`;
    const ok = dispo >= o.tailles[o.taille].min;
    $('drawing').innerHTML = `<div class="jset">
      <div class="jintro"><span class="jbig" aria-hidden="true">${o.ico}</span><div><h2>${o.titre}</h2>${consigne(o.intro)}</div></div>
      <div class="jrow"><h3>Avec quels mots ?</h3><label class="jsel"><select onchange="Jeux.${o.p}Source(this.value)" aria-label="Thématique des mots">${options(o.src, o.liste, o.tailles.petit.min)}</select></label></div>
      ${o.avant || ''}
      ${seg}
      <p><button type="button" class="primary jgo" onclick="Jeux.${o.p}Go()" ${ok ? '' : 'disabled'}>▶ Commencer</button></p>
      ${ok ? '' : '<p class="soonmsg">Pas assez de mots pour cette taille dans cette thématique. Choisis une taille plus petite ou toutes les thématiques.</p>'}
    </div>`;
    $('panel').innerHTML = '';
  }
  /* Jeu d'écriture ouvert en mode oral */
  function ecritSeulement(nom, quoi) {
    $('drawingHelp').textContent = '';
    $('drawing').innerHTML = `<div class="jset"><div class="jintro"><span class="jbig" aria-hidden="true">📖</span><div><h2>${nom} se joue à l’écrit</h2><p>${quoi}</p></div></div>${oralFixe() ? '<p class="soonmsg">Ton enseignant a choisi le mode oral : essaie plutôt 🎲 Loto des sons, ⚡ Vite, l’image ! ou 🃏 Trouve les paires.</p>' : `<p><button type="button" class="primary jgo" onclick="setMots(true)">📖 Passer en mode écrit</button></p>`}${classeThemes().includes('loto') ? `<p><button type="button" onclick="startTheme('loto')">🎲 Loto des sons (à l’oreille)</button></p>` : ''}</div>`;
    $('panel').innerHTML = '';
  }
  const clavier = (fn, extra) => `<div class="jkb" role="group" aria-label="Clavier innu">${DEVINE_CLAVIER.map((row, j) => `<div class="jkr">${row.map(k => `<button type="button" class="jkey${k.length > 1 && k !== 'ᵘ' ? ' combi' : ''}" onclick="Jeux.${fn}('${k}')" aria-label="${k === 'ᵘ' ? 'petit u' : k}">${esc(k)}</button>`).join('')}${j === 2 ? extra : ''}</div>`).join('')}</div>`;

  /* ----------------------- Mots croisés en images ----------------------- */
  /* Les définitions sont des images. Une case par son (tsh, sh, ss et ᵘ ont leur case). */
  let X = { src: 'tous', taille: 'petit', jeu: false };
  function motsCroises(src, k) {
    const T = CROISES_TAILLES[k] || CROISES_TAILLES.grand, vus = new Set();
    return motsDevine(src, '').filter(w => {
      const n = sonsDe(w.innu).length, ki = w.groupeImg || imgDe(w);
      if (!imgDe(w) || n < 3 || n > T.max || vus.has(ki)) return false;
      vus.add(ki); return true;
    });
  }
  /* Grille : on pose un premier mot, puis chaque mot doit croiser un mot déjà posé sur un son commun,
     sans toucher les autres. On garde la meilleure de plusieurs grilles (plus de mots, plus compacte). */
  function croisesGrille(ws, T) {
    const cand = ws.map(w => ({ w, s: sonsDe(w.innu) }));
    let best = null;
    for (let a = 0; a < 70; a++) {
      const pool = shuffle(cand).slice(0, 40), g = new Map(), pl = [];
      let x0 = 0, x1 = 0, y0 = 0, y1 = 0;
      const key = (x, y) => x + ',' + y;
      const put = (c, x, y, h) => {
        c.s.forEach((son, i) => { const k = key(h ? x + i : x, h ? y : y + i), e = g.get(k) || { son, h: false, v: false }; if (h) e.h = true; else e.v = true; g.set(k, e); });
        if (pl.length) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, h ? x + c.s.length - 1 : x); y1 = Math.max(y1, h ? y : y + c.s.length - 1); }
        else { x0 = x; y0 = y; x1 = h ? x + c.s.length - 1 : x; y1 = h ? y : y + c.s.length - 1; }
        pl.push({ w: c.w, s: c.s, x, y, h });
      };
      const peut = (s, x, y, h) => {
        const n = s.length, ex = h ? x + n - 1 : x, ey = h ? y : y + n - 1;
        if (Math.max(x1, ex) - Math.min(x0, x) + 1 > T.dim || Math.max(y1, ey) - Math.min(y0, y) + 1 > T.dim) return false;
        if (g.has(h ? key(x - 1, y) : key(x, y - 1)) || g.has(h ? key(ex + 1, y) : key(x, ey + 1))) return false;
        let cr = 0;
        for (let i = 0; i < n; i++) {
          const cx = h ? x + i : x, cy = h ? y : y + i, e = g.get(key(cx, cy));
          if (e) { if (e.son !== s[i] || (h ? e.h : e.v)) return false; cr++; }
          else if (g.has(h ? key(cx, cy - 1) : key(cx - 1, cy)) || g.has(h ? key(cx, cy + 1) : key(cx + 1, cy))) return false;
        }
        return cr > 0 && cr < n;
      };
      put(pool.find(c => c.s.length >= 4) || pool[0], 0, 0, Math.random() < .5);
      let avance = true;
      while (pl.length < T.n && avance) {
        avance = false;
        for (const c of pool) {
          if (pl.length >= T.n) break;
          if (pl.some(p => p.w === c.w)) continue;
          const o = [];
          g.forEach((e, k) => {
            if (e.h && e.v) return;
            const [cx, cy] = k.split(',').map(Number), h = !e.h;
            c.s.forEach((son, i) => { if (son !== e.son) return; const x = h ? cx - i : cx, y = h ? cy : cy - i; if (peut(c.s, x, y, h)) o.push({ x, y, h }); });
          });
          if (!o.length) continue;
          const p = o[Math.floor(Math.random() * o.length)];
          put(c, p.x, p.y, p.h); avance = true;
        }
      }
      const Wd = x1 - x0 + 1, Hd = y1 - y0 + 1, score = pl.length * 1000 - Math.max(Wd, Hd) * 10 - (Wd + Hd);
      if (!best || score > best.score) best = { score, Wd, Hd, mots: pl.map(p => ({ ...p, x: p.x - x0, y: p.y - y0 })) };
      if (best.mots.length >= T.n && a > 12) break;
    }
    if (!best || best.mots.length < 2) return null;
    /* Sur un écran étroit, la grille est plus haute que large */
    if (best.Wd > best.Hd && window.innerWidth < 640) best = { ...best, Wd: best.Hd, Hd: best.Wd, mots: best.mots.map(m => ({ ...m, x: m.y, y: m.x, h: !m.h })) };
    /* Numéros : de gauche à droite, de haut en bas; un départ commun partage son numéro */
    const nums = new Map();
    [...best.mots].sort((a, b) => a.y - b.y || a.x - b.x).forEach(m => { const k = m.x + ',' + m.y; if (!nums.has(k)) nums.set(k, nums.size + 1); });
    best.mots.forEach(m => { m.num = nums.get(m.x + ',' + m.y); m.ok = false; m.aide = false; m.keys = m.s.map((_, i) => (m.h ? m.x + i : m.x) + ',' + (m.h ? m.y : m.y + i)); });
    best.mots.sort((a, b) => (b.h - a.h) || a.num - b.num);
    return best;
  }
  function croisesDepart() {
    const k = tailleFixe() || X.taille, T = CROISES_TAILLES[k], ws = motsCroises(X.src, k);
    const G = ws.length >= T.min ? croisesGrille(ws, T) : null;
    if (!G) return false;
    const sol = {}; G.mots.forEach(m => m.keys.forEach((kk, i) => { sol[kk] = m.s[i]; }));
    X = { ...X, jeu: true, mots: G.mots, Wd: G.Wd, Hd: G.Hd, sol, val: {}, lock: new Set(), err: new Set(), sel: 0, pos: 0, msg: '', fin: false };
    return true;
  }
  const xPlein = m => m.keys.every(k => X.val[k]);
  const xJuste = m => m.keys.every(k => X.val[k] === X.sol[k]);
  function xPremier(m) { const i = m.keys.findIndex(k => !X.lock.has(k) && !X.val[k]); return i >= 0 ? i : Math.max(0, m.keys.findIndex(k => !X.lock.has(k))); }
  /* Après une case remplie : les mots complets et justes sont verrouillés (aussi ceux qu'un croisement vient de finir) */
  function xBilanCase() {
    const cur = X.mots[X.sel];
    let trouve = null;
    X.mots.forEach(m => {
      if (m.ok || !xPlein(m) || !xJuste(m)) return;
      m.ok = true; m.keys.forEach(k => { X.lock.add(k); X.err.delete(k); }); mark(m.w.id, !m.aide); trouve = trouve && m !== cur ? trouve : m;
    });
    if (trouve) {
      const fr = frOn();
      X.msg = `<strong>Bravo !</strong> <b lang="moe">${esc(trouve.w.innu)}</b>${fr ? ' : ' + esc(trouve.w.fr.toLowerCase()) : ''}. Dis-le à voix haute.`;
      if (trouve.w.audio) setTimeout(() => play(trouve.w.id), 150);
      if (X.mots.every(m => m.ok)) { X.fin = true; return; }
      if (cur.ok) { const n = X.mots.findIndex(m => !m.ok); X.sel = n; X.pos = xPremier(X.mots[n]); }
    } else if (!cur.ok && xPlein(cur)) X.msg = `Pas tout à fait. ${cur.w.audio ? 'Écoute le mot (🔊), ou touche' : 'Touche'} <b>✓ Vérifier</b> pour voir les sons à revoir.`;
    else X.msg = '';
  }
  function xTap(x, y) {
    if (!X.jeu || X.fin) return;
    const k = x + ',' + y, ms = X.mots.map((m, i) => i).filter(i => X.mots[i].keys.includes(k));
    if (!ms.length) return;
    const curHas = ms.includes(X.sel), same = curHas && X.mots[X.sel].keys[X.pos] === k;
    if (!curHas || (same && ms.length > 1)) X.sel = (curHas ? ms.find(i => i !== X.sel) : (ms.find(i => !X.mots[i].ok) ?? ms[0]));
    X.pos = X.mots[X.sel].keys.indexOf(k); X.msg = ''; rCroises();
  }
  function xMot(i) { if (!X.jeu || X.fin) return; X.sel = i; X.pos = xPremier(X.mots[i]); X.msg = ''; rCroises(); }
  function xKey(k, phys) {
    if (!X.jeu || X.fin) return;
    const m = X.mots[X.sel]; if (m.ok) return;
    const K = m.keys, un = t => { const d = Sons.decouper(t); return d.length === 1 && d[0].id && d[0].id !== 's' ? d[0].id : ''; };
    if (phys) {
      /* Au clavier physique, t puis s puis h deviennent tsh dans une seule case */
      const p = X.val[K[X.pos]] ? X.pos : X.pos - 1;
      if (p >= 0 && !X.lock.has(K[p]) && X.val[K[p]]) {
        const m2 = un(X.val[K[p]] + k);
        if (m2) { X.val[K[p]] = m2; X.err.delete(K[p]); if (X.pos !== p && X.val[K[X.pos]]) X.pos = p; xBilanCase(); rCroises(); return; }
        if (p >= 1 && !X.lock.has(K[p - 1]) && X.val[K[p - 1]]) {
          const m3 = un(X.val[K[p - 1]] + X.val[K[p]] + k);
          if (m3) { X.val[K[p - 1]] = m3; delete X.val[K[p]]; X.err.delete(K[p - 1]); X.err.delete(K[p]); X.pos = p; xBilanCase(); rCroises(); return; }
        }
      }
    }
    if (X.lock.has(K[X.pos])) { const n = K.findIndex((kk, i) => i > X.pos && !X.lock.has(kk)); if (n < 0) return; X.pos = n; }
    X.val[K[X.pos]] = k; X.err.delete(K[X.pos]);
    const n = K.findIndex((kk, i) => i > X.pos && !X.lock.has(kk));
    if (n >= 0) X.pos = n;
    xBilanCase(); rCroises();
  }
  function xDel() {
    if (!X.jeu || X.fin) return;
    const m = X.mots[X.sel], K = m.keys; if (m.ok) return;
    if (X.lock.has(K[X.pos]) || !X.val[K[X.pos]]) { let p = X.pos - 1; while (p >= 0 && X.lock.has(K[p])) p--; if (p < 0) return; X.pos = p; }
    delete X.val[K[X.pos]]; X.err.delete(K[X.pos]); X.msg = ''; rCroises();
  }
  function xVerifier() {
    if (!X.jeu || X.fin) return;
    const m = X.mots[X.sel]; if (m.ok) return;
    const faux = m.keys.filter(k => X.val[k] && X.val[k] !== X.sol[k]), vides = m.keys.filter(k => !X.val[k]).length;
    faux.forEach(k => X.err.add(k)); if (faux.length) m.aide = true;
    X.msg = faux.length ? `<b>${faux.length}</b> son${faux.length > 1 ? 's' : ''} à revoir (en rouge).${vides ? ` Il reste ${vides} case${vides > 1 ? 's' : ''} à remplir.` : ''}` : vides ? `Jusqu’ici, tout est bon. Il reste <b>${vides}</b> case${vides > 1 ? 's' : ''} à remplir.` : '';
    rCroises();
  }
  function xIndice() {
    if (!X.jeu || X.fin) return;
    const m = X.mots[X.sel], K = m.keys; if (m.ok) return;
    let p = X.pos; if (X.lock.has(K[p]) || X.val[K[p]] === X.sol[K[p]]) p = K.findIndex(k => !X.lock.has(k) && X.val[k] !== X.sol[k]);
    if (p < 0) return;
    X.val[K[p]] = X.sol[K[p]]; X.lock.add(K[p]); X.err.delete(K[p]);
    /* L'indice compte pour tous les mots qui passent par cette case */
    X.mots.forEach(o => { if (o.keys.includes(K[p])) o.aide = true; });
    const n = K.findIndex((kk, i) => i > p && !X.lock.has(kk)); X.pos = n >= 0 ? n : p;
    xBilanCase(); if (!X.msg) X.msg = 'Un son est donné. À toi de trouver les autres.'; rCroises();
  }
  function rCroises() {
    $('sceneTitle').textContent = 'Mots croisés';
    if (ORAL()) { ecritSeulement('Mots croisés', 'Dans ce jeu, on écrit le mot de chaque image, son par son.'); return; }
    if (!X.jeu) {
      const fixe = tailleFixe(); if (fixe) X.taille = fixe;
      let liste = listeDe(t => motsCroises(t, X.taille));
      if (!liste.some(o => o.id === X.src && o.n >= CROISES_TAILLES.petit.min)) X.src = 'tous';
      ecranReglages({ p: 'x', ico: '🧩', titre: 'Mots croisés', src: X.src, liste, taille: X.taille, tailles: CROISES_TAILLES, compte: k => motsCroises(X.src, k).length,
        intro: 'Ici, les définitions sont des images. Écris le mot innu de chaque image dans la grille, une case par son. Les mots se croisent : un son trouvé t’aide pour un autre mot ! tsh, sh et ss comptent pour un seul son.',
        aideTaille: 'Petit pour commencer : des mots courts. Grand pour les plus grands : neuf mots, jusqu’à dix sons.' });
      return;
    }
    const D = $('drawing'), fr = frOn(), m = X.mots[X.sel], selK = new Set(m.keys), curK = m.keys[X.pos], nums = {};
    X.mots.forEach(o => { nums[o.keys[0]] = o.num; });
    $('drawingHelp').textContent = sans('consignes') ? '' : 'Touche une image ou une case, puis écris le mot innu avec le clavier, une case par son. → : le mot s’écrit de gauche à droite. ↓ : de haut en bas. Un mot juste devient vert. ✓ Vérifier montre les sons à revoir; 💡 donne un son. Au clavier, w donne ᵘ.';
    const cells = [];
    for (let y = 0; y < X.Hd; y++) for (let x = 0; x < X.Wd; x++) {
      const k = x + ',' + y;
      if (!(k in X.sol)) { cells.push('<span class="jxv"></span>'); continue; }
      const v = X.val[k] || '', ok = X.lock.has(k);
      cells.push(`<button type="button" class="jxc${ok ? ' ok' : ''}${X.err.has(k) ? ' err' : ''}${selK.has(k) && !X.fin ? ' insel' : ''}${k === curK && !X.fin ? ' cur' : ''}${v.length > 2 ? ' l3' : v.length > 1 ? ' l2' : ''}" onclick="Jeux.xTap(${x},${y})" aria-label="Rangée ${y + 1}, colonne ${x + 1}${nums[k] ? ', départ du mot ' + nums[k] : ''} : ${v ? esc(v) + (ok ? ', juste' : '') : 'vide'}">${nums[k] ? `<i class="jxn" aria-hidden="true">${nums[k]}</i>` : ''}${esc(v)}</button>`);
    }
    const clue = (o, i) => `<button type="button" class="jxq${i === X.sel && !X.fin ? ' sel' : ''}${o.ok ? ' ok' : ''}" onclick="Jeux.xMot(${i})" aria-label="Mot ${o.num} ${o.h ? 'horizontal' : 'vertical'}, ${o.s.length} sons${fr ? ' : ' + esc(o.w.fr) : ''}${o.ok ? ', trouvé : ' + esc(o.w.innu) : ''}"><i class="jxn2" aria-hidden="true">${o.num}</i><img src="${imgDe(o.w)}" alt="">${o.ok ? `<b lang="moe">${esc(o.w.innu)}</b>` : `<small>${o.s.length} sons</small>`}${fr ? `<small>${esc(o.w.fr)}</small>` : ''}</button>`;
    const liste = h => { const l = X.mots.map((o, i) => [o, i]).filter(x => x[0].h === h); return l.length ? `<div class="jxgrp"><h3>${h ? '→ De gauche à droite' : '↓ De haut en bas'}</h3><div class="jxcl">${l.map(x => clue(x[0], x[1])).join('')}</div></div>` : ''; };
    const fait = X.mots.filter(o => o.ok).length;
    const cote = X.fin ? `<div class="jbilan"><h2>Bravo ! La grille est remplie.</h2><p>${X.mots.some(o => o.aide) ? `${X.mots.filter(o => !o.aide).length} mot${X.mots.filter(o => !o.aide).length > 1 ? 's' : ''} sur ${X.mots.length} sans aide.` : 'Sans aucune aide : tu connais bien ces mots !'}</p>${recap(X.mots.map(o => o.w), fr)}<p class="jacts"><button type="button" class="primary" onclick="Jeux.xGo()">🔀 Une autre grille</button><button type="button" onclick="Jeux.xReglages()">⚙️ Réglages</button></p></div>`
      : `<div class="jxcur"><img src="${imgDe(m.w)}" alt="${esc(fr ? m.w.fr : 'L’image du mot ' + m.num)}"><div><p><b>${m.num} ${m.h ? '→' : '↓'}</b> · ${m.s.length} sons${fr ? ` · ${esc(m.w.fr)}` : ''}</p><p class="jacts">${m.w.audio ? `<button type="button" class="mini" onclick="play('${m.w.id}')">🔊 Écouter</button>` : ''}<button type="button" class="mini" onclick="Jeux.xVerifier()">✓ Vérifier</button><button type="button" class="mini" onclick="Jeux.xIndice()">💡 Un son</button></p></div></div>
        <p class="feedback jfb" id="jfb" aria-live="polite">${X.msg || 'Quel est le mot innu de cette image ?'}</p>${clavier('xKey', `<button type="button" class="jkey act" onclick="Jeux.xDel()" aria-label="Effacer le dernier son">⌫</button>`)}`;
    D.innerHTML = `<div class="jhead"><span class="pill">Mots trouvés : <b>${fait} / ${X.mots.length}</b></span><span class="jsp"></span><button type="button" class="mini" onclick="Jeux.xGo()">🔀 Autre grille</button><button type="button" class="mini" onclick="Jeux.xReglages()">⚙️ Réglages</button></div>
      <div class="jxlay"><div class="jxwrap"><div class="jxgrid" style="--w:${X.Wd}" role="group" aria-label="Grille de mots croisés">${cells.join('')}</div></div><div class="jxside">${cote}</div></div>
      <div class="jxclues">${liste(true)}${liste(false)}</div>`;
    $('panel').innerHTML = '';
  }

  /* ----------------------- Mots cachés ----------------------- */
  /* On cherche dans une grille de sons les mots des images : il faut se rappeler le mot et son écriture. */
  let H = { src: 'tous', taille: 'petit', jeu: false };
  function motsCaches(src, k) {
    const T = CACHES_TAILLES[k] || CACHES_TAILLES.grand, vus = new Set();
    return motsDevine(src, '').filter(w => {
      const n = sonsDe(w.innu).length, ki = w.groupeImg || imgDe(w);
      if (!imgDe(w) || n < 3 || n > T.max || vus.has(ki)) return false;
      vus.add(ki); return true;
    });
  }
  function cachesDepart() {
    const k = tailleFixe() || H.taille, T = CACHES_TAILLES[k], ws = motsCaches(H.src, k), N = T.N;
    if (ws.length < T.min) return false;
    let best = null;
    for (let a = 0; a < 12; a++) {
      const g = new Array(N * N).fill(''), mots = [];
      for (const w of shuffle(ws)) {
        if (mots.length >= T.n) break;
        const s = sonsDe(w.innu);
        /* Pas un mot contenu dans un autre mot de la grille : il serait trouvé deux fois */
        if (mots.some(m => m.s.join('|').includes(s.join('|')) || s.join('|').includes(m.s.join('|')))) continue;
        for (let e = 0; e < 60; e++) {
          const [dx, dy] = T.dirs[Math.floor(Math.random() * T.dirs.length)];
          const x = Math.floor(Math.random() * (N - (dx ? s.length - 1 : 0))), y = Math.floor(Math.random() * (N - (dy ? s.length - 1 : 0)));
          if (x < 0 || y < 0) continue;
          const cells = s.map((_, i) => (y + dy * i) * N + x + dx * i);
          if (!cells.every((c, i) => !g[c] || g[c] === s[i])) continue;
          cells.forEach((c, i) => { g[c] = s[i]; }); mots.push({ w, s, cells, ok: false, vu: false, aide: false }); break;
        }
      }
      if (!best || mots.length > best.mots.length) best = { g, mots };
      if (best.mots.length >= T.n) break;
    }
    /* Les autres cases : des sons tirés des mots de la thématique, pour une grille qui ressemble à la langue */
    const sac = ws.flatMap(w => sonsDe(w.innu));
    best.g = best.g.map(v => v || sac[Math.floor(Math.random() * sac.length)]);
    H = { ...H, jeu: true, N, g: best.g, mots: best.mots, a: null, q: 0, msg: '', fin: false, flash: -1 };
    return true;
  }
  function hLigne(a, b) {
    const N = H.N, ax = a % N, ay = Math.floor(a / N), bx = b % N, by = Math.floor(b / N), dx = bx - ax, dy = by - ay;
    if (!(dx === 0 || dy === 0 || Math.abs(dx) === Math.abs(dy))) return null;
    const n = Math.max(Math.abs(dx), Math.abs(dy)), out = [];
    for (let i = 0; i <= n; i++) out.push((ay + Math.sign(dy) * i) * N + ax + Math.sign(dx) * i);
    return out;
  }
  function hEssai(a, b) {
    const L = hLigne(a, b);
    H.a = null;
    if (!L || L.length < 2) { H.msg = 'Choisis deux cases sur une même ligne : la première et la dernière du mot.'; rCaches(); return; }
    const seq = L.map(c => H.g[c]).join('|'), inv = [...L].reverse().map(c => H.g[c]).join('|');
    const i = H.mots.findIndex(m => !m.ok && (m.s.join('|') === seq || m.s.join('|') === inv));
    if (i < 0) { H.msg = `<b lang="moe">${esc(L.map(c => H.g[c]).join(''))}</b> : ce n’est pas un des mots cherchés. Regarde bien les images.`; rCaches(); return; }
    const m = H.mots[i], fr = frOn();
    m.ok = true; m.cells = L; m.col = H.mots.filter(o => o.ok).length % 4; mark(m.w.id, !m.aide);
    if (m.w.audio) setTimeout(() => play(m.w.id), 120);
    H.msg = `<strong>Trouvé !</strong> <b lang="moe">${esc(m.w.innu)}</b>${fr ? ' : ' + esc(m.w.fr.toLowerCase()) : ''}. Dis-le à voix haute.`;
    if (H.mots.every(o => o.ok)) H.fin = true; else if (H.mots[H.q].ok) H.q = H.mots.findIndex(o => !o.ok);
    rCaches();
  }
  /* Deux façons de choisir : toucher la première puis la dernière case, ou glisser de l'une à l'autre */
  let hDrag = false;
  function hCase(el) { const b = el && el.closest ? el.closest('.jhc') : null; return b ? +b.dataset.i : -1; }
  function hApercu(L) { document.querySelectorAll('.jhc').forEach(b => b.classList.toggle('sel', !!L && L.includes(+b.dataset.i))); }
  function hBrancher() {
    const G = document.querySelector('.jhgrid'); if (!G) return;
    G.onpointerdown = e => {
      if (H.fin) return; const i = hCase(e.target); if (i < 0) return;
      e.preventDefault();
      if (H.a !== null && H.a !== i) { hEssai(H.a, i); return; }
      H.a = i; hDrag = true; hApercu([i]);
    };
    G.onpointermove = e => { if (!hDrag || H.a === null) return; const j = hCase(document.elementFromPoint(e.clientX, e.clientY)); if (j >= 0) hApercu(hLigne(H.a, j) || [H.a]); };
    G.onpointerup = G.onpointercancel = e => {
      if (!hDrag) return; hDrag = false;
      const j = e.type === 'pointerup' ? hCase(document.elementFromPoint(e.clientX, e.clientY)) : -1;
      if (H.a !== null && j >= 0 && j !== H.a) hEssai(H.a, j); else hApercu(H.a === null ? null : [H.a]);
    };
    /* Au clavier (Entrée ou Espace sur une case) */
    G.onclick = e => { if (e.detail !== 0 || H.fin) return; const i = hCase(e.target); if (i < 0) return; if (H.a !== null && H.a !== i) hEssai(H.a, i); else { H.a = i; hApercu([i]); } };
  }
  function hImage(i) { H.q = i; const m = H.mots[i]; if (m.w.audio && (m.ok || m.vu)) play(m.w.id); H.msg = ''; rCaches(); }
  function hAide(k) {
    const m = H.mots[H.q]; if (!m || m.ok) return;
    if (k === 'son') { play(m.w.id); return; }
    m.aide = true;
    if (k === 'mot') { m.vu = true; H.msg = `Le mot à chercher : <b lang="moe">${esc(m.w.innu)}</b> (${m.s.length} sons).`; }
    if (k === 'case') { H.flash = m.cells[0]; H.msg = 'La première case du mot clignote.'; }
    rCaches(); H.flash = -1;
  }
  function rCaches() {
    $('sceneTitle').textContent = 'Mots cachés';
    if (ORAL()) { ecritSeulement('Mots cachés', 'Dans ce jeu, on cherche des mots écrits en innu-aimun dans une grille de sons.'); return; }
    if (!H.jeu) {
      const fixe = tailleFixe(); if (fixe) H.taille = fixe;
      const liste = listeDe(t => motsCaches(t, H.taille));
      if (!liste.some(o => o.id === H.src && o.n >= CACHES_TAILLES.petit.min)) H.src = 'tous';
      ecranReglages({ p: 'h', ico: '🔎', titre: 'Mots cachés', src: H.src, liste, taille: H.taille, tailles: CACHES_TAILLES, compte: k => motsCaches(H.src, k).length,
        intro: 'Des mots innus sont cachés dans la grille. Lesquels ? Ceux des images ! Rappelle-toi le mot de chaque image, puis trouve-le dans la grille : chaque case est un son (tsh, sh et ss comptent pour un seul son).',
        aideTaille: 'Petit et moyen : les mots se lisent de gauche à droite ou de haut en bas. Grand : aussi en diagonale.' });
      return;
    }
    const D = $('drawing'), fr = frOn(), col = {}, m = H.mots[H.q] || H.mots[0], diag = CACHES_TAILLES[tailleFixe() || H.taille].dirs.length > 2;
    H.mots.forEach(o => { if (o.ok) o.cells.forEach(c => { col[c] = o.col; }); });
    $('drawingHelp').textContent = sans('consignes') ? '' : `Regarde une image, rappelle-toi son mot, puis cherche-le dans la grille : de gauche à droite${diag ? ', de haut en bas ou en diagonale' : ' ou de haut en bas'}. Touche la première case du mot, puis la dernière (ou glisse le doigt de l’une à l’autre). Besoin d’aide ? Touche l’image, puis 🔊, 👁 ou 💡.`;
    const fait = H.mots.filter(o => o.ok).length;
    const cells = H.g.map((v, i) => `<button type="button" class="jhc${i in col ? ' f' + col[i] : ''}${H.a === i ? ' sel' : ''}${H.flash === i ? ' flash' : ''}${v.length > 2 ? ' l3' : v.length > 1 ? ' l2' : ''}" data-i="${i}" aria-label="Rangée ${Math.floor(i / H.N) + 1}, colonne ${i % H.N + 1} : ${esc(v)}${i in col ? ', dans un mot trouvé' : ''}">${esc(v)}</button>`).join('');
    const imgs = H.mots.map((o, i) => `<button type="button" class="jxq${i === H.q && !H.fin ? ' sel' : ''}${o.ok ? ' ok' : ''}" onclick="Jeux.hImage(${i})" aria-label="Image ${i + 1}${fr ? ' : ' + esc(o.w.fr) : ''}${o.ok ? ', trouvé : ' + esc(o.w.innu) : ''}"><img src="${imgDe(o.w)}" alt="">${o.ok || o.vu ? `<b lang="moe">${esc(o.w.innu)}</b>` : `<small>${o.s.length} sons</small>`}${fr ? `<small>${esc(o.w.fr)}</small>` : ''}</button>`).join('');
    const sansAide = H.mots.filter(o => !o.aide).length;
    const cote = H.fin ? `<div class="jbilan"><h2>Bravo ! Tous les mots sont trouvés.</h2><p>${sansAide === H.mots.length ? 'Sans aucune aide : tu connais bien ces mots !' : `${sansAide} mot${sansAide > 1 ? 's' : ''} sur ${H.mots.length} sans aide.`}</p>${recap(H.mots.map(o => o.w), fr)}<p class="jacts"><button type="button" class="primary" onclick="Jeux.hGo()">🔀 Une autre grille</button><button type="button" onclick="Jeux.hReglages()">⚙️ Réglages</button></p></div>`
      : `<div class="jxgrp"><h3>Les mots à trouver</h3><div class="jxcl">${imgs}</div></div>
        ${m && !m.ok ? `<p class="jacts jhaide"><span class="small"><b>Un coup de pouce ?</b></span>${m.w.audio ? `<button type="button" class="mini" onclick="Jeux.hAide('son')">🔊 Écouter</button>` : ''}<button type="button" class="mini" onclick="Jeux.hAide('mot')" ${m.vu ? 'disabled' : ''}>👁 Voir le mot</button><button type="button" class="mini" onclick="Jeux.hAide('case')">💡 Première case</button></p>` : ''}
        <p class="feedback jfb" id="jfb" aria-live="polite">${H.msg || (H.a !== null ? 'Touche maintenant la dernière case du mot.' : 'Quel mot va avec chaque image ? Cherche-le dans la grille.')}</p>`;
    D.innerHTML = `<div class="jhead"><span class="pill">Mots trouvés : <b>${fait} / ${H.mots.length}</b></span><span class="jsp"></span><button type="button" class="mini" onclick="Jeux.hGo()">🔀 Autre grille</button><button type="button" class="mini" onclick="Jeux.hReglages()">⚙️ Réglages</button></div>
      <div class="jxlay"><div class="jxwrap"><div class="jhgrid" style="--w:${H.N}" role="group" aria-label="Grille de mots cachés">${cells}</div></div><div class="jxside">${cote}</div></div>`;
    $('panel').innerHTML = '';
    hBrancher();
  }

  /* ----------------------- Loto des sons ----------------------- */
  /* Jeu d'écoute, sans lecture : on entend un mot, on pose un jeton sur son image. Certains mots appelés
     ne sont pas sur la carte : il faut bien écouter avant de répondre. */
  let L = { src: 'tous', taille: 'petit', jeu: false };
  const motsLoto = src => motsMemoire(src, true);
  function lotoDepart() {
    const k = tailleFixe() || L.taille, T = LOTO_TAILLES[k], ws = motsLoto(L.src), n = T.c * T.c;
    if (ws.length < T.min) return false;
    const carte = ws.slice(0, n), intrus = ws.slice(n, n + Math.min(3, Math.max(1, Math.round(n / 4))));
    /* Un intrus n'est jamais appelé en premier */
    let appels = shuffle([...carte, ...intrus]);
    if (!carte.includes(appels[0])) { const i = appels.findIndex(w => carte.includes(w)); [appels[0], appels[i]] = [appels[i], appels[0]]; }
    L = { ...L, jeu: true, c: T.c, plein: T.plein, carte, appels, k: 0, jet: new Set(), err: 0, bons: 0, rates: 0, joues: 0, hint: -1, attente: false, msg: '', fin: false, vu: null };
    return true;
  }
  const lCur = () => L.appels[L.k];
  function lGagne() {
    const c = L.c, has = i => L.jet.has(i);
    if (L.plein) return L.jet.size === c * c;
    const idx = [...Array(c).keys()];
    return idx.some(r => idx.every(x => has(r * c + x))) || idx.some(x => idx.every(r => has(r * c + x))) || idx.every(i => has(i * c + i)) || idx.every(i => has(i * c + c - 1 - i));
  }
  function lSuite(delai) {
    L.attente = true;
    setTimeout(() => {
      if (!L.jeu || theme !== 'loto') return;
      L.attente = false; L.err = 0; L.hint = -1;
      if (lGagne() || L.k + 1 >= L.appels.length) { L.fin = true; rLoto(); const p = document.querySelector('.jbilan .primary'); if (p) p.focus(); return; }
      L.k++; L.msg = ''; rLoto(); play(lCur().id);
    }, delai);
  }
  const lMot = w => ORAL() ? '' : ` C’était <b lang="moe">${esc(w.innu)}</b>${frOn() ? ' : ' + esc(w.fr.toLowerCase()) : ''}.`;
  function lTap(i) {
    if (!L.jeu || L.fin) return;
    if (L.jet.has(i)) { play(L.carte[i].id); return; }
    if (L.attente) return;
    const w = lCur();
    if (L.carte[i] === w) {
      L.jet.add(i); L.joues++; if (!L.err) L.bons++; mark(w.id, !L.err);
      L.msg = `<strong>${L.err ? 'Oui, c’est ça.' : 'Bravo !'}</strong>${lMot(w)} Répète le mot à voix haute.`;
      rLoto(); lSuite(lGagne() ? 1500 : 1900); return;
    }
    L.err++; L.rates++;
    if (L.err >= 2) {
      const j = L.carte.indexOf(w);
      if (j < 0) { L.joues++; mark(w.id, false); L.msg = `Ce mot n’était pas sur ta carte.${lMot(w)}`; rLoto(); lSuite(2400); return; }
      L.hint = j; L.msg = 'Regarde : l’image du mot clignote. Écoute encore, puis touche-la.'; rLoto(); play(w.id); return;
    }
    L.msg = 'Ce n’est pas cette image. Écoute encore le mot. Il n’est peut-être pas sur ta carte…'; rLoto(); play(w.id);
  }
  function lPas() {
    if (!L.jeu || L.fin || L.attente) return;
    const w = lCur();
    if (!L.carte.includes(w)) { L.joues++; if (!L.err) L.bons++; mark(w.id, !L.err); L.vu = w; L.msg = `<strong>Bien écouté !</strong> Ce mot n’est pas sur ta carte.${lMot(w)}`; rLoto(); lSuite(2200); return; }
    L.err++; L.rates++;
    if (L.err >= 2) { L.hint = L.carte.indexOf(w); L.msg = 'Regarde : l’image du mot clignote. Écoute encore, puis touche-la.'; }
    else L.msg = 'Écoute encore : ce mot est bien sur ta carte.';
    rLoto(); play(w.id);
  }
  function rLoto() {
    $('sceneTitle').textContent = 'Loto des sons';
    if (!L.jeu) {
      const fixe = tailleFixe(); if (fixe) L.taille = fixe;
      const liste = listeDe(motsLoto);
      if (!liste.some(o => o.id === L.src && o.n >= LOTO_TAILLES.petit.min)) L.src = 'tous';
      ecranReglages({ p: 'l', ico: '🎲', titre: 'Loto des sons', src: L.src, liste, taille: L.taille, tailles: LOTO_TAILLES, compte: () => motsLoto(L.src).length,
        intro: 'Écoute bien ! Le jeu dit un mot en innu-aimun : pose un jeton sur son image. Attention, certains mots ne sont pas sur ta carte. Ce jeu se joue à l’oreille, sans lire.',
        aideTaille: 'Petit : une ligne de trois jetons suffit pour gagner. Moyen et grand : il faut remplir toute la carte.' });
      return;
    }
    const D = $('drawing'), fr = frOn(), n = L.c * L.c;
    $('drawingHelp').textContent = sans('consignes') ? '' : `Écoute le mot (🔊 pour le réentendre, 🐢 plus lentement), puis touche son image pour y poser un jeton. Si le mot n’est pas sur ta carte, touche 🚫. ${L.plein ? 'Remplis toute la carte pour gagner.' : 'Aligne ' + L.c + ' jetons (en ligne, en colonne ou en diagonale) pour gagner.'} Touche une image qui a un jeton pour réentendre son mot.`;
    const carte = `<div class="jlgrid" style="--c:${L.c}" role="group" aria-label="Carte de loto">${L.carte.map((w, i) => `<button type="button" class="jlc${L.jet.has(i) ? ' jet' : ''}${L.hint === i ? ' flash' : ''}" onclick="Jeux.lTap(${i})" aria-label="Image ${i + 1}${fr ? ' : ' + esc(w.fr) : ''}${L.jet.has(i) ? ', jeton posé' : ''}">${imgDe(w) ? `<img src="${imgDe(w)}" alt="" draggable="false">` : `<span class="jsw" style="background:${w.swatch}"></span>`}${L.jet.has(i) ? `<span class="jlj" aria-hidden="true">✓</span>${ORAL() ? '' : `<small class="jcap" lang="moe">${esc(w.innu)}</small>`}` : ''}</button>`).join('')}</div>`;
    const cote = L.fin ? `<div class="jbilan"><h2>${lGagne() ? 'Loto ! Tu as gagné.' : 'La partie est finie.'}</h2><p>${L.rates ? `${L.bons} mot${L.bons > 1 ? 's' : ''} sur ${L.joues} reconnu${L.bons > 1 ? 's' : ''} du premier coup.` : 'Tous les mots reconnus du premier coup : quelle oreille !'}</p>${recap(L.carte.filter((w, i) => L.jet.has(i)), fr)}<p class="jacts"><button type="button" class="primary" onclick="Jeux.lGo()">🔀 Une autre carte</button><button type="button" onclick="Jeux.lReglages()">⚙️ Réglages</button></p></div>`
      : `<div class="jlappel"><p class="small"><b>Le mot appelé</b></p><p class="jacts"><button type="button" class="primary jlson" onclick="play('${lCur().id}')" aria-label="Réécouter le mot">🔊 Écouter</button><button type="button" onclick="play('${lCur().id}',true)" aria-label="Écouter lentement">🐢</button></p><p><button type="button" class="jlpas" onclick="Jeux.lPas()" ${L.attente ? 'disabled' : ''}>🚫 Pas sur ma carte</button></p></div>
        <p class="feedback jfb" id="jfb" aria-live="polite">${L.msg || 'Écoute le mot, puis touche son image.'}</p>`;
    D.innerHTML = `<div class="jhead"><span class="pill">Jetons : <b>${L.jet.size} / ${n}</b></span><span class="pill">${L.plein ? 'Carte pleine' : 'Une ligne de ' + L.c}</span><span class="jsp"></span><button type="button" class="mini" onclick="Jeux.lGo()">🔀 Autre carte</button><button type="button" class="mini" onclick="Jeux.lReglages()">⚙️ Réglages</button></div>
      <div class="jxlay jllay"><div class="jxwrap">${carte}</div><div class="jxside">${cote}</div></div>`;
    $('panel').innerHTML = '';
  }

  /* ----------------------- Vite, l'image ! ----------------------- */
  /* Jeu de rapidité : un mot est dit (vson) ou affiché (vmot), on touche vite son image. Le chrono mesure
     le temps de chaque mot; le bilan donne le temps moyen, le mot le plus rapide, le record de l'appareil
     et les mots à revoir. La précision passe avant la vitesse : trop d'erreurs, pas de record. */
  let V = { src: 'tous', taille: 'petit', jeu: false };
  const motsVite = src => motsMemoire(src, mode === 'vson');
  const sec = ms => (ms / 1000).toFixed(1).replace('.', ',') + ' s';
  function viteRecords() { try { return JSON.parse(localStorage.getItem('meshkanau.vite') || '{}') || {}; } catch (e) { return {}; } }
  function viteDepart() {
    const k = tailleFixe() || V.taille, T = VITE_TAILLES[k], ws = motsVite(V.src);
    if (ws.length < T.min) return false;
    V = { ...V, jeu: true, T, cle: mode + '.' + k, ws, cibles: ws.slice(0, Math.min(T.n, ws.length)), k: -1, res: [], fin: false, etat: 'pause', choix: [], faux: new Set(), msg: '', record: null, bat: false, tour: (V.tour || 0) };
    return true;
  }
  /* Le chrono part quand le son commence vraiment (les sons viennent d'Internet), ou dès que le mot s'affiche */
  function viteChrono() {
    const tour = V.tour, go = () => { if (V.tour === tour && V.etat === 'joue' && !V.t0) V.t0 = performance.now(); };
    if (mode !== 'vson') { go(); return; }
    play(V.cibles[V.k].id);
    try { if (typeof player !== 'undefined' && player) player.addEventListener('playing', go, { once: true }); } catch (e) {}
    setTimeout(go, 1500);
  }
  function viteTour() {
    if (!V.jeu || theme !== 'vite') return;
    V.k++; V.tour++;
    if (V.k >= V.cibles.length) { viteFin(); rVite(); const p = document.querySelector('.jbilan .primary'); if (p) p.focus(); return; }
    const w = V.cibles[V.k];
    V.choix = shuffle([w, ...shuffle(V.ws.filter(o => o !== w)).slice(0, V.T.img - 1)]);
    V.faux = new Set(); V.t0 = 0; V.t1 = performance.now(); V.etat = 'joue'; V.msg = '';
    rVite(); viteChrono();
  }
  function viteFin() {
    const n = V.res.length, moy = V.res.reduce((a, r) => a + r.ms, 0) / Math.max(1, n), rates = V.res.filter(r => r.err).length;
    V.fin = true; V.moy = moy; V.precis = rates <= Math.floor(n / 5);
    const R = viteRecords(), anc = R[V.cle];
    V.record = anc || null; V.bat = false;
    if (V.precis && (!anc || moy < anc)) { V.bat = !!anc; R[V.cle] = Math.round(moy); V.premierRecord = !anc; try { localStorage.setItem('meshkanau.vite', JSON.stringify(R)); } catch (e) {} }
  }
  function vTap(i) {
    if (!V.jeu || V.fin || V.etat !== 'joue' || V.faux.has(i)) return;
    const w = V.cibles[V.k];
    if (V.choix[i] !== w) { V.faux.add(i); V.msg = mode === 'vson' ? 'Pas cette image. Écoute encore !' : 'Pas cette image. Relis bien le mot.'; rVite(); if (mode === 'vson') play(w.id); return; }
    const ms = Math.max(200, performance.now() - (V.t0 || V.t1)), err = V.faux.size;
    V.res.push({ w, ms, err }); mark(w.id, !err); V.etat = 'ok'; V.bon = i;
    V.msg = `<strong>${err ? 'Oui !' : ms < 1500 ? 'Rapide !' : 'Bravo !'}</strong> <b class="jvt">${sec(ms)}</b>${ORAL() ? '' : ` · <b lang="moe">${esc(w.innu)}</b>${frOn() ? ' : ' + esc(w.fr.toLowerCase()) : ''}`}`;
    rVite();
    if (mode !== 'vson' && w.audio) play(w.id);
    const tour = V.tour; setTimeout(() => { if (V.tour === tour) viteTour(); }, mode === 'vson' ? 1200 : 1700);
  }
  function rVite() {
    const son = mode === 'vson';
    $('sceneTitle').textContent = son ? 'Vite, l’image ! · Mot entendu' : 'Vite, l’image ! · Mot écrit';
    if (!V.jeu) {
      const fixe = tailleFixe(); if (fixe) V.taille = fixe;
      const liste = listeDe(motsVite);
      if (!liste.some(o => o.id === V.src && o.n >= VITE_TAILLES.petit.min)) V.src = 'tous';
      const types = modesPermis('vite').filter(m => m === 'vson' || m === 'vmot');
      ecranReglages({ p: 'v', ico: '⚡', titre: 'Vite, l’image !', src: V.src, liste, taille: V.taille, tailles: VITE_TAILLES, compte: () => motsVite(V.src).length,
        intro: (son ? 'Écoute le mot, puis touche son image le plus vite possible.' : 'Lis le mot, puis touche son image le plus vite possible.') + ' Le chrono mesure ton temps pour chaque mot. Mais attention : la bonne image d’abord, la vitesse ensuite !',
        aideTaille: 'Plus il y a d’images, plus il faut chercher. Rejoue avec les mêmes réglages pour battre ton record.',
        avant: types.length > 1 ? `<div class="jrow"><h3>Quel jeu ?</h3><div class="seg" role="radiogroup" aria-label="Type de jeu">${types.map(m => `<button type="button" role="radio" aria-checked="${mode === m}" onclick="setMode('${m}')">${m === 'vson' ? '🔊 Mot entendu' : '🔤 Mot écrit'}</button>`).join('')}</div></div>` : '' });
      return;
    }
    const D = $('drawing'), fr = frOn(), n = V.cibles.length, w = V.cibles[Math.min(V.k, n - 1)];
    $('drawingHelp').textContent = sans('consignes') || V.fin ? '' : son ? 'Écoute le mot et touche vite son image. 🔊 fait réentendre le mot. Une mauvaise image ne t’élimine pas, mais le chrono continue.' : 'Lis le mot et touche vite son image. Une mauvaise image ne t’élimine pas, mais le chrono continue.';
    const moyCours = V.res.length ? V.res.reduce((a, r) => a + r.ms, 0) / V.res.length : 0;
    const tete = `<div class="jhead"><span class="pill">Mot <b>${Math.min(V.k + 1, n)} / ${n}</b></span>${V.res.length ? `<span class="pill">Temps moyen : <b>${sec(V.fin ? V.moy : moyCours)}</b></span>` : ''}<span class="jsp"></span><button type="button" class="mini" onclick="Jeux.vGo()">🔀 Recommencer</button><button type="button" class="mini" onclick="Jeux.vReglages()">⚙️ Réglages</button></div>`;
    if (V.fin) {
      const res = V.res, best = res.reduce((a, r) => !a || r.ms < a.ms ? r : a, null), coup = res.filter(r => !r.err).length;
      /* À revoir : les mots ratés, puis les plus lents (nettement au-dessus de la moyenne) */
      const revoir = [...res.filter(r => r.err), ...res.filter(r => !r.err && r.ms > V.moy * 1.5).sort((a, b) => b.ms - a.ms)].slice(0, 4);
      const rec = !V.precis ? `<p class="soonmsg">Pas de record cette fois : il y a eu trop d’erreurs. Vise d’abord la bonne image, la vitesse viendra.</p>`
        : V.bat ? `<p class="jvrec">🏆 Nouveau record ! Ton ancien temps moyen : ${sec(V.record)}.</p>`
        : V.premierRecord ? `<p class="jvrec">🏆 C’est ton premier record sur cet appareil. Rejoue pour le battre !</p>`
        : `<p class="small">Ton record sur cet appareil : <b>${sec(V.record)}</b>. Rejoue pour le battre !</p>`;
      D.innerHTML = tete + `<div class="jbilan"><h2>Terminé ! ${n} mots.</h2>
        <div class="jvstats"><div><b>${sec(V.moy)}</b><small>temps moyen par mot</small></div><div><b>${sec(best.ms)}</b><small>ton mot le plus rapide${ORAL() ? '' : ` : <span lang="moe">${esc(best.w.innu)}</span>`}</small></div><div><b>${coup} / ${n}</b><small>du premier coup</small></div></div>
        ${rec}
        <div class="jvliste" role="list" aria-label="Temps de chaque mot">${res.map(r => `<span class="jvl${r.err ? ' err' : ''}" role="listitem"><img src="${imgDe(r.w) || ''}" alt="" ${imgDe(r.w) ? '' : 'hidden'}>${imgDe(r.w) ? '' : `<span class="jsw" style="background:${r.w.swatch}"></span>`}<i>${sec(r.ms)}</i></span>`).join('')}</div>
        ${revoir.length ? `<h3 class="jvh">Des mots à revoir</h3>${recap(revoir.map(r => r.w), fr)}` : '<p>Aucun mot à revoir : tu les reconnais tous rapidement.</p>'}
        <p class="jacts"><button type="button" class="primary" onclick="Jeux.vGo()">⚡ Rejouer</button><button type="button" onclick="Jeux.vReglages()">⚙️ Réglages</button></p></div>`;
      $('panel').innerHTML = ''; return;
    }
    const c = V.T.img <= 4 ? 2 : 3;
    const appel = son ? `<button type="button" class="primary jlson" onclick="play('${w.id}')" aria-label="Réécouter le mot">🔊 Écouter</button>` : `<p class="jvmot" lang="moe">${esc(w.innu)}</p>`;
    D.innerHTML = tete + `<div class="jxlay jllay"><div class="jxwrap"><div class="jlgrid jvgrid" style="--c:${c}" role="group" aria-label="Images">${V.choix.map((o, i) => `<button type="button" class="jlc${V.faux.has(i) ? ' faux' : ''}${V.etat === 'ok' && V.bon === i ? ' bon' : ''}" onclick="Jeux.vTap(${i})" ${V.faux.has(i) || V.etat !== 'joue' ? 'disabled' : ''} aria-label="Image ${i + 1}${fr ? ' : ' + esc(o.fr) : ''}">${imgDe(o) ? `<img src="${imgDe(o)}" alt="" draggable="false">` : `<span class="jsw" style="background:${o.swatch}"></span>`}</button>`).join('')}</div></div>
      <div class="jxside"><div class="jlappel">${appel}</div><p class="feedback jfb" id="jfb" aria-live="polite">${V.msg || (son ? 'Touche vite l’image du mot que tu entends.' : 'Touche vite l’image de ce mot.')}</p></div></div>`;
    $('panel').innerHTML = '';
  }

  /* ======================= Branchement dans le jeu ======================= */
  /* Mode à ouvrir pour un jeu : celui demandé s'il est permis, sinon le premier permis; 'explore' = rien de permis */
  function modePour(t, m) {
    const ok = modesPermis(t).filter(x => x !== 'explore');
    if (ok.includes(m)) return m;
    if (t === 'memoire') { const pref = ORAL() ? 'pson' : 'pmot'; if (ok.includes(pref)) return pref; }
    if (t === 'vite') { const pref = ORAL() ? 'vson' : 'vmot'; if (ok.includes(pref)) return pref; }
    return ok[0] || 'explore';
  }
  function entrer(m) {
    if (theme === 'memoire') { M.jeu = false; }
    if (theme === 'devine') { W.jeu = false; }
    if (theme === 'croises') { X.jeu = false; }
    if (theme === 'caches') { H.jeu = false; }
    if (theme === 'loto') { L.jeu = false; }
    if (theme === 'vite') { V.jeu = false; V.tour = (V.tour || 0) + 1; }
  }
  function render() {
    const D = $('drawing');
    D.classList.add('jdraw'); D.classList.remove('gdraw', 'pdraw', 'sdraw', 'adraw', 'wide', 'caldays', 'calmonths', 'lidraw', 'tadraw');
    document.querySelector('main .grid').classList.add('solo');
    $('sceneWrap').hidden = true;
    if (theme === 'devine') { rDevine(); return; }
    if (theme === 'croises') { rCroises(); return; }
    if (theme === 'caches') { rCaches(); return; }
    if (theme === 'loto') { rLoto(); return; }
    if (theme === 'vite' && (mode === 'vson' || mode === 'vmot')) { rVite(); return; }
    if (mode === 'pmot' || mode === 'pson') { rMemoire(); return; }
    /* Aucun jeu permis (ex. Image ↔ mot en mode oral) */
    $('sceneTitle').textContent = nomTheme(theme);
    $('drawingHelp').textContent = '';
    D.innerHTML = `<div class="jset"><p class="soonmsg">Ce jeu se joue en mode 📖 Écrit avec les réglages de ta classe.</p></div>`;
    $('panel').innerHTML = '';
  }
  function carteAccueil(t) {
    if (t.id === 'memoire') return { small: motsMemoire('tous', ORAL()).length + ' images · 3 à 12 paires' };
    if (t.id === 'devine') return { small: ORAL() ? 'Se joue en mode 📖 Écrit' : motsDevine('tous', '').filter(w => { const n = sonsDe(w.innu).length; return n >= 4 && n <= 9; }).length + ' mots mystères · 6 essais' };
    if (t.id === 'croises') return { small: ORAL() ? 'Se joue en mode 📖 Écrit' : motsCroises('tous', 'grand').length + ' mots · définitions en images' };
    if (t.id === 'caches') return { small: ORAL() ? 'Se joue en mode 📖 Écrit' : motsCaches('tous', 'grand').length + ' mots · à trouver d’après l’image' };
    if (t.id === 'vite') return { small: motsMemoire('tous', ORAL()).length + ' images · chrono et record' };
    if (t.id === 'loto') return { small: motsLoto('tous').length + ' mots à écouter · sans lire' };
    return { small: '' };
  }

  return {
    estJeu, modePour, entrer, render, carteAccueil, sources, motsMemoire, motsDevine, sonsDe, evaluer,
    mTap, mGo() { memoireDepart(); render(); }, mRejouer() { memoireDepart(); render(); }, mReglages() { M.jeu = false; render(); },
    mSource(v) { M.src = v; const d = motsMemoire(v, mode === 'pson').length; if (M.n > d) M.n = JEUX_PAIRES.filter(n => n <= d).pop() || 3; render(); },
    mNombre(n) { M.n = n; render(); }, mPlus() { M.n = JEUX_PAIRES.find(n => n > M.n) || M.n; memoireDepart(); render(); },
    dKey, dDel, dValider, dIndice,
    dGo() { if (devineDepart()) render(); }, dNouveau() { if (W.jeu && !W.fin && W.essais.length) { W.joues++; W.serie = 0; } if (!devineDepart()) W.jeu = false; render(); },
    dReglages() { W.jeu = false; render(); }, dSource(v) { W.src = v; render(); }, dNiveau(k) { W.niv = k; render(); },
    dFiche() { const w = W.cible, t = themeOf(w.scene); if (!t) return; startTheme(t.id); setScene(w.scene); tap(w.id); },
    xTap, xMot, xKey, xDel, xVerifier, xIndice, hImage, hAide, lTap, lPas,
    xGo() { if (!croisesDepart()) X.jeu = false; render(); }, xReglages() { X.jeu = false; render(); }, xSource(v) { X.src = v; render(); }, xTaille(k) { X.taille = k; render(); },
    hGo() { if (!cachesDepart()) H.jeu = false; render(); }, hReglages() { H.jeu = false; render(); }, hSource(v) { H.src = v; render(); }, hTaille(k) { H.taille = k; render(); },
    lGo() { if (!lotoDepart()) L.jeu = false; render(); if (L.jeu) play(lCur().id); }, lReglages() { L.jeu = false; render(); }, lSource(v) { L.src = v; render(); }, lTaille(k) { L.taille = k; render(); },
    vTap, vGo() { if (viteDepart()) viteTour(); else { V.jeu = false; render(); } }, vReglages() { V.jeu = false; V.tour++; render(); }, vSource(v) { V.src = v; render(); }, vTaille(k) { V.taille = k; render(); },
    motsCroises, motsCaches, motsLoto, croisesGrille,
    _etat: () => ({ M, W, X, H, L, V })
  };
})();
