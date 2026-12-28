/* Meshkanau : Tipaipishimuan · L'horloge
   ----------------------------------------------------------------------------
   Défi « L'horloge » (mode 'horloge', thématique Les chiffres seulement).
   Il fait d'une pierre deux coups : l'élève revoit les nombres en innu-aimun
   et apprend à lire une horloge à aiguilles.

   Trois étapes, six manches chacune (trois « Règle l'horloge », puis trois
   « Lis l'horloge » : on reconnaît avant de produire) :
   1. la petite aiguille : les heures, 1 à 12;
   2. la grande aiguille : les minutes, de 5 en 5 (couronne verte 5 à 55);
   3. les deux aiguilles : l'heure, puis les minutes (la couronne n'apparaît
      qu'après une erreur).
   Règle l'horloge : poser l'aiguille, c'est répondre (deux essais, puis la
   bonne place est montrée). Lis l'horloge : tuiles et ashu, comme « Construis
   le nombre » (trois essais); à l'oral, trois sons à écouter (deux essais).
   Code de couleur constant : petite aiguille et heures en orange, grande
   aiguille et minutes en vert. L'aiguille qui n'est pas visée est pâlie.

   Les réponses sont les mots des nombres déjà dans le jeu (NUM_U, NUM_T, ashu) :
   aucune forme n'est inventée. Après la correction, le lien nombre → heure du
   dictionnaire innu-aimun.ca est montré (Nishtᵘ → Nishtutipaikana) pour 1 à 10.
   Le défi ne forme pas de phrase « heure + minutes » : cette façon de dire
   reste à valider (voir docs/horloge-validation.md).

   À l'oral, seuls les nombres qui ont un son sont joués (1 à 11; 5, 10, 20,
   30, 40, 50) et aucun mot n'est écrit.
   Le fichier n'utilise WORDS, render, etc. qu'au moment des appels.
   ---------------------------------------------------------------------------- */
