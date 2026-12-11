/* Meshkanau : section « Jouer avec la langue » (déc. 2026).
   Deux jeux qui réinvestissent les mots des thématiques :
   - Trouve les paires (memoire) : jeu de mémoire. Une image et son mot écrit (pmot, mode écrit)
     ou une image et son son (pson, oral et écrit). De 3 à 12 paires, d'une thématique ou de toutes.
   - Devine le mot (devine) : le mot mystère en six essais, à la manière de Wordle. Une case par son :
     tsh, sh et ss comptent pour une seule case, comme dans « Mot en morceaux » (Sons.decouper).
   Le mode Classe règle le nombre de paires (paires=), la longueur du mot (long=) et les thématiques
   de mots utilisées (jmots=; sinon les thématiques de mots choisies, sinon toutes).
   Les fonctions du jeu ($, esc, ORAL, frOn, shuffle, play, findWord, mark, themeOf, sortImg, CL, sans…)
   viennent de index.html. Les mots viennent des fiches de Meshkanau : transcription de travail à valider. */

const JEUX_SCENES = { jm1: { title: 'Trouve les paires' }, jd1: { title: 'Devine le mot' } };
const JEUX_PAIRES = [3, 4, 6, 8, 10, 12];
const JEUX_LONGUEURS = { court: { min: 4, max: 5, label: 'Court', sous: '4 ou 5 sons' }, moyen: { min: 6, max: 7, label: 'Moyen', sous: '6 ou 7 sons' }, long: { min: 8, max: 9, label: 'Long', sous: '8 ou 9 sons' } };
const DEVINE_ESSAIS = 6;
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
      if (!t || !ids.includes(t.id) || !w.innu || w.lexOnly || w.phrase) return false;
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

  /* ======================= Branchement dans le jeu ======================= */
  /* Mode à ouvrir pour un jeu : celui demandé s'il est permis, sinon le premier permis; 'explore' = rien de permis */
  function modePour(t, m) {
    const ok = modesPermis(t).filter(x => x !== 'explore');
    if (ok.includes(m)) return m;
    if (t === 'memoire') { const pref = ORAL() ? 'pson' : 'pmot'; if (ok.includes(pref)) return pref; }
    return ok[0] || 'explore';
  }
  function entrer(m) {
    if (theme === 'memoire') { M.jeu = false; }
    if (theme === 'devine') { W.jeu = false; }
  }
  function render() {
    const D = $('drawing');
    D.classList.add('jdraw'); D.classList.remove('gdraw', 'pdraw', 'sdraw', 'adraw', 'wide', 'caldays', 'calmonths', 'lidraw', 'tadraw');
    document.querySelector('main .grid').classList.add('solo');
    $('sceneWrap').hidden = true;
    if (theme === 'devine') { rDevine(); return; }
    if (mode === 'pmot' || mode === 'pson') { rMemoire(); return; }
    /* Aucun jeu permis (ex. Image ↔ mot en mode oral) */
    $('sceneTitle').textContent = 'Trouve les paires';
    $('drawingHelp').textContent = '';
    D.innerHTML = `<div class="jset"><p class="soonmsg">Ce jeu se joue en mode 📖 Écrit avec les réglages de ta classe.</p></div>`;
    $('panel').innerHTML = '';
  }
  function carteAccueil(t) {
    if (t.id === 'memoire') return { small: motsMemoire('tous', ORAL()).length + ' images · 3 à 12 paires' };
    if (t.id === 'devine') return { small: ORAL() ? 'Se joue en mode 📖 Écrit' : motsDevine('tous', '').filter(w => { const n = sonsDe(w.innu).length; return n >= 4 && n <= 9; }).length + ' mots mystères · 6 essais' };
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
    _etat: () => ({ M, W })
  };
})();
