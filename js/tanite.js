/* Meshkanau : Tanite · À quel endroit ? (mots de position, déc. 2026)
   ----------------------------------------------------------------------------
   Thématique tirée du cahier de Virginie Michel (cartes « fillette et boîte »).
   Le personnage principal du jeu (la fillette au chandail orange) se place par rapport
   à une boîte : le mot dit où ELLE est, par rapport à la boîte.
     takut sur · shipa sous · nikan devant · utat derrière · pitashue dedans ·
     unuitimit dehors · tashtuit entre · pessish près · katakᵘ loin · upime à côté ·
     minun à droite · nashpat à gauche
   Correction de Virginie (11 déc. 2026) : nikan = devant la boîte, utat = derrière la boîte.
   Deux illustrations : ta1 « Où est la fillette ? » (12 mots) et ta2 « La boîte »
   (shenakanu c'est ouvert, tshipaikanu c'est fermé : des verbes, gardés pour la phase des
   verbes, donc hors des défis). Pitukamit (dedans, pour un bâtiment) est au lexique.
   Droite et gauche : vues par l'élève qui regarde l'image, comme sur les cartes (à valider).
   Sons : enregistrements de Uashat des Leçons d'innu (AUDIO_BASE). Shipa, tashtuit, upime,
   shenakanu et tshipaikanu sont lus par Virginie Michel (sons/virginie/, 28 déc. 2026, à valider
   à l'oreille). Pitashue et minun seront réenregistrés (autre forme dans le cahier filmé).
   Comme les autres thématiques de mots : 🎯 Trouver le repère et 🧩 Choisir le son / le mot
   (11 déc. 2026), sur la planche des douze images. Quatre défis, à l'oral comme à l'écrit :
     🧍 Place la fillette (glisser-déposer ou toucher la scène), 👀 Où est-elle ?,
     🔊 Quel mot ?, 📦 Bouge ! (en classe, avec une vraie boîte).
   Validation : docs/tanite-validation.md.
   Les fonctions $, esc, ORAL, frOn, shuffle, mark, audioUrl, setMode, render, sans et les
   variables mode et scene viennent de index.html.
   ---------------------------------------------------------------------------- */

const TANITE_MODES = ['tplace', 'tou', 'tmot', 'tbouge'];
const TANITE_SCENES = { ta1: { title: 'Où est la fillette ?' }, ta2: { title: 'La boîte' } };

/* Les mots. audio : nom du fichier des Leçons d'innu (Uashat), chemin sons/virginie/….mp3
   (lu par Virginie Michel), ou '' si pas encore de son */
const TANITE_MOTS = [
  { id: 'takut', innu: 'takut', fr: 'sur, dessus', audio: 'takut', aide: 'La fillette est sur la boîte.' },
  { id: 'shipa', innu: 'shipa', fr: 'sous, en dessous', audio: 'sons/virginie/shipa.mp3', aide: 'La fillette est sous la boîte.' },
  { id: 'nikan', innu: 'nikan', fr: 'devant', audio: 'nikan', aide: 'La fillette est devant la boîte : on la voit tout entière, la boîte est derrière elle.' },
  { id: 'utat', innu: 'utat', fr: 'derrière', audio: 'utat', aide: 'La fillette est derrière la boîte : la boîte cache ses jambes.' },
  { id: 'pitashue', innu: 'pitashue', fr: 'dedans, à l’intérieur', audio: 'pitashue', aide: 'La fillette est dans la boîte.', note: 'Pour dire « dedans » quand on parle d’un bâtiment (dans la maison, dans l’école), on dit plutôt pitukamit.' },
  { id: 'unuitimit', innu: 'unuitimit', fr: 'dehors, à l’extérieur', audio: 'unuitimit', aide: 'La fillette est sortie de la boîte : elle est dehors.' },
  { id: 'tashtuit', innu: 'tashtuit', fr: 'entre, au milieu', audio: 'sons/virginie/tashtuit.mp3', aide: 'La fillette est entre les deux boîtes.' },
  { id: 'pessish', innu: 'pessish', fr: 'près', audio: 'pessish', aide: 'La fillette est près de la boîte.' },
  { id: 'katak', innu: 'katakᵘ', fr: 'loin', audio: 'katakw', aide: 'La fillette est loin de la boîte.' },
  { id: 'upime', innu: 'upime', fr: 'à côté', audio: 'sons/virginie/upime.mp3', aide: 'La fillette est à côté de la boîte, tout contre elle.' },
  { id: 'minun', innu: 'minun', fr: 'à droite', audio: 'minun', aide: 'La fillette est à droite de la boîte.', note: 'Droite et gauche : regarde l’image. La fillette est du côté de ta main droite.' },
  { id: 'nashpat', innu: 'nashpat', fr: 'à gauche', audio: 'nashpat', aide: 'La fillette est à gauche de la boîte.', note: 'Droite et gauche : regarde l’image. La fillette est du côté de ta main gauche.' },
  { id: 'shenakanu', innu: 'shenakanu', fr: 'c’est ouvert', audio: 'sons/virginie/shenakanu.mp3', aide: 'La boîte est ouverte.', verbe: true },
  { id: 'tshipaikanu', innu: 'tshipaikanu', fr: 'c’est fermé', audio: 'sons/virginie/tshipaikanu.mp3', aide: 'La boîte est fermée.', verbe: true }
];
/* Au lexique seulement */
const TANITE_LEX = [{ id: 'pitukamit', innu: 'pitukamit', fr: 'dedans (dans un bâtiment)', audio: 'pitukamit' }];

