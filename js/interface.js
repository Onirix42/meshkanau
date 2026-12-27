/* Meshkanau : interface compacte d'une thématique (branche interface-compacte, déc. 2026).
   Aucun bouton n'est retiré : on montre d'abord l'essentiel, le reste est à un toucher.
   - « 🏅 Défis ▾ » ouvre la liste des défis de la thématique (les jeux restent affichés).
   - « ⚙️ Réglages ▾ » regroupe Oral | Écrit, Singulier | Pluriel et l'aide en français,
     et résume l'état actuel sur le bouton. Dans la tuile « Un ou plusieurs ? »,
     Singulier | Pluriel reste dans la barre, car c'est l'activité elle-même.
   - Le menu d'illustration devient le titre de la planche, avec ‹ › pour changer de planche.
   - Sur téléphone, les activités forment une barre fixe en bas de l'écran.
   - Sur un grand écran (TBI, projecteur), tout l'affichage est agrandi pour être lu du fond de la classe.
   - Un toucher juste à côté d'un repère numéroté compte pour ce repère; un mot trop long rapetisse au lieu de déborder.
   Dépend de index.html : mode, theme, scene, setScene, DEFI_MODES, Jeux, MOTS, NB, $. */
const Interface = (() => {
  const el = id => document.getElementById(id);
  const vu = n => n && !n.hidden && getComputedStyle(n).display !== 'none';
  let pret = false;

  function fermer(sauf) {
    for (const [b, p] of [['defisBtn', 'defisBar'], ['regBtn', 'regPop']]) {
      if (b === sauf) continue;
      const B = el(b); if (!B) continue;
      B.setAttribute('aria-expanded', 'false');
      if (b === 'regBtn') el(p).hidden = true; else el('defisWrap').classList.remove('open');
    }
  }
  function basculer(b) {
    const B = el(b), ouvrir = B.getAttribute('aria-expanded') !== 'true';
    fermer(b);
    B.setAttribute('aria-expanded', String(ouvrir));
    if (b === 'regBtn') el('regPop').hidden = !ouvrir;
    else el('defisWrap').classList.toggle('open', ouvrir);
    if (ouvrir) {
      const P = b === 'regBtn' ? el('regPop') : el('defisBar');
      const f = [...P.querySelectorAll('button,input')].find(vu);
      if (f) f.focus({ preventScroll: true });
    }
  }

  function changerPlanche(d) {
    const S = el('scene'), i = S.selectedIndex + d;
    if (i >= 0 && i < S.options.length) setScene(S.options[i].value);
  }

  /* --- Grand écran : TBI ou projecteur branché sur l'ordinateur de l'enseignant ---
     L'appli est dessinée pour une tablette. Sur un écran large, on agrandit tout d'un même facteur,
     calculé pour qu'une activité tienne dans la hauteur. Le réglage « Grand écran » permet de s'en passer. */
  const GE = 'meshkanau.grand';
  const geVeut = () => { try { return localStorage.getItem(GE) !== 'non'; } catch (e) { return true; } };
  const gePossible = () => innerWidth >= 1400 && innerHeight >= 700;
  function echelle() {
    let z = 1;
    if (geVeut() && gePossible()) z = Math.round(Math.max(1, Math.min(innerWidth / 1240, innerHeight / 760, 2)) * 20) / 20;
    if (z < 1.1) z = 1;
    document.body.style.zoom = z === 1 ? '' : String(z);
    if (z !== 1) {
      /* Les mesures doivent suivre l'agrandissement, sinon le glisser viserait à côté : on y renonce. */
      const h = document.querySelector('header'), k = h.offsetWidth ? h.getBoundingClientRect().width / h.offsetWidth : 1;
      if (Math.abs(k - z) > 0.04) { document.body.style.zoom = ''; z = 1; }
    }
    ZF = z;
    document.body.classList.toggle('grand', z > 1);
    document.documentElement.style.setProperty('--vh', Math.round(innerHeight / z) + 'px');
    const w = el('geWrap');
    if (w) { w.hidden = !gePossible() || (typeof CL !== 'undefined' && !!CL); el('ge').checked = geVeut(); }
  }
  function grand(oui) {
    try { if (oui) localStorage.removeItem(GE); else localStorage.setItem(GE, 'non'); } catch (e) { }
    echelle(); sync();
  }

  /* Un toucher tout près d'un repère numéroté compte pour ce repère (petits doigts, stylet du TBI). */
  function presDuRepere(e) {
    const D = el('drawing');
    if (!D || e.target.closest('button,a,select,input,[role=button]')) return;
    let mieux = null, dm = 26 * ZF;
    D.querySelectorAll('button.spot:not(.card):not([disabled])').forEach(b => {
      const r = b.getBoundingClientRect(), d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
      if (d < dm) { dm = d; mieux = b; }
    });
    if (mieux) mieux.click();
  }

  /* Un mot innu très long rapetisse jusqu'à tenir sur sa ligne, au lieu de déborder ou de se couper. */
  function ajusterMots() {
    document.querySelectorAll('#panel .mword, #drawing .mword').forEach(m => {
      /* Mesure sans transition : sinon la taille lue est celle d'avant. */
      m.classList.add('mfit');
      m.style.fontSize = '';
      if (m.clientWidth && m.scrollWidth > m.clientWidth + 1) {
        const f0 = parseFloat(getComputedStyle(m).fontSize);
        let f = f0;
        while (f > Math.max(14, f0 * 0.55) && m.scrollWidth > m.clientWidth + 1) { f -= 1; m.style.fontSize = f + 'px'; }
      }
      void m.offsetWidth;
      m.classList.remove('mfit');
    });
    /* Dans l'encart des verbes, les trois formes gardent la même taille : celle de la plus longue. */
    document.querySelectorAll('#panel .vbtab').forEach(t => {
      const bs = [...t.querySelectorAll('.mword')], fs = bs.map(x => parseFloat(getComputedStyle(x).fontSize)), f = Math.min(...fs);
      if (fs.some(x => x > f)) bs.forEach(x => { x.style.fontSize = f + 'px'; });
    });
  }

  function init() {
    if (pret) return; pret = true;
    echelle();
    let tr = 0; addEventListener('resize', () => { clearTimeout(tr); tr = setTimeout(() => { echelle(); ajusterMots(); }, 120); });
    el('drawing').addEventListener('click', presDuRepere);
    new MutationObserver(() => { clearTimeout(ajusterMots.t); ajusterMots.t = setTimeout(ajusterMots, 0); }).observe(el('panel'), { childList: true, subtree: true });
    el('defisBtn').addEventListener('click', () => basculer('defisBtn'));
    el('regBtn').addEventListener('click', () => basculer('regBtn'));
    el('scenePrev').addEventListener('click', () => changerPlanche(-1));
    el('sceneNext').addEventListener('click', () => changerPlanche(1));
    /* Choisir un défi referme la liste. */
    el('defisBar').addEventListener('click', e => {
      if (e.target.closest('button') && el('defisWrap').classList.contains('menu')) fermer();
    });
    document.addEventListener('click', e => {
      if (!e.target.closest('#defisWrap') && !e.target.closest('#regWrap')) fermer();
    });
    document.addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      const ouvert = ['defisBtn', 'regBtn'].find(b => el(b).getAttribute('aria-expanded') === 'true');
      if (ouvert) { fermer(); el(ouvert).focus(); }
    });
    sync();
  }

  function sync() {
    if (!el('defisWrap')) return;
    const J = Jeux.estJeu(theme), W = el('defisWrap'), B = el('defisBtn'), bar = el('defisBar');
    /* Défis : menu, sauf dans les jeux où ce sont les activités principales. */
    const offerts = DEFI_MODES.filter(m => el(m) && !el(m).hidden);
    const menu = !J && offerts.length > 0 && !bar.hidden;
    W.classList.toggle('menu', menu);
    B.hidden = !menu;
    el('actBar').classList.toggle('jeux', J);
    const actif = menu && offerts.includes(mode);
    B.classList.toggle('active', actif);
    el('defisNom').textContent = actif ? el(mode).textContent.replace(/^\S+\s/, '') : 'Défis';
    B.title = actif ? 'Défi en cours : ' + el(mode).textContent + '. Toucher pour voir les autres défis.' : 'Voir les défis de cette thématique';

    /* Singulier | Pluriel : dans la barre pour la tuile pluriel, sinon dans les réglages. */
    const nb = el('nbBar');
    if (theme === 'pluriel') { if (nb.parentNode !== el('regWrap').parentNode) el('regWrap').after(nb); }
    else if (nb.parentNode !== el('regPop')) el('nbHome').before(nb);

    /* Résumé des réglages sur le bouton, et bouton masqué s'il n'y a rien à régler. */
    const items = [...el('regPop').children].filter(n => !n.classList.contains('regt') && n.id !== 'nbHome');
    el('regWrap').hidden = !items.some(vu);
    /* Sur téléphone, seuls les pictogrammes du résumé restent (le libellé est dans aria-label). */
    const res = [MOTS ? ['📖', 'Écrit'] : ['👂', 'Oral']];
    if (vu(nb) && nb.parentNode === el('regPop')) res.push(NB() === 'pl' ? ['●●●', 'Pluriel'] : ['●', 'Singulier']);
    if (vu(el('frenchWrap')) && el('french').checked) res.push(['🇫🇷', '']);
    el('regResume').innerHTML = res.map(([i, t]) => i + (t ? '<span class="rgt"> ' + t + '</span>' : '')).join(' · ');
    el('regBtn').setAttribute('aria-label', 'Réglages : ' + res.map(([i, t]) => t || 'aide en français').join(', '));

    /* Planche : flèches, et titre caché quand le menu dit déjà la même chose. */
    queueMicrotask(apres);
  }

  function apres() {
    const S = el('scene'), wrap = el('sceneWrap'), card = el('sceneCard');
    const n = S.options.length, i = S.selectedIndex;
    el('scenePrev').disabled = i <= 0; el('sceneNext').disabled = i < 0 || i >= n - 1;
    const opt = S.options[i], t = el('sceneTitle').textContent.trim();
    card.classList.toggle('navtitre', !wrap.hidden && !!opt && !!t && opt.textContent.startsWith(t));
    /* Le titre s’écrit par-dessus le menu, sur deux lignes au besoin : un menu natif coupe les longs titres. */
    let T = el('sceneTxt');
    if (!T) { T = document.createElement('span'); T.id = 'sceneTxt'; T.className = 'stitre'; T.setAttribute('aria-hidden', 'true'); S.parentNode.appendChild(T); }
    const txt = opt ? opt.textContent : '', k = txt.lastIndexOf(' · ');
    T.textContent = '';
    const nom = document.createElement('b'); nom.textContent = k > 0 ? txt.slice(0, k) : txt; T.appendChild(nom);
    if (k > 0) { const nb = document.createElement('small'); nb.textContent = txt.slice(k + 3); T.appendChild(nb); }
  }

  return { init, sync, grand, echelle };
})();
