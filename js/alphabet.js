/* Meshkanau : tuile « Lettres et sons » (section « Comprendre la langue »).
   Explorer et six défis. Les données (SONS, DEBUTS…) et le découpeur sont dans js/sons.js.
   Principe : on fait toujours entendre un MOT ENTIER enregistré à Uashat, jamais une lettre seule.
   - Explorer, mode oral : des mots à écouter, regroupés par leur début entendu, et des contrastes.
   - Explorer, mode écrit : les 11 lettres (voyelles, consonnes) et les sons combinés (sh, ss, tsh, ᵘ).
   - Les surprises de l'écrit : ce qui ne se lit pas comme en français, la voyelle longue invisible…
   - Défis à l'oreille (oral et écrit) : Le même début, L'intrus à l'oreille, Quel son entends-tu ?
   - Défis de lecture (écrit) : La chasse aux lettres, Le son disparu, Mot en morceaux.
   Les fonctions du jeu (findWord, play, esc, ORAL, frOn, shuffle, mark, $) viennent de index.html. */

const ALPHA_ORAL = ['amd', 'ain', 'aqs'];
const ALPHA_ECRIT = ['ach', 'asd', 'amc'];
const ALPHA_MODES = [...ALPHA_ORAL, ...ALPHA_ECRIT];
const ALPHA_SCENES = { ab1: { title: 'Lettres et sons' }, ab2: { title: 'Les surprises de l’écrit' } };

/* Cartes « Les surprises ». ecritSeul : la carte parle de l'écrit, elle est cachée en mode oral. */
const ALPHA_SURPRISES = [
  { id: 'fr', ic: '🇫🇷', titre: 'Ça ne se lit pas comme en français', ecritSeul: true,
    ecrit: 'u se lit « ou » (Shumin : « choumine »). e se lit « é », jamais comme le e muet (Neshu). sh se lit « ch », ss se lit « s », jamais « z » (Missakᵘ), et tsh se lit « tch » (Tshinusheu).',
    mots: ['fl_grapes', 'fl_cabbage', 'b_horsefly', 'f_pike'] },
  { id: 'abs', ic: '🚫', titre: 'Les lettres qui n’existent pas', ecritSeul: true,
    ecrit: 'L’alphabet innu n’a que 11 lettres. Il n’y a pas de b, c, d, f, g, j, l, o, q, r, v, w, x, y ni z. On écrit Kuei, pas « Kwé »; on écrit k, jamais c ou q (Kakᵘ). Seule exception : sur un clavier qui n’a pas le petit ᵘ, on tape w à sa place.',
    mots: ['a_porcupine'] },
  { id: 'long', ic: '⏳', titre: 'La voyelle longue invisible',
    ecrit: 'On entend plus de voyelles qu’on n’en écrit : a, i et u peuvent être longues ou brèves, et l’écrit ne le montre pas (e est toujours longue). Deux mots peuvent donc s’écrire pareil et se dire autrement : mitush, c’est le tremble (l’arbre), avec un i long, mais aussi un radeau, avec un i bref. Mitshishu, c’est « un aigle » ou « il mange ». C’est pour ça qu’on écoute toujours le mot.',
    oral: 'Certains sons sont longs, d’autres très courts. Parfois, seule la longueur change le sens du mot. C’est pour ça qu’on écoute bien, puis qu’on répète.',
    mots: ['ar_aspen'] },
  { id: 'w', ic: '〰️', titre: 'Le u qui glisse',
    ecrit: 'Devant une autre voyelle, le u se dit souvent comme un w : Uapush, Uau, Uapimin. C’est la même lettre u : on n’écrit jamais w.',
    oral: 'Écoute le début de ces mots : il glisse, un peu comme « oua ».',
    mots: ['a_hare', 'cu_egg', 'fl_apple'] },
  { id: 'souffle', ic: '💨', titre: 'Le petit souffle de la fin',
    ecrit: 'Le petit ᵘ se trouve seulement à la fin d’un mot, après k, m, sh ou t : un petit souffle, comme un u presque dit (Kakᵘ, Atikᵘ, Mashkᵘ). Au pluriel, il grandit : Atikᵘ → Atikuat.',
    oral: 'À la fin de certains mots, écoute le tout petit souffle, comme un « ou » presque dit.',
    mots: ['a_porcupine', 'a_caribou', 'a_bear'] },
  { id: 'doux', ic: '🪶', titre: 'p, t et k plus doux au milieu', valider: true,
    ecrit: 'Entre deux voyelles, p, t et k se disent souvent plus doucement, presque comme b, d et g (Napatat, Tekanep, Matamekᵘ). On écrit quand même p, t et k.',
    oral: 'Au milieu de certains mots, des sons deviennent plus doux. Écoute bien le milieu du mot.',
    mots: ['fl_potato', 'cu_pancake', 'f_brooktrout2'] },
  { id: 'debut', ic: '🤫', titre: 'Le a du début qui s’efface', valider: true,
    ecrit: 'Au début de certains mots, le a se dit à peine, ou pas du tout, selon la personne : Atikᵘ, Atimᵘ, Amishkᵘ. On l’écrit toujours.',
    oral: 'Au début de certains mots, le premier son est très léger. Écoute : on l’entend à peine.',
    mots: ['a_caribou', 'g_g1_1', 'a_beaver'] },
  { id: 'n', ic: '✳️', titre: 'Le ń des pronoms', ecritSeul: true,
    ecrit: 'Dans quelques mots, surtout les pronoms, on voit un n avec un accent : Niń (moi), Tshiń (toi). Ce n’est pas une lettre de plus : selon la communauté, ce son se dit n, l ou autrement. À Uashat, on dit n.',
    mots: ['p_nin', 'p_tshin'] }
];

