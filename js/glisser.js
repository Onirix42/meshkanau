/* Meshkanau : glisser pour placer (déc. 2026).
   Dans les défis où l'on dépose quelque chose (plateau, bol, nombre, date, morceaux de mot,
   son manquant, mots à ranger), on peut glisser l'élément vers sa place, en plus de le toucher.
   - Le toucher garde exactement le même effet qu'avant : rien n'est retiré.
   - Un seul geste et une seule apparence pour tous ces défis : l'élément se soulève,
     la zone où le déposer s'allume, et on le lâche dessus.
   - Fonctionne au doigt (iPad, TBI tactile) comme à la souris (ordinateur, TBI).
   - Sur téléphone, le doigt sert à faire défiler la page : on y garde le toucher seulement.
   Les défis qui avaient déjà leur glisser (Trie les noms, Le bon pluriel, Prépare le panier,
   Place la fillette, Le bon préfixe, Mots cachés) gardent le leur.
   Dépend de index.html : mode, theme, tray, muf, bld, dte, render; de Alpha et de Possessif. */
const Glisser = (() => {
  const regles = [];
  let d = null, bloque = 0;
  const seuil = 8;

  /* Une règle : quand() dit si le défi est en cours; prise = ce qu'on soulève;
     cible = où on peut déposer; depose(el, cible, e) agit; dehors(el, e) si on lâche ailleurs. */
  function regle(r) { regles.push(r); }

  function fin() {
    if (!d) return;
    if (d.g) d.g.remove();
    d.t.classList.remove('glprise');
    document.querySelectorAll('.glcible,.glsur').forEach(n => n.classList.remove('glcible', 'glsur'));
    document.body.classList.remove('glisse');
    d = null;
  }
  const cibleSous = (r, x, y) => { const o = document.elementFromPoint(x, y); return o ? o.closest(r.cible) : null; };

  document.addEventListener('pointerdown', e => {
    if (e.button > 0 || !e.isPrimary) return;
    fin();
    if (e.pointerType === 'touch' && innerWidth < 751) return;   /* téléphone : le doigt fait défiler la page, on garde le toucher */
    for (const r of regles) {
      if (!r.quand()) continue;
      const t = e.target.closest(r.prise);
      if (!t || t.disabled) continue;
      d = { r, t, x: e.clientX, y: e.clientY, g: null };
      return;
    }
  });
  document.addEventListener('pointermove', e => {
    if (!d) return;
    if (!d.g) {
      if (Math.hypot(e.clientX - d.x, e.clientY - d.y) < seuil) return;
      const b = d.t.getBoundingClientRect(), g = d.t.cloneNode(true);
      g.removeAttribute('id'); g.removeAttribute('onclick'); g.removeAttribute('style');
      g.classList.add('glfantome');
      g.style.width = b.width + 'px'; g.style.height = b.height + 'px';
      document.body.appendChild(g); d.g = g;
      d.t.classList.add('glprise'); document.body.classList.add('glisse');
      document.querySelectorAll(d.r.cible).forEach(n => n.classList.add('glcible'));
      if (d.r.prend) d.r.prend(d.t);
    }
    e.preventDefault();
    d.g.style.left = e.clientX + 'px'; d.g.style.top = e.clientY + 'px';
    const c = cibleSous(d.r, e.clientX, e.clientY);
    document.querySelectorAll('.glsur').forEach(n => { if (n !== c) n.classList.remove('glsur'); });
    if (c) c.classList.add('glsur');
  }, { passive: false });
  document.addEventListener('pointerup', e => {
    if (!d) return;
    const { r, t, g } = d;
    if (!g) { d = null; return; }           /* simple toucher : le bouton fait son travail */
    const c = cibleSous(r, e.clientX, e.clientY);
    fin(); bloque = Date.now() + 120; pose = Date.now();
    if (c) r.depose(t, c, e); else if (r.dehors) r.dehors(t, e);
  });
  document.addEventListener('pointercancel', fin);
  /* À la souris, le navigateur voudrait « glisser l'image » lui-même et couperait notre geste. */
  document.addEventListener('dragstart', e => { if (d) e.preventDefault(); });
  /* Après un glisser, le « clic » qui suit parfois le relâchement ne compte pas. */
  document.addEventListener('click', e => {
    if (Date.now() < bloque) { bloque = 0; e.stopPropagation(); e.preventDefault(); return; }
    if (!e.isTrusted) return;
    if (att) { clearTimeout(att); att = 0; }
    if (faux && Date.now() < faux.t && faux.b.contains(e.target)) { faux = null; e.stopPropagation(); e.preventDefault(); }
  }, true);

  /* Quand on lâche un élément en plein élan, certains navigateurs avalent le toucher qui suit
     (ils croient arrêter un défilement). Si le clic d'un bouton n'arrive pas, on le donne nous-mêmes. */
  let pose = 0, pd = null, att = 0, faux = null;
  document.addEventListener('pointerdown', e => {
    pd = e.pointerType === 'touch' && e.isPrimary && Date.now() < pose + 1500 ? { x: e.clientX, y: e.clientY, b: e.target.closest('button') } : null;
  }, true);
  document.addEventListener('pointerup', e => {
    const p = pd; pd = null;
    if (!p || !p.b || Math.hypot(e.clientX - p.x, e.clientY - p.y) > seuil) return;
    clearTimeout(att);
    att = setTimeout(() => { att = 0; if (p.b.isConnected && !p.b.disabled) { faux = { b: p.b, t: Date.now() + 600 }; p.b.click(); } }, 160);
  }, true);

  /* Où insérer dans une réponse faite de mots : avant le mot sous le doigt, ou à la fin. */
  function rang(zone, e, sauf) {
    const cs = [...zone.querySelectorAll('.chip')].filter(c => c !== sauf);
    for (let i = 0; i < cs.length; i++) {
      const b = cs[i].getBoundingClientRect();
      if (e.clientY < b.top - 2) return i;
      if (e.clientY <= b.bottom + 2 && e.clientX < b.left + b.width / 2) return i;
    }
    return cs.length;
  }

  /* --- Prépare le plateau, le sac, le départ; Prépare les muffins (ingrédients, matériel) --- */
  const plateau = () => mode === 'muffins'
    ? (muf && (muf.stage === 2 || muf.stage === 3) && !muf.ok ? { pick: muf.pick, tap: mufTap } : null)
    : (mode === 'tray' && tray && !tray.done && tray.step < tray.rounds.length ? { pick: tray.pick, tap: trayTap } : null);
  regle({
    quand: () => !!plateau(), prise: '#drawing .spot.card[data-id], #drawing .cttile[data-id]', cible: '.ctdrop',
    depose: t => { const P = plateau(); if (P && !P.pick.includes(t.dataset.id)) P.tap(t.dataset.id); }
  });
  regle({
    quand: () => !!plateau(), prise: '.ctdrop .ctitem[data-id]', cible: '.ctdrop',
    depose: () => { }, dehors: t => { const P = plateau(); if (P && P.pick.includes(t.dataset.id)) P.tap(t.dataset.id); }
  });

  /* --- Construis le nombre, La date d'aujourd'hui, L'horloge : les mots vont dans la réponse --- */
  const phrase = () => mode === 'build' ? (bld && bld.level && !bld.done && bld.step < bld.rounds.length ? bld : null)
    : mode === 'date' ? (dte && !dte.done && dte.step < dte.rounds.length ? dte : null)
    : mode === 'horloge' ? Horloge.phrase() : null;
  regle({
    quand: () => !!phrase(), prise: '#panel .bank .chip[data-t]', cible: '#panel .answer',
    depose: (t, c, e) => { const S = phrase(); if (!S) return; S.pick.splice(rang(c, e), 0, t.dataset.t); S.msg = ''; render(); }
  });
  regle({
    quand: () => !!phrase(), prise: '#panel .answer .chip[data-i]', cible: '#panel .answer',
    depose: (t, c, e) => { const S = phrase(); if (!S) return; const i = +t.dataset.i, k = rang(c, e, t), m = S.pick.splice(i, 1)[0]; S.pick.splice(k, 0, m); S.msg = ''; render(); },
    dehors: t => { const S = phrase(); if (!S) return; S.pick.splice(+t.dataset.i, 1); S.msg = ''; render(); }
  });

  /* --- Lettres et sons : Mot en morceaux, Le son disparu --- */
  const alpha = m => theme === 'alphabet' && mode === m;
  regle({
    quand: () => alpha('amc'), prise: '#panel .atiles .atile[data-i]', cible: '#drawing .aslots',
    depose: (t, c, e) => { const o = document.elementFromPoint(e.clientX, e.clientY), s = o && o.closest('.aslotb[data-j]'); Alpha.place(+t.dataset.i, s ? +s.dataset.j : -1); }
  });
  regle({
    quand: () => alpha('amc'), prise: '#drawing .aslotb.on[data-j]', cible: '#drawing .aslots',
    depose: () => { }, dehors: t => Alpha.retire(+t.dataset.j)
  });
  regle({
    quand: () => alpha('asd'), prise: '#panel .atiles .atile[data-o]', cible: '#drawing .aword.big',
    depose: t => Alpha.choix(t.dataset.o)
  });

  /* --- À qui ? : Range les mots --- */
  regle({
    quand: () => theme === 'possessif' && mode === 'prange', prise: '#drawing .psbac .psmot[data-k]', cible: '#drawing .pscols .pscol[data-p]',
    depose: (t, c) => { Possessif.rangePick(t.dataset.k); Possessif.rangePose(c.dataset.p); }
  });

  return { regle };
})();
