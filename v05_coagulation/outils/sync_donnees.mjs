import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const racine = join(dirname(fileURLToPath(import.meta.url)), '..');
const fichiers = ['trame.json', 'famille95.json', 'catalogue_demo.json', 'pack_regles_demo.json', 'couts_demo.json'];

const cles = {
  'trame.json': 'trame',
  'famille95.json': 'famille95',
  'catalogue_demo.json': 'catalogue_demo',
  'pack_regles_demo.json': 'pack_regles_demo',
  'couts_demo.json': 'couts_demo'
};

let corps = '';
for (const f of fichiers) {
  const brut = readFileSync(join(racine, 'app/data', f), 'utf8');
  const cle = cles[f];
  corps += `  OETB.DONNEES.${cle} = ${JSON.stringify(JSON.parse(brut), null, 2)};\n\n`;
}

const contenu = `/* GÉNÉRÉ AUTOMATIQUEMENT par outils/sync_donnees.mjs — ne pas éditer à la main.
   Source canonique : les fichiers JSON de app/data/. Test de synchronisation : tests/cas/donnees.test.js */
(function (global) {
  'use strict';
  var OETB = global.OETB = global.OETB || {};
  OETB.DONNEES = OETB.DONNEES || {};

${corps}})(typeof window !== 'undefined' ? window : globalThis);
`;

writeFileSync(join(racine, 'app/data/donnees.js'), contenu, 'utf8');
console.log('donnees.js régénéré depuis ' + fichiers.length + ' fichiers JSON.');
