/* Meshkanau : le possessif des noms dépendants (phase 3, déc. 2026)
   ----------------------------------------------------------------------------
   Tuile « À qui ? » de « Comprendre la langue », placée après « Un ou plusieurs ? ».
   Plan retenu avec les enseignants d'innu-aimun (8 déc. 2026) :
   - trois personnes seulement : Niń (moi), Tshiń (toi), Uiń (lui, elle);
   - 3A : le corps (10 noms inanimés dépendants, NID) : seul le préfixe change;
   - 3B : la famille (10 noms animés dépendants, NAD) : avec Uiń, le nom prend
     aussi -a (marque de l'obviatif, page « Noms dépendants » d’innu-aimun.ca);
   - les personnages sont ceux de la thématique famille et des pronoms :
     la fillette au chandail orange parle (Niń), le garçon est la personne à qui
     elle parle (Tshiń), la femme au chandail vert est la personne dont elle
     parle (Uiń). Images : img/pr_nin.webp, img/pr_tshin.webp, img/pr_uin.webp;
   - cinq défis : À qui ? (oral et écrit), Le bon mot, Le bon préfixe,
     Range les mots (écrit), À toi de dire (production orale, oral et écrit :
     l'élève dit le mot à voix haute, puis vérifie avec le son de Uashat,
     le mot écrit ou son enseignant).
   Hors phase 3 : notre, votre, leur, le possessif au pluriel, le -im des
   objets ordinaires.

   AUCUNE FORME N'EST GÉNÉRÉE PAR LE JEU : chaque forme est écrite ici à la main,
   avec sa source, et reste « à valider » tant qu'Hubert Lessart, Noëlla Mckenzie
   ou Virginie Michel ne l'ont pas confirmée (docs/possessif-validation.md).
   Les parties d'une forme sont séparées par | : préfixe | mot | fin.
     'ni|shtikuan'   → ni- (préfixe de Niń) + shtikuan
     'u|mish|a'      → u- (préfixe de Uiń) + mish + -a (obviatif)
     '|ukum|a'       → devant u, le u- de Uiń se fond dans le mot (fiche G8-f)
   Les sons : seuls les enregistrements de Uashat déjà présents dans le jeu sont
   repris (la forme de Uiń pour le corps, la forme de Niń pour la famille).
   Les fonctions $, esc, ORAL, frOn, shuffle, mark, audioUrl, findWord, startTheme,
   setScene, setMode, render, modesPermis, sans, CL viennent de index.html.
   ---------------------------------------------------------------------------- */

const POSS_MODES = ['pqui', 'pdis', 'ppre', 'prange', 'pdire'];
const POSS_ECRIT = ['pdis', 'ppre', 'prange'];
const POSS_SCENES = { ps1: { title: 'Uiau · Le corps' }, ps2: { title: 'Kautishkuemit · La famille' }, ps3: { title: 'Le corps et la famille ensemble' } };

/* Les trois personnes */
const POSS_PERS = {
  nin: { pron: 'Niń', fr: 'moi', det: 'mon, ma', qui: 'la personne qui parle', img: 'img/ps_nin.webp', pfx: 'ni-', g: 'n1',
    scene: 'La fillette parle d’elle-même : c’est à elle.' },
  tshin: { pron: 'Tshiń', fr: 'toi', det: 'ton, ta', qui: 'la personne à qui on parle', img: 'img/ps_tshin.webp', pfx: 'tshi-', g: 'n2',
    scene: 'La fillette parle au garçon : c’est à lui, la personne à qui elle parle.' },
  uin: { pron: 'Uiń', fr: 'lui, elle', det: 'son, sa', qui: 'la personne dont on parle', img: 'img/ps_uin.webp', pfx: 'u-', g: 'n3',
    scene: 'La fillette parle d’une autre personne : c’est à elle, la personne dont elle parle.' }
};
const POSS_ORDRE = ['nin', 'tshin', 'uin'];

const POSS_SRC = {
  nd: 'innu-aimun.ca, « Noms dépendants » (tableau Niń, Tshiń, Uiń)',
  nd_url: 'https://innu-aimun.ca/francais/grammaire/noms/noms-dependants/',
  im: 'innu-aimun.ca, « Possessif du nom animé avec -im » (nitauassim, tshitauassim, utauassima)',
  sc: 'Structures comparées de l’innu et du français (innu-aimun.ca, 2018) : nitun, tshitun, utun',
  gl: 'Glossaire des termes linguistiques (innu-aimun.ca, 2010) : nishit « mon pied », tshikuss « ton fils »',
  g8: 'Préfixe choisi selon la fiche G8-f : ni-, tshi-, u- devant une consonne; n-, tsh-, u- devant u; nit-, tshit-, ut- devant une autre voyelle',
  g9: 'Fiche G9-f « Les noms animés dépendants »',
  l6: 'Leçons d’innu, leçon 6 : ûtâuia (son père)',
  py: 'P.-Y. Comtois, « Tshekuan etutamin » : nimushum, tshimushum, umushuma',
  ob: 'innu-aimun.ca, « L’obviation » : les noms animés possédés par une troisième personne prennent toujours l’obviatif (u tapishkakana)',
  ob_url: 'https://innu-aimun.ca/francais/grammaire/noms/obviation/'
};

