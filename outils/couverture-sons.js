#!/usr/bin/env node
/* Rapport de couverture des sons (tuile « Lettres et sons »).
   Utilisation : node outils/couverture-sons.js  →  écrit docs/alphabet-couverture.md
   Le rapport se refait à chaque nouvelle thématique : il montre, pour chaque son, combien de mots de
   Meshkanau le contiennent, combien ont un enregistrement de Uashat et une image (utilisables dans
   les défis), et quels mots attendent encore un son. Il vérifie aussi les groupes DEBUTS. */
const fs = require('fs'), path = require('path');
const racine = path.join(__dirname, '..');
const { SONS, DEBUTS, Sons } = require(path.join(racine, 'js/sons.js'));
const html = fs.readFileSync(path.join(racine, 'index.html'), 'utf8');
const ligne = html.split('\n').find(l => l.startsWith('const WORDS='));
const WORDS = JSON.parse(ligne.slice('const WORDS='.length).replace(/;\s*$/, ''));

const cov = Sons.couverture(WORDS);
const nom = id => id === 'ń' ? 'ń (pronoms)' : id;
const seuil = r => r.id === 's' ? 'jamais seul' : r.sonImg >= 6 ? 'OK' : r.sonImg >= 3 ? 'juste' : 'à compléter';
let md = `# Couverture des sons · tuile « Lettres et sons »\n\n`;
md += `Rapport produit par \`node outils/couverture-sons.js\` le ${new Date().toISOString().slice(0, 10)}, à partir des ${WORDS.length} fiches de \`index.html\`. `;
md += `Découpage : tsh, puis sh, ss et ᵘ, puis les lettres seules (le s fait toujours partie de sh, ss ou tsh). Les phrases et les doublons d’écriture sont exclus.\n\n`;
md += `| Son | Mots | Avec son de Uashat | Son + image (défis) | État | Exemples |\n|---|---:|---:|---:|---|---|\n`;
cov.forEach(r => { md += `| **${nom(r.id)}** | ${r.mots} | ${r.son} | ${r.sonImg} | ${seuil(r)} | ${r.exemples.join(', ') || '—'} |\n`; });
md += `\n## Sons à compléter\n\n`;
cov.filter(r => r.id !== 's' && r.sonImg < 3).forEach(r => {
  md += `- **${nom(r.id)}** : ${r.sonImg} mot(s) utilisable(s) dans les défis.${r.sansSon.length ? ' Mots sans enregistrement : ' + r.sansSon.join(', ') + '.' : ''}\n`;
});
md += `\n## Groupes « début entendu » (défis d’écoute)\n\n`;
md += `| Groupe | Mot-repère | Mots | Problèmes | Validé à l’oreille |\n|---|---|---:|---|---|\n`;
for (const [k, d] of Object.entries(DEBUTS)) {
  const pb = [];
  d.mots.forEach(id => { const w = WORDS.find(x => x.id === id); if (!w) pb.push(id + ' introuvable'); else { if (!w.audio) pb.push(w.innu + ' sans son'); if (!w.img) pb.push(w.innu + ' sans image'); } });
  if (!d.mots.includes(d.ref)) pb.push('mot-repère absent de la liste');
  const ref = WORDS.find(x => x.id === d.ref);
  md += `| ${k === 'w' ? 'w (écrit u)' : k} | ${ref ? ref.innu : d.ref} | ${d.mots.length} | ${pb.join('; ') || '—'} | ${d.valide ? 'oui' : 'à valider'} |\n`;
}
const out = path.join(racine, 'docs/alphabet-couverture.md');
fs.writeFileSync(out, md);
console.log(md);