const Alpha = (() => {
  let S = { sel: 'a', grp: 'm', sur: 'long', kb: '', kbT: null };
  let G = null;
  const W = id => findWord(id);
  const N = { amd: 6, ain: 6, aqs: 6, ach: 5, asd: 8, amc: 6 };
  const NOMS = { amd: '👂 Le même début', ain: '👂 L’intrus à l’oreille', aqs: '👂 Quel son entends-tu ?', ach: '🔍 La chasse aux lettres', asd: '🧩 Le son disparu', amc: '🧱 Mot en morceaux' };
  const CONSIGNES = {
    amd: 'Écoute les trois mots. Touche les deux mots qui commencent pareil, puis vérifie.',
    ain: 'Écoute les quatre mots. Un seul ne commence pas comme les autres : touche-le, puis vérifie.',
    aqs: 'Écoute le mot mystère. Touche l’image qui commence par le même son, puis vérifie.',
    ach: 'Touche tous les mots où tu trouves ce son, puis vérifie.',
    asd: 'Écoute le mot. Glisse ou touche le son qui manque.',
    amc: 'Écoute le mot. Glisse ou touche les morceaux dans le bon ordre pour le reconstruire.'
  };
  const sonTxt = id => { const s = Sons.son(id); return s ? s.g : id; };
  const typeTxt = { v: 'Voyelle', c: 'Consonne', x: 'Son combiné' };
  const typeCls = { v: 'tv', c: 'tc', x: 'tx' };
  const say = (id, slow) => play(id, !!slow, 'sg');
  const corpus = (o) => Sons.corpus(WORDS.filter(w => (themeOf(w.scene) || {}).id && !['genre', 'pluriel', 'pronoms'].includes(themeOf(w.scene).id)), o);
  /* Joue une suite de mots, une seule à la fois */
  let seqId = 0;
  function seq(ids) {
    const my = ++seqId; let i = 0;
    const nx = () => { if (my !== seqId || i >= ids.length) return; say(ids[i++]); if (player) player.addEventListener('ended', () => setTimeout(nx, 380), { once: true }); };
    nx();
  }
  /* Consigne dite en français par le navigateur (synthèse vocale) : pour jouer sans lire */
  function dire(t) {
    try { const s = window.speechSynthesis; if (!s) return; s.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'fr-CA'; const v = s.getVoices().find(v => /^fr-CA/i.test(v.lang)) || s.getVoices().find(v => /^fr/i.test(v.lang)); if (v) u.voice = v; u.rate = .95; s.speak(u); } catch (e) {}
  }
  const consBtn = m => `<button class="aconsigne" onclick="Alpha.dire('${m}')" aria-label="Écouter la consigne en français">🔊 Consigne</button>`;
  /* Mot écrit, avec le son id mis en évidence */
  function hl(innu, id, cls) {
    return Sons.decouper(innu).map(p => p.id && id && p.id === id ? `<mark class="ahl ${cls || ''}">${esc(p.g)}</mark>` : esc(p.g)).join('');
  }
  const img = (w, alt) => w && w.img ? `<img src="${w.img}" alt="${alt === undefined ? esc(w.fr) : esc(alt)}" loading="lazy">` : '';

  /* ======================= Rendu général ======================= */
  function render() {
    const D = $('drawing');
    D.classList.add('adraw'); D.classList.remove('gdraw', 'pdraw', 'sdraw', 'wide', 'caldays', 'calmonths');
    $('sceneWrap').hidden = mode !== 'explore';
    if (mode === 'explore') { if (scene === 'ab2') renderSurprises(); else if (ORAL()) renderEcoute(); else renderLettres(); return; }
    if (!G || G.m !== mode) init(mode);
    if (G.vide) { renderVide(); return; }
    ({ amd: rEcoute, ain: rEcoute, aqs: rQuel, ach: rChasse, asd: rDisparu, amc: rMorceaux })[mode]();
  }

  /* ======================= Explorer · écrit : la planche des lettres ======================= */
  function renderLettres() {
    $('sceneTitle').textContent = 'Lettres et sons · Innu-kapapeikushteshiti';
    $('drawingHelp').textContent = 'Touche une lettre ou un son combiné pour voir des mots où on le trouve, et les écouter. 11 lettres, mais plus de sons : sh, ss et tsh s’écrivent avec plusieurs lettres et se disent en un seul son.';
    $('drawing').innerHTML = `<div class="abd">${SONS_RANGEES.map(r => `<section class="arow ${typeCls[r.id]}"><h3>${esc(r.titre)}${r.innu ? ` <small lang="moe">${esc(r.innu)}</small>` : ''}</h3><div class="ameds">${r.ids.map(id => { const s = Sons.son(id); return `<button class="amed ${typeCls[s.type]} ${S.sel === id ? 'on' : ''} ${s.seul === false ? 'jamais' : ''}" onclick="Alpha.sel('${id}')" aria-pressed="${S.sel === id}" aria-label="${s.type === 'x' ? 'Son combiné' : 'Lettre'} ${esc(s.g)}"><b class="alet">${esc(s.aff)}</b></button>`; }).join('')}</div></section>`).join('')}<p class="abs">Pas dans l’alphabet innu : <span class="alet">${SONS_ABSENTES.join(' ')}</span></p></div>`;
    const s = Sons.son(S.sel), fr = frOn(), ex = Sons.exemples(S.sel, corpus({ audio: true, img: true }), 3), cov = Sons.couverture(corpus()).find(r => r.id === S.sel);
    let corps = '';
    if (S.sel === 's') corps = `<p>Le s ne s’écrit jamais seul. Il fait toujours partie d’un son combiné :</p><p class="ajump">${['sh', 'ss', 'tsh'].map(x => `<button class="amed tx mini" onclick="Alpha.sel('${x}')"><b class="alet">${x}</b></button>`).join('')}</p>`;
    else if (!ex.length) corps = `<p class="soonmsg">🔇 Mot à venir : ${S.sel === 'h' ? 'par exemple <b lang="moe">ehe</b> (« oui »), à enregistrer à Uashat' : 'aucun mot enregistré pour l’instant'}.</p>`;
    else corps = `<div class="aex">${ex.map(w => `<div class="aexw">${img(w)}<div><p class="aword" lang="moe">${hl(w.innu, S.sel, typeCls[s.type])}</p>${fr ? `<p class="small">${esc(w.fr)}</p>` : ''}</div><button class="mini" onclick="Alpha.say('${w.id}')" aria-label="Écouter ${esc(w.innu)}">🔊</button><button class="mini" onclick="Alpha.say('${w.id}',1)" aria-label="Écouter lentement">🐢</button></div>`).join('')}</div>`;
    $('panel').innerHTML = `<span class="pill">🔤 Lettres et sons</span><div class="abig ${typeCls[s.type]}"><span class="alet">${esc(s.aff)}</span><small>${typeTxt[s.type]}${s.type === 'x' ? ` · ${s.id === 'ᵘ' ? 'le petit u en haut' : s.g.length + ' lettres, un seul son'}` : ''}</small></div><p>${esc(s.ecrit)}</p>${corps}${s.piege ? `<p class="apiege"><b>Attention :</b> ${esc(s.piege)}</p>` : ''}${cov && S.sel !== 's' ? `<p class="small">Dans ${cov.mots} mot${cov.mots > 1 ? 's' : ''} de Meshkanau, dont ${cov.sonImg} avec un son de Uashat et une image.</p>` : ''}<p class="small">Mots de Meshkanau découpés automatiquement en sons. Les exemples et les explications restent à valider avec une personne locutrice de Uashat.</p>`;
  }

  /* ======================= Explorer · oral : écouter les débuts ======================= */
  function grpMots(k, n) { const d = DEBUTS[k]; const ws = d.mots.map(W).filter(w => w && w.audio && w.img); const ref = ws.find(w => w.id === d.ref); return [ref, ...ws.filter(w => w !== ref)].filter(Boolean).slice(0, n || 99); }
  function renderEcoute() {
    $('sceneTitle').textContent = 'Écoute les débuts de mots';
    $('drawingHelp').textContent = 'Chaque carte réunit deux mots qui commencent par le même son. Touche une image pour l’entendre, ▶ pour entendre les deux. Touche la carte pour en écouter d’autres.';
    $('drawing').innerHTML = `<div class="agrps">${Object.keys(DEBUTS).map((k, i) => { const ws = grpMots(k, 2); return `<div class="agrp ${S.grp === k ? 'on' : ''}" style="--gc:${GC[k]}"><div class="agimgs">${ws.map((w, j) => `<button class="agimg" onclick="Alpha.grp('${k}');Alpha.say('${w.id}')" aria-label="Carte ${i + 1}, image ${j + 1}">${img(w, '')}</button>`).join('')}</div><div class="agbar"><button class="mini" onclick="Alpha.grp('${k}');Alpha.seq(['${ws.map(w => w.id).join("','")}'])" aria-label="Écouter les deux mots de la carte ${i + 1}">▶ 🔊🔊</button>${ORAL() ? '' : `<b class="alet">${esc(DEBUTS[k].g)}</b>`}</div></div>`; }).join('')}</div>`;
    const k = S.grp, ws = grpMots(k, 4), c = (DEBUTS_CONTRASTES.find(p => p.includes(k)) || [k, DEBUTS_VOISINS[k][0]]), autre = c[0] === k ? c[1] : c[0], ra = W(DEBUTS[k].ref), rb = W(DEBUTS[autre].ref);
    $('panel').innerHTML = `<span class="pill">👂 Écoute les débuts</span><div class="aplay">${ws.map((w, j) => `<button class="agimg big" style="--gc:${GC[k]}" onclick="Alpha.say('${w.id}')" aria-label="Image ${j + 1}">${img(w, '')}</button>`).join('')}</div><p class="audio big"><button class="primary" onclick="Alpha.seq(['${ws.map(w => w.id).join("','")}'])">🔊 Écouter tous les mots</button></p><p class="oralhint">Ces mots commencent par le même son. Écoute, puis répète le début.</p><h3 class="ah3">Écoute la différence</h3><div class="aplay duo"><button class="agimg big" style="--gc:${GC[k]}" onclick="Alpha.say('${ra.id}')" aria-label="Premier mot">${img(ra, '')}</button><span class="avs" aria-hidden="true">≠</span><button class="agimg big" style="--gc:${GC[autre]}" onclick="Alpha.say('${rb.id}')" aria-label="Deuxième mot">${img(rb, '')}</button></div><p class="audio"><button onclick="Alpha.seq(['${ra.id}','${rb.id}'])">▶ 🔊 🔊 Écouter les deux</button></p><p class="small">Ces deux mots ne commencent pas par le même son. ${ORAL() ? '' : `(${esc(DEBUTS[k].g)} et ${esc(DEBUTS[autre].g)})`} Débuts de mots à valider à l’oreille avec une personne locutrice de Uashat.</p>`;
  }
  const GC = { m: '#17541b', n: '#2f6fb0', p: '#a8552b', k: '#7a4fa0', t: '#b07d12', sh: '#c2453a', tsh: '#0f7d78', w: '#5b6a63' };

  /* ======================= Explorer · les surprises ======================= */
  function renderSurprises() {
    const cartes = ALPHA_SURPRISES.filter(c => !(ORAL() && c.ecritSeul));
    if (!cartes.some(c => c.id === S.sur)) S.sur = cartes[0].id;
    $('sceneTitle').textContent = ORAL() ? 'Les surprises des sons' : 'Les surprises de l’écrit';
    $('drawingHelp').textContent = 'Touche une carte pour découvrir une surprise de la langue.';
    $('drawing').innerHTML = `<div class="asurs">${cartes.map(c => `<button class="asur ${S.sur === c.id ? 'on' : ''}" onclick="Alpha.sur('${c.id}')" aria-pressed="${S.sur === c.id}"><span class="asic" aria-hidden="true">${c.ic}</span><span>${esc(c.titre)}</span></button>`).join('')}</div>`;
    const c = cartes.find(x => x.id === S.sur), ws = c.mots.map(W).filter(Boolean), fr = frOn();
    $('panel').innerHTML = `<span class="pill">✨ Surprise</span><h2 class="ah2">${c.ic} ${esc(c.titre)}</h2><p>${esc(ORAL() ? c.oral : c.ecrit)}</p>${ws.length ? `<div class="aex">${ws.map((w, j) => `<div class="aexw">${img(w, ORAL() ? '' : w.fr)}<div>${ORAL() ? '' : `<p class="aword" lang="moe">${esc(w.innu)}</p>${fr ? `<p class="small">${esc(w.fr)}</p>` : ''}`}</div>${w.audio ? `<button class="mini" onclick="Alpha.say('${w.id}')" aria-label="Écouter ${ORAL() ? 'le mot ' + (j + 1) : esc(w.innu)}">🔊${w.phrase ? ' phrase' : ''}</button><button class="mini" onclick="Alpha.say('${w.id}',1)" aria-label="Écouter lentement">🐢</button>` : '<span class="small">🔇</span>'}</div>`).join('')}</div>` : ''}${c.valider ? '<p class="small">Explication à valider avec une personne locutrice de Uashat.</p>' : ''}<p class="small">Sources : guide orthographique d’innu-aimun.ca et Leçons d’innu (page À propos).</p>`;
  }

  /* ======================= Défis : préparation ======================= */
  const twinImg = (a, b) => a && b && (a.id === b.id || (a.img && a.img === b.img) || a.innu.toLowerCase() === b.innu.toLowerCase());
  function pickDistinct(ws, n, avoid) { const out = []; for (const w of shuffle(ws)) { if (out.length >= n) break; if (![...out, ...(avoid || [])].some(x => twinImg(x, w))) out.push(w); } return out; }
  function init(m) {
    S.kb = '';
    G = { m, step: 0, ok: 0, tries: 0, pick: [], done: false, msg: '', rounds: [], vide: false };
    const keys = Object.keys(DEBUTS), ok = k => grpMots(k).length >= 4;
    if (m === 'amd' || m === 'ain') {
      const k3 = m === 'amd' ? 2 : 3;
      const ks = shuffle(keys.filter(ok));
      for (let i = 0; i < N[m] && ks.length; i++) {
        const k = ks[i % ks.length], v = shuffle(DEBUTS_VOISINS[k].filter(ok))[0];
        const meme = pickDistinct(grpMots(k), k3), intr = pickDistinct(grpMots(v), 1, meme)[0];
        if (meme.length < k3 || !intr) continue;
        G.rounds.push({ k, v, meme: meme.map(w => w.id), intrus: intr.id, cartes: shuffle([...meme, intr].map(w => w.id)) });
      }
    } else if (m === 'aqs') {
      const ks = shuffle(keys.filter(ok));
      for (let i = 0; i < N[m] && ks.length; i++) {
        const k = ks[i % ks.length], nOpt = i < 3 ? 2 : 3;
        const vs = shuffle(DEBUTS_VOISINS[k].filter(ok)).slice(0, nOpt - 1);
        const myst = shuffle(grpMots(k).filter(w => w.id !== DEBUTS[k].ref && !twinImg(w, W(DEBUTS[k].ref))))[0];
        if (!myst || vs.length < nOpt - 1) continue;
        G.rounds.push({ k, myst: myst.id, opts: shuffle([k, ...vs]) });
      }
    } else if (m === 'ach') {
      const C = corpus({ img: true }), cibles = shuffle(['sh', 'tsh', 'ss', 'ᵘ', 't', 'k', 'm', 'n', 'p', 'u', 'e']);
      for (const id of cibles) {
        if (G.rounds.length >= N[m]) break;
        const pos = C.filter(w => Sons.contient(w.innu, id)), trap = C.filter(w => Sons.piege(w.innu, id)), neg = C.filter(w => !Sons.contient(w.innu, id) && !Sons.piege(w.innu, id));
        const nPos = 2 + Math.floor(Math.random() * 2), P = pickDistinct(pos, nPos), T = pickDistinct(trap, Math.min(2, 6 - nPos - 1), P), Ng = pickDistinct(neg, 6 - P.length - T.length, [...P, ...T]);
        if (P.length < 2 || P.length + T.length + Ng.length < 6) continue;
        G.rounds.push({ id, bons: P.map(w => w.id), pieges: T.map(w => w.id), cartes: shuffle([...P, ...T, ...Ng].map(w => w.id)) });
      }
    } else if (m === 'asd') {
      const C = shuffle(corpus({ audio: true, img: true })), pref = ['tsh', 'sh', 'ss', 'ᵘ'], used = [];
      for (const w of C) {
        if (G.rounds.length >= N[m]) break;
        if (w.innu.length > 13 || used.some(x => twinImg(x, w))) continue;
        const parts = Sons.decouper(w.innu), cand = parts.map((p, i) => ({ p, i })).filter(x => x.p.id && SONS_VOISINS[x.p.id]);
        const want = G.rounds.length % 2 === 0 ? cand.filter(x => pref.includes(x.p.id)) : cand.filter(x => !pref.includes(x.p.id) && x.i > 0);
        const c = shuffle(want.length ? want : cand)[0];
        if (!c) continue;
        const bon = c.p.id, opts = shuffle([bon, ...SONS_VOISINS[bon].filter(x => x !== bon).slice(0, 3)]);
        used.push(w); G.rounds.push({ w: w.id, parts, pos: c.i, bon, opts });
      }
    } else if (m === 'amc') {
      const C = shuffle(corpus({ audio: true, img: true })), used = [];
      for (const w of C) {
        if (G.rounds.length >= N[m]) break;
        const parts = Sons.decouper(w.innu), tiles = parts.filter(p => p.id);
        if (tiles.length < 4 || tiles.length > 8 || used.some(x => twinImg(x, w))) continue;
        if (G.rounds.length < 2 && !tiles.some(p => ['tsh', 'sh', 'ss'].includes(p.id))) continue;
        used.push(w);
        G.rounds.push({ w: w.id, parts, bank: shuffle(tiles.map((p, i) => ({ g: p.g.toLowerCase(), i }))), slots: [] });
      }
    }
    if (!G.rounds.length) G.vide = true;
    G.N = G.rounds.length;
    if (ALPHA_ORAL.includes(m) && G.rounds.length) setTimeout(() => { if (G && G.m === m && G.step === 0) jouerManche(); }, 300);
  }
  function jouerManche() {
    const r = G.rounds[G.step]; if (!r) return;
    if (G.m === 'amd' || G.m === 'ain') seq(r.cartes); else if (G.m === 'aqs') say(r.myst); else if (G.m === 'asd' || G.m === 'amc') say(r.w);
  }
  function renderVide() {
    $('sceneTitle').textContent = NOMS[mode];
    $('drawing').innerHTML = '';
    $('drawingHelp').textContent = '';
    $('panel').innerHTML = `<span class="pill">${NOMS[mode]}</span><h2>Pas encore assez de mots</h2><p>Ce défi a besoin de mots enregistrés à Uashat, avec une image.</p><button class="primary" onclick="setMode('explore')">Explorer les lettres et les sons</button>`;
  }
  function entete(m) {
    return `<span class="pill">${NOMS[m]} · ${G.step + 1} / ${G.N}</span><div class="progress"><div style="width:${G.step / G.N * 100}%"></div></div>`;
  }
  function bilan() {
    $('drawing').innerHTML = `<div class="abilan"><b>${G.ok} / ${G.N}</b><span aria-hidden="true">${G.ok === G.N ? '🌟' : G.ok >= G.N / 2 ? '👍' : '👂'}</span></div>`;
    $('drawingHelp').textContent = 'Défi terminé !';
    $('panel').innerHTML = `<span class="pill">Défi terminé</span><h2 class="word">${G.ok} / ${G.N}</h2><p>Bonnes réponses au premier essai.</p><p class="small">Un score ne prouve pas la maîtrise. Retourne écouter les mots dans 🔎 Explorer, puis rejoue.</p><button class="primary" onclick="setMode(mode)" aria-label="Rejouer">🔁 Rejouer</button> <button onclick="setMode('explore')" aria-label="Explorer">🔎 Explorer</button>`;
  }
  function next() { G.step++; G.tries = 0; G.pick = []; G.done = false; G.msg = ''; G.reveal = false; S.kb = ''; render(); if (G.step < G.N && G.m !== 'ach') setTimeout(jouerManche, 250); }
  const fb = (ok, txt) => `<p class="afb ${ok === true ? 'ok' : ok === false ? 'bad' : ''}" role="status"><span aria-hidden="true">${ok === true ? '✅' : ok === false ? '🔁' : ''}</span> ${txt}</p>`;
  const nextBtn = () => `<button class="primary anext" onclick="Alpha.next()" aria-label="Suivant">➜ Suivant</button>`;

  /* ======================= Le même début · L'intrus à l'oreille ======================= */
  function rEcoute() {
    if (G.step >= G.N) { bilan(); return; }
    const r = G.rounds[G.step], amd = G.m === 'amd', need = amd ? 2 : 1;
    $('sceneTitle').textContent = NOMS[G.m];
    $('drawingHelp').textContent = amd ? 'Touche une image pour l’entendre et la choisir. Choisis les deux qui commencent pareil.' : 'Touche une image pour l’entendre et la choisir. Choisis celle qui ne commence pas comme les autres.';
    $('drawing').innerHTML = `<div class="acards n${r.cartes.length}">${r.cartes.map((id, i) => { const w = W(id), on = G.pick.includes(id); let cls = on ? 'on' : ''; if (G.done) cls = (amd ? r.meme.includes(id) : id === r.intrus) ? 'good' : (on ? 'bad' : 'dim'); return `<button class="acard ${cls}" onclick="Alpha.tap('${id}')" aria-pressed="${on}" aria-label="Image ${i + 1}">${img(w, G.done && !ORAL() ? w.innu : '')}<i aria-hidden="true">🔊</i>${G.done && !ORAL() ? `<span class="acw" lang="moe">${hl(w.innu, null)}</span>` : ''}</button>`; }).join('')}</div>`;
    const pret = G.pick.length === need;
    $('panel').innerHTML = `${entete(G.m)}<p class="aconsigne-t">${CONSIGNES[G.m]}</p><p class="abtns">${consBtn(G.m)} <button onclick="Alpha.jouer()" aria-label="Écouter tous les mots">▶ 🔊 Tous les mots</button></p>${G.done ? '' : `<p><button class="primary acheck" onclick="Alpha.verif()" ${pret ? '' : 'disabled'} aria-label="Vérifier">✓ Vérifier</button></p>`}${G.msg}${G.done ? nextBtn() : ''}`;
  }
  function tapCarte(id) {
    if (G.done) return; say(id);
    const amd = G.m === 'amd', i = G.pick.indexOf(id);
    if (i >= 0) G.pick.splice(i, 1); else { G.pick.push(id); if (G.pick.length > (amd ? 2 : 1)) G.pick.shift(); }
    G.msg = ''; render();
  }
  function verifEcoute() {
    const r = G.rounds[G.step], amd = G.m === 'amd';
    const ok = amd ? G.pick.length === 2 && G.pick.every(id => r.meme.includes(id)) : G.pick[0] === r.intrus;
    G.tries++;
    if (ok) { if (G.tries === 1) G.ok++; G.done = true; mark(r.meme[0], G.tries === 1); G.msg = fb(true, amd ? 'Bravo ! Écoute : ces deux mots commencent pareil.' : 'Bravo ! Celui-là ne commence pas comme les autres.'); render(); seq(amd ? r.meme : [...r.meme.slice(0, 1), r.intrus]); return; }
    if (G.tries >= 2) { G.done = true; mark(r.meme[0], false); G.msg = fb(false, amd ? 'Les deux mots qui commencent pareil sont en vert. Écoute-les.' : 'L’intrus est en vert. Écoute la différence.'); render(); seq(amd ? r.meme : [r.meme[0], r.intrus]); return; }
    G.pick = []; G.msg = fb(false, 'Pas tout à fait. Écoute encore les mots, puis essaie de nouveau.'); render();
  }

  /* ======================= Quel son entends-tu ? ======================= */
  function rQuel() {
    if (G.step >= G.N) { bilan(); return; }
    const r = G.rounds[G.step], m = W(r.myst);
    $('sceneTitle').textContent = NOMS.aqs;
    $('drawingHelp').textContent = 'Le mot mystère est caché. Écoute-le, puis touche l’image qui commence par le même son.';
    $('drawing').innerHTML = `<div class="aqs"><button class="amyst ${G.done ? 'shown' : ''}" onclick="Alpha.say('${m.id}')" aria-label="Écouter le mot mystère">${G.done ? img(m, ORAL() ? '' : m.innu) : '<span aria-hidden="true">❓</span>'}<i aria-hidden="true">🔊</i></button><div class="aopts n${r.opts.length}">${r.opts.map((k, i) => { const w = W(DEBUTS[k].ref), on = G.pick[0] === k; let cls = on ? 'on' : ''; if (G.done) cls = k === r.k ? 'good' : on ? 'bad' : 'dim'; return `<button class="aopt ${cls}" style="--gc:${GC[k]}" onclick="Alpha.opt('${k}')" aria-pressed="${on}" aria-label="Choix ${i + 1}">${img(w, '')}${ORAL() ? '' : `<b class="alet">${esc(DEBUTS[k].g)}</b>`}</button>`; }).join('')}</div></div>`;
    $('panel').innerHTML = `${entete('aqs')}<p class="aconsigne-t">${CONSIGNES.aqs}</p><p class="abtns">${consBtn('aqs')} <button class="primary" onclick="Alpha.say('${m.id}')" aria-label="Écouter le mot mystère">🔊 ❓ Mot mystère</button></p>${G.done ? '' : `<p><button class="primary acheck" onclick="Alpha.verif()" ${G.pick.length ? '' : 'disabled'} aria-label="Vérifier">✓ Vérifier</button></p>`}${G.msg}${G.done && !ORAL() ? `<p class="aword" lang="moe">${hl(m.innu, Sons.decouper(m.innu)[0].id)}</p>` : ''}${G.done ? nextBtn() : ''}`;
  }
  function opt(k) { if (G.done) return; say(DEBUTS[k].ref); G.pick = [k]; G.msg = ''; render(); }
  function verifQuel() {
    const r = G.rounds[G.step], ok = G.pick[0] === r.k; G.tries++;
    if (ok || G.tries >= 2) { if (ok && G.tries === 1) G.ok++; G.done = true; mark(r.myst, ok && G.tries === 1); G.msg = fb(ok, ok ? 'Bravo ! Le mot mystère commence comme celui-là.' : 'Le bon choix est en vert. Écoute les deux mots.'); render(); seq([r.myst, DEBUTS[r.k].ref]); return; }
    G.pick = []; G.msg = fb(false, 'Pas tout à fait. Écoute encore le mot mystère.'); render();
  }

  /* ======================= La chasse aux lettres (écrit) ======================= */
  function rChasse() {
    if (G.step >= G.N) { bilan(); return; }
    const r = G.rounds[G.step], s = Sons.son(r.id), fr = frOn();
    $('sceneTitle').textContent = NOMS.ach;
    $('drawingHelp').textContent = 'Touche les mots qui contiennent ce son. Touche 🔊 pour entendre un mot.';
    $('drawing').innerHTML = `<div class="achs">${r.cartes.map(id => { const w = W(id), on = G.pick.includes(id), bon = r.bons.includes(id); let cls = on ? 'on' : ''; if (G.done) cls = bon ? (on ? 'good' : 'miss') : (on ? 'bad' : 'dim'); return `<div class="ach ${cls}"><button class="achb" onclick="Alpha.chasse('${id}')" aria-pressed="${on}">${img(w)}<span class="aword" lang="moe">${G.done ? hl(w.innu, r.id, typeCls[s.type]) : esc(w.innu)}</span>${fr ? `<span class="small">${esc(w.fr)}</span>` : ''}${G.done && r.pieges.includes(id) ? `<span class="apiegetag">${esc(PIEGE_TAG[r.id] || '')}</span>` : ''}</button>${w.audio ? `<button class="mini asnd" onclick="Alpha.say('${id}')" aria-label="Écouter ${esc(w.innu)}">🔊</button>` : ''}</div>`; }).join('')}</div>`;
    $('panel').innerHTML = `${entete('ach')}<p class="aconsigne-t">${CONSIGNES.ach}</p><div class="abig ${typeCls[s.type]} sm"><span class="alet">${esc(s.g)}</span><small>${typeTxt[s.type]}</small></div><p class="small">${esc(s.ecrit)}</p>${G.done ? '' : `<p><button class="primary acheck" onclick="Alpha.verif()" ${G.pick.length ? '' : 'disabled'}>✓ Vérifier</button></p>`}${G.msg}${G.done ? nextBtn() : ''}`;
  }
  const PIEGE_TAG = { t: 'tsh ≠ t', sh: 'tsh ≠ sh', u: 'ᵘ ≠ u' };
  const PIEGE_TXT = { t: 'Le t de tsh ne compte pas : tsh est un seul son, différent de t.', sh: 'Le sh de tsh ne compte pas : tsh est un autre son.', u: 'Le petit ᵘ de la fin n’est pas le u.' };
  function chasse(id) { if (G.done) return; const i = G.pick.indexOf(id); if (i >= 0) G.pick.splice(i, 1); else G.pick.push(id); G.msg = ''; render(); }
  function verifChasse() {
    const r = G.rounds[G.step], manque = r.bons.filter(id => !G.pick.includes(id)), trop = G.pick.filter(id => !r.bons.includes(id)), ok = !manque.length && !trop.length;
    G.tries++;
    const piegeTrop = trop.some(id => r.pieges.includes(id));
    if (ok || G.tries >= 2) { if (ok && G.tries === 1) G.ok++; G.done = true; r.bons.forEach(id => mark(id, ok)); G.msg = fb(ok, ok ? 'Bravo ! Tous les mots sont trouvés.' : 'Les mots qui contiennent ce son sont maintenant en évidence.') + (r.pieges.length && PIEGE_TXT[r.id] ? `<p class="apiege"><b>Piège :</b> ${esc(PIEGE_TXT[r.id])}</p>` : ''); render(); return; }
    G.msg = fb(false, (manque.length && trop.length ? 'Il manque des mots, et certains ne vont pas.' : manque.length ? `Il manque ${manque.length} mot${manque.length > 1 ? 's' : ''}.` : `${trop.length} mot${trop.length > 1 ? 's ne vont' : ' ne va'} pas.`) + (piegeTrop ? ' ' + esc(PIEGE_TXT[r.id] || '') : '') + ' Essaie de nouveau.');
    render();
  }

  /* ======================= Le son disparu (écrit) ======================= */
  function rDisparu() {
    if (G.step >= G.N) { bilan(); return; }
    const r = G.rounds[G.step], w = W(r.w), fr = frOn();
    $('sceneTitle').textContent = NOMS.asd;
    $('drawingHelp').textContent = 'Écoute le mot, puis choisis le son qui manque. Au clavier, tape le son (w pour ᵘ).';
    const mot = r.parts.map((p, i) => i === r.pos ? `<span class="aslot ${G.done ? (G.reveal ? 'rev' : 'good') : ''}">${G.done ? esc(p.g) : '?'}</span>` : esc(p.g)).join('');
    $('drawing').innerHTML = `<div class="asd"><div class="asdimg">${img(w)}</div><p class="aword big" lang="moe" aria-label="Mot avec un son manquant">${mot}</p>${fr ? `<p class="small">${esc(w.fr)}</p>` : ''}<p class="audio"><button onclick="Alpha.say('${w.id}')">🔊 Écouter</button> <button onclick="Alpha.say('${w.id}',1)">🐢 Lentement</button></p></div>`;
    $('panel').innerHTML = `${entete('asd')}<p class="aconsigne-t">${CONSIGNES.asd}</p><div class="atiles">${r.opts.map(o => `<button class="atile ${G.pick.includes(o) ? (o === r.bon ? 'good' : 'bad') : ''} ${G.done && o === r.bon ? 'good' : ''}" data-o="${esc(o)}" onclick="Alpha.choix('${o}')" ${G.done ? 'disabled' : ''} aria-label="Son ${esc(o)}"><span class="alet">${esc(o)}</span></button>`).join('')}</div><p class="small akb">⌨️ Au clavier : tape le son (sh, tsh, ss…; w pour ᵘ).${S.kb ? ` <b class="alet">${esc(S.kb)}</b>…` : ''}</p>${G.msg}${G.done ? nextBtn() : ''}`;
  }
  function choix(o) {
    if (G.done) return; const r = G.rounds[G.step]; if (G.pick.includes(o)) return;
    G.pick.push(o); G.tries++;
    if (o === r.bon) { if (G.tries === 1) G.ok++; G.done = true; mark(r.w, G.tries === 1); G.msg = fb(true, `Bravo ! Il manquait <b class="alet">${esc(r.bon)}</b>.${Sons.son(r.bon).type === 'x' && r.bon !== 'ᵘ' ? ' Plusieurs lettres, un seul son.' : ''}`); render(); say(r.w); return; }
    if (G.tries >= 2) { G.done = true; G.reveal = true; mark(r.w, false); G.msg = fb(false, `Il manquait <b class="alet">${esc(r.bon)}</b>. Écoute le mot encore une fois.`); render(); say(r.w); return; }
    G.msg = fb(false, 'Pas ce son-là. Écoute encore le mot.'); render();
  }

  /* ======================= Mot en morceaux (écrit) ======================= */
  function rMorceaux() {
    if (G.step >= G.N) { bilan(); return; }
    const r = G.rounds[G.step], w = W(r.w), fr = frOn(), tiles = r.parts.filter(p => p.id);
    $('sceneTitle').textContent = NOMS.amc;
    $('drawingHelp').textContent = 'Glisse ou touche les morceaux dans l’ordre. Touche un morceau placé pour le retirer. tsh, sh et ss comptent pour un seul morceau.';
    let k = 0;
    const slots = r.parts.map(p => { if (!p.id) return `<span class="afix">${esc(p.g)}</span>`; const j = k++, b = r.slots[j]; let cls = b ? 'on' : ''; if (G.done) cls = G.reveal ? 'rev' : 'good'; else if (G.bad && G.bad.includes(j)) cls += ' bad'; return `<button class="aslotb ${cls}" data-j="${j}" onclick="Alpha.retire(${j})" ${b === undefined || G.done ? 'disabled' : ''} aria-label="Case ${j + 1}${b ? ' : ' + esc(b.g) : ''}">${G.done ? esc(tiles[j].g.toLowerCase()) : b ? esc(b.g) : ''}</button>`; }).join('');
    $('drawing').innerHTML = `<div class="asd"><div class="asdimg">${img(w)}</div><div class="aslots" lang="moe">${slots}</div>${G.done ? `<p class="aword big" lang="moe">${esc(w.innu)}</p>` : ''}${fr ? `<p class="small">${esc(w.fr)}</p>` : ''}<p class="audio"><button onclick="Alpha.say('${w.id}')">🔊 Écouter</button> <button onclick="Alpha.say('${w.id}',1)">🐢 Lentement</button></p></div>`;
    const used = new Set(r.slots.filter(Boolean).map(b => b.k));
    $('panel').innerHTML = `${entete('amc')}<p class="aconsigne-t">${CONSIGNES.amc}</p><div class="atiles">${r.bank.map((b, i) => `<button class="atile ${used.has(i) ? 'used' : ''}" data-i="${i}" onclick="Alpha.place(${i})" ${used.has(i) || G.done ? 'disabled' : ''} aria-label="Morceau ${esc(b.g)}"><span class="alet">${esc(b.g)}</span></button>`).join('')}</div><p class="small akb">⌨️ Au clavier : tape les sons dans l’ordre (w pour ᵘ), ⌫ pour retirer.${S.kb ? ` <b class="alet">${esc(S.kb)}</b>…` : ''}</p>${G.done ? '' : `<p><button class="primary acheck" onclick="Alpha.verif()" ${r.slots.filter(Boolean).length === tiles.length ? '' : 'disabled'}>✓ Vérifier</button> <button onclick="Alpha.vider()" ${r.slots.length ? '' : 'disabled'}>↺ Recommencer</button></p>`}${G.msg}${G.done ? nextBtn() : ''}`;
  }
  function place(i, cible) {
    if (G.done) return; const r = G.rounds[G.step], n = r.parts.filter(p => p.id).length;
    /* cible : la case où le morceau a été glissé, si elle est libre; sinon la première case libre */
    let j = 0; if (cible >= 0 && cible < n && !r.slots[cible]) j = cible; else while (r.slots[j]) j++;
    if (j >= n) return;
    r.slots[j] = { g: r.bank[i].g, k: i }; G.bad = []; G.msg = ''; render();
  }
  function retire(j) { if (G.done) return; const r = G.rounds[G.step]; r.slots[j] = undefined; G.bad = []; G.msg = ''; render(); }
  function vider() { if (G.done) return; G.rounds[G.step].slots = []; G.bad = []; G.msg = ''; render(); }
  function verifMorceaux() {
    const r = G.rounds[G.step], tiles = r.parts.filter(p => p.id).map(p => p.g.toLowerCase());
    const bad = tiles.map((t, j) => r.slots[j] && r.slots[j].g === t ? -1 : j).filter(j => j >= 0), ok = !bad.length;
    G.tries++;
    if (ok || G.tries >= 3) { if (ok && G.tries === 1) G.ok++; G.done = true; G.reveal = !ok; mark(r.w, ok && G.tries === 1); G.msg = fb(ok, ok ? `Bravo ! ${tiles.length} morceaux, ${tiles.length} sons.` : 'Voici le mot reconstruit. Écoute-le encore une fois.'); render(); say(r.w); return; }
    G.bad = bad; G.msg = fb(false, `${bad.length} morceau${bad.length > 1 ? 'x ne sont pas' : ' n’est pas'} à la bonne place (en orange). Écoute le mot lentement.`); render();
  }

  /* ======================= Clavier (Le son disparu, Mot en morceaux) ======================= */
  function clavier(e) {
    if (typeof theme === 'undefined' || theme !== 'alphabet' || !G || !['asd', 'amc'].includes(mode) || G.step >= G.N) return;
    if (e.ctrlKey || e.metaKey || e.altKey || (e.target && /INPUT|TEXTAREA|SELECT/.test(e.target.tagName))) return;
    if (e.key === 'Enter') { if (G.done) { e.preventDefault(); next(); } else if (mode === 'amc') { e.preventDefault(); verif(); } return; }
    if (e.key === 'Backspace' && mode === 'amc' && !G.done) { e.preventDefault(); const r = G.rounds[G.step]; let j = r.slots.length - 1; while (j >= 0 && !r.slots[j]) j--; if (j >= 0) retire(j); return; }
    if (G.done || !/^[a-zA-Zńᵘ'’´]$/.test(e.key)) return;
    e.preventDefault();
    clearTimeout(S.kbT);
    S.kb += e.key;
    const r = G.rounds[G.step], norm = Sons.normaliser(S.kb);
    const dispo = mode === 'asd' ? r.opts.filter(o => !G.pick.includes(o)) : r.bank.map((b, i) => ({ b, i })).filter(x => !r.slots.some(s => s && s.k === x.i)).map(x => x.b.g);
    const exact = dispo.includes(norm), plus = dispo.some(o => o !== norm && o.startsWith(norm));
    const prendre = () => { const v = Sons.normaliser(S.kb); S.kb = ''; if (mode === 'asd') choix(v); else { const x = r.bank.findIndex((b, i) => b.g === v && !r.slots.some(s => s && s.k === i)); if (x >= 0) place(x); else render(); } };
    if (exact && !plus) prendre();
    else if (exact) { render(); S.kbT = setTimeout(prendre, 700); }
    else if (plus) render();
    else { S.kb = ''; G.msg = fb(false, 'Ce son n’est pas parmi les choix.'); render(); }
  }
  document.addEventListener('keydown', clavier);

  function verif() { ({ amd: verifEcoute, ain: verifEcoute, aqs: verifQuel, ach: verifChasse, amc: verifMorceaux })[G.m](); }

  /* ======================= Pour la page À propos et le lexique ======================= */
  function motsTuile() { const ids = new Set([...SONS.flatMap(s => s.vedettes), ...Object.values(DEBUTS).flatMap(d => d.mots)]); return [...ids].map(W).filter(Boolean); }
  function points() {
    const cov = Sons.couverture(corpus()), faibles = cov.filter(r => r.id !== 's' && r.sonImg < 3);
    return [
      'Faire valider à l’oreille, avec Hubert Lessart, les huit groupes « début entendu » des défis d’écoute (m, n, p, k, t, sh, tsh et le u dit comme un w) et leurs mots-repères. Liste dans docs/alphabet-validation.md.',
      'Faire valider avec Noëlla Mckenzie ou Virginie Michel les mots innus de la tuile : Innu-kapapeikushteshiti (l’alphabet), Kauashkamueshiti (les voyelles, fiche P2), Kananapeushteshiti (les consonnes, fiche P3), tirés des titres des fiches d’innu-aimun.ca.',
      'Vérifier les explications marquées « à valider » : p, t et k plus doux entre deux voyelles, et le a du début qui s’efface. Les homographes (mitush : tremble ou radeau; mitshishu : aigle ou il mange) viennent de la page « Voyelles longues / voyelles brèves » d’innu-aimun.ca.',
      'Mots-vedettes de chaque lettre : choisis parmi les mots de Meshkanau qui ont un son de Uashat et une image. Le a n’est jamais montré au début d’un mot (le a initial peut s’effacer).',
      ...faibles.map(r => `Son « ${r.id} » : ${r.sonImg} mot avec son et image. ${r.id === 'h' ? 'Enregistrer ehe (« oui ») et d’autres mots avec un h entre deux voyelles.' : r.id === 'ń' ? 'Les pronoms (Niń, Tshiń…) n’ont pas d’enregistrement du mot seul.' : ''}`),
      'Rapport complet : node outils/couverture-sons.js → docs/alphabet-couverture.md.'
    ];
  }

  return {
    render, init, dire: m => dire(CONSIGNES[m] || m), say: (id, slow) => say(id, slow), seq,
    sel: id => { S.sel = id; render(); const ex = Sons.exemples(id, corpus({ audio: true, img: true }), 1)[0]; if (ex) say(ex.id); },
    grp: k => { if (S.grp !== k) { S.grp = k; render(); } },
    sur: id => { S.sur = id; render(); },
    tap: tapCarte, opt, chasse, choix, place, retire, vider, verif, next, jouer: jouerManche,
    motsTuile, points, modes: ALPHA_MODES, ecrit: ALPHA_ECRIT
  };
})();