/* 3A · Le corps : noms inanimés dépendants (NID). Le mot de la thématique Le corps est la forme de Uiń. */
const POSS_CORPS = [
  { id: 'head', base: 'la tête', f: ['ni|shtikuan', 'tshi|shtikuan', 'u|shtikuan'], fr: ['Ma tête', 'Ta tête', 'Sa tête'], src: ['nd'] },
  { id: 'eye', base: 'l’œil', f: ['ni|ssishikᵘ', 'tshi|ssishikᵘ', 'u|ssishikᵘ'], fr: ['Mon œil', 'Ton œil', 'Son œil'], src: ['g8'] },
  { id: 'ear', base: 'l’oreille', f: ['ni|tukai', 'tshi|tukai', 'u|tukai'], fr: ['Mon oreille', 'Ton oreille', 'Son oreille'], src: ['g8'] },
  { id: 'nose', base: 'le nez', f: ['ni|shkush', 'tshi|shkush', 'u|shkush'], fr: ['Mon nez', 'Ton nez', 'Son nez'], src: ['g8'] },
  { id: 'mouth', base: 'la bouche', f: ['ni|tun', 'tshi|tun', 'u|tun'], fr: ['Ma bouche', 'Ta bouche', 'Sa bouche'], src: ['sc'] },
  { id: 'tongue', base: 'la langue', f: ['ni|tenni', 'tshi|tenni', 'u|tenni'], fr: ['Ma langue', 'Ta langue', 'Sa langue'], src: ['g8'] },
  { id: 'arm', base: 'le bras', f: ['ni|shpitun', 'tshi|shpitun', 'u|shpitun'], fr: ['Mon bras', 'Ton bras', 'Son bras'], src: ['g8'] },
  { id: 'leg', base: 'la jambe', f: ['ni|shkat', 'tshi|shkat', 'u|shkat'], fr: ['Ma jambe', 'Ta jambe', 'Sa jambe'], src: ['g8'] },
  { id: 'foot', base: 'le pied', f: ['ni|shit', 'tshi|shit', 'u|shit'], fr: ['Mon pied', 'Ton pied', 'Son pied'], src: ['gl', 'g8'] },
  { id: 'back', base: 'le dos', f: ['ni|shpishkun', 'tshi|shpishkun', 'u|shpishkun'], fr: ['Mon dos', 'Ton dos', 'Son dos'], src: ['g8'] }
];

/* 3B · La famille : noms animés dépendants (NAD). Le mot de la thématique La famille est la forme de Niń.
   Avec Uiń, le nom prend -a (obviatif). */
const POSS_FAMILLE = [
  { id: 'fa_mother', base: 'la mère', f: ['ni|kaui', 'tshi|kaui', 'u|kaui|a'], fr: ['Ma mère', 'Ta mère', 'Sa mère'], src: ['g8', 'l6'] },
  { id: 'fa_father', base: 'le père', f: ['n|utaui', 'tsh|utaui', '|utaui|a'], fr: ['Mon père', 'Ton père', 'Son père'], src: ['g8', 'l6'] },
  { id: 'fa_grandmother', base: 'la grand-mère', f: ['n|ukum', 'tsh|ukum', '|ukum|a'], fr: ['Ma grand-mère', 'Ta grand-mère', 'Sa grand-mère'], src: ['g8'] },
  { id: 'fa_grandfather', base: 'le grand-père', f: ['ni|mushum', 'tshi|mushum', 'u|mushum|a'], fr: ['Mon grand-père', 'Ton grand-père', 'Son grand-père'], src: ['py', 'g8'] },
  { id: 'fa_obrother', base: 'le grand frère', f: ['ni|shtesh', 'tshi|shtesh', 'u|shtesh|a'], fr: ['Mon grand frère', 'Ton grand frère', 'Son grand frère'], src: ['g9'] },
  { id: 'fa_osister', base: 'la grande sœur', f: ['ni|mish', 'tshi|mish', 'u|mish|a'], fr: ['Ma grande sœur', 'Ta grande sœur', 'Sa grande sœur'], src: ['nd'] },
  { id: 'fa_ysibling', base: 'le petit frère ou la petite sœur', f: ['ni|shim', 'tshi|shim', 'u|shim|a'], fr: ['Mon petit frère ou ma petite sœur', 'Ton petit frère ou ta petite sœur', 'Son petit frère ou sa petite sœur'], src: ['g9'] },
  { id: 'fa_uncle', base: 'l’oncle', f: ['n|ukumish', 'tsh|ukumish', '|ukumish|a'], fr: ['Mon oncle', 'Ton oncle', 'Son oncle'], src: ['g8'] },
  { id: 'fa_aunt', base: 'la tante', f: ['ni|tuss', 'tshi|tuss', 'u|tuss|a'], fr: ['Ma tante', 'Ta tante', 'Sa tante'], src: ['g8'] },
  { id: 'fa_child', base: 'l’enfant', f: ['nit|auassim', 'tshit|auassim', 'ut|auassim|a'], fr: ['Mon enfant', 'Ton enfant', 'Son enfant'], src: ['im'] }
];

/* Formes confirmées par l'équipe : ajouter ici « id:personne » (ex. 'head:nin') après validation */
const POSS_VALIDE = [];

