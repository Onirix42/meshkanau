/* Meshkanau : Pineshishat · Les oiseaux
   ----------------------------------------------------------------------------
   Certains oiseaux ont plus d'une version sur la fiche de Virginie Michel :
   - le mâle et la femelle : Napeship / Ishkueship (gibier d'eau, shiship),
     Napeneu / Ishkueneu (perdrix, pineu);
   - l'été et l'hiver : Nipin / Pipun (plumage qui change selon la saison).
   Chaque mot garde un seul nom (l'espèce) et une liste vers:[{k,lab,fr,img,sx?,sa?,innu?}].
   Le mot porte l'image de la version choisie (w.img), ce qui garde l'Explorer,
   « Trouver le repère » et « Choisir » sans changement.

   Défi « Reconnais le plumage » (mode 'plumage', thème oiseaux seulement) :
   1. deux images de la même espèce : lequel est le mâle, la femelle, l'hiver, l'été ?
      (oral : consignes en pictogrammes ♂ ♀ ☀️ ❄️);
   2. écrit seulement : former le nom de la version
      (Nape- / Ishkue- + -ship / -neu, ou le nom d'hiver du huard).
      Nipin / Pipun nomment la saison, pas le plumage : pas d'étape 2 pour ces manches.
   Le fichier n'utilise WORDS, render, etc. qu'au moment des appels.
   ---------------------------------------------------------------------------- */
