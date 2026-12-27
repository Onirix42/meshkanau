/* Meshkanau : recherche de mots (branche recherche-mots, déc. 2026).
   Un seul champ dans l'en-tête cherche en même temps en innu-aimun et en français, dans toutes
   les thématiques de mots. Les résultats montrent la vignette, le mot, la traduction et la
   thématique; un clic ouvre la fiche (Explorer), le bouton 🔊 fait seulement entendre le mot.
   Une raquette signale les mots qui ont une capsule « Innu-aitun » (js/aitun.js).
   La recherche est masquée en mode Classe et pendant un défi ou un jeu, pour ne pas donner
   la réponse. Dépend de index.html : WORDS, THEMES, FORMES, findWord, themeOf, startTheme,
   setScene, tap, play, esc, CL, mode, theme, Jeux, Pluriel. */
const Recherche = (() => {
  /* Thématiques « Comprendre la langue » qui réutilisent des mots déjà rangés ailleurs :
     on ouvre plutôt la fiche dans la thématique d'origine. */
  const SECONDAIRES = ['genre', 'pluriel', 'possessif', 'alphabet'];
  const MAX = 40;

  /* Normalisation pour comparer, sans toucher à la graphie affichée :
     minuscules, accents retirés (é → e, ń → n), petit ᵘ lu comme u,
     apostrophes retirées, traits d'union et espaces multiples ramenés à une espace.
     À valider avec la référence linguistique : aucune autre équivalence innu n'est faite. */
  const norm = s => String(s || '')
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/ᵘ/g, 'u').toLowerCase()
    .replace(/[’'`ʼ]/g, '')
    .replace(/[-‐‑–—_/.,;:!?()«»"]/g, ' ')
    .replace(/\s+/g, ' ').trim();
  /* Petits mots français qu'on peut omettre au début : « tete » trouve « Sa tête ». */
  const ARTICLES = /^(le|la|les|l|un|une|des|du|de|d|sa|son|ses|mon|ma|mes|ton|ta|tes|leur|leurs|notre|nos|votre|vos) /;

  let INDEX = null, actif = -1, derniers = [], ouvert = false;

  function vignette(w) {
    if (w.img) return { img: w.img };
    if (w.simg) return { img: w.simg };
    if (w.swatch) return { swatch: w.swatch };
    if (w.label) return { label: w.label };
    return { label: '🔤' };
  }

  function construire() {
    const vus = new Map();
    for (const w of WORDS) {
      const t = themeOf(w.scene);
      if (!t || !w.innu) continue;
      const cle = norm(w.innu) + '|' + norm(w.fr);
      const sec = SECONDAIRES.includes(t.id);
      const prec = vus.get(cle);
      if (prec && (sec || !prec.sec)) continue;
      let pl = '';
      try { const i = Pluriel.info(w); if (i && i.pl && i.pl.innu && i.pl.innu !== w.innu) pl = i.pl.innu; } catch (e) {}
      vus.set(cle, {
        w, t, sec, pl,
        ni: norm(w.innu), nf: norm(w.fr), np: norm(pl),
        nfa: norm(w.fr).replace(ARTICLES, ''),
      });
    }
    INDEX = [...vus.values()];
  }

  /* Rang : 0 mot exact, 1 début du mot, 2 début d'un mot de l'expression, 3 ailleurs.
     À rang égal, l'innu passe avant le français, puis le mot le plus court. */
  function rang(champ, q) {
    if (!champ) return 9;
    if (champ === q) return 0;
    if (champ.startsWith(q)) return 1;
    if ((' ' + champ).includes(' ' + q)) return 2;
    if (champ.includes(q)) return 3;
    return 9;
  }

  function chercher(texte) {
    if (!INDEX) construire();
    const q = norm(texte);
    if (!q) return [];
    const res = [];
    for (const e of INDEX) {
      const ri = rang(e.ni, q);
      const rf = Math.min(rang(e.nf, q), rang(e.nfa, q));
      const rp = rang(e.np, q) + 0.5;
      const r = Math.min(ri, rf + 0.2, rp);
      if (r < 9) res.push({ e, r, plTrouve: rp === r && rp < 9 });
    }
    res.sort((a, b) => a.r - b.r || a.e.w.innu.length - b.e.w.innu.length || a.e.w.innu.localeCompare(b.e.w.innu, 'fr'));
    return res;
  }

  const $r = id => document.getElementById(id);

  function ligne({ e, plTrouve }, i) {
    const w = e.w, v = vignette(w);
    const th = e.t.innu ? `${esc(e.t.innu)} · ${esc(e.t.name)}` : esc(e.t.name);
    const vg = v.img ? `<img src="${v.img}" alt="" loading="lazy" decoding="async">`
      : v.swatch ? `<span class="rchsw" style="background:${v.swatch}"></span>`
      : `<span class="rchlb">${esc(v.label)}</span>`;
    return `<li class="rchrow${i === actif ? ' on' : ''}" role="option" id="rchOpt${i}" aria-selected="${i === actif}">`
      + `<button type="button" class="rchmain" data-rid="${w.id}" tabindex="-1">`
      + `<span class="rchimg${v.img ? '' : ' vide'}" aria-hidden="true">${vg}</span>`
      + `<span class="rchtxt"><b lang="moe">${esc(w.innu)}</b>`
      + (plTrouve ? `<span class="rchpl" lang="moe">Pluriel : ${esc(e.pl)}</span>` : '')
      + `<span class="rchfr">${esc(w.fr)}</span><span class="rchth">${th}</span></span>`
      + (typeof aitunPastille === 'function' ? aitunPastille(w.id) : '') + `</button>`
      + (w.audio ? `<button type="button" class="rchsnd" data-rson="${w.id}" tabindex="-1" aria-label="Écouter ${esc(w.innu)}">🔊</button>`
        : `<span class="rchsnd muet" title="Son à venir" aria-label="Son à venir">🔇</span>`)
      + `</li>`;
  }

  function afficher() {
    const inp = $r('rchIn'), box = $r('rchRes'), q = inp.value;
    $r('rchX').hidden = !q;
    if (!norm(q)) { derniers = []; actif = -1; box.hidden = true; box.innerHTML = ''; inp.setAttribute('aria-expanded', 'false'); inp.removeAttribute('aria-activedescendant'); return; }
    derniers = chercher(q);
    const n = derniers.length, vus = derniers.slice(0, MAX);
    if (actif >= vus.length) actif = vus.length - 1;
    box.innerHTML = n
      ? `<p class="rchnb" role="status">${n} mot${n > 1 ? 's' : ''} trouvé${n > 1 ? 's' : ''}${n > MAX ? ` · les ${MAX} premiers` : ''}</p>`
        + `<ul class="rchlist" role="listbox" aria-label="Résultats de la recherche">${vus.map(ligne).join('')}</ul>`
        + (n > MAX ? `<p class="rchnote">Ajoute une lettre ou deux pour préciser.</p>` : '')
      : `<div class="rchvide" role="status"><p><b>Aucun mot trouvé</b> pour « ${esc(q.trim())} ».</p><p>Vérifie l’orthographe ou essaie en français.</p><button type="button" class="rchreset">Effacer la recherche</button></div>`;
    box.hidden = false;
    inp.setAttribute('aria-expanded', n ? 'true' : 'false');
    if (actif >= 0) inp.setAttribute('aria-activedescendant', 'rchOpt' + actif); else inp.removeAttribute('aria-activedescendant');
  }

  function ouvrir() {
    if (document.body.classList.contains('rch-off')) return;
    ouvert = true;
    document.body.classList.add('rch-open');
    $r('rchBtn').setAttribute('aria-expanded', 'true');
    afficher();
  }
  function fermer(focusBtn) {
    ouvert = false; actif = -1;
    document.body.classList.remove('rch-open');
    $r('rchBtn').setAttribute('aria-expanded', 'false');
    $r('rchRes').hidden = true;
    if (focusBtn && getComputedStyle($r('rchBtn')).display !== 'none') $r('rchBtn').focus();
  }

  /* Ouvre la fiche du mot dans sa thématique (Explorer). */
  function fiche(id) {
    const e = INDEX && INDEX.find(x => x.w.id === id);
    const w = e ? e.w : findWord(id); if (!w) return;
    const t = e ? e.t : themeOf(w.scene); if (!t) return;
    const F = FORMES[t.id];
    if (F) {
      const f = Object.keys(F).find(k => F[k].includes(w.scene));
      if (f && f !== FORME) { FORME = f; try { localStorage.setItem('meshkanau.forme', f) } catch (err) {} }
    }
    if ($r('rch')) { fermer(false); $r('rchIn').blur(); }   /* un lien direct peut arriver avant que la recherche soit en place */
    startTheme(t.id, 'explore');
    if (scene !== w.scene) setScene(w.scene);
    if (t.id === 'tanite') Tanite.ouvrir(w.id); else tap(w.id);
    const p = document.getElementById('panel');
    if (p && window.matchMedia('(max-width:700px)').matches) p.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /* Lien direct vers une fiche : index.html#mot=426 ouvre le mot comme le fait un résultat de recherche.
     Le numéro est celui du carton ou de la carte à collectionner (js/cartes-numeros.js) : il ne change
     jamais, donc un code QR imprimé reste bon. L'identifiant du mot est aussi accepté (#mot=a_caribou).
     Renvoie false si le mot est inconnu : le jeu ouvre alors l'accueil. */
  function lien(ref) {
    try { ref = decodeURIComponent(String(ref || '')).trim(); } catch (e) { return false; }
    let id = ref;
    if (/^\d+$/.test(ref)) id = typeof CARTES_NUM === 'undefined' ? '' : Object.keys(CARTES_NUM).find(k => CARTES_NUM[k] === +ref);
    const w = id && WORDS.find(x => x.id === id);
    if (!w || !themeOf(w.scene)) return false;
    fiche(w.id);
    return true;
  }

  /* Visible à l'accueil, dans « À propos » et en Explorer; masquée en mode Classe, en défi et dans les jeux. */
  function sync() {
    const b = document.body;
    const libre = b.classList.contains('home') || b.classList.contains('about')
      || (mode === 'explore' && !(typeof Jeux !== 'undefined' && Jeux.estJeu(theme)));
    const off = !!CL || !libre;
    b.classList.toggle('rch-off', off);
    if (off && ouvert) fermer(false);
  }

  function init() {
    const hb = document.querySelector('header .hbar'); if (!hb || $r('rch')) return;
    hb.insertAdjacentHTML('beforeend',
      `<div class="rch" id="rch">`
      + `<button type="button" class="rchbtn" id="rchBtn" aria-expanded="false" aria-controls="rchBox" aria-label="Rechercher un mot"><span aria-hidden="true">🔍</span><span class="rchlab"> Rechercher</span></button>`
      + `<div class="rchbox" id="rchBox" role="search">`
      + `<div class="rchfield"><span class="rchloupe" aria-hidden="true">🔍</span>`
      + `<input id="rchIn" type="search" enterkeyhint="search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Rechercher un mot…" aria-label="Rechercher un mot en innu-aimun ou en français" role="combobox" aria-autocomplete="list" aria-controls="rchRes" aria-expanded="false">`
      + `<button type="button" class="rchx" id="rchX" aria-label="Effacer la recherche" hidden>✕</button>`
      + `<button type="button" class="rchclose" id="rchClose">Fermer</button></div>`
      + `<p class="rchaide">En innu-aimun ou en français. Les accents et le petit ᵘ sont facultatifs.</p>`
      + `<div class="rchres" id="rchRes" hidden></div></div></div>`);
    const inp = $r('rchIn'), box = $r('rchRes');
    inp.addEventListener('input', () => { actif = -1; if (!ouvert) ouvrir(); else afficher(); box.scrollTop = 0; });
    inp.addEventListener('focus', ouvrir);
    inp.addEventListener('keydown', ev => {
      const n = Math.min(derniers.length, MAX);
      if (ev.key === 'ArrowDown' && n) { ev.preventDefault(); actif = (actif + 1) % n; afficher(); visible(); }
      else if (ev.key === 'ArrowUp' && n) { ev.preventDefault(); actif = actif <= 0 ? n - 1 : actif - 1; afficher(); visible(); }
      else if (ev.key === 'Enter') { ev.preventDefault(); const r = derniers[actif >= 0 ? actif : 0]; if (r) fiche(r.e.w.id); }
      else if (ev.key === 'Escape') { ev.preventDefault(); fermer(true); inp.blur(); }
    });
    function visible() { const el = $r('rchOpt' + actif); if (el) el.scrollIntoView({ block: 'nearest' }); }
    $r('rchBtn').addEventListener('click', () => { ouvrir(); inp.focus(); });
    $r('rchClose').addEventListener('click', () => fermer(true));
    $r('rchX').addEventListener('click', () => { inp.value = ''; afficher(); inp.focus(); });
    box.addEventListener('mousedown', ev => ev.preventDefault()); /* garder le focus dans le champ */
    box.addEventListener('click', ev => {
      const s = ev.target.closest('[data-rson]'); if (s) { play(s.dataset.rson, false, 'sg'); return; }
      const m = ev.target.closest('[data-rid]'); if (m) { fiche(m.dataset.rid); return; }
      if (ev.target.closest('.rchreset')) { inp.value = ''; afficher(); inp.focus(); }
    });
    document.addEventListener('pointerdown', ev => {
      if (ouvert && !ev.target.closest('#rch')) fermer(false);
    });
    /* Raccourci clavier : « / » place le curseur dans la recherche. */
    document.addEventListener('keydown', ev => {
      if (ev.key === '/' && !ev.ctrlKey && !ev.metaKey && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)
        && !document.querySelector('dialog[open]') && !document.body.classList.contains('rch-off')) { ev.preventDefault(); inp.focus(); }
    });
    new MutationObserver(sync).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    sync();
  }

  return { init, sync, chercher, norm, fiche, lien };
})();