const Possessif = (() => {
  const SUP = 'ᵘ';
  const est = t => t === 'possessif';
  const MOTS = {};
  [...POSS_CORPS.map(m => ({ ...m, th: 'corps', g: 'I' })), ...POSS_FAMILLE.map(m => ({ ...m, th: 'famille', g: 'A' }))].forEach(m => { MOTS[m.id] = m; });
  const liste = sc => sc === 'ps1' ? POSS_CORPS.map(m => MOTS[m.id]) : sc === 'ps2' ? POSS_FAMILLE.map(m => MOTS[m.id]) : Object.values(MOTS);
  const scCour = () => (typeof scene !== 'undefined' && POSS_SCENES[scene]) ? scene : 'ps1';
  const imgDe = m => { const w = findWord(m.id) || {}; return w.simg || w.img || ''; };
  const iP = p => POSS_ORDRE.indexOf(p);

  /* Une forme : texte, parties pour js/morpho.js, son, statut */
  function forme(m, p) {
    const i = iP(p), [pf, b, fin] = m.f[i].split('|'), P = POSS_PERS[p];
    const parts = [pf && { t: pf, k: 'pfx', g: P.g }, { t: b, k: 'base' }, fin && { t: fin, k: 'obv', g: 'ob' }].filter(Boolean);
    const innu = (pf + b + (fin || '')), Innu = innu[0].toUpperCase() + innu.slice(1);
    if (parts[0]) parts[0] = { ...parts[0], t: parts[0].t[0].toUpperCase() + parts[0].t.slice(1) };
    else parts[0] = { ...parts[0], t: parts[0].t[0].toUpperCase() + parts[0].t.slice(1) };
    const w = findWord(m.id) || {};
    /* Le son existant correspond-il à cette forme ? */
    const norm = s => String(s || '').toLowerCase().replace(/ᵘ/g, 'u').replace(/w$/, 'u');
    let audio = '', note = '';
    if (w.audio && norm(w.innu) === norm(innu)) { audio = w.audio; note = w.audioNote || ''; }
    return { innu: Innu, parts, fr: m.fr[i], audio, note, pf: pf || '', b, fin: fin || '', fondu: !pf, statut: POSS_VALIDE.includes(m.id + ':' + p) ? 'validé' : 'à valider' };
  }
  const html = (m, p, plain) => plain ? esc(forme(m, p).innu) : Morpho.html(forme(m, p).parts);

  /* Son */
  let joueur = null;
  function jouer(id, p) {
    const m = MOTS[id]; if (!m) return; const f = forme(m, p); if (!f.audio) return;
    try { if (joueur) joueur.pause(); if (typeof player !== 'undefined' && player) player.pause(); joueur = new Audio(audioUrl({ audio: f.audio })); joueur.play().catch(() => { const n = $('notice'); if (n) n.textContent = 'Lecture audio impossible pour le moment (connexion Internet requise).'; }); } catch (e) { }
  }
  const sonBtn = (m, p, lab) => { const f = forme(m, p); return f.audio ? `<button type="button" class="mini" onclick="Possessif.jouer('${m.id}','${p}')" aria-label="Écouter ${ORAL() ? 'ce mot' : esc(f.innu)}">🔊${lab ? ' ' + lab : ''}</button>` : ''; };

  /* Carte d'une personne (personnages de la famille et des pronoms) */
  function persCard(p, opt = {}) {
    const P = POSS_PERS[p];
    return `<span class="pspers ${P.g}${opt.petit ? ' petit' : ''}"><img src="${P.img}" alt="" loading="lazy"><span class="pslab"><b lang="moe">${P.pron}</b><small>${P.fr}${opt.qui ? ' · ' + P.qui : ''}</small></span></span>`;
  }

  /* ======================= Explorer ======================= */
  let PERS = 'nin', SEL = null;
  function rExplorer() {
    const sc = scCour(), ws = liste(sc), D = $('drawing');
    if (!SEL || !ws.find(m => m.id === SEL)) SEL = ws[0].id;
    D.classList.add('psdraw');
    $('drawingHelp').textContent = sans('consignes') ? '' : 'Choisis une personne : Niń, Tshiń ou Uiń. Le début du mot change selon la personne à qui la chose appartient. Touche une image pour voir le mot.';
    D.innerHTML = `${persSeg('Possessif.setPers')}<p class="psscene small">${esc(POSS_PERS[PERS].scene)}</p>
      <div class="pgrid psgrid">${ws.map((m, i) => { const f = forme(m, PERS), soon = ORAL() && !f.audio; return `<button class="pcard ${SEL === m.id ? 'selected' : ''} ${soon ? 'soon' : ''}" onclick="Possessif.choisir('${m.id}')" aria-label="${ORAL() ? 'Image ' + (i + 1) : esc(f.innu + ' — ' + f.fr)}${soon ? ' (son à venir)' : ''}"><span class="pimgs n1"><img src="${imgDe(m)}" alt="" loading="lazy"></span>${ORAL() ? '' : `<span class="mword pw" data-psid="${m.id}">${html(m, PERS)}</span>`}</button>`; }).join('')}</div>`;
    rPanneau();
  }
  function persSeg(fn, cur = PERS) {
    return `<div class="seg psseg" role="radiogroup" aria-label="À qui ?">${POSS_ORDRE.map(p => `<button type="button" role="radio" aria-checked="${cur === p}" class="${POSS_PERS[p].g}" onclick="${fn}('${p}')"><b lang="moe">${POSS_PERS[p].pron}</b> <small>${POSS_PERS[p].fr}</small></button>`).join('')}</div>`;
  }
  function chips(m, p) {
    const f = forme(m, p), P = POSS_PERS[p], c = [];
    if (f.fondu) c.push(`<span class="nbchip psc ${P.g}"><b>u + u → u</b> : devant un mot qui commence par u, le u- de Uiń se fond dans le mot</span>`);
    else if (f.pf.toLowerCase() === 'n' || f.pf.toLowerCase() === 'tsh') c.push(`<span class="nbchip psc ${P.g}"><b>${esc(f.pf.toLowerCase())}-</b> : ${P.det} (${P.pron}). Devant u, ${p === 'nin' ? 'ni-' : 'tshi-'} devient ${esc(f.pf.toLowerCase())}-</span>`);
    else if (/t$/i.test(f.pf)) c.push(`<span class="nbchip psc ${P.g}"><b>${esc(f.pf.toLowerCase())}-</b> : ${P.det} (${P.pron}). Devant une voyelle, on ajoute un t</span>`);
    else c.push(`<span class="nbchip psc ${P.g}"><b>${esc(f.pf.toLowerCase())}-</b> : ${P.det} (${P.pron}, ${P.qui})</span>`);
    if (f.fin) c.push('<span class="nbchip psc ob"><b>+ a</b> : avec Uiń, un nom animé prend toujours -a (l’obviatif). Ce n’est pas un pluriel.</span>');
    else if (p === 'uin' && m.g === 'I') c.push('<span class="nbchip psc gi"><b>rien à la fin</b> : un nom inanimé ne prend pas -a avec Uiń</span>');
    return `<div class="nbchips">${c.join('')}</div>`;
  }

  /* Note « Pourquoi -a ? » (obviatif). Source : innu-aimun.ca, « L'obviation » (citée dans « À propos » et
     docs/possessif-validation.md, pas dans la fiche des élèves). Cachée si l'enseignant
     retire les indices grammaticaux dans le mode Classe. */
  function noteObv(m, p, ouvert) {
    if (p !== 'uin' || sans('gram')) return '';
    const f = forme(m, p), mot = esc(f.innu);
    if (m.g === 'A') return `<details class="psobv"${ouvert ? ' open' : ''}><summary>Pourquoi <b>-a</b> à la fin de <span lang="moe">${mot}</span> ?</summary>
      <p>Avec Uiń, on parle de deux personnes qui ne sont ni moi ni toi : la personne dont on parle, et ${esc(m.base)} de cette personne. Pour bien les distinguer, l’innu-aimun ajoute <b>-a</b> au nom de la deuxième. Cette marque s’appelle l’<b>obviatif</b>.</p>
      <p>Avec Uiń, un nom animé, comme tous les mots de la famille, prend toujours <b>-a</b>. Ce <b>-a</b> n’est pas un pluriel : <span lang="moe">${mot}</span> veut dire « ${esc(f.fr.toLowerCase())} ».</p></details>`;
    return `<details class="psobv"${ouvert ? ' open' : ''}><summary>Pourquoi pas de <b>-a</b> à la fin de <span lang="moe">${mot}</span> ?</summary>
      <p>Les mots du corps sont des noms inanimés. Avec Uiń, ils sont aussi à l’obviatif, mais cette marque ne se voit pas sur le nom : seul le début change (u-). Pour les mots de la famille, qui sont animés, on ajoute <b>-a</b> (par exemple <span lang="moe">Ukauia</span>, sa mère).</p></details>`;
  }
  function rPanneau() {
    const m = MOTS[SEL], f = forme(m, PERS), fr = frOn(), th = THEMES.find(t => t.id === m.th);
    const oral = ORAL();
    const mot = oral ? `${f.audio ? `<p class="audio"><button onclick="Possessif.jouer('${m.id}','${PERS}')">🔊 Écouter (Uashat)</button></p><p class="oralhint">Écoute, puis répète le mot à voix haute en montrant la bonne personne.</p>` : '<p class="soonmsg">🔇 Son à venir : cette forme n’a pas encore d’enregistrement de Uashat. Demande à ton enseignant de la dire.</p>'}<button class="showword" onclick="$('psShow').hidden=false;this.remove()">Afficher ce mot</button><h2 class="word" id="psShow" hidden lang="moe">${esc(f.innu)}</h2>`
      : `<h2 class="word mword" id="psWord" lang="moe" aria-label="${esc(f.innu.replace(/ᵘ/g, 'u'))}">${html(m, PERS)}</h2>${f.audio ? `<p class="audio"><button onclick="Possessif.jouer('${m.id}','${PERS}')">🔊 Écouter (Uashat)</button></p>${f.note ? `<p class="small">${esc(f.note)}</p>` : ''}` : '<p class="small">🔇 Son à venir : forme à enregistrer à Uashat.</p>'}${fr ? `<p class="translation">${esc(f.fr)}</p>` : '<button class="revealbtn" onclick="this.nextElementSibling.hidden=false;this.remove()">Afficher la traduction</button><p class="translation" hidden>' + esc(f.fr) + '</p>'}${chips(m, PERS)}${noteObv(m, PERS, true)}`;
    const trois = oral ? '' : `<div class="pstrois" role="group" aria-label="Les trois formes">${POSS_ORDRE.map(p => `<button type="button" class="${p === PERS ? 'active' : ''}" onclick="Possessif.setPers('${p}')">${persCard(p, { petit: true })}<span class="mword" lang="moe">${html(m, p)}</span>${fr ? `<small>${esc(m.fr[iP(p)])}</small>` : ''}</button>`).join('')}</div>`;
    $('panel').innerHTML = `<span class="pill">🔎 Explorer · ${m.g === 'A' ? 'nom animé dépendant (NAD)' : 'nom inanimé dépendant (NID)'}</span>
      <div class="psduo">${persCard(PERS, { qui: true })}<img class="psimg" src="${imgDe(m)}" alt="${esc(fr ? f.fr : '')}"></div>
      ${mot}${trois}
      <p class="small">${th ? `Ce mot vient de la thématique <button class="mini" onclick="Possessif.versTheme('${m.id}')">${esc(th.innu ? th.innu + ' · ' + th.name : th.name)}</button>.` : ''} Quand tu es prêt, lance un défi.</p>`;
  }

  /* ======================= Défis ======================= */
  let Q = { queue: [], i: 0, ok: 0, rep: false, st: 1, pf: null };
  const NQ = 8;
  /* File de questions : un mot et une personne. Les trois personnes reviennent à tour de rôle
     (dans un ordre mélangé), sans répéter un mot tant que c'est possible. On ne trie pas selon le son :
     les sons existants sont tous à la même personne (Uiń pour le corps, Niń pour la famille), ce qui
     donnerait toujours la même réponse à l'oral. Sans son, l'enseignant dit le mot. */
  function file(filtre) {
    const par = {}; POSS_ORDRE.forEach(p => par[p] = []);
    liste(scCour()).forEach(m => POSS_ORDRE.forEach(p => { if (!filtre || filtre(m, p)) par[p].push({ m, p }); }));
    POSS_ORDRE.forEach(p => par[p] = shuffle(par[p]));
    const out = [], vus = new Set();
    let tour = shuffle(POSS_ORDRE);
    while (out.length < NQ && POSS_ORDRE.some(p => par[p].length)) {
      if (!tour.length) tour = shuffle(POSS_ORDRE);
      const p = tour.shift(), L = par[p]; if (!L.length) continue;
      let k = L.findIndex(x => !vus.has(x.m.id)); if (k < 0) k = 0;
      const x = L.splice(k, 1)[0]; vus.add(x.m.id); out.push(x);
    }
    return out;
  }
  /* Le bon préfixe : seulement les mots où le préfixe est ni-, tshi- ou u- devant le même mot */
  const propre = m => m.f.every((s, i) => s.split('|')[0] === ['ni', 'tshi', 'u'][i]);
  function init(md) {
    Q = { queue: [], i: 0, ok: 0, rep: false, st: 1, pf: null, cards: null, pick: null, placed: {}, err: 0 };
    if (md === 'pqui' || md === 'pdis' || md === 'pdire') Q.queue = file();
    if (md === 'ppre') Q.queue = file(m => propre(m));
    if (md === 'prange') rangeDepart();
  }
  const tete = (lab) => { const N = Q.queue.length; return `<span class="pill">${lab} · ${Math.min(Q.i + 1, N)} / ${N}</span><div class="progress"><div style="width:${Q.i / N * 100}%"></div></div>`; };
  function bilan(titre, txt) {
    const N = Q.queue.length;
    $('drawing').innerHTML = `<div class="jset"><div class="jbilan"><h2>${titre}</h2><p><b>${Q.ok} / ${N}</b> ${mode === 'pdire' ? 'mots bien dits' : 'bonnes réponses du premier coup'}.</p><p class="small">${txt}</p><p class="jacts"><button class="primary" onclick="setMode('${mode}')">🔀 Nouveau défi</button><button onclick="setMode('explore')">🔎 Explorer les mots</button></p></div></div>`;
    $('panel').innerHTML = '';
    const b = document.querySelector('.jbilan .primary'); if (b) b.focus();
  }
  const RAPPEL = 'Niń : ni- (mon, ma). Tshiń : tshi- (ton, ta). Uiń : u- (son, sa). Avec Uiń, un nom animé, comme les mots de la famille, prend aussi -a à la fin.';
  function fb(ok, html) { const f = $('psfb'); if (f) { f.className = 'feedback ' + (ok ? 'good' : 'bad'); f.innerHTML = html; } const n = $('psnext'); if (n) { n.hidden = false; n.focus(); } }
  const suivant = () => { Q.i++; Q.rep = false; Q.st = 1; Q.pf = null; render(); };
  const motLong = (m, p) => `<b class="mword" lang="moe">${html(m, p)}</b>${frOn() ? ' : ' + esc(m.fr[iP(p)].toLowerCase()) : ''}`;

  /* --- 1. À qui ? (oral et écrit) : on entend ou on lit le mot, on montre la personne --- */
  function rQui() {
    $('sceneTitle').textContent = 'À qui ?';
    if (Q.i >= Q.queue.length) { bilan('Bravo !', RAPPEL); return; }
    const { m, p } = Q.queue[Q.i], f = forme(m, p), oral = ORAL();
    $('drawingHelp').textContent = sans('consignes') ? '' : oral ? 'Écoute le mot, puis touche la personne à qui la chose appartient.' : 'Lis le mot, puis touche la personne à qui la chose appartient. Regarde bien le début du mot.';
    const mot = oral ? (f.audio ? `<p class="audio psbig"><button onclick="Possessif.jouer('${m.id}','${p}')">🔊 Écouter le mot</button></p>` : `<p class="soonmsg">🔇 Son à venir : demande à ton enseignant de dire le mot.</p><button class="showword" onclick="$('psShow').hidden=false;this.remove()">Afficher le mot</button><h2 class="word" id="psShow" hidden lang="moe">${esc(f.innu)}</h2>`)
      : `<h2 class="word" lang="moe">${esc(f.innu)}</h2>${f.audio ? `<p class="audio"><button onclick="Possessif.jouer('${m.id}','${p}')">🔊 Écouter</button></p>` : ''}`;
    $('drawing').innerHTML = `<div class="jset psq">${tete('👆 À qui ?')}<div class="psduo"><img class="psimg" src="${imgDe(m)}" alt=""></div>${mot}
      <h3 class="psask">${frOn() ? `C’est ${esc(m.base)} de qui ?` : 'À qui est-ce ?'}</h3>
      <div class="pschoix" role="group" aria-label="Choisis la personne">${POSS_ORDRE.map(x => `<button type="button" data-p="${x}" onclick="Possessif.quiRep('${x}')">${persCard(x, { qui: true })}</button>`).join('')}</div>
      <div id="psfb" class="feedback" role="status" aria-live="polite">Niń, Tshiń ou Uiń ?</div><p><button id="psnext" class="primary" hidden onclick="Possessif.suivant()">${Q.i === Q.queue.length - 1 ? 'Voir le bilan' : 'Mot suivant'}</button></p></div>`;
    $('panel').innerHTML = '';
    if (oral && f.audio) setTimeout(() => jouer(m.id, p), 250);
  }
  function quiRep(x) {
    if (Q.rep) return; Q.rep = true;
    const { m, p } = Q.queue[Q.i], ok = x === p, P = POSS_PERS[p];
    if (ok) Q.ok++; mark(m.id, ok);
    document.querySelectorAll('.pschoix button').forEach(b => { b.disabled = true; if (b.dataset.p === p) b.classList.add('good'); else if (b.dataset.p === x) b.classList.add('wrong'); });
    const f = forme(m, p), pf = f.fondu ? 'u' : f.pf.toLowerCase();
    fb(ok, `${ok ? '<strong>Oui !</strong>' : `<strong>Pas tout à fait.</strong> C’est <b lang="moe">${P.pron}</b> (${P.fr}).`} ${motLong(m, p)}. ${ORAL() ? '' : `Le mot commence par <b>${esc(pf)}-</b>${f.fin ? ' et finit par <b>-a</b>' : ''}.`}`);
    if (f.audio && !ORAL()) jouer(m.id, p);
  }

  /* --- 2. Le bon mot (écrit) : on voit la personne et l'image, on choisit le mot --- */
  function rDis() {
    $('sceneTitle').textContent = 'Le bon mot';
    if (Q.i >= Q.queue.length) { bilan('Bien joué !', RAPPEL); return; }
    const { m, p } = Q.queue[Q.i], P = POSS_PERS[p];
    $('drawingHelp').textContent = sans('consignes') ? '' : 'Regarde à qui appartient la chose, puis choisis le mot qui le dit.';
    if (!Q.ordre) Q.ordre = {};
    const ord = Q.ordre[Q.i] || (Q.ordre[Q.i] = shuffle(POSS_ORDRE));
    $('drawing').innerHTML = `<div class="jset psq">${tete('🗣️ Le bon mot')}<div class="psduo">${persCard(p, { qui: true })}<img class="psimg" src="${imgDe(m)}" alt=""></div>
      <h3 class="psask">${esc(P.scene)} ${frOn() ? `Comment dit-on « ${esc(m.fr[iP(p)].toLowerCase())} » ?` : 'Quel mot dit-elle ?'}</h3>
      <div class="psmots" role="group" aria-label="Choisis le mot">${ord.map(x => `<button type="button" data-p="${x}" lang="moe" onclick="Possessif.disRep('${x}')">${esc(forme(m, x).innu)}</button>`).join('')}</div>
      <div id="psfb" class="feedback" role="status" aria-live="polite">Quel mot va avec cette personne ?</div><p><button id="psnext" class="primary" hidden onclick="Possessif.suivant()">${Q.i === Q.queue.length - 1 ? 'Voir le bilan' : 'Mot suivant'}</button></p></div>`;
    $('panel').innerHTML = '';
  }
  function disRep(x) {
    if (Q.rep) return; Q.rep = true;
    const { m, p } = Q.queue[Q.i], ok = x === p, X = POSS_PERS[x];
    if (ok) Q.ok++; mark(m.id, ok);
    document.querySelectorAll('.psmots button').forEach(b => { b.disabled = true; if (b.dataset.p === p) { b.classList.add('good'); b.innerHTML = html(m, p); } else if (b.dataset.p === x) b.classList.add('wrong'); });
    fb(ok, ok ? `<strong>Oui !</strong> ${motLong(m, p)}.` : `<strong>Pas tout à fait.</strong> <b lang="moe">${esc(forme(m, x).innu)}</b> veut dire « ${esc(m.fr[iP(x)].toLowerCase())} » (${X.pron}). Le bon mot : ${motLong(m, p)}.`);
    if (forme(m, p).audio) jouer(m.id, p);
  }

  /* --- 3. Le bon préfixe (écrit) : on ajoute ni-, tshi- ou u- devant le mot; avec Uiń, on choisit la fin --- */
  function rPre() {
    $('sceneTitle').textContent = 'Le bon préfixe';
    if (!Q.queue.length) { $('drawing').innerHTML = '<div class="jset"><p class="soonmsg">Pas de mot pour ce défi dans cette illustration.</p></div>'; $('panel').innerHTML = ''; return; }
    if (Q.i >= Q.queue.length) { bilan('Bravo !', RAPPEL + ' Un nom inanimé, comme les parties du corps, ne prend rien à la fin.'); return; }
    const { m, p } = Q.queue[Q.i], f = forme(m, p), P = POSS_PERS[p], fam = scCour() !== 'ps1';
    const deux = p === 'uin' && fam, N = deux ? 2 : 1;
    $('drawingHelp').textContent = sans('consignes') ? '' : 'Glisse ou touche le bon préfixe : ni- pour Niń, tshi- pour Tshiń, u- pour Uiń.' + (fam ? ' Avec Uiń, regarde aussi la fin du mot : un nom animé prend -a.' : '');
    const pfx = Q.st === 1 ? '<span class="pslot" id="psslot">?</span>' : `<span class="mword"><span class="mp mp-pfx mp-${P.g}">${esc(Q.pf)}</span></span>`;
    const fin = Q.st === 2 ? '<span class="pslot" id="psslot">?</span>' : '';
    const tiles = Q.st === 1 ? ['ni', 'tshi', 'u'] : ['a', '∅'];
    $('drawing').innerHTML = `<div class="jset psq">${tete('🧩 Le bon préfixe' + (deux ? ' · Étape ' + Q.st + ' / 2' : ''))}<div class="psduo">${persCard(p, { qui: true })}<img class="psimg" src="${imgDe(m)}" alt=""></div>
      <h3 class="psask">${Q.st === 1 ? `${frOn() ? '« ' + esc(m.fr[iP(p)]) + ' » : ' : ''}quel début ?` : 'Et la fin du mot ?'}</h3>
      <div class="pbuild">${pfx}<span class="word mword" lang="moe">${esc(f.b)}</span>${fin}</div>
      <div class="ptiles">${tiles.map(t => `<button type="button" class="ptile" data-t="${t}" onclick="Possessif.preRep('${t}')" aria-label="${t === '∅' ? 'Rien à la fin' : (Q.st === 1 ? t + '-' : '-' + t)}">${t === '∅' ? 'rien' : Q.st === 1 ? t + '-' : '-' + t}</button>`).join('')}</div>
      <div id="psfb" class="feedback" role="status" aria-live="polite">${Q.st === 1 ? 'À qui est-ce ? Choisis le début du mot.' : `${frOn() ? 'C’est un nom animé. ' : ''}Avec Uiń, faut-il ajouter quelque chose ?`}</div><p><button id="psnext" class="primary" hidden onclick="Possessif.preNext()">${deux && Q.st === 1 ? 'Étape 2 : la fin →' : Q.i === Q.queue.length - 1 ? 'Voir le bilan' : 'Mot suivant'}</button></p></div>`;
    $('panel').innerHTML = '';
    glisser();
  }
  function preRep(t) {
    if (Q.rep) return; Q.rep = true;
    const { m, p } = Q.queue[Q.i], f = forme(m, p), P = POSS_PERS[p];
    let ok, msg;
    if (Q.st === 1) {
      const bon = ['ni', 'tshi', 'u'][iP(p)]; ok = t === bon; Q.pf = f.pf; if (!ok) Q.err++;
      const s = $('psslot'); if (s) { s.outerHTML = `<span class="mword"><span class="mp mp-pfx mp-${POSS_PERS[p].g}">${esc(f.pf)}</span></span>`; }
      msg = ok ? `<strong>Oui !</strong> <b>${bon}-</b> pour ${P.pron} (${P.det}).` : `<strong>Pas tout à fait.</strong> <b>${esc(t)}-</b> est le préfixe de ${POSS_PERS[POSS_ORDRE[['ni', 'tshi', 'u'].indexOf(t)]].pron}. Pour ${P.pron} (${P.fr}), c’est <b>${bon}-</b>.`;
      const deux = p === 'uin' && scCour() !== 'ps1';
      if (!deux) { if (ok) Q.ok++; mark(m.id, ok); msg += ` ${motLong(m, p)}.`; if (f.audio) jouer(m.id, p); }
    } else {
      const bon = f.fin ? 'a' : '∅'; ok = t === bon; if (!ok) Q.err++;
      if (!Q.err) Q.ok++; mark(m.id, !Q.err);
      const s = $('psslot'); if (s) s.outerHTML = f.fin ? `<span class="mword"><span class="mp mp-obv mp-ob">a</span></span>` : '';
      msg = (ok ? '<strong>Oui !</strong> ' : '<strong>Pas tout à fait.</strong> ') + (f.fin ? 'Avec Uiń, un nom animé (la famille) prend <b>-a</b> : c’est l’obviatif.' : 'Un nom inanimé (le corps) ne prend rien à la fin avec Uiń.') + ` ${motLong(m, p)}.`; msg += noteObv(m, p, !ok);
      if (f.audio) jouer(m.id, p);
    }
    document.querySelectorAll('.ptile').forEach(b => { b.disabled = true; const bon = Q.st === 1 ? ['ni', 'tshi', 'u'][iP(p)] : (f.fin ? 'a' : '∅'); if (b.dataset.t === bon) b.classList.add('good'); else if (b.dataset.t === t) b.classList.add('wrong'); });
    fb(ok, msg);
  }
  function preNext() {
    const { p } = Q.queue[Q.i] || {};
    if (Q.st === 1 && p === 'uin' && scCour() !== 'ps1') { Q.st = 2; Q.rep = false; render(); return; }
    Q.err = 0; suivant();
  }
  /* Glisser une tuile dans la case (comme « Le bon pluriel ») */
  function glisser() {
    document.querySelectorAll('.ptile').forEach(b => {
      b.onpointerdown = e => {
        if (b.disabled) return; const s = $('psslot'); if (!s) return;
        /* Le fantôme n'apparaît qu'après un vrai déplacement : un simple toucher reste un toucher. */
        const x0 = e.clientX, y0 = e.clientY; let cl = null;
        let moved = false;
        const mv = ev => { if (!moved && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 8) return; if (!moved) { moved = true; cl = b.cloneNode(true); cl.classList.add('pghost'); document.body.appendChild(cl); } cl.style.left = ev.clientX / ZF + 'px'; cl.style.top = ev.clientY / ZF + 'px'; const r = s.getBoundingClientRect(); s.classList.toggle('hover', ev.clientX > r.left && ev.clientX < r.right && ev.clientY > r.top && ev.clientY < r.bottom); };
        const up = ev => { document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up); if (cl) cl.remove(); const r = s.getBoundingClientRect(); s.classList.remove('hover'); if (moved && ev.type === 'pointerup' && ev.clientX > r.left && ev.clientX < r.right && ev.clientY > r.top && ev.clientY < r.bottom) preRep(b.dataset.t); };
        document.addEventListener('pointermove', mv); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
      };
    });
  }

  /* --- 4. Range les mots (écrit) : six mots à ranger sous Niń, Tshiń ou Uiń --- */
  function rangeDepart() {
    const ws = shuffle(liste(scCour())).slice(0, 2), cards = [];
    ws.forEach(m => POSS_ORDRE.forEach(p => cards.push({ k: m.id + ':' + p, m, p })));
    Q.cards = shuffle(cards); Q.placed = {}; Q.pick = null; Q.err = 0; Q.queue = cards; Q.manches = (Q.manches || 0);
  }
  function rRange() {
    $('sceneTitle').textContent = 'Range les mots';
    const fini = Object.keys(Q.placed).length === Q.cards.length;
    $('drawingHelp').textContent = sans('consignes') ? '' : 'Glisse chaque mot vers la personne à qui la chose appartient : Niń, Tshiń ou Uiń. Tu peux aussi toucher le mot, puis la personne.';
    const reste = Q.cards.filter(c => !Q.placed[c.k]);
    $('drawing').innerHTML = `<div class="jset psq psrange"><span class="pill">🗂️ Range les mots · ${Object.keys(Q.placed).length} / ${Q.cards.length}</span>
      <div class="psbac" role="group" aria-label="Mots à ranger">${reste.map(c => `<button type="button" class="psmot ${Q.pick === c.k ? 'pick' : ''}" lang="moe" data-k="${c.k}" onclick="Possessif.rangePick('${c.k}')"><img src="${imgDe(c.m)}" alt="">${esc(forme(c.m, c.p).innu)}</button>`).join('') || '<p class="small">Tous les mots sont rangés.</p>'}</div>
      <div class="pscols">${POSS_ORDRE.map(p => `<button type="button" class="pscol ${POSS_PERS[p].g}" data-p="${p}" onclick="Possessif.rangePose('${p}')" aria-label="Ranger sous ${POSS_PERS[p].pron}, ${POSS_PERS[p].fr}">${persCard(p, { petit: true })}<span class="psin">${Q.cards.filter(c => Q.placed[c.k] && c.p === p).map(c => `<span class="mword" lang="moe">${html(c.m, c.p)}</span>${frOn() ? `<small>${esc(c.m.fr[iP(c.p)])}</small>` : ''}`).join('')}</span></button>`).join('')}</div>
      <div id="psfb" class="feedback" role="status" aria-live="polite">${fini ? `<strong>Bravo !</strong> Tout est rangé${Q.err ? `, avec ${Q.err} erreur${Q.err > 1 ? 's' : ''}` : ' sans erreur'}. Regarde le début des mots dans chaque colonne : ni-, tshi-, u-.` : Q.msg || (Q.pick ? 'Touche maintenant la bonne personne.' : 'Touche un mot.')}</div>
      ${fini ? `<p class="jacts"><button class="primary" onclick="Possessif.rangeRejouer()">🔀 D’autres mots</button><button onclick="setMode('explore')">🔎 Explorer les mots</button></p>` : ''}</div>`;
    $('panel').innerHTML = '';
  }
  function rangePick(k) { Q.pick = k; Q.msg = ''; const c = Q.cards.find(x => x.k === k); if (c && forme(c.m, c.p).audio) jouer(c.m.id, c.p); rRange(); }
  function rangePose(p) {
    if (!Q.pick) { Q.msg = 'Touche d’abord un mot.'; rRange(); return; }
    const c = Q.cards.find(x => x.k === Q.pick);
    if (c.p === p) { Q.placed[c.k] = true; Q.pick = null; mark(c.m.id, true); Q.msg = `<strong>Oui !</strong> ${motLong(c.m, c.p)}.`; }
    else { Q.err++; mark(c.m.id, false); Q.msg = `<strong>Pas là.</strong> Regarde le début du mot <b lang="moe">${esc(forme(c.m, c.p).innu)}</b>.`; }
    rRange();
  }

  /* --- 5. À toi de dire (oral et écrit) : on voit la personne et l'image, on dit le mot, puis on vérifie --- */
  function rDire() {
    $('sceneTitle').textContent = 'À toi de dire';
    if (Q.i >= Q.queue.length) { bilan('Bravo !', 'Tu as dit ' + Q.queue.length + ' mots. ' + RAPPEL); return; }
    const { m, p } = Q.queue[Q.i], P = POSS_PERS[p];
    $('drawingHelp').textContent = sans('consignes') ? '' : 'Regarde à qui appartient la chose. Dis le mot à voix haute, puis touche « Vérifier ».';
    $('drawing').innerHTML = `<div class="jset psq">${tete('🎙️ À toi de dire')}<div class="psduo">${persCard(p, { qui: true })}<img class="psimg" src="${imgDe(m)}" alt=""></div>
      <h3 class="psask">${esc(P.scene)} ${frOn() ? `Dis « ${esc(m.fr[iP(p)].toLowerCase())} » en innu-aimun.` : 'Dis le mot à voix haute.'}</h3>
      <p id="psverif"><button class="primary" onclick="Possessif.direVoir()">✔️ Vérifier</button></p>
      <div id="psfb" class="feedback" role="status" aria-live="polite">${ORAL() ? 'Pense au début du mot : Niń, Tshiń ou Uiń ?' : 'Pense au début du mot : ni-, tshi- ou u- ?'}</div>
      <p id="psauto" class="jacts" hidden><button class="primary" onclick="Possessif.direAuto(true)">👍 Je l’ai bien dit</button><button onclick="Possessif.direAuto(false)">🔁 À revoir</button></p></div>`;
    $('panel').innerHTML = '';
  }
  function direVoir() {
    const { m, p } = Q.queue[Q.i], f = forme(m, p), oral = ORAL();
    $('psverif').innerHTML = oral ? (f.audio ? `<button onclick="Possessif.jouer('${m.id}','${p}')">🔊 Réécouter</button>` : '') : `<span class="word mword" lang="moe">${html(m, p)}</span>${f.audio ? ` <button class="mini" onclick="Possessif.jouer('${m.id}','${p}')">🔊</button>` : ''}`;
    const f2 = $('psfb'); f2.className = 'feedback';
    f2.innerHTML = f.audio ? (oral ? 'Écoute bien : as-tu dit le même mot ?' : 'Compare avec ce que tu as dit.') + (frOn() ? ' (' + esc(f.fr) + ')' : '')
      : `🔇 Son à venir : demande à ton enseignant si tu l’as bien dit.${oral ? ` <button class="mini" onclick="this.outerHTML='<b lang=moe>${esc(f.innu)}</b>'">Afficher le mot</button>` : ''}`;
    if (f.audio) jouer(m.id, p);
    $('psauto').hidden = false; const b = document.querySelector('#psauto .primary'); if (b) b.focus();
  }
  function direAuto(ok) { const { m } = Q.queue[Q.i]; if (ok) Q.ok++; mark(m.id, ok); suivant(); }

  /* Lexique de la tuile : les trois formes de chaque mot */
  function lexique() {
    return liste('ps3').map(m => `<tr><td lang="moe">${POSS_ORDRE.map(p => esc(forme(m, p).innu)).join(' · ')}</td><td>${m.fr.map(esc).join(' · ')}</td><td>—</td><td>${m.g === 'A' ? 'NAD' : 'NID'}</td><td>—</td><td>${POSS_ORDRE.map(p => forme(m, p).audio ? `<button onclick="Possessif.jouer('${m.id}','${p}')" aria-label="Écouter ${esc(forme(m, p).innu)}">🔊</button>` : '').join(' ') || '—'}</td></tr>`).join('');
  }

  /* ======================= Branchement dans le jeu ======================= */
  function render() {
    const D = $('drawing');
    D.classList.remove('gdraw', 'pdraw', 'sdraw', 'adraw', 'wide', 'caldays', 'calmonths', 'jdraw', 'lidraw', 'tadraw');
    const grid = document.querySelector('main .grid');
    if (mode === 'explore') { grid.classList.remove('solo'); $('sceneTitle').textContent = POSS_SCENES[scCour()].title; rExplorer(); return; }
    D.classList.add('jdraw'); D.classList.remove('psdraw'); grid.classList.add('solo');
    if (ORAL() && POSS_ECRIT.includes(mode)) { D.innerHTML = '<div class="jset"><p class="soonmsg">Ce défi se joue en mode 📖 Écrit. À l’oral, essaie 👆 À qui ?</p></div>'; $('panel').innerHTML = ''; return; }
    if (mode === 'pqui') rQui(); else if (mode === 'pdis') rDis(); else if (mode === 'ppre') rPre(); else if (mode === 'prange') rRange(); else if (mode === 'pdire') rDire();
  }
  /* Ouvrir la tuile depuis une thématique (Le corps, La famille) */
  function ouvrir(sc, md, id) {
    startTheme('possessif', 'explore');
    setScene(sc);
    if (id) { SEL = id; PERS = 'nin'; }
    if (md && md !== 'explore') setMode(md); else render();
  }
  /* Lien affiché dans l'Explorer des thématiques Le corps et La famille */
  function lien(w) {
    if (!w || !MOTS[w.id] || (typeof CL !== 'undefined' && CL && !classeThemes().includes('possessif'))) return '';
    const m = MOTS[w.id], sc = m.th === 'corps' ? 'ps1' : 'ps2';
    return `<p class="pslien"><button class="mini" onclick="Possessif.ouvrir('${sc}','explore','${m.id}')">👤 Niń · Tshiń · Uiń : à qui ? ${ORAL() ? '' : '<span lang="moe">' + esc(forme(m, 'nin').innu) + ', ' + esc(forme(m, 'tshin').innu) + ', ' + esc(forme(m, 'uin').innu) + '</span>'}</button></p>`;
  }
  const compte = sc => liste(sc).length;
  const carte = () => Object.keys(MOTS).length + ' mots · Niń, Tshiń, Uiń';
  function setPers(p) {
    if (p === PERS) return;
    const de = PERS; PERS = p;
    if (mode !== 'explore') return;
    const ids = liste(scCour()).map(m => m.id), from = {};
    ids.forEach(id => from[id] = forme(MOTS[id], de).parts);
    const selFrom = from[SEL];
    rExplorer();
    ids.forEach(id => { const e = document.querySelector('.pw[data-psid="' + id + '"]'); if (e) Morpho.anime(e, from[id], forme(MOTS[id], p).parts); });
    const e = $('psWord'); if (e) Morpho.anime(e, selFrom, forme(MOTS[SEL], p).parts);
    if (ORAL()) jouer(SEL, p);
  }

  return {
    est, render, init, lexique, ouvrir, lien, compte, carte, jouer, setPers, quiRep, disRep, preRep, preNext, suivant,
    rangePick, rangePose, direVoir, direAuto, rangeRejouer() { rangeDepart(); rRange(); },
    choisir(id) { SEL = id; rExplorer(); if (ORAL()) jouer(id, PERS); else { const f = forme(MOTS[id], PERS); if (f.audio) jouer(id, PERS); } },
    versTheme(id) { const w = findWord(id); if (!w) return; const t = themeOf(w.scene); startTheme(t.id); setScene(w.scene); tap(id); },
    forme, MOTS, liste, propre
  };
})();
