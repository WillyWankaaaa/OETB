(function (global) {
  'use strict';
  var OETB = global.OETB = global.OETB || {};
  var t = OETB.Testeur;
  var aux = OETB.TestsAux;

  t.cas('Modèle : construction complète et validée pour le preset', function () {
    var m = aux.construireModelePreset();
    t.vrai(OETB.Modele.validerModele(m), 'modèle validé');
  });

  t.cas('Modèle : nature SIMULATION_DEMO, jamais VALIDATION_CONSTRUCTIVE', function () {
    var m = aux.construireModelePreset();
    t.egal(m.meta.nature, 'SIMULATION_DEMO', 'nature du modèle');
    t.egal(m.validation_constructive.disponible, false, 'aucune validation constructive');
    t.vrai(m.validation_constructive.motif.indexOf('EX-12') !== -1, 'motif tracé (EX-12)');
  });

  t.cas('Modèle : traçabilité — métrés et géométrie référencent la même version (A-13)', function () {
    var m = aux.construireModelePreset();
    t.egal(m.metres.geometrie_version, m.geometrie.version, 'une seule version référencée');
    for (var i = 0; i < m.metres.instances.length; i++) {
      t.egal(m.metres.instances[i].provenance, 'derive_geometrie:' + m.geometrie.version, 'provenance de l\'instance ' + i);
    }
  });

  t.cas('Modèle : décisions historiques respectées listées', function () {
    var m = aux.construireModelePreset();
    var refs = m.meta.decisions_respectees;
    t.vrai(refs.indexOf('D-002') !== -1, 'D-002 (noyau déterministe offline)');
    t.vrai(refs.indexOf('D-003') !== -1, 'D-003 (pas de score global)');
    t.vrai(refs.indexOf('D-013') !== -1, 'D-013 (compatible ≠ certifié)');
    t.vrai(refs.indexOf('D-015') !== -1, 'D-015 (eco_index = démo)');
  });

  t.cas('Modèle : benchmark FAMILLE 95 marqué BENCHMARK_CONCEPTUEL', function () {
    var m = aux.construireModelePreset();
    t.egal(m.benchmark.id, 'FAMILLE_95', 'benchmark référencé');
    t.egal(m.benchmark.statut, 'BENCHMARK_CONCEPTUEL', 'statut benchmark');
    t.vrai(m.benchmark.avertissements.length >= 2, 'avertissements présents');
  });

  t.cas('Modèle : coordonnées de cellules déterministes pour le dessin', function () {
    var m = aux.construireModelePreset();
    var espaces = m.geometrie.espaces.espaces;
    var premiere = espaces[0].cellules[0];
    t.egal(premiere.col, 0, 'première cellule col 0');
    t.egal(premiere.row, 0, 'première cellule row 0');
    var totalCellulesAffectees = 0;
    for (var i = 0; i < espaces.length; i++) {
      totalCellulesAffectees += espaces[i].cellules.length;
    }
    t.egal(totalCellulesAffectees, m.geometrie.cols * m.geometrie.rows * m.geometrie.niveaux, 'toutes les cellules affectées exactement une fois');
  });

})(typeof window !== 'undefined' ? window : globalThis);