const Oiseaux = (() => {
  const IC = { m: '♂', f: '♀', nipin: '☀️', pipun: '❄️' };
  const SAY = { m: 'le mâle', f: 'la femelle', nipin: 'l’été', pipun: 'l’hiver' };
  const SEASON_AUDIO = { nipin: 'nipin', pipun: 'pipun' };
  const SEASON_FR = { nipin: 'Nipin (l’été)', pipun: 'Pipun (l’hiver)' };
  const PRE = { m: 'Nape', f: 'Ishkue' }, FAM = { ship: 'ship', neu: 'neu' };
  const ico = v => [v.sx && IC[v.sx], v.sa && IC[v.sa]].filter(Boolean).join(' ');
  const base = w => (w && findWord(w.id)) || w;
  const cur = w => { const b = base(w); if (!b || !b.vers) return null; return b.vers.find(v => v.k === b._v) || b.vers[0]; };

  /* ---------- Explorer : choisir la version ---------- */
  function setV(id, k) {
    const b = findWord(id); if (!b || !b.vers) return;
    const v = b.vers.find(x => x.k === k); if (!v) return;
    b._v = k; b.img = v.img;
    if (selected && selected.id === id) { selected.img = v.img; selected._v = k }
    render();
    if (ORAL() && v.sa) playSeason(v.sa);
  }
  function playSeason(s) {
    const a = SEASON_AUDIO[s]; if (!a) return;
    try { if (player) player.pause(); player = new Audio(audioUrl({ audio: a })); player.play().catch(() => {}) } catch (e) {}
  }
  function versCard(w) {
    if (theme !== 'oiseaux' || !w) return '';
    const b = base(w); if (!b) return '';
    let h = '';
    if (b.vers) {
      const c = cur(b), fr = frOn();
      h += `<div class="oiVers" role="group" aria-label="Versions de l’oiseau">${b.vers.map(v => {
        const on = v.k === c.k, txt = ORAL() ? ico(v) : esc(v.lab);
        return `<button type="button" class="${on ? 'on' : ''}" aria-pressed="${on}" onclick="Oiseaux.setV('${b.id}','${v.k}')" aria-label="${esc((ORAL() ? '' : v.lab + ' : ') + v.fr)}"><img src="${v.img}" alt=""><span><b>${ORAL() ? '' : ico(v) + ' '}${txt}</b>${fr && !ORAL() ? `<small>${esc(v.fr)}</small>` : ''}</span></button>`
      }).join('')}</div>`;
      if (!ORAL() && (c.sa || c.innu)) {
        h += '<p class="small oiNote">';
        if (c.sa) h += `<button class="mini" onclick="Oiseaux.playSeason('${c.sa}')" aria-label="Écouter ${c.sa === 'pipun' ? 'Pipun' : 'Nipin'}">🔊 ${c.sa === 'pipun' ? 'Pipun' : 'Nipin'}</button>${fr ? (c.sa === 'pipun' ? ' l’hiver' : ' l’été') : ''}`;
        if (c.innu) h += `${c.sa ? '<br>' : ''}En hiver, on dit aussi <b lang="moe">${esc(c.innu)}</b>${fr ? ' (uapi- : blanc, pâle)' : ''}.`;
        h += '</p>';
      }
    }
    return h;
  }

  /* ---------- Défi « Reconnais le plumage » ---------- */
  let S = null;
  function rounds() {
    const cand = [];
    WORDS.filter(w => (themeOf(w.scene) || {}).id === 'oiseaux' && w.vers).forEach(w => {
      const V = w.vers;
      const add = (dim, a, b) => cand.push({ id: w.id, dim, a, b });
      const m = V.find(v => v.sx === 'm' && (!v.sa || v.sa === 'pipun')), f = V.find(v => v.sx === 'f' && (!v.sa || v.sa === 'pipun'));
      if (m && f) add('sx', m, f);
      const n = V.find(v => v.sa === 'nipin' && (!v.sx || v.sx === 'm')), p = V.find(v => v.sa === 'pipun' && (!v.sx || v.sx === 'm'));
      if (n && p) add('sa', n, p);
    });
    /* Au moins deux manches de saison, une seule manche par oiseau, 8 manches */
    const used = new Set(), out = [];
    const take = c => { if (out.length < 8 && !used.has(c.id)) { used.add(c.id); out.push(c) } };
    shuffle(cand.filter(c => c.dim === 'sa')).slice(0, 2).forEach(take);
    shuffle(cand).forEach(take);
    return shuffle(out).map(r => {
      const t = Math.random() < .5 ? r.a : r.b;
      return { ...r, t, o: t === r.a ? r.b : r.a, imgs: shuffle([r.a, r.b]) };
    });
  }
  function init() { S = { R: rounds(), i: 0, st: 1, pick: null, tries: 0, done: false, ok1: 0, ok2: 0, msg: '', bad: null, p1: null, p2: null, bad2: [] } }
  const key = (r, v) => r.dim === 'sx' ? v.sx : v.sa;
  /* Étape 2 seulement si la version a son propre nom : Napeship, Ishkueneu, le huard en hiver…
     Nipin / Pipun nomment la saison, pas le plumage : la manche s'arrête alors à l'étape 1. */
  const has2 = r => r.dim === 'sx' || findWord(r.id).vers.some(x => x.innu);
  function hint(w) { return w.ind ? ' ' + esc(w.ind) : '' }
  function nameOf(r, v) {
    const w = findWord(r.id);
    if (r.dim === 'sx') return PRE[v.sx] + FAM[w.fam];
    if (w.vers.some(x => x.innu)) return v.innu || w.innu;
    return v.sa === 'pipun' ? 'Pipun' : 'Nipin';
  }
  function pick(k) {
    if (!S || S.done || S.st !== 1) return;
    const r = S.R[S.i], v = r.imgs[k], w = findWord(r.id), ok = v === r.t;
    if (S.tries === 0) mark(r.id, ok);
    S.tries++; S.pick = k;
    if (ok) {
      if (S.tries === 1) S.ok1++;
      S.bad = null;
      if (ORAL()) { S.done = true; S.msg = `<strong>Bravo !</strong> ${IC[key(r, r.t)]}${w.audio ? sayBtn(w) : ''}${r.dim === 'sa' ? ` <button class="mini" onclick="Oiseaux.playSeason('${r.t.sa}')" aria-label="Écouter">🔊</button>` : ''}`; if (r.dim === 'sa') playSeason(r.t.sa) }
      else if (!has2(r)) { S.done = true; S.msg = '<strong>Bien vu !</strong> ' + expl(r) }
      else { S.st = 2; S.tries = 0; S.msg = '<strong>Bien vu !</strong> ' + (r.dim === 'sx' ? 'Maintenant, forme son nom : le début dit si c’est un mâle ou une femelle, la fin dit la famille d’oiseaux.' : 'Maintenant, choisis son nom pour cette saison.') }
    } else {
      S.bad = k;
      if (S.tries >= 2) { S.done = !ORAL() ? false : true; S.msg = 'Ce n’est pas celui-là. La bonne image est encadrée en vert.' + hint(w); if (!ORAL()) { if (has2(r)) { S.st = 2; S.tries = 0; S.reveal1 = true } else { S.done = true; S.reveal1 = true; S.msg += ' ' + expl(r) } } }
      else S.msg = 'Regarde encore les deux images.' + hint(w);
    }
    render();
  }
  function p2(slot, val) { if (!S || S.done || S.st !== 2) return; S[slot] = S[slot] === val ? null : val; S.bad2 = []; S.msg = ''; render() }
  function check2() {
    const r = S.R[S.i], w = findWord(r.id), t = r.t;
    let ok;
    if (r.dim === 'sx') {
      if (!S.p1 || !S.p2) { S.msg = 'Choisis le début <em>et</em> la fin du nom.'; render(); return }
      const ok1 = S.p1 === PRE[t.sx], ok2 = S.p2 === FAM[w.fam]; ok = ok1 && ok2;
      S.bad2 = [ok1 ? null : 'p1', ok2 ? null : 'p2'].filter(Boolean);
      if (!ok) S.msg = !ok1 && !ok2 ? 'Le début et la fin ne sont pas les bons.' : !ok1 ? 'La fin est bonne. Le début dit si c’est un mâle ou une femelle.' : 'Le début est bon. La fin dit la famille : -ship pour le gibier d’eau (shiship), -neu pour les perdrix (pineu).';
    } else {
      if (!S.p1) { S.msg = 'Choisis un nom.'; render(); return }
      ok = S.p1 === nameOf(r, t); S.bad2 = ok ? [] : ['p1'];
      if (!ok) S.msg = 'Ce n’est pas la bonne saison. Regarde le plumage.';
    }
    S.tries++;
    if (ok) { if (S.tries === 1) S.ok2++; S.done = true; S.msg = '<strong>Bravo !</strong> ' + expl(r) }
    else if (S.tries >= 2) { S.done = true; S.reveal2 = true; S.msg += ' La réponse : <strong lang="moe">' + esc(nameOf(r, t)) + '</strong>. ' + expl(r) }
    render();
  }
  function expl(r) {
    const w = findWord(r.id), t = r.t, fr = frOn();
    if (r.dim === 'sx') {
      const n = nameOf(r, t);
      return `<b lang="moe">${esc(w.innu)}</b>, <b lang="moe">${n}</b>${fr ? ` (${SAY[t.sx]})` : ''}. <span class="small">${t.sx === 'm' ? 'Nape- vient de napeu (un homme)' : 'Ishkue- vient de ishkueu (une femme)'}; -${FAM[w.fam]} rappelle ${w.fam === 'ship' ? 'shiship (le gibier d’eau)' : 'pineu (la perdrix)'}.</span>`;
    }
    return `<b lang="moe">${esc(nameOf(r, t))}</b>${fr ? ` : ${SEASON_FR[t.sa]}` : ''}${t.innu ? `. En hiver, le huard devient pâle : <b lang="moe">${esc(t.innu)}</b>${fr ? ' (uapi- : blanc)' : ''}` : ''}. <button class="mini" onclick="Oiseaux.playSeason('${t.sa}')" aria-label="Écouter ${t.sa}">🔊</button>`;
  }
  function next() { S.i++; S.st = 1; S.pick = null; S.tries = 0; S.done = false; S.msg = ''; S.bad = null; S.p1 = S.p2 = null; S.bad2 = []; S.reveal1 = S.reveal2 = false; render() }

  function renderDefi() {
    if (!S) init();
    const P = $('panel'), N = S.R.length, fr = frOn();
    $('sceneTitle').textContent = '🪶 Reconnais le plumage';
    if (!N) { $('drawing').innerHTML = numSVG; P.innerHTML = '<p>Pas d’oiseau à plusieurs plumages ici.</p>'; return }
    if (S.i >= N) {
      $('drawing').innerHTML = numSVG + `<div class="oiDuo"><img src="img/oi_ahaueu_m_pipun.webp" alt=""><img src="img/oi_ahaueu_m_nipin.webp" alt=""></div>`;
      $('drawingHelp').textContent = 'Défi terminé !';
      P.innerHTML = `<span class="pill">Défi terminé</span><h2 class="word">${S.ok1} / ${N}</h2><p>Plumages reconnus du premier coup.</p>${ORAL() || !S.R.filter(has2).length ? '' : `<p><strong>${S.ok2} / ${S.R.filter(has2).length}</strong> noms formés du premier coup.</p>`}<p class="small">Napeship, Ishkueship, Napeneu, Ishkueneu, Nipin, Pipun : rejoue pour les retrouver sans l’aide en français.</p><button class="primary" onclick="setMode('plumage')">Nouveau défi</button> <button onclick="setMode('explore')">Explorer les oiseaux</button>`;
      return;
    }
    const r = S.R[S.i], w = findWord(r.id), t = r.t, k = key(r, t);
    const good = i => (S.st === 2 || S.done) && r.imgs[i] === t && (S.reveal1 || S.pick === i);
    $('drawing').innerHTML = numSVG + `<div class="oiDuo">${r.imgs.map((v, i) => `<button type="button" class="${S.bad === i && S.st === 1 ? 'wrong' : ''} ${good(i) ? 'good' : ''} ${S.st === 2 && r.imgs[i] !== t ? 'dim' : ''}" onclick="Oiseaux.pick(${i})" ${S.st !== 1 || S.done ? 'disabled' : ''} aria-label="Image ${i + 1}"><img src="${v.img}" alt="${esc(w.fr)}, image ${i + 1}"></button>`).join('')}</div>`;
    $('drawingHelp').textContent = S.st === 1 ? (ORAL() ? 'Touche l’image qui correspond au pictogramme.' : 'Observe les deux plumages, puis touche la bonne image.') : 'Forme le nom de l’oiseau encadré en vert.';
    let q;
    if (S.st === 1) {
      q = ORAL()
        ? `<p class="oiBig" aria-label="${SAY[k]}">${IC[k]}</p>${w.audio ? `<p>${sayBtn(w)}</p>` : ''}${r.dim === 'sa' ? `<p><button class="mini" onclick="Oiseaux.playSeason('${k}')" aria-label="Écouter la saison">🔊 ${IC[k]}</button></p>` : ''}`
        : `<h2><span lang="moe">${esc(w.innu)}</span>${fr ? ` <span class="small">${esc(w.fr)}</span>` : ''}</h2><p>Lequel est ${IC[k]} <b lang="moe">${esc(r.dim === 'sx' ? nameOf(r, t) : (t.sa === 'pipun' ? 'Pipun' : 'Nipin'))}</b>${fr ? ` (${r.dim === 'sx' ? SAY[k] : 'en ' + (k === 'pipun' ? 'hiver' : 'été')})` : ''} ?</p>`;
    } else {
      const btn = (slot, val, lbl) => { const on = S[slot] === val, bad = S.bad2.includes(slot) && on, okk = S.done && !S.reveal2 && on, rv = S.reveal2 && ((slot === 'p1' && val === (r.dim === 'sx' ? PRE[t.sx] : nameOf(r, t))) || (slot === 'p2' && val === FAM[w.fam])); return `<button class="${on ? 'on' : ''} ${bad ? 'wrong' : ''} ${okk || rv ? 'good' : ''}" aria-pressed="${on}" onclick="Oiseaux.p2('${slot}','${val}')" ${S.done ? 'disabled' : ''} lang="moe">${lbl}</button>` };
      q = `<h2><span lang="moe">${esc(w.innu)}</span>${fr ? ` <span class="small">${esc(w.fr)}</span>` : ''}</h2>`;
      if (r.dim === 'sx') {
        q += `<p>Comment dit-on ${IC[t.sx]}${fr ? ' ' + SAY[t.sx] : ''} ?</p><div class="combo"><h3>Le début</h3><div class="choices">${shuffleFixed(['Nape', 'Ishkue'], r.id).map(x => btn('p1', x, x + '-')).join('')}</div><h3>La fin</h3><div class="choices">${shuffleFixed(['ship', 'neu'], r.id + 'f').map(x => btn('p2', x, '-' + x)).join('')}</div></div><p class="oiForm" lang="moe">${S.p1 || '…'}${S.p2 || '…'}</p>`;
      } else {
        const opts = [r.a, r.b].map(v => nameOf(r, v));
        q += `<p>Comment s’appelle-t-il ${t.sa === 'pipun' ? 'en hiver' : 'en été'} ?</p><div class="choices">${opts.map(x => btn('p1', x, esc(x))).join('')}</div>`;
      }
    }
    P.innerHTML = `<span class="pill">Plumage ${S.i + 1} / ${N}${S.st === 2 ? ' · étape 2' : ''}</span><div class="progress"><div style="width:${S.i / N * 100}%"></div></div>${q}<div id="feedback" class="feedback" role="status" aria-live="polite">${S.msg || (S.st === 1 ? (ORAL() ? 'Touche une image.' : 'Touche une des deux images.') : 'Choisis, puis vérifie.')}</div><p>${S.done ? `<button class="primary" onclick="Oiseaux.next()">${S.i + 1 < N ? 'Oiseau suivant' : 'Voir mon résultat'}</button>` : S.st === 2 ? `<button class="primary" onclick="Oiseaux.check2()">✓ Vérifier</button>` : ''}</p>`;
  }
  /* ordre mélangé mais stable pour une manche (ne change pas à chaque clic) */
  function shuffleFixed(a, seed) { let h = 0; for (const c of seed) h = (h * 31 + c.charCodeAt(0)) | 0; return (h & 1) ? [...a].reverse() : a }

  /* ---------- Styles ---------- */
  const css = `.oiVers{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 8px}.oiVers button{display:flex;align-items:center;gap:8px;flex:1 1 calc(50% - 8px);min-width:0;padding:4px 10px 4px 4px;border:2px solid #d9d3c3;border-radius:12px;background:white;text-align:left;cursor:pointer}.oiVers button.on{border-color:var(--teal);box-shadow:0 0 0 2px var(--teal) inset}.oiVers img{width:48px;height:48px;object-fit:contain;background:white;border-radius:8px}.oiVers span{display:flex;flex-direction:column;line-height:1.2}.oiVers small{font-weight:400;opacity:.8}.oiLat,.oiNote{margin:4px 0}.oiDuo{position:absolute;inset:3% 4%;display:grid;grid-template-rows:1fr 1fr;gap:3%}.oiDuo button,.oiDuo img{width:100%;height:100%;min-height:0}.oiDuo button{padding:6px;border:3px solid #d9d3c3;border-radius:18px;background:white;cursor:pointer}.oiDuo button img{object-fit:contain}.oiDuo>img{object-fit:contain;background:white;border-radius:18px}.oiDuo button.good{border-color:#2e7d32;box-shadow:0 0 0 3px #2e7d32}.oiDuo button.wrong{border-color:#c0392b;opacity:.6}.oiDuo button.dim{opacity:.35}.oiDuo button:disabled{cursor:default}.oiBig{font-size:72px;line-height:1;margin:10px 0;text-align:center}.oiForm{font-size:28px;font-weight:700;letter-spacing:.02em;margin:10px 0}`;
  if (typeof document !== 'undefined') { const s = document.createElement('style'); s.textContent = css; document.head.appendChild(s) }

  return { versCard, setV, playSeason, init, render: renderDefi, pick, p2, check2, next };
})();
