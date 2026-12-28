/* Meshkanau : contenants illustrés (déc. 2026).
   Les défis où l'on prépare quelque chose se jouent maintenant dans un vrai contenant dessiné :
   - 🍽️ Prépare le plateau (cuisine), 🧺 Remplis le panier (fruits), 🎒 Prépare ton sac (école),
     🛶 Prépare le départ (campement, dans un canot) : une seule planche, la commande et le contenant
     d'un côté, les images à choisir de l'autre. On glisse une image dans le contenant ou on la touche.
   - 🧁 Prépare les muffins : le bol et le plateau du matériel sont les mêmes contenants (boite()).
   - 🍎 Fruit ou légume ? (fruits) : deux paniers bien identifiés, huit aliments à ranger.
   Les règles des défis ne changent pas (initTray, trayTap, trayCheck… restent dans index.html).
   Dépend de index.html : mode, theme, scene, tray, TW, SCENES, pool, oralPool, themeWords, findWord,
   play, playSeq, sayBtn, mark, store, shuffle, esc, ORAL, frOn, $; et de Glisser (js/glisser.js). */
const Contenants = (() => {
  /* zone : où les images se posent, en % de l'illustration [gauche, haut, largeur, hauteur].
     devant : la partie de l'illustration redessinée par-dessus les images, pour qu'elles soient « dedans ».
     pente : le canot est dessiné en biais; les images suivent sa ligne.
     cartes : fond foncé (le sac) : les images restent sur leur carton blanc. */
  const CT = {
    plateau: { img: 'img/ct_plateau.webp', w: 560, h: 246, max: 430, zone: [11, 9, 78, 64], milieu: true },
    panier: { img: 'img/li_panier.webp', w: 480, h: 316, max: 330, zone: [14, 9, 72, 53], cartes: true,
      devant: '0 54%,17% 56%,24% 60%,36% 63%,50% 64%,64% 63%,76% 60%,83% 56%,100% 54%,100% 100%,0 100%' },
    sac: { img: 'img/ct_sac.webp', w: 560, h: 636, max: 250, zone: [17, 17, 66, 38], cartes: true,
      devant: '0 40%,14% 43%,17% 47%,22% 50%,30% 52.2%,40% 53.2%,50% 53.5%,60% 53.2%,70% 52.2%,78% 50%,83% 47%,86% 43%,100% 40%,100% 100%,0 100%' },
    canot: { img: 'img/ct_canot.webp', w: 560, h: 264, max: 470, zone: [14, -2, 66, 60], pente: .25,
      devant: '0 6%,3% 13%,10% 35%,20% 43%,30% 50%,40% 56.5%,50% 62%,60% 66.5%,70% 69.5%,80% 69.5%,90% 62.5%,97% 54%,100% 50%,100% 100%,0 100%' },
    bol: { img: 'img/ct_bol.webp', w: 560, h: 363, max: 380, zone: [14, 4, 72, 52],
      devant: '0 30%,3% 38%,10% 45.5%,20% 51.5%,35% 56%,50% 57.5%,65% 56%,80% 51.5%,90% 45.5%,97% 38%,100% 30%,100% 100%,0 100%' }
  };
  const TYPE = { fruits: 'panier', ecole: 'sac', campement: 'canot' };   /* sinon : le plateau */
  const SANS = { ecole: ['ec_bag'], campement: ['ca_canoe'] };            /* on ne met pas le sac dans le sac, ni le canot dans le canot */
  const type = () => TYPE[theme] || 'plateau';
  const sans = () => SANS[theme] || [];
  const solo = () => {
    const D = $('drawing');
    document.querySelector('main .grid').classList.add('solo');
    D.classList.remove('gdraw'); D.classList.add('sdraw'); $('panel').innerHTML = '';
    return D;
  };

  /* Taille des images selon leur nombre : elles restent toutes visibles dans la zone. */
  function grille(c, n) {
    const W = c.w * c.zone[2], H = c.h * c.zone[3];
    let best = { s: 0, cols: 1 };
    for (let cols = 1; cols <= Math.max(1, n); cols++) {
      const rows = Math.ceil(Math.max(1, n) / cols), s = Math.min(W / cols, H / rows * (344 / 330));
      if (s > best.s) best = { s, cols };
    }
    return { cols: best.cols, s: Math.min(best.s / W * 100 * .94, 36) };
  }

  /* Le contenant et ce qu'il y a dedans.
     o.tap : fonction appelée quand on touche une image (la retirer); o.fige : plus rien ne bouge
     (on touche alors une image pour réentendre le mot); o.bad : images à entourer; o.mot : id -> fiche. */
  function boite(t, ids, o = {}) {
    const c = CT[t], n = ids.length, g = grille(c, n), [l, h, w, ht] = c.zone, mot = o.mot || findWord, bad = o.bad || [];
    const items = ids.map((id, i) => {
      const m = mot(id), rg = Math.floor(i / g.cols), k = i % g.cols - (Math.min(g.cols, n - rg * g.cols) - 1) / 2;
      const st = `width:${g.s.toFixed(1)}%;` + (c.pente ? `top:${(k * g.s * c.pente * (c.w * w) / (c.h * ht)).toFixed(1)}%;` : '');
      const im = `<img src="${m.img}" alt="" draggable="false">`, cl = 'ctitem' + (bad.includes(id) ? ' bad' : '');
      if (!o.fige) return `<button type="button" class="${cl}" data-id="${id}" style="${st}" onclick="${o.tap}('${id}')" aria-label="Retirer ${ORAL() ? 'cette image' : esc(m.innu)}">${im}</button>`;
      return m.audio ? `<button type="button" class="${cl} fige" style="${st}" onclick="play('${m.id}',false,'${m._nb || ''}')" aria-label="Écouter ${ORAL() ? 'ce mot' : esc(m.innu)}">${im}</button>`
        : `<span class="${cl} fige" style="${st}">${im}</span>`;
    }).join('');
    return `<div class="ctdrop ct-${t}${c.cartes ? ' ctcartes' : ''}${c.milieu ? ' ctmilieu' : ''}${o.ok ? ' ctok' : ''}" style="--ctw:${c.max}px"><div class="ctart" style="aspect-ratio:${c.w}/${c.h}"><img class="ctfond" src="${c.img}" alt="" width="${c.w}" height="${c.h}" draggable="false"><div class="ctin" style="left:${l}%;top:${h}%;width:${w}%;height:${ht}%">${items}</div>${c.devant ? `<img class="ctdevant" src="${c.img}" alt="" width="${c.w}" height="${c.h}" draggable="false" style="clip-path:polygon(${c.devant})">` : ''}</div>${o.nom ? `<b class="ctnom">${o.nom}</b>` : ''}</div>`;
  }

  /* ---------- Prépare le plateau, le panier, le sac, le départ ---------- */
  function plateau() {
    const T = TW(), N = tray.rounds.length, t = type(), D = solo();
    if ($('sceneWrap').hidden) $('sceneTitle').textContent = T.title + ' · ' + SCENES[scene].title;
    $('drawingHelp').textContent = T.help;
    if (tray.step >= N) {
      D.innerHTML = `<div class="ctfin">${boite(t, [], { fige: true })}<div class="sbilan"><span class="pill">Défi terminé</span><h2 class="word">${tray.ok} / ${N}</h2><p>${T.succ}</p><p class="small">Pour progresser, rejoue sans l’aide en français, ou en écoutant seulement les mots.</p><p><button class="primary" onclick="setMode('tray')">Nouveau défi</button> <button onclick="setMode('explore')">Explorer les mots</button></p></div></div>`;
      const b = D.querySelector('.sbilan .primary'); if (b) b.focus();
      return;
    }
    const want = tray.rounds[tray.step], fr = frOn(), dedans = tray.reveal ? want : tray.pick, hors = sans();
    const cmd = ORAL()
      ? `<p class="audio"><button class="primary" onclick="playSeq(['${want.join("','")}'])">🔊 Toute la commande</button></p><ul class="ctlist">${want.map((id, i) => `<li><button class="mini" onclick="play('${id}')" aria-label="Écouter l’élément ${i + 1}">🔊 ${i + 1}</button></li>`).join('')}</ul>`
      : `<ul class="ctlist">${want.map(id => { const w = findWord(id); return `<li><span><b>${esc(w.innu)}</b>${fr ? `<small>${esc(w.fr)}</small>` : ''}</span>${sayBtn(w)}</li>`; }).join('')}</ul>`;
    const tuiles = pool().filter(w => !hors.includes(w.id)).map((w, i) => dedans.includes(w.id)
      ? '<div class="cttile vide" aria-hidden="true"></div>'
      : `<button type="button" class="cttile" data-id="${w.id}" ${tray.done ? 'disabled' : `onclick="trayTap('${w.id}')"`} aria-label="${fr ? esc(w.fr) : 'Image ' + (i + 1)}"><img src="${w.img}" alt="" loading="lazy" draggable="false"></button>`).join('');
    D.innerHTML = `<div class="ctboard"><div class="cthead"><div class="shead"><span class="pill">Commande ${tray.step + 1} / ${N}</span><span class="small">Sans limite de temps. Trois essais par commande.</span></div><div class="progress"><div style="width:${tray.step / N * 100}%"></div></div></div>`
      + `<div class="ctside"><div class="ctcmd"><h3>${ORAL() ? 'Écoute la commande. ' + T.dep : T.dep}</h3>${cmd}</div>`
      + boite(t, dedans, { tap: 'trayTap', fige: tray.done, bad: tray.bad, ok: tray.done && !tray.reveal, nom: tray.reveal ? T.Bon : T.Ton })
      + `<p class="ctacts">${tray.done ? `<button class="primary" id="next" onclick="trayNext()">${tray.step === N - 1 ? 'Voir le bilan' : 'Commande suivante'}</button>` : `<button class="primary" onclick="trayCheck()" ${tray.pick.length ? '' : 'disabled'}>${T.chk.replace('Vérifier', 'Vérifier<span class="ctx">')}</span></button> <button onclick="trayClear()" ${tray.pick.length ? '' : 'disabled'}>Vider</button>`}</p>`
      + `<div id="feedback" class="feedback${tray.msg ? '' : ' ctvide'}" role="status" aria-live="polite">${tray.msg || 'Glisse ou touche les bonnes images, puis vérifie ' + T.ton + '.'}</div></div>`
      + `<div class="ctshelf"><div class="ctgrid">${tuiles}</div></div></div>`;
    if (tray.done) { const b = $('next'); if (b) b.focus({ preventScroll: true }); }
  }

  /* ---------- Fruit ou légume ? : deux paniers, huit aliments ---------- */
  const CAT = {
    F: { sc: 'fl1', cls: 'cf', emo: '🍎', fr: 'Fruits', un: 'un fruit', panier: 'le panier des fruits' },
    L: { sc: 'fl2', cls: 'cl', emo: '🥕', fr: 'Légumes', un: 'un légume', panier: 'le panier des légumes' }
  };
  const FL_N = 8;
  let FL = null;
  const nomInnu = g => SCENES[CAT[g].sc].title.split(' · ')[0];
  const cat = w => w.scene === CAT.F.sc ? 'F' : 'L';
  /* Les deux surprises de la fiche. */
  function pourquoi(w) {
    const nom = (art, fr) => ORAL() ? 'cet aliment' : w.innu.toLowerCase() + (frOn() ? ' (' + art + ' ' + fr + ')' : '');
    if (w.id === 'fl_pumpkin') return ' Une surprise : sur la fiche, ' + nom('la', 'citrouille') + ' est avec les fruits.';
    if (w.id === 'fl_tomato') return ' Une surprise : sur la fiche, ' + nom('la', 'tomate') + ' est avec les légumes, comme dans la cuisine.';
    return '';
  }
  function triInit() {
    const p = oralPool(themeWords()).filter(w => w.img), h = FL_N / 2, de = g => shuffle(p.filter(w => cat(w) === g));
    const F = de('F'), L = de('L');
    let nf = Math.min(h, F.length), nl = Math.min(h, L.length);
    if (nf < h) nl = Math.min(FL_N - nf, L.length);
    if (nl < h) nf = Math.min(FL_N - nl, F.length);
    FL = { q: shuffle([...F.slice(0, nf), ...L.slice(0, nl)]), mis: [], sel: null, last: null, msg: '', ok: 0 };
  }
  const triFini = () => FL.mis.length >= FL.q.length;
  function triChip(s) {
    const w = s.w, L = FL.last;
    return `<button type="button" class="schip ${s.ok ? 'ok' : 'bad'}${L && L.id === w.id ? ' pop' : ''}" onclick="Contenants.triEcoute(event,'${w.id}')" aria-label="${ORAL() ? 'Écouter ce mot' : esc(w.innu)}, ${s.ok ? 'bien rangé' : 'mal rangé, à revoir'}"><img src="${w.img}" alt="" draggable="false">${ORAL() ? '' : `<span>${esc(w.innu)}</span>`}<i aria-hidden="true">${s.ok ? '✓' : '✗'}</i></button>`;
  }
  function triPanier(g) {
    const C = CAT[g], ws = FL.mis.filter(s => cat(s.w) === g), L = FL.last, fl = L && L.g === g ? (L.ok ? ' fok' : ' fbad') : '';
    return `<div class="sbox flbox ${C.cls}${FL.sel ? ' armed' : ''}${fl}" data-g="${g}" onclick="Contenants.triPoser('${g}')"><div class="sin" aria-label="Aliments rangés dans ${C.panier}">${ws.map(triChip).join('')}</div><button type="button" class="sart" aria-label="Ranger l’aliment choisi dans ${C.panier}"><img src="img/li_panier.webp" alt="" width="480" height="316" draggable="false"><span class="slabel${nomInnu(g).length > 12 ? ' long' : ''}"><i aria-hidden="true">${C.emo}</i><b>${esc(nomInnu(g))}</b><small>${C.fr}</small></span></button></div>`;
  }
  function triTuile(w, i) {
    if (FL.mis.some(s => s.w.id === w.id)) return '<div class="stile empty" aria-hidden="true"></div>';
    const on = FL.sel === w.id;
    return `<button type="button" class="stile${on ? ' on' : ''}" data-id="${w.id}" aria-pressed="${on}" onclick="Contenants.triChoisir('${w.id}')" aria-label="${ORAL() ? 'Aliment ' + (i + 1) : esc(w.innu)}${w.audio ? ', toucher pour écouter' : ''}"><img src="${w.img}" alt="" draggable="false">${ORAL() ? '' : `<span class="sw${w.innu.length > 15 ? ' xl' : w.innu.length > 10 ? ' l' : ''}">${esc(w.innu)}</span>`}${w.audio && !ORAL() ? '<i class="ssnd" aria-hidden="true">🔊</i>' : ''}</button>`;
  }
  function triRender() {
    const N = FL.q.length, n = FL.mis.length, done = triFini(), D = solo();
    $('sceneTitle').textContent = '🍎 Fruit ou légume ?';
    $('drawingHelp').textContent = done ? 'Touche un aliment dans un panier pour le réentendre. ✓ : bien rangé du premier coup; ✗ : à revoir (l’aliment est placé dans son bon panier).'
      : ORAL() ? 'Touche une image pour entendre le mot, puis glisse-la dans le panier des fruits ou dans le panier des légumes. Tu peux aussi toucher l’image, puis le panier.'
        : 'Lis ou écoute le mot, puis glisse l’image dans le panier des fruits ou dans le panier des légumes. Tu peux aussi toucher l’image, puis le panier.';
    const def = ORAL() ? 'Touche une image pour écouter le mot.' : 'Choisis un aliment, puis range-le dans un panier.';
    const bilan = `<div class="sbilan"><h2 class="word">${FL.ok} / ${N}</h2><p>${FL.ok === N ? 'Bravo ! Tous les aliments sont dans le bon panier du premier coup.' : 'Aliments bien rangés du premier coup.'}</p><p class="small">${FL.ok === N ? 'Essaie un nouveau défi' + (ORAL() ? '' : ' sans l’aide en français') + '.' : 'Regarde les aliments marqués ✗ dans les paniers et touche-les pour les réentendre.'}</p><p><button class="primary" onclick="setMode('fltri')">Nouveau défi</button> <button onclick="setMode('explore')">Explorer les mots</button></p></div>`;
    D.innerHTML = `<div class="sboard flboard"><div class="sbins">${triPanier('F')}${triPanier('L')}</div><div class="sside"><div class="shead"><span class="pill">${done ? 'Défi terminé' : 'Aliments rangés : ' + n + ' / ' + N}</span><span class="sscore"><b class="sok" title="Bien rangés">✓ ${FL.ok}</b> <b class="sbad" title="À revoir">✗ ${n - FL.ok}</b></span></div><div class="progress"><div style="width:${N ? n / N * 100 : 0}%"></div></div>${done ? bilan : `<div class="sgrid flgrid">${FL.q.map(triTuile).join('')}</div>`}<div id="feedback" class="feedback" role="status" aria-live="polite">${FL.msg || def}</div>${done ? '' : '<p class="small">Les aliments sont rangés comme sur la fiche de la thématique.</p>'}</div></div>`;
    FL.last = null;
    if (done) { const b = D.querySelector('.sbilan .primary'); if (b) b.focus(); }
  }
  /* Choisir une tuile sans tout redessiner (le glisser garde la tuile en main). */
  function triMarque() {
    document.querySelectorAll('.flgrid .stile[data-id]').forEach(b => { const on = b.dataset.id === FL.sel; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
    document.querySelectorAll('.flbox').forEach(b => b.classList.toggle('armed', !!FL.sel));
  }
  function triIndice(w) {
    $('feedback').innerHTML = ORAL() ? 'Écoute bien. Fruit ou légume ? Glisse l’image ou touche un panier.'
      : '<strong>' + esc(w.innu) + '</strong>' + (frOn() ? ' (' + esc(w.fr) + ')' : '') + ' : fruit ou légume ? Glisse l’image ou touche un panier.' + sayBtn(w);
  }
  function triChoisir(id, garde) {
    if (!FL || FL.mis.some(s => s.w.id === id)) return;
    const w = FL.q.find(x => x.id === id); if (!w) return;
    FL.sel = FL.sel === id && !garde ? null : id;
    if (FL.sel) { play(id); triIndice(w); }
    triMarque();
  }
  /* Un aliment déjà rangé : on le réentend. Si une tuile est choisie, le toucher compte pour le panier. */
  function triEcoute(e, id) { if (FL && FL.sel) return; e.stopPropagation(); play(id); }
  function triPoser(g, id) {
    id = id || (FL && FL.sel);
    if (!FL || triFini()) return;
    if (!id) { $('feedback').innerHTML = ORAL() ? 'Touche d’abord une image pour écouter le mot.' : 'Choisis d’abord un aliment.'; return; }
    const w = FL.q.find(x => x.id === id); if (!w || FL.mis.some(s => s.w.id === id)) return;
    const bon = cat(w), ok = bon === g, C = CAT[bon];
    if (ok) FL.ok++;
    mark(id, ok); FL.mis.push({ w, ok }); FL.sel = null; FL.last = { id, g, ok };
    FL.msg = (ok ? 'Bien joué ! ' : 'Pas tout à fait. ')
      + (ORAL() ? 'C’est ' + C.un + '.' : '<strong>' + esc(w.innu) + '</strong>' + (frOn() ? ' (' + esc(w.fr) + ')' : '') + ' est ' + C.un + '.')
      + (ok ? '' : ' Il est maintenant dans ' + C.panier + ', marqué ✗.') + pourquoi(w) + sayBtn(w);
    store(); render();
  }
  Glisser.regle({
    quand: () => mode === 'fltri' && !!FL && !triFini(), prise: '#drawing .flgrid .stile[data-id]', cible: '#drawing .flbox',
    prend: t => triChoisir(t.dataset.id, true),
    depose: (t, c) => triPoser(c.dataset.g, t.dataset.id)
  });

  return { boite, plateau, sans, triInit, triRender, triChoisir, triPoser, triEcoute };
})();
