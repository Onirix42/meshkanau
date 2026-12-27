/* Meshkanau : les mots qui relient (particules, déc. 2026)
   ----------------------------------------------------------------------------
   Tuile « Les mots qui relient » de « Comprendre la langue », placée après « À qui ? ».
   Plan retenu avec Hubert Lessart (11 déc. 2026) :
   - cinq particules pour commencer : mak, ashit, kie, kie ma, mukᵘ;
   - elles relient des noms déjà connus (thématique Les fruits et les légumes), sans verbe;
   - trois sens à reconnaître :
       les deux        mak (et), ashit (aussi, avec), kie (et, aussi)
       l'un ou l'autre kie ma (ou, ou bien)
       seulement       mukᵘ (seulement, juste)
   - deux défis : 🧺 Prépare le panier (glisser-déposer) et 👀 Lequel ?
     Les deux se jouent à l'oral comme à l'écrit.
   Hors de cette première version : uesh, tshetshi, ekue, ishpish, tshishpin (ils relient des
   phrases et demandent un verbe au conjonctif), shash, eshkᵘ, patima, eukuannu, ekute,
   mukᵘ kie, et mukᵘ au sens de « mais » entre deux phrases.

   AUCUNE PHRASE N'A ENCORE DE SON : les particules n'ont pas d'enregistrement de Uashat dans
   les Leçons d'innu. Les phrases du jeu sont construites ainsi, à valider :
     nom + particule + nom   (Uapimin mak atamu-uapimin)
     Mukᵘ + nom              (Mukᵘ uapimin)
   Les noms gardent leur son de Uashat (touche une image pour l'entendre).
   Validation : docs/liens-validation.md.
   Les fonctions $, esc, ORAL, frOn, shuffle, mark, audioUrl, findWord, startTheme, setMode,
   render, sans, CL, classeThemes viennent de index.html.
   ---------------------------------------------------------------------------- */

const LIENS_MODES = ['lpanier', 'lqui'];
const LIENS_SCENES = { li1: { title: 'Les mots qui relient' } };

/* Les cinq particules. sens : 'deux' (les deux), 'choix' (l'un ou l'autre), 'seul' (seulement) */
const LIENS_PART = [
  { id: 'mak', innu: 'mak', fr: 'et', sens: 'deux', ic: '➕', g: 'l1',
    aide: 'Mak relie deux noms : on prend les deux.' },
  { id: 'ashit', innu: 'ashit', fr: 'aussi, avec', sens: 'deux', ic: '🤝', g: 'l2',
    aide: 'Ashit ajoute une chose de plus : celle-là aussi. On prend les deux.' },
  { id: 'kie', innu: 'kie', fr: 'et, aussi', sens: 'deux', ic: '🔗', g: 'l3',
    aide: 'Kie est une autre façon de dire « et » : on prend les deux.',
    note: 'Seul, kie peut aussi vouloir dire « aussi ». Avec ma, il devient kie ma : « ou ». Écoute bien s’il y a ma après kie !' },
  { id: 'kiema', innu: 'kie ma', fr: 'ou, ou bien', sens: 'choix', ic: '🔀', g: 'l4',
    aide: 'Kie ma propose un choix : l’un ou l’autre, pas les deux.' },
  { id: 'muku', innu: 'mukᵘ', fr: 'seulement, juste', sens: 'seul', ic: '☝️', g: 'l5',
    aide: 'Mukᵘ devant un nom : celui-là seulement, rien d’autre.',
    note: 'Entre deux phrases, mukᵘ veut aussi dire « mais ». On le verra plus tard, avec les verbes.' }
];
const LIENS_SENS = {
  deux: { lab: 'Les deux', ic: '➕', fr: 'on prend les deux' },
  choix: { lab: 'L’un ou l’autre', ic: '🔀', fr: 'on choisit un seul des deux' },
  seul: { lab: 'Seulement celui-là', ic: '☝️', fr: 'celui-là seulement, rien d’autre' }
};

