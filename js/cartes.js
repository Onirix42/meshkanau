/* Meshkanau : cartons à imprimer (cartes.html)
   ----------------------------------------------------------------------------
   Des cartons carrés de 63,5 mm, 12 par feuille Lettre, pour jouer en classe sans écran.
   Trois types (les « boîtes ») :
     1  image / fiche du mot (genre, traduction, pluriel, nom scientifique)
     2  image / dos Meshkanau (jeu de mémoire)
     3  image avec le mot / dos Meshkanau
   Un seul générateur : la même mise en page sert à l'aperçu (SVG) et au PDF (pdf-lib), pour que
   ce que l'on voit soit ce que l'on imprime. Les mots, les images, les genres et les pluriels sont
   lus du jeu au moment d'ouvrir la page (index.html, js/catalogue.js, js/pluriel.js, js/tanite.js) :
   une correction faite dans le jeu se retrouve sur les cartons. Les numéros des cartons viennent
   de js/cartes-numeros.js (outils/cartes-numeros.js), et ne changent jamais.
   Unités : le point PDF (1/72 po), origine en bas à gauche; k = côté du carton / 200. */
const Cartes = (() => {
  const mm = 72 / 25.4, PW = 612, PH = 792, S = 63.5 * mm, k = S / 200, X0 = (PW - 3 * S) / 2, Y0 = (PH - 4 * S) / 2, B = 1.5 * mm;
  const INK = '#26302c', GR = '#4b5550', CREAM = '#f9f6ed', GREEN = '#17541b';
  /* Genre : [texte, repère, fond de la pastille, mot] — rond vert animé, carré brun inanimé, losange bleu autre mot */
  const STY = { A: ['#17541b', '#17541b', '#eaedea', 'animé'], I: ['#7a3d1c', '#a8552b', '#f1e2d7', 'inanimé'], '': ['#2b5270', '#3f6f8f', '#e3ebf0', ''] };
  const CAT = { pro: 'PRO · pronom', p: 'P · particule', vai: 'VAI · verbe', vti: 'VTI · verbe', vta: 'VTA · verbe', vii: 'VII · verbe', expr: 'Expression', 'na/ni': 'NA ou NI', 'nad/nid': 'NAD ou NID' };
  const TYPES = {
    1: { titre: 'Image et fiche', court: 'Image · fiche du mot', recto: 'image', verso: 'fiche', aide: 'L’image d’un côté; de l’autre, le mot, son genre, la traduction et le pluriel. Pour apprendre et se corriger soi-même.' },
    2: { titre: 'Image et dos Meshkanau', court: 'Image · dos Meshkanau', recto: 'image', verso: 'dos', aide: 'L’image seule, et un dos identique pour tous les cartons. Pour le jeu de mémoire et les jeux à l’oral.' },
    3: { titre: 'Image, mot et dos Meshkanau', court: 'Image et mot · dos Meshkanau', recto: 'mot', verso: 'dos', aide: 'L’image avec le mot écrit dessous, et un dos identique. Pour lire, classer et associer.' }
  };
  const NOTE = 'Test, mots à valider';
  const CORPS = ['body', 'face', 'eyes', 'side', 'hand'];
  const JOURS = ['d_sun', 'd_mon', 'd_tue', 'd_wed', 'd_thu', 'd_fri', 'd_sat'];

  /* ---------- Polices : les mêmes fichiers pour mesurer, pour l'aperçu et pour le PDF ---------- */
  const POLICES = { And: 'fonts/cartes/Andika-Bold.ttf', Int: 'fonts/cartes/Inter-400.ttf', IntB: 'fonts/cartes/Inter-650.ttf' };
  const octets = {}, mesure = {};
  let logoPng = null, logoUrl = '';
  async function polices() {
    const doc = await PDFLib.PDFDocument.create(); doc.registerFontkit(fontkit);
    await Promise.all(Object.entries(POLICES).map(async ([n, u]) => {
      octets[n] = await (await fetch(u)).arrayBuffer();
      mesure[n] = await doc.embedFont(octets[n], { subset: false });
      const f = new FontFace('Carton' + n, octets[n]); await f.load(); document.fonts.add(f);
    }));
    const im = await image('img/logo-meshkanau.webp'), c = toile(im.naturalWidth, im.naturalHeight);
    c.getContext('2d').drawImage(im, 0, 0);
    const b = await new Promise(r => c.toBlob(r, 'image/png'));
    logoPng = await b.arrayBuffer(); logoUrl = URL.createObjectURL(b);
  }
  const sw = (t, f, s) => mesure[f].widthOfTextAtSize(t, s);

  /* ---------- Données : lues du jeu ---------- */
  const script = src => new Promise((ok, ko) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => ko(new Error(src)); document.head.appendChild(s); });
  let LISTE = [];
  async function charger() {
    const html = await (await fetch('index.html', { cache: 'no-cache' })).text();
    const m = html.match(/const WORDS=(\[.*?\]);/s);
    if (!m) throw new Error('Mots du jeu introuvables');
    window.WORDS = JSON.parse(m[1]);
    window.themeOf = sc => THEMES.find(t => t.scenes.includes(sc));
    const ver = s => (html.match(new RegExp(s.replace(/\./g, '\\.') + '\\?v=[\\w.-]+')) || [s])[0];   // même version que le jeu : même cache
    for (const s of ['js/morpho.js', 'js/pluriel.js', 'js/tanite.js']) { try { await script(ver(s)); } catch (e) { console.warn('Non chargé :', s); } }
    try { window.WORDS.push(...Tanite.fiches()); } catch (e) { }
    const num = Object.assign({}, typeof CARTES_NUM === 'undefined' ? {} : CARTES_NUM);
    let max = Math.max(0, ...Object.values(num));
    const ordre = [];
    GROUPS.filter(g => !g.jeux).forEach(g => g.ids.forEach(id => { if (!g.langue || id === 'verbes') ordre.push([id, g.langue ? 'Comprendre la langue' : g.name]); }));
    LISTE = ordre.map(([id, groupe]) => {
      const t = THEMES.find(t => t.id === id);
      const mots = window.WORDS.filter(w => t.scenes.includes(w.scene) && (w.img || w.simg || w.label)).map(w => {
        let pl = '';
        try { const p = Pluriel.info(w); if (['regle', 'fiche'].includes(p.type) && p.pl) pl = p.pl.innu; } catch (e) { }
        const corps = CORPS.includes(w.scene), g = w.genre === 'A' || w.genre === 'I' ? w.genre : '';
        const j = JOURS.indexOf(w.id), mo = /^m(0[1-9]|1[0-2])$/.test(w.id) && w.scene === 'months' ? +w.id.slice(1) : 0;
        const cal = j >= 0 && w.scene === 'days' ? { jour: j } : mo ? { mois: mo - 1 } : null;
        if (!num[w.id]) num[w.id] = ++max;   // mot nouveau, pas encore au registre : numéro provisoire à la suite
        return { id: w.id, num: num[w.id], innu: w.innu, fr: w.fr, genre: g, tag: g ? (w.tag || '') : '', cat: g ? '' : (CAT[w.cat] || ''), lat: w.lat || '', label: w.label || '', pl,
          src: cal ? '' : corps ? 'img/corps_carte/' + w.id + '.webp' : (w.img || w.simg || ''), brut: corps, cal };
      }).sort((a, b) => a.num - b.num);
      return { id, name: t.name, innu: t.innu || '', groupe, mots };
    }).filter(t => t.mots.length);
    return LISTE;
  }

  /* ---------- Images : fond presque blanc ramené au blanc, recadrage sur le dessin, JPEG ---------- */
  const image = src => new Promise((ok, ko) => { const im = new Image(); im.crossOrigin = 'anonymous'; im.onload = () => ok(im); im.onerror = () => ko(new Error('Image : ' + src)); im.src = src; });
  const toile = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  const IMG = new Map();
  function preparer(src, brut) {
    if (!IMG.has(src)) IMG.set(src, (async () => {
      let im, w, h;
      if (/\.svg(\?|$)/.test(src)) {   // dessin vectoriel : on lui donne une taille avant de le rendre en image
        let t = await (await fetch(src)).text();
        const vb = (t.match(/viewBox="([^"]+)"/) || [0, '0 0 300 300'])[1].split(/[ ,]+/).map(Number);
        w = 660; h = Math.round(660 * vb[3] / vb[2]);
        t = t.replace(/<svg([^>]*)>/, (a, b) => '<svg' + b.replace(/\s(width|height)="[^"]*"/g, '') + ' width="' + w + '" height="' + h + '">');
        const u = URL.createObjectURL(new Blob([t], { type: 'image/svg+xml' })); im = await image(u); URL.revokeObjectURL(u);
      } else { im = await image(src); w = im.naturalWidth; h = im.naturalHeight; }
      let c = toile(w, h), x = c.getContext('2d', { willReadFrequently: true });
      x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.drawImage(im, 0, 0, w, h);
      if (!brut) {
        const d = x.getImageData(0, 0, w, h), p = d.data; let x1 = w, y1 = h, x2 = -1, y2 = -1;
        for (let j = 0, i = 0; j < h; j++) for (let q = 0; q < w; q++, i += 4) {
          const m = Math.min(p[i], p[i + 1], p[i + 2]);
          if (m > 236) { const t = Math.min((m - 236) / 12, 1); p[i] += (255 - p[i]) * t; p[i + 1] += (255 - p[i + 1]) * t; p[i + 2] += (255 - p[i + 2]) * t; }
          if (Math.min(p[i], p[i + 1], p[i + 2]) < 235) { if (q < x1) x1 = q; if (q > x2) x2 = q; if (j < y1) y1 = j; if (j > y2) y2 = j; }
        }
        x.putImageData(d, 0, 0);
        if (x2 >= 0) {
          x1 = Math.max(x1 - 3, 0); y1 = Math.max(y1 - 3, 0); x2 = Math.min(x2 + 4, w); y2 = Math.min(y2 + 4, h);
          const c2 = toile(x2 - x1, y2 - y1); c2.getContext('2d').drawImage(c, x1, y1, x2 - x1, y2 - y1, 0, 0, x2 - x1, y2 - y1); c = c2;
        }
      }
      const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', brut ? .86 : .9));
      return { w: c.width, h: c.height, blob, url: URL.createObjectURL(blob) };
    })());
    return IMG.get(src);
  }

  /* ---------- Mise en page : chaque fonction ajoute des formes simples à la liste o ---------- */
  function repere(o, g, x, y, r) {
    const f = STY[g][1];
    if (g === 'A') o.push({ t: 'c', x, y, r, f });
    else if (g === 'I') o.push({ t: 'r', x: x - r * .94, y: y - r * .94, w: r * 1.88, h: r * 1.88, f });
    else o.push({ t: 'p', pts: [[x, y + r * 1.2], [x + r * 1.2, y], [x, y - r * 1.2], [x - r * 1.2, y]], f });
  }
  /* Un mot trop long pour une ligne se coupe en deux, après un trait d'union ou à une espace */
  function lignes(t, mx) {
    if (mx * 176 * k / sw(t, 'And', mx) >= 19 * k) return [t];
    let m = null;
    for (let i = 1; i < t.length - 1; i++) if (t[i] === '-' || t[i] === ' ') {
      const a = t[i] === '-' ? t.slice(0, i + 1) : t.slice(0, i), b = t.slice(i + 1).trim();
      if (b.length < 2) continue;
      const l = Math.max(sw(a, 'And', mx), sw(b, 'And', mx));
      if (!m || l < m.l) m = { l, ls: [a, b] };
    }
    return m ? m.ls : [t];
  }
  function mot(o, t, g, x, y, mx, w = 176) {
    const ls = lignes(t, mx), l = Math.max(...ls.map(l => sw(l, 'And', mx)));
    let s = Math.min(ls.length < 2 ? mx : 21 * k, mx * w * k / l);
    if (s < 15 * k) s = Math.min(15 * k, mx * 187 * k / l);   // très long mot : il prend presque toute la largeur du carton
    ls.forEach((l, j) => o.push({ t: 't', s: l, x, y: y + (ls.length - 1 - j) * s * 1.1, z: s, p: 'And', f: STY[g][0], a: 'm' }));
  }
  /* Une ligne à la taille z; sinon rétrécie jusqu'à min; sinon coupée en deux, à une espace ou après un trait d'union */
  function ajuster(t, f, z, w, min) {
    const l = sw(t, f, z); if (l <= w) return { ls: [t], z };
    if (z * w / l >= min) return { ls: [t], z: z * w / l };
    let m = null;
    for (let i = 1; i < t.length - 1; i++) if (t[i] === '-' || t[i] === ' ') {
      const a = t[i] === '-' ? t.slice(0, i + 1) : t.slice(0, i), b = t.slice(i + 1).trim(), q = Math.max(sw(a, f, z), sw(b, f, z));
      if (!m || q < m.q) m = { q, ls: [a, b] };
    }
    return m ? { ls: m.ls, z: Math.min(z, z * w / m.q) } : { ls: [t], z: z * w / l };
  }
  function couper(t, f, s, w) {
    const out = []; let cur = '';
    for (const x of t.split(/\s+/)) { const n = (cur + ' ' + x).trim(); if (sw(n, f, s) <= w || !cur) cur = n; else { out.push(cur); cur = x; } }
    out.push(cur);
    /* pas de ponctuation double seule en début de ligne */
    if (out.length === 2) {   // deux lignes : on les équilibre
      const m = t.trim().split(/\s+/); let b = null;
      for (let i = 1; i < m.length; i++) { const a = m.slice(0, i).join(' '), c = m.slice(i).join(' '), l = Math.max(sw(a, f, s), sw(c, f, s)); if (!/^[:;!?»]/.test(c) && (!b || l < b.l)) b = { l, ls: [a, c] }; }
      if (b && b.l <= w) return b.ls;
    }
    for (let i = 1; i < out.length; i++) if (/^[:;!?»]/.test(out[i])) { const a = out[i - 1].split(' '); if (a.length > 1) { out[i] = a.pop() + ' ' + out[i]; out[i - 1] = a.join(' '); } }
    return out;
  }
  /* Image du mot, ou son étiquette (chiffre, jour) en grand quand le jeu n'a pas d'image */
  /* Le calendrier : les images du jeu (faites pour le tri, sans aucune lettre) se lisent mal sur un carton,
     et quatre jours n'en ont pas. Les cartons dessinent donc la semaine (D L M M J V S) ou l'année
     (J F M A M J J A S O N D), avec le jour ou le mois du mot en doré. */
  function calendrier(o, w, x, y, cy, mw, mh) {
    const cx = x + S / 2, c0 = y + cy * k, OR = '#f8e7b0', ORB = '#e9b949', BRUN = '#7a4a12', GRIS = '#d3d8d3';
    if (w.cal.jour != null) {
      const H = Math.min(mh * .9, 110) * k, W = Math.min(mw * k, H * 1.42), X = cx - W / 2, Y = c0 - H / 2, r = 8 * k, e = H * .25, cw = W / 7;
      o.push({ t: 'r', x: X, y: Y, w: W, h: H, rx: r, f: '#2a5a2a' }, { t: 'r', x: X, y: Y, w: W, h: H - e, rx: r, f: '#fff' }, { t: 'r', x: X, y: Y + r, w: W, h: H - e - r, f: '#fff' });
      for (let i = 1; i < 7; i++) o.push({ t: 'l', x1: X + i * cw, y1: Y + 3 * k, x2: X + i * cw, y2: Y + H - e, st: '#e3e6e3', sw: .6 });
      o.push({ t: 'r', x: X + w.cal.jour * cw + 1.6 * k, y: Y + 2.4 * k, w: cw - 3.2 * k, h: H - e - 3.6 * k, rx: 4 * k, f: OR, st: ORB, sw: 1.7 * k });
      'DLMMJVS'.split('').forEach((l, i) => {
        const on = i === w.cal.jour, z = Math.min(cw * .62, e * .6);
        if (on) o.push({ t: 'r', x: X + i * cw + 1.6 * k, y: Y + H - e + 2.4 * k, w: cw - 3.2 * k, h: e - 4.8 * k, rx: 4 * k, f: OR });
        o.push({ t: 't', s: l, x: X + (i + .5) * cw, y: Y + H - e / 2 - z * .36, z, p: 'IntB', f: on ? BRUN : '#fff', a: 'm' });
        for (let q = 0; q < 4; q++) o.push({ t: 'c', x: X + (i + .5) * cw, y: Y + (H - e) * (q + .5) / 4, r: (on ? 3.4 : 2.5) * k, f: on ? '#a0573a' : '#b8beb8' });
      });
      o.push({ t: 'r', x: X, y: Y, w: W, h: H, rx: r, f: 'none', st: '#c3cac4', sw: .8 });
    } else {
      const g = 5 * k, W = Math.min(mw, 158) * k, tw = (W - 3 * g) / 4, th = Math.min((Math.min(mh, 120) * k - 2 * g) / 3, tw * .86), H = 3 * th + 2 * g, X = cx - W / 2, Y = c0 - H / 2;
      'JFMAMJJASOND'.split('').forEach((l, i) => {
        const on = i === w.cal.mois, tx = X + (i % 4) * (tw + g), ty = Y + (2 - Math.floor(i / 4)) * (th + g), z = th * .52;
        o.push({ t: 'r', x: tx, y: ty, w: tw, h: th, rx: 5 * k, f: on ? OR : '#f4f5f4', st: on ? ORB : GRIS, sw: on ? 1.7 * k : .7 });
        o.push({ t: 't', s: l, x: tx + tw / 2, y: ty + th / 2 - z * .36, z, p: 'IntB', f: on ? BRUN : '#a3aba5', a: 'm' });
      });
    }
  }
  function dessin(o, w, x, y, cy, mw, mh) {
    if (w.cal) return calendrier(o, w, x, y, cy, mw, mh);
    const im = w.src && w.im;
    if (im) { const z = Math.min(mw * k / im.w, mh * k / im.h); o.push({ t: 'i', src: w.src, x: x + S / 2 - im.w * z / 2, y: y + cy * k - im.h * z / 2, w: im.w * z, h: im.h * z }); return; }
    const h = Math.min(mh, 132) * k, l = 150 * k, t = w.label || w.innu;
    o.push({ t: 'r', x: x + S / 2 - l / 2, y: y + cy * k - h / 2, w: l, h, rx: 14 * k, f: CREAM, st: '#e2dccb', sw: .7 });
    const z = Math.min(h * .62, 86 * k, 86 * k * 118 * k / sw(t, 'And', 86 * k));
    o.push({ t: 't', s: t, x: x + S / 2, y: y + cy * k - z * .35, z, p: 'And', f: GREEN, a: 'm' });
  }
  const logo = (o, x, y, s) => o.push({ t: 'i', src: 'logo', x, y, w: s, h: s });
  /* Bas du recto : logo à gauche (avec le nom dans la boîte 1 seulement), numéro à droite */
  function signature(o, w, x, y, nom) {
    const cy = 19.5 * k; logo(o, x + 13 * k, y + 10 * k, 19 * k);
    if (nom) o.push({ t: 't', s: 'Meshkanau', x: x + 36 * k, y: y + cy - 12.5 * k * .36, z: 12.5 * k, p: 'IntB', f: GREEN });
    o.push({ t: 't', s: String(w.num), x: x + 187 * k, y: y + cy - 10.5 * k * .36, z: 10.5 * k, p: 'Int', f: GR, a: 'e' });
  }
  const RECTO = {
    image(o, box, t, w, x, y) { dessin(o, w, x, y, 109, 164, 144); signature(o, w, x, y, box === 1); },
    mot(o, box, t, w, x, y) {
      const deux = lignes(w.innu, 27 * k).length > 1;
      dessin(o, w, x, y, deux ? 135 : 128, 164, deux ? 102 : 114);
      mot(o, w.innu, w.genre, x + S / 2, y + 38 * k, 27 * k);
      if (w.genre || w.cat) repere(o, w.genre, x + S / 2, y + 19.5 * k, 4.6 * k);
      signature(o, w, x, y, false);
    }
  };
  const VERSO = {
    fiche(o, box, t, w, x, y) {
      const g = w.genre, [dk, ac, bg, lab] = STY[g], tx = g ? [w.tag, lab].filter(Boolean).join(' · ') : w.cat;
      if (tx) {
        const s = 12 * k, W = sw(tx, 'IntB', s) + 34 * k, px = x + S / 2 - W / 2, py = y + 165 * k;
        o.push({ t: 'r', x: px, y: py, w: W, h: 23 * k, rx: 11.5 * k, f: bg, st: ac, sw: .6 });
        repere(o, g, px + 14 * k, py + 11.5 * k, 4.6 * k);
        o.push({ t: 't', s: tx, x: px + 24 * k, y: py + 7.3 * k, z: s, p: 'IntB', f: dk });
      }
      mot(o, w.innu, g, x + S / 2, y + 115 * k, 34 * k);
      o.push({ t: 'r', x: x + 86 * k, y: y + 99 * k, w: 28 * k, h: 3 * k, rx: 1.5 * k, f: ac });
      /* Sous le trait : la traduction (deux lignes si possible), le pluriel, le nom scientifique.
         Quand tout ne tient pas au-dessus du logo, on resserre par paliers : [corps maximal, départ, interligne, pluriel, latin] */
      const NIV = [[99, 79, 15, 12, 11], [13.5, 81, 13.5, 11.5, 10.5], [12.5, 82, 12.5, 11, 10], [11.5, 83, 12, 10.5, 10], [10.5, 84, 11, 10, 9.5]];
      let T;
      for (const [mx, dep, il, zp, zl] of NIV) {
        let fs = Math.min(15.5, mx) * k, L = couper(w.fr, 'Int', fs, 172 * k);
        for (const z of [13.5, 12, 10.5]) if (L.length > (z > 12 ? 2 : 3) && z < mx) { fs = z * k; L = couper(w.fr, 'Int', fs, 177 * k); }
        let yy = y + dep * k; T = [];
        for (const l of L) { T.push({ t: 't', s: l, x: x + S / 2, y: yy, z: fs, p: 'Int', f: INK, a: 'm' }); yy -= fs * 1.17; }
        for (const [tx, z] of [[w.pl && 'pl. ' + w.pl, zp], [w.lat, zl]]) if (tx) {
          const b = ajuster(tx, 'Int', z * k, 176 * k, 9.6 * k);
          b.ls.forEach((l, j) => T.push({ t: 't', s: l, x: x + S / 2, y: yy - k - j * b.z * 1.18, z: b.z, p: 'Int', f: GR, a: 'm' }));
          yy -= il * k + (b.ls.length - 1) * b.z * 1.18;
        }
        if (Math.min(...T.map(e => e.y)) >= y + 34.5 * k) break;
      }
      o.push(...T);
      logo(o, x + 13 * k, y + 10 * k, 19 * k);
      const nom = t.innu || t.name, lib = n => n + ' · ' + w.num, place = 147 * k;
      let b = lib(nom), z = 9.5 * k;
      if (sw(b, 'Int', z) > place && sw(lib(t.name), 'Int', z) < sw(b, 'Int', z)) b = lib(t.name);
      z = Math.max(7 * k, Math.min(z, z * place / sw(b, 'Int', z)));
      if (sw(b, 'Int', z) > place) b = String(w.num);
      o.push({ t: 't', s: b, x: x + 187 * k, y: y + 19.5 * k - z * .36, z, p: 'Int', f: GR, a: 'e' });
    },
    dos(o, box, t, w, x, y) {
      logo(o, x + 58 * k, y + 76 * k, 84 * k);
      o.push({ t: 't', s: 'Meshkanau', x: x + S / 2, y: y + 43 * k, z: 21 * k, p: 'IntB', f: CREAM, a: 'm' });
    }
  };
  const FOND = { fiche: CREAM, dos: GREEN };
  const place = (i, verso) => { const r = Math.floor(i / 3), q = verso ? 2 - i % 3 : i % 3; return [X0 + q * S, Y0 + (3 - r) * S]; };

  /* Les feuilles d'un jeu : chaque thématique commence sur une nouvelle feuille */
  function feuilles(c) {
    const F = [];
    for (const id of c.themes) {
      const t = LISTE.find(t => t.id === id); if (!t) continue;
      const M = t.mots.flatMap(w => c.double ? [w, w] : [w]);
      for (let a = 0; a < M.length; a += 12) F.push({ t, ws: M.slice(a, a + 12) });
    }
    F.forEach((f, i) => { f.no = i + 1; f.de = F.length; });
    return F;
  }
  /* Une page (recto ou verso) d'une feuille */
  function page(c, f, verso) {
    const o = [], T = TYPES[c.type], ws = f.ws, n = ws.length;
    if (verso) ws.forEach((w, i) => { const [x, y] = place(i, 1); o.push({ t: 'r', x: x - B, y: y - B, w: S + 2 * B, h: S + 2 * B, f: FOND[T.verso] }); });
    ws.forEach((w, i) => { const [x, y] = place(i, verso); (verso ? VERSO[T.verso] : RECTO[T.recto])(o, c.type, f.t, w, x, y); });
    if (!verso) {   // lignes de coupe
      const R = Math.ceil(n / 3), der = (n - 1) % 3 + 1, L = '#b4bab6';
      for (let q = 0; q < 4; q++) { let h = 0; for (let r = 0; r < R; r++) if (q <= (r < R - 1 ? 3 : der)) h++; o.push({ t: 'l', x1: X0 + q * S, y1: Y0 + 4 * S + B, x2: X0 + q * S, y2: Y0 + (4 - h) * S - B, st: L, sw: .35 }); }
      for (let r = 0; r <= R; r++) { const m = r < R ? 3 : der; o.push({ t: 'l', x1: X0 - B, y1: Y0 + (4 - r) * S, x2: X0 + m * S + B, y2: Y0 + (4 - r) * S, st: L, sw: .35 }); }
    }
    const fy = Y0 - 7 * mm, a = ws[0].num, b = ws[n - 1].num;
    const pied = 'Boîte ' + c.type + ' · ' + f.t.name + ' · carton' + (a === b ? ' ' + a : 's ' + a + ' à ' + b) + ' · feuille ' + f.no + ' de ' + f.de + (c.rectoSeul ? '' : verso ? ', verso' : ', recto') + ' · ' + NOTE;
    const x2 = X0 + 3 * S, x1 = x2 - 50 * mm, dispo = verso ? 3 * S - 78 : 3 * S - 50 * mm - 40;
    o.push({ t: 't', s: pied, x: X0, y: fy, z: Math.min(7, 7 * dispo / sw(pied, 'Int', 7)), p: 'Int', f: GR });
    if (verso) o.push({ t: 't', s: '100 %, bord long', x: x2, y: fy, z: 7, p: 'Int', f: GR, a: 'e' });
    else {
      o.push({ t: 'l', x1, y1: fy, x2, y2: fy, st: GR, sw: .6 }, { t: 'l', x1, y1: fy - 2, x2: x1, y2: fy + 2, st: GR, sw: .6 }, { t: 'l', x1: x2, y1: fy - 2, x2, y2: fy + 2, st: GR, sw: .6 });
      o.push({ t: 't', s: '50 mm', x: x1 - 4, y: fy - 1, z: 7, p: 'Int', f: GR, a: 'e' });
    }
    return o;
  }
  /* Prépare les images d'une liste de mots (leur taille sert à la mise en page) */
  async function images(ws, suivi) {
    const u = [...new Set(ws.filter(w => w.src && !w.im))]; let n = 0;
    for (let i = 0; i < u.length; i += 8) {
      await Promise.all(u.slice(i, i + 8).map(async w => { try { w.im = await preparer(w.src, w.brut); } catch (e) { console.warn(e.message); w.im = null; w.src = ''; } }));
      n = Math.min(i + 8, u.length); if (suivi) suivi(n / u.length);
    }
  }

  /* ---------- Sortie 1 : aperçu SVG ---------- */
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const n2 = v => Math.round(v * 100) / 100;
  function svgFormes(o) {
    let s = '';
    for (const e of o) {
      if (e.t === 'r') s += `<rect x="${n2(e.x)}" y="${n2(PH - e.y - e.h)}" width="${n2(e.w)}" height="${n2(e.h)}"${e.rx ? ` rx="${n2(e.rx)}"` : ''} fill="${e.f}"${e.st ? ` stroke="${e.st}" stroke-width="${n2(e.sw)}"` : ''}/>`;
      else if (e.t === 'c') s += `<circle cx="${n2(e.x)}" cy="${n2(PH - e.y)}" r="${n2(e.r)}" fill="${e.f}"/>`;
      else if (e.t === 'p') s += `<polygon points="${e.pts.map(p => n2(p[0]) + ',' + n2(PH - p[1])).join(' ')}" fill="${e.f}"/>`;
      else if (e.t === 'l') s += `<line x1="${n2(e.x1)}" y1="${n2(PH - e.y1)}" x2="${n2(e.x2)}" y2="${n2(PH - e.y2)}" stroke="${e.st}" stroke-width="${e.sw}"/>`;
      else if (e.t === 'i') s += `<image href="${e.src === 'logo' ? logoUrl : IMG_URL[e.src]}" x="${n2(e.x)}" y="${n2(PH - e.y - e.h)}" width="${n2(e.w)}" height="${n2(e.h)}" preserveAspectRatio="none"/>`;
      else if (e.t === 't') s += `<text x="${n2(e.x)}" y="${n2(PH - e.y)}" font-family="Carton${e.p}" font-size="${n2(e.z)}" fill="${e.f}"${e.a ? ` text-anchor="${e.a === 'm' ? 'middle' : 'end'}"` : ''}>${esc(e.s)}</text>`;
    }
    return s;
  }
  const IMG_URL = {};
  const noter = ws => ws.forEach(w => { if (w.im) IMG_URL[w.src] = w.im.url; });
  const STYLE = '<style>text{font-kerning:none;font-variant-ligatures:none}</style>';
  function svgPage(c, f, verso) {
    noter(f.ws);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${PW} ${PH}" role="img" aria-label="Feuille ${f.no}, ${verso ? 'verso' : 'recto'}">${STYLE}<rect width="${PW}" height="${PH}" fill="#fff"/>${svgFormes(page(c, f, verso))}</svg>`;
  }
  /* Un seul carton (pour montrer les types) */
  function svgCarton(type, t, w, verso) {
    noter([w]);
    const o = [], T = TYPES[type], [x, y] = place(0, 0);
    o.push({ t: 'r', x, y, w: S, h: S, f: verso ? FOND[T.verso] : '#fff' });
    (verso ? VERSO[T.verso] : RECTO[T.recto])(o, type, t, w, x, y);
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${n2(x)} ${n2(PH - y - S)} ${n2(S)} ${n2(S)}" aria-hidden="true">${STYLE}${svgFormes(o)}</svg>`;
  }

  /* ---------- Sortie 2 : PDF ---------- */
  const rvb = h => { if (h.length === 4) h = '#' + h[1] + h[1] + h[2] + h[2] + h[3] + h[3]; const n = parseInt(h.slice(1), 16); return PDFLib.rgb((n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255); };
  async function pdf(c, suivi) {
    const F = feuilles(c), T = TYPES[c.type], tous = F.flatMap(f => f.ws);
    await images(tous, p => suivi && suivi(p * .6, 'Préparation des images'));
    const doc = await PDFLib.PDFDocument.create(); doc.registerFontkit(fontkit);
    const noms = c.themes.map(id => (LISTE.find(t => t.id === id) || {}).name).filter(Boolean);
    doc.setTitle('Meshkanau · Boîte ' + c.type + ' · ' + T.titre + (noms.length === LISTE.length ? '' : ' · ' + (noms.length > 3 ? noms.length + ' thématiques' : noms.join(', '))));
    doc.setAuthor(c.auteur || 'Meshkanau'); doc.setSubject('Cartons à imprimer pour apprendre l’innu-aimun'); doc.setCreator('Meshkanau · cartons à imprimer'); doc.setLanguage('fr-CA');
    const P = {}; for (const n in POLICES) P[n] = await doc.embedFont(octets[n], { subset: false });
    const I = { logo: await doc.embedPng(logoPng) };
    for (const w of tous) if (w.src && w.im && !I[w.src]) I[w.src] = await doc.embedJpg(await w.im.blob.arrayBuffer());
    let fait = 0;
    for (const f of F) for (const verso of c.rectoSeul ? [0] : [0, 1]) {
      const pg = doc.addPage([PW, PH]);
      for (const e of page(c, f, verso)) {
        if (e.t === 'r' && !e.rx) pg.drawRectangle({ x: e.x, y: e.y, width: e.w, height: e.h, color: rvb(e.f) });
        else if (e.t === 'r') {
          const r = e.rx, X = e.x, Y = PH - e.y - e.h, W = e.w, H = e.h;
          pg.drawSvgPath(`M${X + r},${Y} H${X + W - r} A${r},${r} 0 0 1 ${X + W},${Y + r} V${Y + H - r} A${r},${r} 0 0 1 ${X + W - r},${Y + H} H${X + r} A${r},${r} 0 0 1 ${X},${Y + H - r} V${Y + r} A${r},${r} 0 0 1 ${X + r},${Y} Z`,
            Object.assign({ x: 0, y: PH }, e.f === 'none' ? {} : { color: rvb(e.f) }, e.st ? { borderColor: rvb(e.st), borderWidth: e.sw } : {}));
        }
        else if (e.t === 'c') pg.drawCircle({ x: e.x, y: e.y, size: e.r, color: rvb(e.f) });
        else if (e.t === 'p') pg.drawSvgPath('M' + e.pts.map(p => p[0] + ',' + (PH - p[1])).join(' L') + ' Z', { x: 0, y: PH, color: rvb(e.f) });
        else if (e.t === 'l') pg.drawLine({ start: { x: e.x1, y: e.y1 }, end: { x: e.x2, y: e.y2 }, thickness: e.sw, color: rvb(e.st) });
        else if (e.t === 'i') pg.drawImage(I[e.src], { x: e.x, y: e.y, width: e.w, height: e.h });
        else if (e.t === 't') { const l = e.a ? sw(e.s, e.p, e.z) : 0; pg.drawText(e.s, { x: e.x - (e.a === 'm' ? l / 2 : e.a === 'e' ? l : 0), y: e.y, size: e.z, font: P[e.p], color: rvb(e.f) }); }
      }
      if (++fait % 6 === 0) { if (suivi) suivi(.6 + .38 * fait / (F.length * (c.rectoSeul ? 1 : 2)), 'Mise en page'); await new Promise(r => setTimeout(r)); }
    }
    if (suivi) suivi(.99, 'Écriture du fichier');
    return doc.save();
  }
  async function init() { await Promise.all([polices(), charger()]); return LISTE; }
  return { init, feuilles, images, page, svgPage, svgCarton, pdf, TYPES, get liste() { return LISTE; } };
})();