const Horloge = (() => {
  const CX = 200, CY = 212, R = 150, N = 6;
  const OR = '#df7a49', ORF = '#a8501f', VE = '#17541b', INK = '#26302c';
  /* Dictionnaire innu-aimun.ca : « X heures (à l'horloge) ». Rien d'attesté pour 11 et 12. */
  const TIPA = ['', 'Peikutipaikana', 'Nishutipaikana', 'Nishtutipaikana', 'Neutipaikana', 'Patetat-tatutipaikana',
    'Kutuasht-tatutipaikana', 'Nishuasht-tatutipaikana', 'Nishuaush-tatutipaikana', 'Peikushteu-tatutipaikana', 'Kutunnuetipaikana'];
  const NOM = { h: 'Petite aiguille', m: 'Grande aiguille' }, QUOI = { h: 'les heures', m: 'les minutes' };
  let H = null, ang = { h: 0, m: 0 }, prise = false, branche = false;

  const seq = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
  const mot = n => numAnswer(n).join(' ');
  const son = n => { const w = findWord('n' + n); return w && w.audio ? w : null; };
  const dit = n => { if (son(n)) play('n' + n); };
  const suiv = h => h % 12 + 1;
  const pad = m => String(m).padStart(2, '0');
  const heures = () => seq(1, 12).filter(n => !ORAL() || son(n));
  const minutes = () => seq(1, 11).map(k => k * 5).filter(n => !ORAL() || son(n));
  const cur = () => H && H.etape ? H.rounds[H.step] : null;
  const cible = (r, q) => q === 'h' ? r.h : r.m;
  const ecoute = (n, t) => son(n) ? `<button class="mini" onclick="Horloge.dit(${n})" aria-label="Écouter le nombre">🔊${t ? ' ' + t : ''}</button>`
    : (ORAL() ? '<span class="small">🔇 son à venir</span>' : '');

  /* ---------- État ---------- */
  function init() {
    const d = new Date();
    H = { etape: 0, rounds: [], step: 0, ph: 'h', sel: null, pick: [], opt: null, tries: 0, faute: false, ok: 0, done: false, msg: '', aide: false, fait: {},
      ex: { quoi: 'h', h: d.getHours() % 12 || 12, m: Math.floor(d.getMinutes() / 5) * 5 } };
    brancher();
  }
  function manche() {
    const r = cur();
    Object.assign(H, { ph: r ? r.quoi[0] : 'h', sel: null, pick: [], opt: null, tries: 0, faute: false, done: false, msg: '', aide: false, fait: {} });
  }
  /* Les nombres qu'un élève confond le plus souvent avec la bonne réponse. */
  function pieges(r, q) {
    return q === 'h' ? [r.m ? suiv(r.h) : 0, r.m / 5, r.h > 1 ? r.h - 1 : 12, suiv(r.h)]
      : [r.m / 5, r.h, Math.floor(r.m / 10), r.m > 5 ? r.m - 5 : 10, r.m < 55 ? r.m + 5 : 50];
  }
  function banque(r, q) {
    const n = cible(r, q), parts = numParts(n), ans = parts.map(x => x.t), dis = [];
    const ajoute = k => numParts(k).forEach(x => { if (dis.length < 4 && !ans.includes(x.t) && !dis.find(y => y.t === x.t)) dis.push(x); });
    pieges(r, q).filter(k => k > 0 && k !== n).forEach(ajoute);
    let g = 0;
    while (dis.length < 3 && g++ < 40) ajoute(q === 'h' ? 1 + Math.floor(Math.random() * 9) : 10 * (1 + Math.floor(Math.random() * 5)));
    return shuffle([...parts, ...dis]);
  }
  function sons(r, q) {
    const n = cible(r, q), P = q === 'h' ? heures() : minutes(), out = [n];
    [...pieges(r, q), ...shuffle(P)].forEach(k => { if (out.length < 3 && k > 0 && son(k) && !out.includes(k)) out.push(k); });
    return shuffle(out);
  }
  function niveau(e) {
    const HS = heures(), MS = minutes(), T = ['regle', 'regle', 'regle', 'lis', 'lis', 'lis'];
    let hs = shuffle(HS).slice(0, N), ms = Array(N).fill(0);
    if (e > 1) {
      /* Une lecture au moins avec la grande aiguille à gauche : la petite est alors presque rendue au nombre suivant. */
      const tard = shuffle(MS.filter(m => m >= 40))[0], reste = shuffle(MS.filter(m => m !== tard)).slice(0, N - 1);
      ms = [...reste.slice(0, 3), ...shuffle([tard, ...reste.slice(3)])];
    }
    /* Deux aiguilles : jamais l'une sur l'autre, pour qu'on sache laquelle a été lue. */
    if (e === 3) { let g = 0; while (hs.some((h, i) => h % 12 === ms[i] / 5) && g++ < 60) hs = shuffle(HS).slice(0, N); }
    const quoi = e === 1 ? ['h'] : e === 2 ? ['m'] : ['h', 'm'];
    H.etape = e; H.step = 0; H.ok = 0;
    H.rounds = T.map((type, i) => {
      const r = { type, h: hs[i], m: ms[i], quoi, b: {} };
      /* b : pour chaque aiguille à lire, les tuiles (écrit) ou les sons (oral) offerts. */
      if (type === 'lis') quoi.forEach(q => { r.b[q] = ORAL() ? sons(r, q) : banque(r, q); });
      return r;
    });
    manche(); render(); annonce();
  }
  function annonce() { const r = cur(); if (r && r.type === 'regle' && !H.done && ORAL()) dit(cible(r, H.ph)); }
  function suivant() { H.step++; manche(); render(); annonce(); }
  function retour() { init(); render(); }

  /* ---------- Le dessin ---------- */
  function vals() {
    if (!H.etape) return { hv: H.ex.h, mv: H.ex.m };
    const r = cur(); if (!r) return { hv: 12, mv: 0 };
    if (r.type === 'lis' || H.done) return { hv: r.h, mv: r.m };
    const s = H.sel == null ? 0 : H.sel;
    return H.ph === 'h' ? { hv: s, mv: 0 } : { hv: r.h, mv: s * 5 };
  }
  const but = () => { const { hv, mv } = vals(); return { h: (hv % 12) * 30 + mv * .5, m: mv * 6 }; };
  const actif = () => !!H && (!H.etape || (!!cur() && cur().type === 'regle' && !H.done));
  function visee() {
    if (!H.etape) return H.ex.quoi;
    const r = cur(); if (!r) return '';
    return H.done ? (r.quoi.length > 1 ? '' : r.quoi[0]) : H.ph;
  }
  const couronne = () => !H.etape ? H.ex.quoi === 'm' : H.etape === 2 || (H.etape === 3 && H.aide);
  function svg() {
    const pt = (a, d) => [CX + d * Math.sin(a * Math.PI / 180), CY - d * Math.cos(a * Math.PI / 180)];
    let t = '', nb = '', mn = '', zo = '';
    for (let i = 0; i < 60; i++) {
      const g = i % 5 === 0, [x1, y1] = pt(i * 6, R - (g ? 15 : 8)), [x2, y2] = pt(i * 6, R - 2);
      t += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${INK}" stroke-width="${g ? 3.5 : 1.3}" stroke-linecap="round"/>`;
    }
    for (let k = 1; k <= 12; k++) {
      const [x, y] = pt(k * 30, R - 39), [u, v] = pt(k * 30, R + 19);
      nb += `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" class="hgn">${k}</text>`;
      mn += `<text x="${u.toFixed(1)}" y="${v.toFixed(1)}" class="hgmn">${k === 12 ? 0 : k * 5}</text>`;
      zo += `<circle class="hgzone" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="25" data-p="${k % 12}" tabindex="0" role="button" aria-label="${k}"/>`;
    }
    ang = but();
    return `<svg id="hgClock" viewBox="0 0 400 500" role="img" aria-label="Horloge à aiguilles"><rect x="6" y="6" width="388" height="488" rx="26" fill="#eaedea"/>`
      + `<g class="hgface"><circle cx="${CX}" cy="${CY}" r="${R + 34}" fill="#eaedea"/><circle class="hgcadre" cx="${CX}" cy="${CY}" r="${R}" fill="#fff" stroke="${INK}" stroke-width="5"/>${t}${nb}<g id="hgRing">${mn}</g>`
      + `<g id="hgH" class="hgai" style="transform:rotate(${ang.h}deg)"><line x1="${CX}" y1="${CY + 16}" x2="${CX}" y2="${CY - 70}" stroke="${OR}" stroke-width="13" stroke-linecap="round"/><circle class="hgknob" cx="${CX}" cy="${CY - 70}" r="13" fill="${OR}" stroke="#fff" stroke-width="3"/></g>`
      + `<g id="hgM" class="hgai" style="transform:rotate(${ang.m}deg)"><line x1="${CX}" y1="${CY + 20}" x2="${CX}" y2="${CY - 133}" stroke="${VE}" stroke-width="7" stroke-linecap="round"/><circle class="hgknob" cx="${CX}" cy="${CY - 133}" r="10" fill="${VE}" stroke="#fff" stroke-width="3"/></g>`
      + `<circle cx="${CX}" cy="${CY}" r="9" fill="${INK}"/>${zo}</g>`
      + `<g class="hgleg"><line x1="62" y1="432" x2="96" y2="432" stroke="${OR}" stroke-width="13" stroke-linecap="round"/><text x="112" y="438">Petite aiguille : les heures</text>`
      + `<line x1="50" y1="466" x2="96" y2="466" stroke="${VE}" stroke-width="7" stroke-linecap="round"/><text x="112" y="472">Grande aiguille : les minutes</text></g></svg>`;
  }
  function etat() {
    const s = document.getElementById('hgClock'); if (!s) return;
    const q = visee();
    s.classList.toggle('on', actif()); s.classList.toggle('qh', q === 'h'); s.classList.toggle('qm', q === 'm');
    s.classList.toggle('ring', couronne());
    /* Les aiguilles prennent toujours le plus court chemin. */
    const t = but();
    for (const k of ['h', 'm']) {
      ang[k] += ((t[k] - ang[k]) % 360 + 540) % 360 - 180;
      const g = document.getElementById(k === 'h' ? 'hgH' : 'hgM'); if (g) g.style.transform = `rotate(${ang[k]}deg)`;
    }
  }

  /* ---------- Toucher ou glisser une aiguille ---------- */
  function viser(e) {
    const s = document.getElementById('hgClock'); if (!s) return null;
    const b = s.getBoundingClientRect(), x = (e.clientX - b.left) * 400 / b.width - CX, y = (e.clientY - b.top) * 500 / b.height - CY, d = Math.hypot(x, y);
    if (d < 16 || d > R + 40) return null;
    return Math.round(((Math.atan2(x, -y) * 180 / Math.PI + 360) % 360) / 30) % 12;
  }
  function poser(p) {
    if (!H.etape) { if (H.ex.quoi === 'h') H.ex.h = p || 12; else H.ex.m = p * 5; }
    else { if (H.sel === p) return; H.sel = p; H.msg = ''; }
    etat();
  }
  /* Explorer : on entend le nombre. Règle l'horloge : poser l'aiguille, c'est répondre (comme « Trouver le repère »). */
  function lacher() {
    if (!H.etape) { panneau(); dit(H.ex.quoi === 'h' ? H.ex.h : H.ex.m); return; }
    verifier();
    if (window.innerWidth <= 750) { const f = $('feedback'); if (f) f.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  }
  function eclat(ok) {
    const s = document.getElementById('hgClock'); if (!s) return;
    s.classList.remove('hgok', 'hgko'); void s.getBoundingClientRect(); s.classList.add(ok ? 'hgok' : 'hgko');
    setTimeout(() => s.classList.remove('hgok', 'hgko'), 1100);
  }
  function brancher() {
    if (branche || typeof document === 'undefined') return;
    const D = $('drawing'); if (!D) return;
    branche = true;
    const ici = e => mode === 'horloge' && actif() && e.target.closest && e.target.closest('#hgClock .hgface');
    D.addEventListener('pointerdown', e => {
      if (!ici(e)) return;
      const p = viser(e); if (p == null) return;
      prise = true; document.getElementById('hgClock').classList.add('hgdrag');
      try { D.setPointerCapture(e.pointerId); } catch (x) {}
      poser(p); e.preventDefault();
    });
    D.addEventListener('pointermove', e => { if (!prise) return; const p = viser(e); if (p != null) poser(p); });
    const fin = () => { if (!prise) return; prise = false; const s = document.getElementById('hgClock'); if (s) s.classList.remove('hgdrag'); lacher(); };
    D.addEventListener('pointerup', fin); D.addEventListener('pointercancel', fin);
    D.addEventListener('touchmove', e => { if (prise) e.preventDefault(); }, { passive: false });
    D.addEventListener('keydown', e => {
      if (mode !== 'horloge' || !actif() || !e.target.classList || !e.target.classList.contains('hgzone') || (e.key !== 'Enter' && e.key !== ' ')) return;
      e.preventDefault(); poser(+e.target.dataset.p); lacher();
    });
  }

  /* ---------- Corrections ---------- */
  const egal = (n, q) => (ORAL() ? `<strong>${n}</strong>` : `<strong>${esc(mot(n))}</strong> = ${n}`) + (q === 'm' ? ' minutes' : '');
  function lien(r) {
    if (ORAL()) return '';
    const fr = frOn(), out = [];
    if (r.quoi.includes('h')) {
      if (r.h <= 10) out.push(`<b>${TIPA[r.h]}</b>${fr ? ` : ${r.h} heure${r.h > 1 ? 's' : ''} à l’horloge` : ''}`);
      else if (r.h === 12 && !r.m) out.push(`<b>Apita-tshishikau</b>${fr ? ' : il est midi' : ''}`, `<b>Apita-tipishkau</b>${fr ? ' : il est minuit' : ''}`);
    }
    if (r.quoi.includes('m') && r.m === 30) out.push(`<b>Pushkutipaikana</b>${fr ? ' : pendant une demi-heure' : ''}`);
    return out.length ? `<span class="hgdico">🕒 ${out.join(' · ')}</span>` : '';
  }
  function passe(r, q, msg) {
    H.fait[q] = true;
    const i = r.quoi.indexOf(q);
    if (i + 1 < r.quoi.length) {
      Object.assign(H, { ph: r.quoi[i + 1], sel: null, pick: [], opt: null, tries: 0, msg: msg + ' Maintenant, la grande aiguille.' });
      etat(); panneau(); annonce(); return;
    }
    H.done = true; if (!H.faute) H.ok++;
    if (r.quoi.length > 1) {
      msg += ` Il est <strong>${r.h} h ${pad(r.m)}</strong>.`;
      if (r.type === 'regle') msg += ` Regarde : pendant que la grande aiguille tourne, la petite avance un peu vers le ${suiv(r.h)}.`;
    }
    H.msg = msg + lien(r); etat(); panneau();
  }
  function erreur(r, q, est) {
    if (q === 'h') {
      if (r.m && est(suiv(r.h))) return `La petite aiguille a dépassé le ${r.h}, mais elle n’est pas encore arrivée au ${suiv(r.h)}. L’heure, c’est le nombre qu’elle vient de dépasser.`;
      if (r.m && (est(r.m / 5) || est(r.m))) return 'Tu as lu la grande aiguille. Les heures, c’est la petite aiguille, en orange.';
    } else {
      if (est(r.m / 5)) return `La grande aiguille pointe le ${r.m / 5}, mais elle compte par 5 : 5, 10, 15… Compte jusqu’au ${r.m / 5}.`;
      if (H.etape === 3 && est(r.h)) return 'Tu as lu la petite aiguille. Les minutes, c’est la grande aiguille, en vert.';
    }
    return '';
  }
  function verifier() {
    const r = cur(); if (!r || H.done) return;
    const q = H.ph, n = cible(r, q), O = ORAL();
    if (r.type === 'regle') {
      if (H.sel == null) { H.msg = 'Touche un nombre de l’horloge, ou glisse l’aiguille.'; panneau(); return; }
      const bon = q === 'h' ? n % 12 : n / 5;
      H.tries++;
      if (H.sel === bon) { eclat(true); passe(r, q, `<strong>Bravo !</strong> ${egal(n, q)}.`); return; }
      eclat(false); H.faute = true; if (q === 'm') H.aide = true;
      let m = q === 'h' ? `Ce n’est pas ce nombre. ${O ? 'Écoute encore' : 'Relis le mot'}, puis cherche-le sur l’horloge.`
        : (n <= 10 && H.sel === n ? `Tu as mis la grande aiguille sur le ${n}. ` : 'Ce n’est pas ça. ') + 'La grande aiguille compte par 5 : chaque nombre de l’horloge vaut 5 minutes. Aide-toi des petits nombres verts.';
      if (H.tries >= 2) { H.sel = bon; etat(); passe(r, q, m + ` Regarde, voici la bonne place : ${egal(n, q)}.`); return; }
      H.msg = m; etat(); panneau(); return;
    }
    let est, gen;
    if (O) {
      if (H.opt == null) { H.msg = 'Touche un son pour l’écouter, puis vérifie.'; panneau(); return; }
      est = k => k > 0 && H.opt === k; gen = 'Ce n’est pas ce son. Écoute les autres.';
    } else {
      const a = numAnswer(n), p = H.pick;
      if (!p.length) { H.msg = 'Glisse ou touche les mots pour dire le nombre.'; panneau(); return; }
      est = k => k > 0 && p.join('|') === numAnswer(k).join('|');
      const parts = a.filter(x => x !== 'ashu'), pp = p.filter(x => x !== 'ashu');
      gen = pp.some(x => !parts.includes(x)) ? 'Un des mots ne va pas avec ce nombre.'
        : parts.some(x => !pp.includes(x)) ? 'Il manque une partie du nombre.'
        : pp.join('|') !== parts.join('|') ? 'Les parties sont bonnes, mais pas dans le bon ordre : commence par la plus grande.'
        : 'Les parties sont bonnes. Vérifie les ashu : il en faut un entre deux parties, et seulement là.';
    }
    H.tries++;
    if (est(n)) { passe(r, q, `<strong>Bravo !</strong> ${egal(n, q)}.`); return; }
    H.faute = true; if (q === 'm') H.aide = true;
    const m = erreur(r, q, est) || gen;
    if (H.tries >= (O ? 2 : 3)) { if (O) { H.opt = n; dit(n); } passe(r, q, m + ` Voici la bonne réponse : ${egal(n, q)}.`); return; }
    H.msg = m; etat(); panneau();
  }

  /* ---------- Gestes du panneau ---------- */
  const phrase = () => { const r = cur(); return r && r.type === 'lis' && !H.done && !ORAL() ? H : null; };
  function add(t) { if (!phrase()) return; H.pick.push(t); H.msg = ''; panneau(); }
  function del(i) { if (!phrase()) return; H.pick.splice(i, 1); H.msg = ''; panneau(); }
  function efface() { H.pick = []; H.msg = ''; panneau(); }
  function opt(n) { dit(n); if (H.done) return; H.opt = n; H.msg = ''; panneau(); }
  function quoi(q) { H.ex.quoi = q; etat(); panneau(); }

  /* ---------- Le panneau ---------- */
  const fb = (m, d) => `<div id="feedback" class="feedback" role="status" aria-live="polite">${m || d}</div>`;
  function pExplore() {
    const O = ORAL(), fr = frOn(), q = H.ex.quoi, n = q === 'h' ? H.ex.h : H.ex.m;
    const carte = n ? `<div class="hgmot ${q}"><span class="hglab">${NOM[q]} · ${QUOI[q]}</span><span class="hgnum">${n}</span>${O ? '' : `<b class="hgw">${esc(mot(n))}</b>`}${ecoute(n)}${lien({ quoi: [q], h: H.ex.h, m: q === 'm' ? H.ex.m : 0 })}</div>`
      : `<div class="hgmot m"><span class="hglab">${NOM.m} · ${QUOI.m}</span><span class="hgnum">0</span><span>Tout en haut : c’est l’heure juste.</span></div>`;
    const bq = k => `<button type="button" class="hgq ${k}${q === k ? ' active' : ''}" aria-pressed="${q === k}" onclick="Horloge.quoi('${k}')"><i></i><span>${NOM[k]}<br><span class="small">${k === 'h' ? QUOI.h : 'les minutes, de 5 en 5'}</span></span></button>`;
    $('drawingHelp').textContent = 'Touche un nombre de l’horloge, ou glisse l’aiguille.';
    return `<span class="pill">Défi de l’horloge</span><h2>🕒 L’horloge</h2>${O ? '' : `<p class="hgti"><b>Tipaipishimuan</b>${fr ? ' <span class="small">· une horloge, une montre</span>' : ''}</p>`}`
      + `<p>Une horloge dit deux nombres : la petite aiguille montre les heures, la grande montre les minutes.</p>`
      + `<div class="hgsel" role="group" aria-label="Aiguille à déplacer">${bq('h')}${bq('m')}</div>${carte}`
      + `<h3>Choisis ton étape</h3><div class="hglev">`
      + [['La petite aiguille', 'les heures'], ['La grande aiguille', 'les minutes, de 5 en 5'], ['Les deux aiguilles', 'l’heure et les minutes']]
        .map(([n, d], i) => `<button class="primary" onclick="Horloge.niveau(${i + 1})"><b>${i + 1}</b><span>${n}<br><span class="small">${d}</span></span></button>`).join('') + `</div>`;
  }
  function tete(r) {
    return `<span class="pill">Étape ${H.etape} · manche ${H.step + 1} / ${N}</span><div class="progress"><div style="width:${H.step / N * 100}%"></div></div>`
      + `<h2>${r.type === 'regle' ? 'Règle l’horloge' : 'Lis l’horloge'}</h2>`;
  }
  const pied = (r, extra) => H.done ? `<p><button class="primary" onclick="Horloge.suivant()">${H.step + 1 < N ? 'Manche suivante' : 'Voir mon résultat'}</button></p>`
    : r.type === 'regle' ? '' : `<p><button class="primary" onclick="Horloge.verifier()">✓ Vérifier</button>${extra || ''}</p>`;
  /* Une carte par aiguille : le nombre demandé (Règle) ou le nombre déjà trouvé (Lis). */
  function carte(r, q, montre) {
    const O = ORAL(), n = cible(r, q), ok = H.fait[q] || H.done, st = ok ? 'fait' : q === H.ph ? 'actif' : 'attente';
    return `<div class="hgmot ${q} ${st}"><span class="hglab">${NOM[q]} · ${QUOI[q]}</span>`
      + (montre || ok ? (O ? ecoute(n, 'Écouter') : `<b class="hgw">${esc(mot(n))}</b>${ecoute(n)}`) : '')
      + (ok ? `<span class="hgnum">${n}</span>` : '') + `</div>`;
  }
  function pRegle(r) {
    const c = H.etape === 1 ? 'Mets la petite aiguille sur ce nombre.' : H.etape === 2 ? 'Mets la grande aiguille sur ces minutes.' : 'Mets d’abord la petite aiguille, puis la grande.';
    $('drawingHelp').textContent = H.done ? 'Regarde bien la place des aiguilles.' : `Touche un nombre de l’horloge, ou glisse la ${NOM[H.ph].toLowerCase()}.`;
    return tete(r) + `<p>${c}</p>${r.quoi.map(q => carte(r, q, true)).join('')}`
      + fb(H.msg, (ORAL() ? 'Écoute le nombre' : 'Lis le nombre') + ', puis touche-le sur l’horloge ou glisse l’aiguille.') + pied(r);
  }
  function pLis(r) {
    const O = ORAL(), fr = frOn(), q = H.ph;
    const c = H.etape === 1 ? 'Quel nombre montre la petite aiguille ?' : H.etape === 2 ? 'Combien de minutes montre la grande aiguille ?'
      : q === 'h' ? 'D’abord la petite aiguille : quelle heure ?' : 'Maintenant la grande aiguille : combien de minutes ?';
    $('drawingHelp').textContent = H.done ? 'Regarde bien la place des aiguilles.' : 'Regarde les aiguilles, puis dis le nombre en innu-aimun.';
    let h = tete(r) + (!O && H.etape !== 2 ? `<p class="hgti"><b>Tan tatutipaikana tekuak ?</b>${fr ? ' <span class="small">· Quelle heure est-il ?</span>' : ''}</p>` : '') + `<p>${c}</p>`;
    h += r.quoi.filter(k => H.fait[k] || H.done).map(k => carte(r, k, false)).join('');
    if (!H.done) {
      if (O) {
        h += `<h3 class="hgt ${q}">${NOM[q]} · ${QUOI[q]}</h3><div class="bank hgsons">${r.b[q].map((n, i) => `<button class="chip hgson${H.opt === n ? ' sel' : ''}" aria-pressed="${H.opt === n}" aria-label="Son ${i + 1}" onclick="Horloge.opt(${n})">🔊</button>`).join('')}</div>`;
      } else {
        const val = t => { const x = r.b[q].find(b => b.t === t); return fr && x ? `<span class="small">${x.v}</span>` : ''; };
        h += `<h3 class="hgt ${q}">${NOM[q]} · ${QUOI[q]}</h3><div class="answer hga ${q}" aria-label="Ta réponse">${H.pick.length ? H.pick.map((t, i) => `<button class="chip ${t === 'ashu' ? 'ashu' : ''}" data-i="${i}" onclick="Horloge.del(${i})" aria-label="Retirer ${esc(t)}">${esc(t)}${t === 'ashu' ? '' : val(t)}</button>`).join('') : '<span class="small">Glisse ou touche les mots ci-dessous.</span>'}</div>`
          + `<div class="bank">${r.b[q].map(b => `<button class="chip" data-t="${esc(b.t)}" onclick="Horloge.add('${esc(b.t)}')">${esc(b.t)}${fr ? `<span class="small">${b.v}</span>` : ''}</button>`).join('')}<button class="chip ashu" data-t="ashu" onclick="Horloge.add('ashu')">ashu${fr ? '<span class="small">et</span>' : ''}</button></div>`;
      }
    }
    return h + fb(H.msg, O ? 'Touche un son pour l’écouter, puis vérifie.' : 'Touche un mot de ta réponse pour l’enlever.')
      + pied(r, O ? '' : ' <button onclick="Horloge.efface()">Effacer</button>');
  }
  function panneau() {
    const r = cur(), P = $('panel');
    /* Sur petit écran, le nombre demandé passe au-dessus de l'horloge pendant « Règle l'horloge ». */
    document.body.dataset.hg = r ? r.type : '';
    P.innerHTML = !H.etape ? pExplore() : r.type === 'regle' ? pRegle(r) : pLis(r);
  }
  function fin() {
    const e = H.etape, fr = frOn();
    document.body.dataset.hg = '';
    $('drawing').innerHTML = numSVG + `<div class="bignum">${H.ok} / ${N}</div>`;
    $('drawingHelp').textContent = 'Étape terminée !';
    $('panel').innerHTML = `<span class="pill">Étape ${e} terminée</span><h2 class="word">${H.ok} / ${N}</h2><p>Manches réussies du premier coup.</p>`
      + `<p class="small">${e < 3 ? 'Prêt pour la suite ? Passe à l’étape suivante.' : fr ? 'Pour progresser, rejoue sans l’aide en français.' : 'Regarde une vraie horloge autour de toi : quelle heure est-il ?'}</p>`
      + `<p class="hgfin">${e < 3 ? `<button class="primary" onclick="Horloge.niveau(${e + 1})">Étape ${e + 1}</button> ` : ''}<button ${e < 3 ? '' : 'class="primary" '}onclick="Horloge.niveau(${e})">Rejouer l’étape ${e}</button> <button onclick="Horloge.retour()">Changer d’étape</button></p>`;
  }
  function rendu() {
    if (!H) init();
    $('sceneTitle').textContent = '🕒 L’horloge';
    if (H.etape && !cur()) { fin(); return; }
    $('drawing').innerHTML = svg(); etat(); panneau();
  }

  const css = `
#hgClock{touch-action:pan-y;-webkit-user-select:none;user-select:none}
#hgClock.on .hgface{touch-action:none;cursor:pointer}
#hgClock .hgai{transform-box:view-box;transform-origin:${CX}px ${CY}px;transition:transform .45s ease,opacity .25s}
#hgClock.hgdrag .hgai{transition:opacity .25s}
#hgClock .hgknob{opacity:0;transition:opacity .2s}
#hgClock.on.qh #hgH .hgknob,#hgClock.on.qm #hgM .hgknob{opacity:1}
#hgClock.qh #hgM,#hgClock.qm #hgH{opacity:.25}
#hgClock #hgRing{opacity:0;transition:opacity .3s}
#hgClock.ring #hgRing{opacity:1}
#hgClock text{text-anchor:middle;dominant-baseline:central;font-weight:800;pointer-events:none}
#hgClock .hgn{font-size:31px;fill:${ORF}}
#hgClock .hgmn{font-size:16px;fill:${VE}}
#hgClock .hgleg text{text-anchor:start;dominant-baseline:auto;font-size:19px;font-weight:600;fill:${INK}}
#hgClock .hgzone{fill:transparent;outline:none}
#hgClock .hgzone:focus-visible{stroke:${INK};stroke-width:3;stroke-dasharray:5 4}
.hgti{margin:4px 0 8px;font-size:18px}
.hgsel{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:12px 0 8px}
.hgq{display:flex;align-items:center;gap:10px;text-align:left;padding:9px 12px;line-height:1.25}
.hgq i{flex:none;width:8px;border-radius:5px;background:${VE};height:38px}
.hgq.h i{background:${OR};width:12px;height:24px}
.hgq.h.active{background:#fdf1ea;border-color:${OR};color:inherit}
.hgq.m.active{background:#e9f1ea;border-color:${VE};color:inherit}
.hgq.active{box-shadow:inset 0 0 0 1px currentColor;font-weight:700}
.hgmot{display:flex;align-items:center;gap:6px 12px;flex-wrap:wrap;padding:9px 12px;border-radius:12px;border:2px solid ${VE};background:#e9f1ea;margin:8px 0}
.hgmot.h{border-color:${OR};background:#fdf1ea}
.hgmot .hglab{width:100%;font-size:13px;opacity:.8}
.hgmot .hgw{font-size:clamp(20px,3vw,26px);line-height:1.2;overflow-wrap:anywhere}
.hgmot .hgnum{font-size:26px;font-weight:800;min-width:1.4em;text-align:center;border-radius:9px;background:#fff;padding:0 7px;color:${VE}}
.hgmot.h .hgnum{color:${ORF}}
.hgmot.attente{opacity:.45}
.hgmot.actif{box-shadow:0 0 0 3px rgba(38,48,44,.12)}
.hgdico{display:block;width:100%;font-size:14px;margin-top:4px}
.feedback .hgdico{margin-top:6px}
.hgt{display:flex;align-items:center;gap:8px;margin:12px 0 4px}
.hgt::before{content:"";width:8px;height:22px;border-radius:5px;background:${VE}}
.hgt.h::before{background:${OR};width:12px;height:16px}
.answer.hga.h{border-color:${OR}}
.answer.hga.m{border-color:${VE}}
.hgsons{gap:10px}
.hgsons .hgson{font-size:26px;padding:12px 22px;cursor:pointer;touch-action:manipulation}
.hgsons .hgson.sel{background:#fdf1ea;border-color:${OR};box-shadow:inset 0 0 0 2px ${OR}}
.hglev{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px}
.hglev button{display:flex;align-items:center;gap:10px;text-align:left;line-height:1.25;padding:10px 12px}
.hglev button>b{flex:none;display:grid;place-items:center;width:1.9em;height:1.9em;border-radius:50%;background:#fff;color:${VE};font-size:17px}
.hglev .small{color:inherit;opacity:.9}
.hgfin button{margin:0 4px 6px 0}
@media (prefers-reduced-motion:reduce){#hgClock .hgai{transition:none}}
#hgClock .hgcadre{transition:stroke .2s,stroke-width .2s}
#hgClock.hgok .hgcadre{stroke:#2f9e53;stroke-width:10}
#hgClock.hgko .hgcadre{stroke:#c8452f;stroke-width:10}
#hgClock.hgko .hgface{animation:hgnon .4s}
@keyframes hgnon{25%{transform:translateX(-5px)}75%{transform:translateX(5px)}}
@media (max-width:750px){body[data-mode=horloge][data-hg=regle] .grid>#panel{order:-1}body[data-mode=horloge][data-hg=regle] #panel h2{display:none}}
@media (prefers-reduced-motion:reduce){#hgClock.hgko .hgface{animation:none}}
`;
  if (typeof document !== 'undefined') { const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s); }

  return { init, render: rendu, niveau, suivant, retour, verifier, add, del, efface, opt, quoi, dit, phrase };
})();