const Tanite = (() => {
  const M = {}; TANITE_MOTS.forEach(w => { M[w.id] = w; });
  const POS = TANITE_MOTS.filter(w => !w.verbe).map(w => w.id);
  const BOITE = ['shenakanu', 'tshipaikanu'];
  const cap = s => s ? s[0].toUpperCase() + s.slice(1) : s;

  /* ---------- La scène : des calques placés en % d'une scène carrée ----------
     x : centre horizontal, b : bas (depuis le sol de l'image), w : largeur (boîtes),
     h : hauteur (fillette), z : ordre d'empilement */
  /* La scène est plus large que haute (K = hauteur / largeur) : b est compté en % de la largeur */
  const K = 0.8, bas = b => (b / K).toFixed(2);
  const FILLE = { src: 'img/ta_fillette.webp', r: 187 / 640 };
  const IMG = { box: ['img/ta_boite.webp', 343 / 520], open: ['img/boite_carton.webp', 386 / 520], front: ['img/ta_boite_avant.webp', 386 / 520] };
  const B = (x, b, w, z = 1) => ({ k: 'box', x, b, w, z });
  const O = (x, b, w, z = 1) => ({ k: 'open', x, b, w, z });
  const F = (x, b, w, z = 3) => ({ k: 'front', x, b, w, z });
  const G = (x, b, h, z = 2) => ({ k: 'girl', x, b, h, z });
  const A = (x1, x2, b) => ({ k: 'fl', x1, x2, b, z: 4 });
  const SC = {
    takut: [B(58, 10, 32), G(58, 27, 44)],
    shipa: [B(50, 52, 30), G(50, 8, 40)],
    nikan: [B(58, 18, 32), G(58, 5, 46)],
    utat: [G(58, 19, 40, 1), B(58, 8, 32, 2)],
    pitashue: [O(56, 10, 34), G(56, 12, 40), F(56, 10, 34)],
    unuitimit: [O(38, 10, 34), G(82, 8, 44)],
    tashtuit: [B(22, 10, 28), B(78, 10, 28), G(50, 8, 44)],
    pessish: [B(64, 10, 32), G(32, 8, 44), A(39.5, 47.5, 30)],
    katak: [B(84, 14, 22), G(12, 8, 44), A(19, 73, 30)],
    upime: [B(44, 10, 32), G(66, 8, 44)],
    minun: [B(36, 10, 32), G(80, 8, 44)],
    nashpat: [B(64, 10, 32), G(20, 8, 44)],
    shenakanu: [O(50, 16, 52)],
    tshipaikanu: [B(50, 16, 52)]
  };
  function calque(c, opt) {
    if (c.k === 'fl') {
      const y = 100 - c.b / K;
      return `<svg class="tafl" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" style="z-index:${c.z}"><line x1="${c.x1 + 2}" y1="${y}" x2="${c.x2 - 2}" y2="${y}" stroke="#6b756f" stroke-width="1.2" stroke-dasharray="2.4 1.6" vector-effect="non-scaling-stroke"/><path d="M${c.x1 + 3} ${y - 1.8}L${c.x1} ${y}L${c.x1 + 3} ${y + 1.8}M${c.x2 - 3} ${y - 1.8}L${c.x2} ${y}L${c.x2 - 3} ${y + 1.8}" fill="none" stroke="#6b756f" stroke-width="1.2" vector-effect="non-scaling-stroke"/></svg>`;
    }
    if (c.k === 'girl') {
      const w = c.h * FILLE.r;
      return `<img class="tafille${opt.fantome ? ' fantome' : ''}" src="${FILLE.src}" alt="" draggable="false" style="left:${c.x - w / 2}%;bottom:${bas(c.b)}%;width:${w}%;z-index:${c.z}">`;
    }
    const [src] = IMG[c.k];
    return `<img class="ta${c.k}" src="${src}" alt="" draggable="false" style="left:${c.x - c.w / 2}%;bottom:${bas(c.b)}%;width:${c.w}%;z-index:${c.z}">`;
  }
  /* Une scène complète. opt.mini : vignette; opt.id : id HTML; opt.label : texte pour lecteur d'écran */
  function scn(layers, opt = {}) {
    return `<div class="tastage${opt.mini ? ' mini' : ''}"${opt.id ? ` id="${opt.id}"` : ''} role="img" aria-label="${esc(opt.label || 'La fillette et la boîte')}"><span class="tasol" aria-hidden="true"></span>${layers.map(c => calque(c, opt)).join('')}</div>`;
  }
  const sceneDe = (id, opt = {}) => scn(SC[id], Object.assign({ label: frOn() ? M[id].aide : 'Image' }, opt));

  /* ---------- Son ---------- */
  let joueur = null;
  function jouer(id) {
    const w = M[id] || TANITE_LEX.find(x => x.id === id); if (!w || !w.audio) return false;
    try {
      if (joueur) joueur.pause(); if (typeof player !== 'undefined' && player) player.pause();
      joueur = new Audio(audioUrl(w)); joueur.play().catch(() => { const n = $('notice'); if (n) n.textContent = 'Lecture audio impossible pour le moment (connexion Internet requise).'; });
    } catch (e) { }
    return true;
  }
  const sonMsg = '<p class="soonmsg">🔇 Son à venir : ce mot n’a pas encore d’enregistrement de Uashat. Demande à ton enseignant de le dire, puis répète-le.</p>';

  /* ======================= Explorer ======================= */
  let SEL = { ta1: 'takut', ta2: 'shenakanu' };
  const ici = () => (scene === 'ta2' ? 'ta2' : 'ta1');
  function rExplorer() {
    const sc = ici(), ids = sc === 'ta2' ? BOITE : POS, id = ids.includes(SEL[sc]) ? SEL[sc] : ids[0], w = M[id], oral = ORAL();
    $('sceneTitle').textContent = TANITE_SCENES[sc].title;
    $('drawingHelp').textContent = sans('consignes') ? '' : sc === 'ta2' ? 'Touche une image pour voir la boîte ouverte ou fermée.' : 'Touche une petite image : la grande image montre où est la fillette. Touche la fillette pour entendre le mot.';
    const D = $('drawing'); D.classList.add('tadraw');
    D.innerHTML = `<div class="taseg${sc === 'ta2' ? ' deux' : ''}" role="radiogroup" aria-label="${esc(TANITE_SCENES[sc].title)}">${ids.map(x => `<button type="button" role="radio" aria-checked="${x === id}" onclick="Tanite.choisir('${x}')" aria-label="${esc(oral ? (frOn() ? M[x].fr : 'Image') : M[x].innu)}">${sceneDe(x, { mini: true })}${oral ? '' : `<b lang="moe">${esc(M[x].innu)}</b>`}</button>`).join('')}</div>
      <div class="tagrand" onclick="Tanite.jouer('${id}')">${sceneDe(id)}</div>`;
    rPanneau(id);
  }
  function rPanneau(id) {
    const w = M[id], fr = frOn(), oral = ORAL();
    $('panel').innerHTML = `<span class="pill">🔎 Explorer · ${w.verbe ? 'la boîte (verbe)' : 'mot de position (particule)'}</span>
      ${oral ? `<button class="showword" onclick="$('taShow').hidden=false;this.remove()">Afficher le mot</button><h2 class="word" id="taShow" hidden lang="moe">${esc(cap(w.innu))}</h2>` : `<h2 class="word" lang="moe">${esc(cap(w.innu))}</h2>`}
      ${fr ? `<p class="translation">${esc(w.fr)}</p>` : ''}
      ${w.audio ? `<p><button class="primary" onclick="Tanite.jouer('${id}')">🔊 Écouter</button></p>` : sonMsg}
      ${fr ? `<p class="tasens">${esc(w.aide)}</p>` : ''}
      ${w.note && !sans('gram') ? `<p class="small">💡 ${esc(w.note)}</p>` : ''}
      ${w.verbe && !sans('gram') ? '<p class="small">💡 Shenakanu et tshipaikanu sont des verbes : on les reverra plus tard, avec les verbes. Ils ne sont pas dans les défis.</p>' : ''}
      <p class="small">${w.verbe ? 'Les mots pour dire où est la fillette sont dans l’image « Où est la fillette ? ».' : 'Quand tu es prêt, essaie 🎯 Trouver le repère ou 🧩 Choisir le ' + (oral ? 'son' : 'mot') + ', puis lance un défi : 🧍 Place la fillette, 👀 Où est-elle ?, 🔊 Quel mot ? ou 📦 Bouge !'}</p>`;
  }

  /* ======================= Défis ======================= */
  /* Paires qu'on ne met pas ensemble dans un même choix (les images se ressemblent trop) */
  const PROCHES = [['pessish', 'upime'], ['pessish', 'nashpat'], ['pessish', 'minun'], ['pessish', 'unuitimit'], ['upime', 'nashpat'], ['upime', 'minun'], ['upime', 'unuitimit'], ['minun', 'unuitimit'], ['nashpat', 'katak'], ['nikan', 'unuitimit']];
  const proche = (a, b) => PROCHES.some(([x, y]) => (x === a && y === b) || (x === b && y === a));
  function leurres(cible, pool, n = 2) {
    const out = [];
    for (const x of shuffle(pool.filter(x => x !== cible))) { if (out.length >= n) break; if (!proche(x, cible) && !out.some(y => proche(x, y))) out.push(x); }
    return out;
  }
  const AVEC_SON = POS.filter(id => M[id].audio);
  let Q = { queue: [], i: 0, ok: 0, rep: false, ess: 0, ord: null, choix: null, pos: null, msg: '' };
  function init(md) {
    let ids = shuffle(POS.slice());
    if (md === 'tmot' && ORAL()) ids = shuffle(AVEC_SON.slice());
    if (md === 'tplace') ids = ids.slice(0, 10);
    if (md === 'tou') ids = ids.slice(0, 10);
    /* Trouver le repère et Choisir le mot, comme dans les autres thématiques : huit questions;
       à l'oral, seulement les mots enregistrés à Uashat. */
    if (md === 'find' || md === 'choose') ids = shuffle((ORAL() ? AVEC_SON : POS).slice()).slice(0, 8);
    Q = { queue: ids, i: 0, ok: 0, rep: false, ess: 0, ord: null, choix: null, pos: null, msg: '' };
  }
  const tete = lab => { const N = Q.queue.length; return `<span class="pill">${lab} · ${Math.min(Q.i + 1, N)} / ${N}</span><div class="progress"><div style="width:${Q.i / N * 100}%"></div></div>`; };
  function bilan(titre, score = true) {
    const N = Q.queue.length;
    $('drawing').innerHTML = `<div class="jset"><div class="jbilan"><h2>${titre}</h2>${score ? `<p><b>${Q.ok} / ${N}</b> bonnes réponses du premier coup.</p>` : `<p>Vous avez bougé avec les ${N} mots.</p>`}<p class="jacts"><button class="primary" onclick="setMode('${mode}')">🔀 Nouveau défi</button><button onclick="setMode('explore')">🔎 Explorer les mots</button></p></div></div>`;
    $('panel').innerHTML = '';
    const b = document.querySelector('.jbilan .primary'); if (b) b.focus();
  }
  /* Le mot à trouver : on l'entend (oral) ou on le lit (écrit) */
  function consigne(id) {
    const w = M[id];
    if (!ORAL()) return `<p class="tacmd" lang="moe">${esc(cap(w.innu))}${w.audio ? ` <button type="button" class="tason" onclick="Tanite.jouer('${id}')" aria-label="Écouter">🔊</button>` : ''}</p>`;
    if (w.audio) return `<p class="tacmd"><button type="button" class="primary" onclick="Tanite.jouer('${id}')">🔊 Écouter le mot</button></p><p class="tacmd" id="taShow" hidden lang="moe">${esc(cap(w.innu))}</p>`;
    return `${sonMsg.replace('le dire, puis répète-le', 'dire le mot')}<button class="showword" onclick="$('taShow').hidden=false;this.remove()">Afficher le mot</button><p class="tacmd" id="taShow" hidden lang="moe">${esc(cap(w.innu))}</p>`;
  }
  const montrerMot = () => { const s = $('taShow'); if (s) s.hidden = false; const b = document.querySelector('.taq .showword'); if (b) b.remove(); };
  function fb(ok, html) { const f = $('tafb'); if (f) { f.className = 'feedback ' + (ok ? 'good' : 'bad'); f.innerHTML = html; } }
  const explique = id => `<b lang="moe">${esc(cap(M[id].innu))}</b>${frOn() ? ` : ${esc(M[id].fr)}. ${esc(M[id].aide)}` : '.'}`;
  const suivant = () => { Q.i++; Q.rep = false; Q.ess = 0; Q.ord = null; Q.choix = null; Q.pos = null; Q.msg = ''; render(); };
  const btnSuivant = lab => `<button id="tanext" class="primary" hidden onclick="Tanite.suivant()">${Q.i === Q.queue.length - 1 ? 'Voir le bilan' : lab}</button>`;
  const auto = id => { if (ORAL()) setTimeout(() => jouer(id), 250); };

  /* --- 1. 🧍 Place la fillette --------------------------------------------------
     Chaque manche montre un décor (une boîte, une boîte ouverte, deux boîtes...). L'élève
     glisse la fillette dans la scène, ou touche l'endroit où elle doit aller. On regarde où
     sont ses pieds pour savoir quel mot elle montre, puis elle se place bien (devant ou
     derrière la boîte, dedans...). */
  const DECORS = {
    sol: { d: [B(50, 12, 32)], mots: ['takut', 'nikan', 'utat', 'nashpat', 'minun'],
      zone: (x, y) => x >= 30 && x <= 70 ? (y >= 26 ? 'takut' : y >= 17 ? 'utat' : 'nikan') : x < 30 ? 'nashpat' : 'minun',
      pose: { takut: [G(50, 29, 42, 2)], utat: [G(50, 21, 38, 0)], nikan: [G(50, 3, 46, 2)], nashpat: [G(15, 10, 44)], minun: [G(85, 10, 44)] } },
    loin: { d: [B(78, 12, 24)], mots: ['pessish', 'upime', 'katak'],
      zone: (x, y) => x >= 47 && x <= 92 ? 'pres' : x < 34 ? 'katak' : null,
      pose: { pres: [G(58, 10, 44)], katak: [G(12, 10, 44), A(19, 66, 30)] } },
    ouverte: { d: [O(50, 10, 36), F(50, 10, 36)], mots: ['pitashue', 'unuitimit'],
      zone: (x, y) => x >= 34 && x <= 66 ? (y >= 14 ? 'pitashue' : null) : 'unuitimit',
      pose: { pitashue: [G(50, 12, 40)], unuitimit: [G(85, 9, 44)] } },
    haut: { d: [B(50, 52, 30)], mots: ['shipa'],
      zone: (x, y) => x >= 34 && x <= 66 && y < 20 ? 'shipa' : 'ailleurs',
      pose: { shipa: [G(50, 8, 40)] } },
    deux: { d: [B(29, 10, 24), B(71, 10, 24)], mots: ['tashtuit'],
      zone: (x, y) => x >= 42 && x <= 58 ? 'tashtuit' : 'ailleurs',
      pose: { tashtuit: [G(50, 9, 42)] } }
  };
  const decorDe = id => Object.keys(DECORS).find(k => DECORS[k].mots.includes(id));
  /* Le mot montré par une position (pres = pessish ou upime, les deux sont acceptés) */
  const bonne = (id, z) => z === id || (z === 'pres' && (id === 'pessish' || id === 'upime'));
  function posePour(dk, z, x, y) {
    const D = DECORS[dk];
    if (z && D.pose[z]) {
      if (dk === 'sol' || dk === 'ouverte') {
        /* À gauche ou à droite, la fillette reste du côté où on l'a mise */
        if (z === 'unuitimit') return [G(x < 50 ? 15 : 85, 9, 44)];
      }
      return D.pose[z];
    }
    return [G(Math.max(7, Math.min(93, x)), Math.max(2, Math.min(50, y)), 44, 2)];
  }
  function rPlace() {
    $('sceneTitle').textContent = 'Place la fillette';
    if (Q.i >= Q.queue.length) { bilan('Bien placée !'); return; }
    const id = Q.queue[Q.i], dk = decorDe(id), D = DECORS[dk];
    const fille = Q.pos ? posePour(dk, Q.pos.z, Q.pos.x, Q.pos.y) : [];
    $('drawingHelp').textContent = sans('consignes') ? '' : (ORAL() ? 'Écoute le mot. ' : 'Lis le mot. ') + 'Glisse la fillette dans l’image, ou touche l’endroit où elle doit aller. Puis touche « Vérifier ».';
    $('drawing').innerHTML = `<div class="jset taq">${tete('🧍 Place la fillette')}
      ${consigne(id)}
      <div class="taplace">
        <div class="tadepart" id="taDepart">${Q.pos ? '' : `<img class="tadrag" id="taDrag" src="${FILLE.src}" alt="La fillette : glisse-la dans l’image" draggable="false">`}</div>
        <div class="tazone" id="taZone">${scn([...D.d, ...fille.map(c => Object.assign({}, c, { cls: 'pose' }))], { id: 'taStage', label: 'Le décor' })}</div>
      </div>
      <p class="jacts"><button id="taverif" class="primary" ${Q.pos && !Q.rep ? '' : 'disabled'} onclick="Tanite.verifier()">✓ Vérifier</button>${btnSuivant('Mot suivant')}</p>
      <div id="tafb" class="feedback" role="status" aria-live="polite">${Q.msg || 'Où va la fillette ?'}</div></div>`;
    $('panel').innerHTML = '';
    if (Q.rep) { const n = $('tanext'); if (n) n.hidden = false; const v = $('taverif'); if (v) v.hidden = true; }
    glisser();
  }
  /* Pieds de la fillette en % de la scène (x depuis la gauche, y depuis le sol de l'image) */
  function pieds(stage, cx, by) {
    const r = stage.getBoundingClientRect();
    return { x: (cx - r.left) / r.width * 100, y: (r.bottom - by) / r.width * 100, dans: cx > r.left && cx < r.right && by > r.top - 20 && by < r.bottom + 20 };
  }
  function poser(x, y) {
    if (Q.rep) return;
    const id = Q.queue[Q.i], dk = decorDe(id), z = DECORS[dk].zone(x, y);
    Q.pos = { x, y, z }; Q.msg = '';
    rPlace();
    if (!z) fb(false, 'Mets-la plus clairement à un endroit.');
  }
  function glisser() {
    const stage = $('taStage'); if (!stage || Q.rep) return;
    /* Toucher la scène : la fillette va là (ses pieds à l'endroit touché) */
    stage.onclick = e => { if (Q.rep || Q.drag) return; const p = pieds(stage, e.clientX, e.clientY); poser(p.x, p.y); };
    const prise = el => {
      el.onpointerdown = e => {
        if (Q.rep) return; e.preventDefault(); e.stopPropagation();
        const r0 = el.getBoundingClientRect(), sr = stage.getBoundingClientRect();
        /* La fillette fantôme a la taille qu'elle aura dans la scène */
        const h = sr.width * 0.44, w = h * FILLE.r;
        const gx = e.clientX - (e.clientX - r0.left) / r0.width * w, gy = e.clientY - (e.clientY - r0.top) / r0.height * h;
        const dx = e.clientX - gx, dy = e.clientY - gy, x0 = e.clientX, y0 = e.clientY;
        let cl = null, moved = false;
        const mv = ev => {
          if (!moved && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 8) return;
          if (!moved) { moved = true; Q.drag = true; cl = document.createElement('img'); cl.src = FILLE.src; cl.className = 'tafantome'; cl.style.cssText = `position:fixed;pointer-events:none;z-index:60;width:${w}px;height:${h}px`; document.body.appendChild(cl); el.style.opacity = '.3'; }
          cl.style.left = (ev.clientX - dx) + 'px'; cl.style.top = (ev.clientY - dy) + 'px';
          const p = pieds(stage, ev.clientX - dx + w / 2, ev.clientY - dy + h);
          stage.classList.toggle('hover', p.dans);
        };
        const up = ev => {
          document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up);
          stage.classList.remove('hover'); if (cl) cl.remove(); el.style.opacity = '';
          setTimeout(() => { Q.drag = false; }, 0);
          if (!moved) { if (el.id === 'taDrag') fb(false, 'Glisse la fillette dans l’image, ou touche l’endroit où elle doit aller.'); return; }
          const p = pieds(stage, ev.clientX - dx + w / 2, ev.clientY - dy + h);
          if (p.dans) poser(Math.max(0, Math.min(100, p.x)), Math.max(0, Math.min(100, p.y)));
        };
        document.addEventListener('pointermove', mv); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
      };
    };
    const d = $('taDrag'); if (d) prise(d);
    stage.querySelectorAll('.tafille').forEach(prise);
  }
  function verifier() {
    if (Q.rep || !Q.pos) return;
    const id = Q.queue[Q.i], dk = decorDe(id), z = Q.pos.z, ok = bonne(id, z);
    Q.ess++;
    if (ok) {
      if (Q.ess === 1) Q.ok++; mark('ta_' + id, Q.ess === 1);
      Q.msg = `<strong>Oui !</strong> ${explique(id)}${z === 'pres' && frOn() ? ' Près ou à côté : les deux sont bons ici.' : ''}`;
      jouer(id);
    } else {
      const ou = z && M[z] ? ` Là, elle est <b lang="moe">${esc(M[z].innu)}</b>${frOn() ? ` (${esc(M[z].fr)})` : ''}.` : '';
      if (Q.ess === 1) { mark('ta_' + id, false); Q.msg = `<strong>Pas tout à fait.</strong>${ou} Essaie encore.`; Q.pos = null; rPlace(); fb(false, Q.msg); return; }
      const z2 = id === 'pessish' || id === 'upime' ? 'pres' : id;
      Q.pos = { x: 50, y: 10, z: z2 };
      Q.msg = `<strong>Voici où elle va.</strong>${ou} ${explique(id)}`;
    }
    Q.rep = true; rPlace(); fb(ok, Q.msg); montrerMot();
    const n = $('tanext'); if (n) { n.hidden = false; n.focus(); }
  }

  /* --- 2. 👀 Où est-elle ? : on entend ou on lit le mot, on touche la bonne image --- */
  function rOu() {
    $('sceneTitle').textContent = 'Où est-elle ?';
    if (Q.i >= Q.queue.length) { bilan('Bravo !'); return; }
    const id = Q.queue[Q.i];
    if (!Q.ord) { Q.ord = shuffle([id, ...leurres(id, POS)]); auto(id); }
    $('drawingHelp').textContent = sans('consignes') ? '' : (ORAL() ? 'Écoute le mot, ' : 'Lis le mot, ') + 'puis touche l’image qui montre où est la fillette.';
    $('drawing').innerHTML = `<div class="jset taq">${tete('👀 Où est-elle ?')}
      ${consigne(id)}
      <div class="tachoix" role="group" aria-label="Choisis l’image">${Q.ord.map(x => `<button type="button" data-id="${x}" onclick="Tanite.ouRep('${x}')">${sceneDe(x, { mini: true })}</button>`).join('')}</div>
      <div id="tafb" class="feedback" role="status" aria-live="polite">Quelle image va avec le mot ?</div><p>${btnSuivant('Mot suivant')}</p></div>`;
    $('panel').innerHTML = '';
  }
  function ouRep(x) {
    if (Q.rep) return; Q.rep = true;
    const id = Q.queue[Q.i], ok = x === id;
    if (ok) Q.ok++; mark('ta_' + id, ok);
    document.querySelectorAll('.tachoix button').forEach(b => { b.disabled = true; if (b.dataset.id === id) b.classList.add('good'); else if (b.dataset.id === x) b.classList.add('wrong'); });
    montrerMot();
    fb(ok, `${ok ? '<strong>Oui !</strong>' : '<strong>Pas tout à fait.</strong>'} ${explique(id)}`);
    const n = $('tanext'); if (n) { n.hidden = false; n.focus(); }
  }

  /* --- 3. 🔊 Quel mot ? : on voit l'image, on choisit le mot (écrit) ou le son (oral) --- */
  function rMot() {
    $('sceneTitle').textContent = 'Quel mot ?';
    if (Q.i >= Q.queue.length) { bilan('Bravo !'); return; }
    const id = Q.queue[Q.i], oral = ORAL();
    if (!Q.ord) Q.ord = shuffle([id, ...leurres(id, oral ? AVEC_SON : POS)]);
    $('drawingHelp').textContent = sans('consignes') ? '' : oral ? 'Regarde l’image. Écoute les trois sons, choisis celui qui dit où est la fillette, puis touche « Vérifier ».' : 'Regarde l’image, puis touche le mot qui dit où est la fillette.';
    $('drawing').innerHTML = `<div class="jset taq">${tete('🔊 Quel mot ?')}
      <div class="tamotscene">${sceneDe(id)}</div>
      <div class="tamots" role="group" aria-label="Choisis le ${oral ? 'son' : 'mot'}">${Q.ord.map((x, i) => oral
        ? `<button type="button" data-id="${x}" aria-pressed="${Q.choix === x}" onclick="Tanite.motSon('${x}')">🔊 Son ${i + 1}<small id="taM${i}" hidden lang="moe">${esc(M[x].innu)}</small></button>`
        : `<button type="button" data-id="${x}" lang="moe" onclick="Tanite.motRep('${x}')">${esc(cap(M[x].innu))}</button>`).join('')}</div>
      ${oral ? `<p class="jacts"><button id="taverif" class="primary" ${Q.choix && !Q.rep ? '' : 'disabled'} onclick="Tanite.motRep(null)">✓ Vérifier</button></p>` : ''}
      <div id="tafb" class="feedback" role="status" aria-live="polite">Quel mot va avec l’image ?</div><p>${btnSuivant('Image suivante')}</p></div>`;
    $('panel').innerHTML = '';
  }
  function motSon(x) {
    if (Q.rep) return; jouer(x); Q.choix = x;
    document.querySelectorAll('.tamots button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === x));
    const v = $('taverif'); if (v) v.disabled = false;
  }
  function motRep(x) {
    if (Q.rep) return; x = x || Q.choix; if (!x) return; Q.rep = true;
    const id = Q.queue[Q.i], ok = x === id;
    if (ok) Q.ok++; mark('ta_' + id, ok);
    document.querySelectorAll('.tamots button').forEach(b => { if (b.dataset.id === id) b.classList.add('good'); else if (b.dataset.id === x) b.classList.add('wrong'); if (!ORAL()) b.disabled = true; else b.onclick = () => jouer(b.dataset.id); });
    document.querySelectorAll('.tamots small').forEach(s => { s.hidden = false; });
    const v = $('taverif'); if (v) v.hidden = true;
    if (!ORAL()) jouer(id);
    fb(ok, `${ok ? '<strong>Oui !</strong>' : '<strong>Pas tout à fait.</strong>'} ${explique(id)}`);
    const n = $('tanext'); if (n) { n.hidden = false; n.focus(); }
  }

  /* --- 🎯 Trouver le repère et 🧩 Choisir le mot / le son ------------------------------
     Les activités communes à toutes les thématiques. La planche montre les douze images de
     « Où est la fillette ? », sans les mots. Trouver : on entend ou on lit le mot, on touche
     la bonne image. Choisir : une image est en orange, on choisit le mot (écrit) ou le son
     (oral) parmi quatre. */
  function planche(id, md) {
    const oral = ORAL();
    return `<div class="taseg tarep${md === 'find' ? ' tafind' : ''}" role="group" aria-label="Où est la fillette ?">${POS.map((x, i) => {
      const cls = [md === 'choose' && x === id ? 'tacible' : '', Q.rep && md === 'find' && x === id ? 'good' : '', Q.rep && md === 'find' && x === Q.choix && x !== id ? 'wrong' : ''].join(' ').trim();
      const lab = md === 'find' ? 'Image ' + (i + 1) : x === id ? 'L’image en orange' : 'Image ' + (i + 1);
      return `<button type="button" data-id="${x}"${cls ? ` class="${cls}"` : ''} ${md === 'find' && !Q.rep ? `onclick="Tanite.repTouche('${x}')"` : 'tabindex="-1"'} aria-label="${lab}">${sceneDe(x, { mini: true, label: '' })}${Q.rep && !oral && (md === 'choose' ? x === id : x === id || x === Q.choix) ? `<b lang="moe">${esc(M[x].innu)}</b>` : ''}</button>`;
    }).join('')}</div>`;
  }
  function rRepere() {
    const md = mode, find = md === 'find', N = Q.queue.length, oral = ORAL();
    $('sceneTitle').textContent = TANITE_SCENES.ta1.title;
    $('sceneWrap').hidden = true;
    if (Q.i >= N) { bilan(find ? 'Repères trouvés !' : 'Bravo !'); document.querySelector('main .grid').classList.add('solo'); return; }
    const id = Q.queue[Q.i];
    if (!Q.ord) {
      Q.ord = find ? [id] : shuffle([id, ...leurres(id, oral ? AVEC_SON : POS, 3)]);
      if (find) auto(id);
    }
    $('drawingHelp').textContent = sans('consignes') ? '' : find
      ? (oral ? 'Écoute le mot, puis touche l’image qui montre où est la fillette.' : 'Lis le mot, puis touche l’image qui montre où est la fillette.')
      : (oral ? 'Observe l’image en orange, écoute les choix, puis choisis le bon.' : 'Observe l’image en orange, puis choisis le mot innu.');
    $('drawing').innerHTML = planche(id, md) + (find ? '' : `<div class="tagrand">${sceneDe(id)}</div>`);
    const fr = frOn();
    const choix = find ? '' : oral
      ? `<div class="choices">${Q.ord.map((x, i) => `<button data-id="${x}" aria-pressed="${Q.choix === x}" onclick="Tanite.choixSon('${x}')">🔊 Choix ${'ABCD'[i]}</button>`).join('')}</div>${Q.rep ? '' : `<p><button id="taverif" class="primary" ${Q.choix ? '' : 'disabled'} onclick="Tanite.choixRep(null)">Valider mon choix</button></p>`}`
      : `<div class="choices">${Q.ord.map(x => `<button data-id="${x}" lang="moe" onclick="Tanite.choixRep('${x}')">${esc(cap(M[x].innu))}</button>`).join('')}</div>`;
    $('panel').innerHTML = `<span class="pill">Question ${Q.i + 1} / ${N}</span><div class="progress"><div style="width:${Q.i / N * 100}%"></div></div>
      <h2>${find ? (oral ? 'Écoute : où est la fillette ?' : 'Où est la fillette ?') : oral ? 'Écoute les choix : lequel correspond à l’image orange ?' : 'Quel mot correspond à l’image orange ?'}</h2>
      ${find ? `<div class="taq">${consigne(id)}</div>` : ''}${fr && find ? `<p class="translation">${esc(M[id].fr)}</p>` : ''}
      ${choix}
      <div id="tafb" class="feedback" role="status" aria-live="polite">${find ? 'Touche la bonne image sur la planche.' : oral ? 'Touche chaque choix pour l’écouter, puis valide.' : 'Choisis une réponse.'}</div>
      <p>${btnSuivant('Question suivante')}</p><p class="small">Sans limite de temps. Après chaque réponse, le jeu montre la bonne image et le bon mot.</p>`;
    if (Q.rep) { fb(Q.bon, Q.msg); montrerMot(); const n = $('tanext'); if (n) n.hidden = false; }
    if (!find && Q.rep) document.querySelectorAll('#panel .choices button').forEach(b => { const x = b.dataset.id; if (x === id) b.classList.add('good'); else if (x === Q.choix) b.classList.add('wrong'); b.onclick = () => jouer(x); if (oral) b.textContent += ' · ' + M[x].innu; });
  }
  function repondre(x) {
    const id = Q.queue[Q.i], ok = x === id;
    Q.rep = true; Q.choix = x; Q.bon = ok; if (ok) Q.ok++; mark('ta_' + id, ok);
    Q.msg = `${ok ? '<strong>Oui !</strong>' : '<strong>Pas tout à fait.</strong>'} ${explique(id)}`;
    rRepere(); jouer(id);
    const n = $('tanext'); if (n) n.focus();
  }
  function repTouche(x) { if (!Q.rep) repondre(x); }
  function choixSon(x) {
    if (Q.rep) return; jouer(x); Q.choix = x;
    document.querySelectorAll('#panel .choices button').forEach(b => b.setAttribute('aria-pressed', b.dataset.id === x));
    const v = $('taverif'); if (v) v.disabled = false;
  }
  function choixRep(x) { if (Q.rep) return; x = x || Q.choix; if (x) repondre(x); }

  /* --- 4. 📦 Bouge ! : en classe, avec une vraie boîte. Pas de points. --- */
  function rBouge() {
    $('sceneTitle').textContent = 'Bouge !';
    if (Q.i >= Q.queue.length) { bilan('Bravo, tout le monde !', false); return; }
    const id = Q.queue[Q.i];
    if (!Q.ord) { Q.ord = [id]; auto(id); }
    $('drawingHelp').textContent = sans('consignes') ? '' : 'Prends une vraie boîte (ou une chaise). ' + (ORAL() ? 'Écoute le mot' : 'Lis le mot') + ', puis place-toi comme il le dit. Touche « Montrer » pour voir la réponse.';
    $('drawing').innerHTML = `<div class="jset taq">${tete('📦 Bouge !')}
      ${consigne(id)}
      <div class="tabouge" id="taRep">${Q.rep ? sceneDe(id) : '<p class="small">Où te places-tu par rapport à la boîte ?</p>'}</div>
      <div id="tafb" class="feedback" role="status" aria-live="polite">${Q.rep ? explique(id) : ''}</div>
      <p class="jacts">${Q.rep ? '' : '<button class="primary" onclick="Tanite.montrer()">👀 Montrer</button>'}<button id="tanext" class="${Q.rep ? 'primary' : ''}" onclick="Tanite.suivant()">${Q.i === Q.queue.length - 1 ? 'Terminer' : 'Mot suivant'}</button></p></div>`;
    $('panel').innerHTML = '';
    if (Q.rep) montrerMot();
  }
  function montrer() { Q.rep = true; rBouge(); const n = $('tanext'); if (n) n.focus(); }

  /* Lexique de la thématique */
  function lexique() {
    const ligne = w => `<tr><td lang="moe">${esc(w.innu)}</td><td>${esc(w.fr)}</td><td>—</td><td>${w.verbe ? 'Verbe' : 'Particule'}</td><td>—</td><td>${w.audio ? `<button onclick="Tanite.jouer('${w.id}')" aria-label="Écouter ${esc(w.innu)}">🔊</button>` : '—'}</td></tr>`;
    return [...TANITE_MOTS.filter(w => !w.verbe), ...TANITE_LEX, ...TANITE_MOTS.filter(w => w.verbe)].map(ligne).join('');
  }

  /* ======================= Branchement dans le jeu ======================= */
  function render() {
    const D = $('drawing');
    D.classList.remove('gdraw', 'pdraw', 'sdraw', 'adraw', 'wide', 'caldays', 'calmonths', 'jdraw', 'psdraw', 'lidraw');
    const grid = document.querySelector('main .grid');
    if (mode === 'explore') { grid.classList.remove('solo'); rExplorer(); return; }
    if (mode === 'find' || mode === 'choose') { grid.classList.remove('solo'); D.classList.add('tadraw'); rRepere(); return; }
    D.classList.add('jdraw'); D.classList.remove('tadraw'); grid.classList.add('solo');
    if (mode === 'tplace') rPlace(); else if (mode === 'tou') rOu(); else if (mode === 'tmot') rMot(); else if (mode === 'tbouge') rBouge();
  }
  const compte = sc => (sc === 'ta2' ? BOITE.length : POS.length);
  const carte = () => POS.length + ' mots · takut, shipa, nikan, utat…';
  const ids = () => POS.map(id => 'ta_' + id);
  /* Fiches ajoutées à WORDS (index.html) : compte de l'À propos, recherche et « Jouer avec la langue ».
     Image : la scène de l'Explorer (img/ta/). Les verbes et pitukamit sont lexOnly (hors des jeux).
     Les scènes où la fillette est à côté de la boîte se ressemblent : groupeImg n'en garde qu'une par
     partie de « Trouve les paires ». */
  const COTE = ['pessish', 'upime', 'minun', 'nashpat', 'unuitimit'];
  const fiches = () => [
    ...TANITE_MOTS.map(w => ({ id: 'ta_' + w.id, innu: cap(w.innu), fr: w.fr, audio: w.audio, scene: w.verbe ? 'ta2' : 'ta1', img: 'img/ta/' + w.id + '.webp', variant: '', lexOnly: !!w.verbe, groupeImg: COTE.includes(w.id) ? 'ta_cote' : '' })),
    ...TANITE_LEX.map(w => ({ id: 'ta_' + w.id, innu: cap(w.innu), fr: w.fr, audio: w.audio, scene: 'ta1', variant: '', lexOnly: true }))
  ];
  /* Ouvrir un mot depuis la recherche (pitukamit : la fiche de pitashue, qui en parle) */
  const ouvrir = wid => { const id = wid.replace(/^ta_/, ''); choisir(id === 'pitukamit' ? 'pitashue' : id); };
  function choisir(id) { SEL[ici()] = id; rExplorer(); jouer(id); }

  return {
    render, init, lexique, compte, carte, ids, fiches, ouvrir, choisir, jouer, verifier, ouRep, motSon, motRep, montrer, suivant, repTouche, choixSon, choixRep,
    MOTS: TANITE_MOTS, SC,
    vignette: id => scn(SC[id], { label: '' })
  };
})();
