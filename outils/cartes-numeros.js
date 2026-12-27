#!/usr/bin/env node
/* Meshkanau : numéros des cartons à imprimer (cartes.html).
   Chaque mot reçoit un numéro une fois pour toutes, de 1 à 800 et plus, sans catégorie : c'est ce numéro
   qui permet de reclasser les cartons dans la boîte. Ce script ne change JAMAIS un numéro déjà attribué :
   il donne la suite aux mots nouveaux, dans l'ordre des groupes de l'accueil, puis des premiers verbes.
   À lancer après un ajout de mots :   node outils/cartes-numeros.js
   Il réécrit js/cartes-numeros.js. */
const fs = require('fs'), vm = require('vm'), path = require('path');
const R = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(R, f), 'utf8');
const WORDS = JSON.parse(rd('index.html').match(/const WORDS=(\[.*?\]);/s)[1]);
const c = { window: {}, console, document: {}, localStorage: { getItem() { return null; } } };
vm.createContext(c);
vm.runInContext(rd('js/catalogue.js') + ';this.THEMES=THEMES;this.GROUPS=GROUPS', c);
vm.runInContext(rd('js/tanite.js') + ';this.T=typeof Tanite!=="undefined"?Tanite:window.Tanite', c);
WORDS.push(...c.T.fiches());
const F = path.join(R, 'js/cartes-numeros.js');
const NUM = fs.existsSync(F) ? JSON.parse(rd('js/cartes-numeros.js').match(/CARTES_NUM=(\{[^}]*\})/)[1]) : {};
const ordre = [...c.GROUPS.filter(g => !g.langue && !g.jeux).flatMap(g => g.ids), 'verbes'];
let n = Math.max(0, ...Object.values(NUM)), neufs = 0;
for (const id of ordre) {
  const t = c.THEMES.find(t => t.id === id);
  for (const w of WORDS) if (t.scenes.includes(w.scene) && (w.img || w.simg || w.label) && !NUM[w.id]) { NUM[w.id] = ++n; neufs++; }
}
const lignes = Object.entries(NUM).sort((a, b) => a[1] - b[1]).map(([k, v]) => JSON.stringify(k) + ':' + v);
let corps = ''; for (let i = 0; i < lignes.length; i += 10) corps += lignes.slice(i, i + 10).join(',') + (i + 10 < lignes.length ? ',\n' : '\n');
fs.writeFileSync(F, '/* Meshkanau : numéros des cartons à imprimer (cartes.html), de 1 à ' + n + '.\n   Fichier écrit par outils/cartes-numeros.js : un numéro attribué ne change plus, les mots nouveaux prennent la suite. */\nconst CARTES_NUM={\n' + corps + '};\n');
console.log(neufs + ' nouveaux numéros, ' + n + ' cartons en tout.');