/* Les noms : fruits et légumes déjà illustrés et enregistrés à Uashat (thématique fruits) */
const LIENS_MOTS = ['fl_apple', 'fl_pear', 'fl_orange', 'fl_grapes', 'fl_pumpkin', 'fl_potato', 'fl_cabbage', 'fl_mushroom', 'fl_turnip', 'fl_onion', 'fl_tomato'];

/* Exemples de l'Explorer : [a, b] (b est ignoré avec mukᵘ). Le premier exemple de mak est celui
   d'Hubert : Niń mak tshiń (moi et toi), avec les personnages des pronoms. */
const LIENS_EX = {
  mak: [['p_nin', 'p_tshin'], ['fl_apple', 'fl_pear'], ['fl_potato', 'fl_onion'], ['fl_tomato', 'fl_cabbage']],
  ashit: [['fl_apple', 'fl_grapes'], ['fl_potato', 'fl_turnip'], ['fl_orange', 'fl_pear']],
  kie: [['fl_orange', 'fl_apple'], ['fl_onion', 'fl_mushroom'], ['fl_pumpkin', 'fl_tomato']],
  kiema: [['p_nin', 'p_tshin'], ['fl_apple', 'fl_orange'], ['fl_potato', 'fl_cabbage'], ['fl_grapes', 'fl_pear']],
  muku: [['fl_apple', 'fl_pear'], ['fl_mushroom', 'fl_onion'], ['fl_orange', 'fl_grapes']]
};

/* Phrases confirmées par l'équipe : ajouter ici « particule » (ex. 'mak') après validation */
const LIENS_VALIDE = [];

