#!/usr/bin/env node
/* Sous-titres français des capsules « Innu-aitun ».
   Utilisation : node outils/aitun-sous-titres.js  →  écrit js/aitun-sous-titres.js
   Pour chaque capsule « à valider » ou « validé » de AI_CAPSULES (js/aitun.js) qui a une adresse
   « soustitres », l'outil lit le
   fichier WebVTT de l'archive et en tire la liste [début, fin, texte], en secondes.
   Pourquoi une copie : le site d'origine n'autorise pas la lecture de ses sous-titres à partir d'un
   autre site. Le texte est celui de l'archive, sans retouche. À relancer après l'ajout d'une capsule.
   Demande une connexion Internet et Node 18 ou plus récent. */
const fs = require('fs'), path = require('path');
const racine = path.join(__dirname, '..');
const { AI_CAPSULES } = require(path.join(racine, 'js/aitun.js'));

const secondes = t => t.trim().split(':').reduce((s, x) => s * 60 + parseFloat(x.replace(',', '.')), 0);

function lire(vtt) {
  const cues = [];
  vtt.replace(/^\uFEFF/, '').replace(/\r/g, '').split(/\n{2,}/).forEach(bloc => {
    const lignes = bloc.split('\n').filter(l => l.trim());
    const i = lignes.findIndex(l => l.includes('-->'));
    if (i < 0) return;
    const [a, b] = lignes[i].split('-->').map(x => x.trim().split(/\s+/)[0]);
    const texte = lignes.slice(i + 1).map(l => l.trim()).join('\n');
    if (texte) cues.push([+secondes(a).toFixed(2), +secondes(b).toFixed(2), texte]);
  });
  /* Dans certains fichiers, un sous-titre commence avant la fin du précédent : on le fait commencer à la fin du précédent. */
  for (let k = 1; k < cues.length; k++) if (cues[k][0] < cues[k - 1][1]) cues[k][0] = cues[k - 1][1];
  return cues.filter(c => c[1] > c[0]);
}

(async () => {
  const sortie = {}, absents = [];
  for (const [id, d] of Object.entries(AI_CAPSULES)) {
    if (!d.soustitres || !['à valider', 'validé'].includes(d.statut)) continue;
    const r = await fetch(d.soustitres);
    if (!r.ok) { absents.push(id + ' (' + r.status + ')'); continue; }
    const cues = lire(await r.text());
    if (!cues.length) { absents.push(id + ' (fichier vide)'); continue; }
    sortie[id] = cues;
    console.log(id + ' : ' + cues.length + ' sous-titres');
  }
  let js = '/* Meshkanau : sous-titres français des capsules « Innu-aitun ».\n'
    + '   Fichier produit par `node outils/aitun-sous-titres.js` : ne pas le modifier à la main.\n'
    + '   Texte des archives, sans retouche. Format : identifiant de la capsule → [début, fin, texte], en secondes. */\n'
    + 'const AI_SOUS_TITRES = {\n';
  js += Object.entries(sortie).map(([id, cues]) =>
    '  ' + JSON.stringify(id) + ': [\n' + cues.map(c => '    ' + JSON.stringify(c)).join(',\n') + '\n  ]').join(',\n');
  js += '\n};\n\nif (typeof module !== \'undefined\') module.exports = { AI_SOUS_TITRES };\n';
  fs.writeFileSync(path.join(racine, 'js/aitun-sous-titres.js'), js);
  console.log('→ js/aitun-sous-titres.js (' + Object.keys(sortie).length + ' capsules)');
  if (absents.length) console.log('Sans sous-titres : ' + absents.join(', '));
})();
