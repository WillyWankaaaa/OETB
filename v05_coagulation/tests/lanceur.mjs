import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const racineTests = dirname(fileURLToPath(import.meta.url));
const racine = join(racineTests, '..');

const fichiersNoyau = [
  'app/js/noyau/statuts.js',
  'app/js/noyau/geometrie.js',
  'app/js/noyau/catalogue.js',
  'app/js/noyau/regles.js',
  'app/js/noyau/regles_vivantes.js',
  'app/js/noyau/economie.js',
  'app/js/noyau/couts_vivants.js',
  'app/js/noyau/modele.js',
  'app/js/noyau/variantes.js',
  'app/data/donnees.js',
  'tests/testeur.js',
  'tests/cas/auxiliaire.js'
];

const dossierCas = join(racineTests, 'cas');
const fichiersCas = readdirSync(dossierCas)
  .filter(f => f.endsWith('.test.js'))
  .sort()
  .map(f => 'tests/cas/' + f);

const contexte = { console, require: createRequire(import.meta.url) };
contexte.globalThis = contexte;
contexte.OETB_RACINE_DEPOT = dirname(racine);
vm.createContext(contexte);

let erreursChargement = 0;
for (const f of [...fichiersNoyau, ...fichiersCas]) {
  try {
    vm.runInContext(readFileSync(join(racine, f), 'utf8'), contexte, { filename: f });
  } catch (e) {
    erreursChargement++;
    console.error('✗ Erreur de chargement : ' + f + ' — ' + e.message);
  }
}

if (erreursChargement > 0) {
  process.exit(1);
}

const resultat = vm.runInContext('OETB.Testeur.lanceTout()', contexte, { filename: 'execution' });

// Test de synchronisation : les données JSON canoniques et le wrapper donnees.js doivent coïncider.
const syncEchecs = [];
const cartes = { trame: 'trame.json', famille95: 'famille95.json', catalogue_demo: 'catalogue_demo.json', pack_regles_demo: 'pack_regles_demo.json', couts_demo: 'couts_demo.json' };
for (const [cle, fichier] of Object.entries(cartes)) {
  try {
    const json = JSON.parse(readFileSync(join(racine, 'app/data', fichier), 'utf8'));
    const charge = vm.runInContext('OETB.DONNEES.' + cle, contexte, { filename: 'sync' });
    if (JSON.stringify(json) !== JSON.stringify(charge)) {
      syncEchecs.push(fichier + ' diverge de donnees.js — relancer : node outils/sync_donnees.mjs');
    }
  } catch (e) {
    syncEchecs.push(fichier + ' illisible : ' + e.message);
  }
}

console.log('════════════════════════════════════════════');
console.log(' On est tout bien — v0.5 Coagulation · tests');
console.log('════════════════════════════════════════════');
console.log(' Cas exécutés : ' + resultat.total);
console.log(' Réussis      : ' + resultat.reussis);
console.log(' Échecs       : ' + resultat.echecs.length);
console.log(' Sync JSON ↔ donnees.js : ' + (syncEchecs.length === 0 ? 'OK (5 fichiers)' : syncEchecs.length + ' divergence(s)'));

if (syncEchecs.length > 0) {
  for (const s of syncEchecs) { console.log('  ✗ ' + s); }
  process.exit(1);
}

if (resultat.echecs.length > 0) {
  console.log('');
  for (const e of resultat.echecs) {
    console.log('  ✗ ' + e.nom);
    console.log('    ' + e.message);
  }
  process.exit(1);
}

console.log('');
console.log('✓ Tous les tests passent.');