const Liens = (() => {
  const est = t => t === 'liens';
  const P = {}; LIENS_PART.forEach(p => { P[p.id] = p; });
  const W = id => findWord(id) || {};
  const PERS_IMG = { p_nin: 'img/li_nin.webp', p_tshin: 'img/li_tshin.webp' };
  const img = id => { if (PERS_IMG[id]) return PERS_IMG[id]; const w = W(id); return w.simg || w.img || ''; };
  const nomBas = id => (W(id).innu || '').toLowerCase();
  const nomFr = id => (W(id).fr || '').toLowerCase();
  const cap = s => s ? s[0].toUpperCase() + s.slice(1) : s;
  const BASKET = 'img/li_panier.webp';

  /* Une phrase : texte et HTML (la particule en couleur) */
  function phrase(pid, a, b) {
    const p = P[pid];
    if (p.sens === 'seul') return { txt: cap(p.innu) + ' ' + nomBas(a), html: `<span class="lipart ${p.g}">${esc(cap(p.innu))}</span> ${esc(nomBas(a))}`, fr: 'Seulement ' + article(a) };
    return { txt: cap(nomBas(a)) + ' ' + p.innu + ' ' + nomBas(b), html: `${esc(cap(nomBas(a)))} <span class="lipart ${p.g}">${esc(p.innu)}</span> ${esc(nomBas(b))}`, fr: cap(article(a)) + (p.sens === 'choix' ? ' ou ' : p.id === 'ashit' ? ' avec ' : ' et ') + article(b) };
  }
  /* « une pomme », « un oignon », « moi » : pour la traduction de travail */
  const FEM = ['fl_apple', 'fl_pear', 'fl_orange', 'fl_pumpkin', 'fl_potato', 'fl_tomato'];
  function article(id) {
    if (id === 'p_nin') return 'moi'; if (id === 'p_tshin') return 'toi';
    const f = nomFr(id).replace(/\s*\(.*\)$/, '');
    if (id === 'fl_grapes') return 'du raisin';
    return (FEM.includes(id) ? 'une ' : 'un ') + f;
  }

  /* Son d'un nom (les particules n'ont pas encore de son) */
  let joueur = null;
  function jouer(id) {
    const w = W(id); if (!w.audio) return;
    try { if (joueur) joueur.pause(); if (typeof player !== 'undefined' && player) player.pause(); joueur = new Audio(audioUrl(w)); joueur.play().catch(() => { const n = $('notice'); if (n) n.textContent = 'Lecture audio impossible pour le moment (connexion Internet requise).'; }); } catch (e) { }
  }

  /* Une petite carte d'image (un nom) */
  const carteNom = (id, opt = {}) => `<span class="licarte${opt.barre ? ' barre' : ''}${opt.flou ? ' flou' : ''}"><img src="${img(id)}" alt="${frOn() ? esc(article(id)) : ''}" loading="lazy">${!ORAL() && opt.mot !== false ? `<span lang="moe">${esc(cap(nomBas(id)))}</span>` : ''}</span>`;
  /* Un panier qui contient des images */
  const panier = (ids, opt = {}) => `<span class="libask${opt.petit ? ' petit' : ''}"><span class="liin">${ids.map(id => `<img src="${img(id)}" alt="">`).join('')}</span><img class="bk" src="${BASKET}" alt=""></span>`;
  /* Ce que veut dire la phrase, en images : les deux, l'un ou l'autre, seulement */
  const ensemble = ids => `<span class="liens2">${ids.map(id => `<img src="${img(id)}" alt="">`).join('')}</span>`;
  function resultat(sens, a, b, opt = {}) {
    if (PERS_IMG[a] || opt.cartes) {
      if (sens === 'deux') return `<span class="lires">${ensemble([a, b])}</span>`;
      if (sens === 'choix') return `<span class="lires">${ensemble([a])}<b class="liou">ou</b>${ensemble([b])}</span>`;
      return `<span class="lires">${ensemble([a])}${opt.cartes ? `<span class="licarte barre"><img src="${img(b)}" alt=""></span>` : ''}</span>`;
    }
    if (sens === 'deux') return `<span class="lires">${panier([a, b], opt)}</span>`;
    if (sens === 'choix') return `<span class="lires">${panier([a], { petit: true })}<b class="liou">ou</b>${panier([b], { petit: true })}</span>`;
    return `<span class="lires">${panier([a], opt)}<span class="licarte barre"><img src="${img(b)}" alt=""></span></span>`;
  }

  /* ======================= Explorer ======================= */
  let SEL = 'mak', EX = 0;
  function seg() {
    return `<div class="seg liseg" role="radiogroup" aria-label="Les mots qui relient">${LIENS_PART.map(p => `<button type="button" role="radio" aria-checked="${SEL === p.id}" class="${p.g}" onclick="Liens.choisir('${p.id}')"><b lang="moe">${esc(p.innu)}</b>${frOn() ? ` <small>${esc(p.fr)}</small>` : ''}</button>`).join('')}</div>`;
  }
  function rExplorer() {
    const p = P[SEL], ex = LIENS_EX[SEL], [a, b] = ex[EX % ex.length], ph = phrase(SEL, a, b), oral = ORAL();
    $('sceneTitle').textContent = LIENS_SCENES.li1.title;
    $('drawingHelp').textContent = sans('consignes') ? '' : 'Choisis un petit mot. Regarde ce qui va dans le panier : les deux, l’un ou l’autre, ou seulement un. Touche une image pour entendre le mot.';
    const D = $('drawing'); D.classList.add('lidraw');
    const gauche = p.sens === 'seul' ? `<button type="button" class="linom" onclick="Liens.jouer('${a}')">${carteNom(a)}</button>`
      : `<button type="button" class="linom" onclick="Liens.jouer('${a}')">${carteNom(a)}</button><span class="lipart big ${p.g}" lang="moe">${esc(p.innu)}</span><button type="button" class="linom" onclick="Liens.jouer('${b}')">${carteNom(b)}</button>`;
    D.innerHTML = `${seg()}
      <div class="lischema">
        <div class="liligne">${p.sens === 'seul' ? `<span class="lipart big ${p.g}" lang="moe">${esc(cap(p.innu))}</span>` : ''}${gauche}</div>
        <div class="lifleche" aria-hidden="true">⬇</div>
        <div class="liligne">${resultat(p.sens, a, b)}</div>
        ${oral ? '' : `<p class="liphrase" lang="moe">${ph.html}</p>`}
      </div>
      <div class="liex" role="group" aria-label="Autres exemples">${ex.map((e, i) => `<button type="button" class="${i === EX % ex.length ? 'active' : ''}" onclick="Liens.exemple(${i})" aria-label="Exemple ${i + 1}"><img src="${img(e[0])}" alt="">${p.sens === 'seul' ? '' : `<img src="${img(e[1])}" alt="">`}</button>`).join('')}</div>`;
    rPanneau(ph);
  }
  function rPanneau(ph) {
    const p = P[SEL], s = LIENS_SENS[p.sens], fr = frOn(), oral = ORAL();
    const sonMsg = '<p class="soonmsg">🔇 Son à venir : la phrase n’a pas encore d’enregistrement de Uashat. Demande à ton enseignant de la dire, puis répète-la.</p>';
    $('panel').innerHTML = `<span class="pill">🔎 Explorer · petit mot qui relie (particule)</span>
      <h2 class="word"><span class="lipart big ${p.g}" lang="moe">${esc(p.innu)}</span></h2>
      ${fr ? `<p class="translation">${esc(p.fr)}</p>` : ''}
      <p class="lisens ${p.sens}"><b>${s.ic} ${esc(s.lab)}</b>${sans('gram') ? '' : ' : ' + esc(p.aide)}</p>
      ${oral ? `${sonMsg}<button class="showword" onclick="$('liShow').hidden=false;this.remove()">Afficher la phrase</button><p class="word" id="liShow" hidden lang="moe">${esc(ph.txt)}</p>`
        : `<p class="liphrase small" lang="moe">${ph.html}</p>${fr ? `<p class="small">${esc(ph.fr)} (traduction de travail)</p>` : ''}${sonMsg}`}
      ${p.note && !sans('gram') ? `<p class="small linote">💡 ${esc(p.note)}</p>` : ''}
      <p class="small">Touche une image pour entendre le mot. Quand tu es prêt, lance un défi : 🧺 Prépare le panier ou 👀 Lequel ?</p>`;
  }

  /* ======================= Défis ======================= */
  const NQ = 8;
  let Q = { queue: [], i: 0, ok: 0, rep: false, ess: 0, dans: [] };
  /* Huit manches : les cinq particules, puis kie ma, mukᵘ et un « et » de plus (4 deux, 2 choix, 2 seul) */
  function manches() {
    const ids = shuffle(['mak', 'ashit', 'kie', 'kiema', 'muku', 'kiema', 'muku', shuffle(['mak', 'ashit', 'kie'])[0]]);
    let dernier = [];
    return ids.slice(0, NQ).map(pid => {
      const pool = shuffle(LIENS_MOTS.filter(x => !dernier.includes(x) && findWord(x)));
      const [a, b, ...reste] = pool; dernier = [a, b];
      return { pid, a, b, autres: reste.slice(0, 2) };
    });
  }
  function init(md) { Q = { queue: manches(), i: 0, ok: 0, rep: false, ess: 0, dans: [], ord: null }; }
  const tete = lab => { const N = Q.queue.length; return `<span class="pill">${lab} · ${Math.min(Q.i + 1, N)} / ${N}</span><div class="progress"><div style="width:${Q.i / N * 100}%"></div></div>`; };
  const RAPPEL = 'Mak, ashit, kie : les deux. Kie ma : l’un ou l’autre. Mukᵘ : seulement celui-là.';
  function bilan(titre) {
    const N = Q.queue.length;
    $('drawing').innerHTML = `<div class="jset"><div class="jbilan"><h2>${titre}</h2><p><b>${Q.ok} / ${N}</b> bonnes réponses du premier coup.</p><p class="small">${RAPPEL}</p><p class="jacts"><button class="primary" onclick="setMode('${mode}')">🔀 Nouveau défi</button><button onclick="setMode('explore')">🔎 Explorer les petits mots</button></p></div></div>`;
    $('panel').innerHTML = '';
    const b = document.querySelector('.jbilan .primary'); if (b) b.focus();
  }
  /* La commande : écrite (mode écrit) ou dite par l'enseignant (mode oral, en attendant les sons) */
  function commande(ph) {
    if (!ORAL()) return `<p class="licmd" lang="moe">${ph.html}</p>`;
    return `<p class="soonmsg">🔇 Son à venir : demande à ton enseignant de dire la commande.</p><button class="showword" onclick="$('liShow').hidden=false;this.remove()">Afficher la commande</button><p class="licmd" id="liShow" hidden lang="moe">${ph.html}</p>`;
  }
  function fb(ok, html) { const f = $('lifb'); if (f) { f.className = 'feedback ' + (ok ? 'good' : 'bad'); f.innerHTML = html; } }
  const suivant = () => { Q.i++; Q.rep = false; Q.ess = 0; Q.dans = []; Q.ord = null; render(); };
  const explique = (q, ph) => { const p = P[q.pid]; return `<b class="lipart ${p.g}" lang="moe">${esc(cap(p.innu))}</b> : ${esc(LIENS_SENS[p.sens].fr)}.${frOn() ? ` <span lang="moe">${esc(ph.txt)}</span> : ${esc(ph.fr.toLowerCase())}.` : ''}`; };

  /* --- 1. 🧺 Prépare le panier : glisse dans le panier ce que dit la commande --- */
  function rPanier() {
    $('sceneTitle').textContent = 'Prépare le panier';
    if (Q.i >= Q.queue.length) { bilan('Le panier est prêt !'); return; }
    const q = Q.queue[Q.i], p = P[q.pid], ph = phrase(q.pid, q.a, q.b);
    if (!Q.ord) Q.ord = shuffle([q.a, q.b, ...q.autres]);
    $('drawingHelp').textContent = sans('consignes') ? '' : (ORAL() ? 'Écoute la commande. ' : 'Lis la commande. ') + 'Glisse dans le panier ce qu’on te demande, puis touche « Vérifier ». Pour enlever une chose, glisse-la hors du panier ou touche-la.';
    const tablette = Q.ord.filter(id => !Q.dans.includes(id));
    $('drawing').innerHTML = `<div class="jset liq">${tete('🧺 Prépare le panier')}
      ${commande(ph)}
      <div class="lizone">
        <div class="litablette" id="liTab" role="group" aria-label="Sur la table">${tablette.map(id => `<button type="button" class="lidrag" data-id="${id}" aria-label="${ORAL() ? 'Image' : esc(cap(nomBas(id)))} : mettre dans le panier">${carteNom(id)}</button>`).join('') || '<span class="small">La table est vide.</span>'}</div>
        <div class="lidrop" id="liDrop" role="group" aria-label="Le panier"><span class="liin">${Q.dans.map(id => `<button type="button" class="lidrag dans" data-id="${id}" aria-label="${ORAL() ? 'Image' : esc(cap(nomBas(id)))} : enlever du panier"><img src="${img(id)}" alt=""></button>`).join('')}</span><img class="bk" src="${BASKET}" alt=""></div>
      </div>
      <p class="jacts"><button id="liverif" class="primary" ${Q.dans.length && !Q.rep ? '' : 'disabled'} onclick="Liens.verifier()">✓ Vérifier</button><button id="linext" class="primary" hidden onclick="Liens.suivant()">${Q.i === Q.queue.length - 1 ? 'Voir le bilan' : 'Commande suivante'}</button></p>
      <div id="lifb" class="feedback" role="status" aria-live="polite">${Q.msg || 'Qu’est-ce qui va dans le panier ?'}</div></div>`;
    $('panel').innerHTML = '';
    Q.msg = '';
    glisser();
  }
  function bouge(id, versPanier) {
    if (Q.rep) return;
    Q.dans = Q.dans.filter(x => x !== id); if (versPanier) Q.dans.push(id);
    if (versPanier) jouer(id);
    rPanier();
  }
  function verifier() {
    if (Q.rep || !Q.dans.length) return;
    const q = Q.queue[Q.i], p = P[q.pid], ph = phrase(q.pid, q.a, q.b), d = Q.dans;
    let ok;
    if (p.sens === 'deux') ok = d.length === 2 && d.includes(q.a) && d.includes(q.b);
    else if (p.sens === 'choix') ok = d.length === 1 && (d[0] === q.a || d[0] === q.b);
    else ok = d.length === 1 && d[0] === q.a;
    Q.ess++;
    let msg;
    if (ok) {
      if (Q.ess === 1) Q.ok++; mark('li_' + q.pid, Q.ess === 1);
      msg = `<strong>Oui !</strong> ${explique(q, ph)}${p.sens === 'choix' ? ` Tu pouvais prendre l’un ou l’autre.` : ''}`;
    } else {
      let pourquoi = '';
      if (p.sens === 'deux' && d.length === 1 && (d.includes(q.a) || d.includes(q.b))) pourquoi = 'Il en manque une : il faut les deux.';
      else if (p.sens === 'choix' && d.length >= 2 && d.includes(q.a) && d.includes(q.b)) pourquoi = 'Avec kie ma, on n’en prend qu’un seul : l’un ou l’autre.';
      else if (p.sens === 'seul' && d.includes(q.a)) pourquoi = 'Avec mukᵘ, on prend seulement celui-là, rien d’autre.';
      else pourquoi = 'Ce n’est pas ce que dit la commande.';
      if (Q.ess === 1) { Q.msg = `<strong>Pas tout à fait.</strong> ${pourquoi} Essaie encore.`; mark('li_' + q.pid, false); rPanier(); const f0 = $('lifb'); if (f0) f0.className = 'feedback bad'; return; }
      Q.dans = p.sens === 'choix' ? [q.a] : p.sens === 'deux' ? [q.a, q.b] : [q.a];
      msg = `<strong>Voici le bon panier.</strong> ${pourquoi} ${explique(q, ph)}`;
    }
    Q.rep = true; Q.msg = msg; rPanier();
    const f = $('lifb'); if (f) f.className = 'feedback ' + (ok ? 'good' : 'bad');
    const n = $('linext'); if (n) { n.hidden = false; n.focus(); } const v = $('liverif'); if (v) v.hidden = true;
    { const s = $('liShow'); if (s) s.hidden = false; const b = document.querySelector('.liq .showword'); if (b) b.remove(); }
  }
  /* Glisser-déposer au doigt ou à la souris (comme « Trie les noms » et « Le bon préfixe »).
     Toucher sans glisser fait aussi passer l'image de la table au panier, et inversement. */
  function glisser() {
    const drop = $('liDrop'), tab = $('liTab'); if (!drop || !tab) return;
    const dedans = (el, x, y) => { const r = el.getBoundingClientRect(); return x > r.left && x < r.right && y > r.top && y < r.bottom; };
    document.querySelectorAll('.lidrag').forEach(b => {
      b.onpointerdown = e => {
        if (Q.rep) return; e.preventDefault();
        const id = b.dataset.id, depuisPanier = b.classList.contains('dans');
        const r0 = b.getBoundingClientRect(), dx = e.clientX - r0.left, dy = e.clientY - r0.top;
        let cl = null, moved = false; const x0 = e.clientX, y0 = e.clientY;
        const mv = ev => {
          if (!moved && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 8) return;
          if (!moved) { moved = true; cl = b.cloneNode(true); cl.classList.add('lifantome'); cl.style.cssText = `position:fixed;pointer-events:none;z-index:60;width:${r0.width / ZF}px;height:${r0.height / ZF}px;left:${r0.left / ZF}px;top:${r0.top / ZF}px`; document.body.appendChild(cl); b.style.opacity = '.35'; }
          cl.style.left = (ev.clientX - dx) / ZF + 'px'; cl.style.top = (ev.clientY - dy) / ZF + 'px';
          drop.classList.toggle('hover', !depuisPanier && dedans(drop, ev.clientX, ev.clientY));
          tab.classList.toggle('hover', depuisPanier && !dedans(drop, ev.clientX, ev.clientY));
        };
        const up = ev => {
          document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up); document.removeEventListener('pointercancel', up);
          drop.classList.remove('hover'); tab.classList.remove('hover'); if (cl) cl.remove(); b.style.opacity = '';
          if (!moved) { bouge(id, !depuisPanier); return; }
          const surPanier = dedans(drop, ev.clientX, ev.clientY);
          if (!depuisPanier && surPanier) bouge(id, true);
          else if (depuisPanier && !surPanier) bouge(id, false);
        };
        document.addEventListener('pointermove', mv); document.addEventListener('pointerup', up); document.addEventListener('pointercancel', up);
      };
      /* Clavier : Entrée ou Espace déplace l'image */
      b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); bouge(b.dataset.id, !b.classList.contains('dans')); } };
    });
  }

  /* --- 2. 👀 Lequel ? : on entend ou on lit la phrase, on touche l'image qui va avec --- */
  function rQui() {
    $('sceneTitle').textContent = 'Lequel ?';
    if (Q.i >= Q.queue.length) { bilan('Bravo !'); return; }
    const q = Q.queue[Q.i], ph = phrase(q.pid, q.a, q.b);
    if (!Q.ord) Q.ord = shuffle(['deux', 'choix', 'seul']);
    $('drawingHelp').textContent = sans('consignes') ? '' : (ORAL() ? 'Écoute la phrase, ' : 'Lis la phrase, ') + 'puis touche l’image qui montre ce qu’elle veut dire : les deux, l’un ou l’autre, ou seulement un.';
    $('drawing').innerHTML = `<div class="jset liq">${tete('👀 Lequel ?')}
      ${commande(ph)}
      <div class="lichoix" role="group" aria-label="Choisis l’image">${Q.ord.map(s => `<button type="button" data-s="${s}" onclick="Liens.quiRep('${s}')" aria-label="${esc(LIENS_SENS[s].lab)}">${resultat(s, q.a, q.b, { cartes: true })}${sans('gram') ? '' : `<small>${LIENS_SENS[s].ic} ${esc(LIENS_SENS[s].lab)}</small>`}</button>`).join('')}</div>
      <div id="lifb" class="feedback" role="status" aria-live="polite">Quelle image va avec la phrase ?</div><p><button id="linext" class="primary" hidden onclick="Liens.suivant()">${Q.i === Q.queue.length - 1 ? 'Voir le bilan' : 'Phrase suivante'}</button></p></div>`;
    $('panel').innerHTML = '';
  }
  function quiRep(s) {
    if (Q.rep) return; Q.rep = true;
    const q = Q.queue[Q.i], p = P[q.pid], ph = phrase(q.pid, q.a, q.b), ok = s === p.sens;
    if (ok) Q.ok++; mark('li_' + q.pid, ok);
    document.querySelectorAll('.lichoix button').forEach(b => { b.disabled = true; if (b.dataset.s === p.sens) b.classList.add('good'); else if (b.dataset.s === s) b.classList.add('wrong'); });
    const sh = $('liShow'); if (sh) sh.hidden = false; const bt = document.querySelector('.liq .showword'); if (bt) bt.remove();
    fb(ok, `${ok ? '<strong>Oui !</strong>' : '<strong>Pas tout à fait.</strong>'} ${explique(q, ph)}`);
    const n = $('linext'); if (n) { n.hidden = false; n.focus(); }
  }

  /* Lexique de la tuile */
  function lexique() {
    return LIENS_PART.map(p => `<tr><td lang="moe">${esc(p.innu)}</td><td>${esc(p.fr)}</td><td>—</td><td>Particule</td><td>—</td><td>—</td></tr>`).join('');
  }

  /* ======================= Branchement dans le jeu ======================= */
  function render() {
    const D = $('drawing');
    D.classList.remove('gdraw', 'pdraw', 'sdraw', 'adraw', 'wide', 'caldays', 'calmonths', 'jdraw', 'psdraw', 'tadraw');
    const grid = document.querySelector('main .grid');
    if (mode === 'explore') { grid.classList.remove('solo'); rExplorer(); return; }
    D.classList.add('jdraw'); D.classList.remove('lidraw'); grid.classList.add('solo');
    if (mode === 'lpanier') rPanier(); else if (mode === 'lqui') rQui();
  }
  const compte = () => LIENS_PART.length;
  const carte = () => LIENS_PART.length + ' petits mots · mak, kie ma, mukᵘ…';
  const ids = () => LIENS_PART.map(p => 'li_' + p.id);

  return {
    est, render, init, lexique, compte, carte, ids, jouer, verifier, quiRep, suivant,
    choisir(id) { SEL = id; EX = 0; rExplorer(); },
    exemple(i) { EX = i; rExplorer(); },
    PART: LIENS_PART, phrase
  };
})();
