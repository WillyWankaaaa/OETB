(function (global) {
  'use strict';
  var OETB = global.OETB = global.OETB || {};
  var t = OETB.Testeur;
  var aux = OETB.TestsAux;
  var D = OETB.DONNEES;

  t.cas('Convergence A-13 : un seul objet de surface pour dessin, métrés, coûts et règles', function () {
    var m = aux.construireModelePreset();
    var utile = m.geometrie.surfaces.utile_calculee_m2.valeur;

    t.egal(m.geometrie.cellules_total, 8, 'cellules dessinées = cellules dérivées (v0.4 : 8 dérivées ≠ 12 dessinées)');
    t.egal(m.metres.geometrie_version, m.geometrie.version, 'métrés dérivés de la même géométrie');
    t.proche(utile, 100.82, 0.001, 'surface utile unique (convention emprise, v0.5.1)');
    t.vrai(m.economie.cout_direct.lignes.length > 0, 'coûts dérivés des métrés, eux-mêmes dérivés de la géométrie');

    var e = aux.resultat(m.regles.evaluations, 'PROG-SURF-UTILE');
    t.proche(e.valeur_evaluee, utile, 0.001, 'la règle évalue la même surface utile que l\'économie et le dessin');
  });

  t.cas('Convergence A-13 : le coût ne repose plus sur la surface demandée fixe (v0.4 : 95 m²)', function () {
    var entrees = aux.entreesPreset();
    entrees.surface_demandee_m2 = 130;
    var m = OETB.Modele.construire(entrees, OETB.DONNEES);
    var reference = aux.construireModelePreset();
    t.vrai(m.economie.cout_direct.total_direct_demo > reference.economie.cout_direct.total_direct_demo, 'coût suit la géométrie réelle, pas une constante');
    t.vrai(m.economie.cout_direct.total_direct_demo !== reference.economie.cout_direct.total_direct_demo, 'géométrie différente → coût différent');
  });

  t.cas('Convergence : aucune valeur DEMO ne prétend être un prix de marché (J-003)', function () {
    var m = aux.construireModelePreset();
    t.vrai(m.economie.cout_direct.avertissement.indexOf('FICTIFS') !== -1, 'avertissement fictif présent');
    t.egal(m.economie.cout_direct.taxe, 'HT', 'taxe explicite');
    t.egal(m.economie.cout_direct.devise, 'EUR', 'devise explicite (EX-21)');
  });

  t.cas('Convergence : aucun score global, aucun eco_index (D-003, D-015)', function () {
    var m = aux.construireModelePreset();
    t.vrai(!('score' in m.meta) && !('eco_index' in m.meta), 'pas de score ni eco_index au niveau meta');
    var brut = JSON.stringify(m);
    t.vrai(brut.indexOf('eco_index') === -1, 'aucun eco_index dans le modèle');
    t.vrai(brut.indexOf('"score"') === -1, 'aucun score dans le modèle');
  });

  t.cas('Convergence : exports d\'étude identifiés, jamais de libération de fabrication (EX-12)', function () {
    var m = aux.construireModelePreset();
    t.vrai(m.validation_constructive.motif.indexOf('export d\'étude') !== -1, 'statut d\'export explicite');
    t.egal(m.validation_constructive.disponible, false, 'pas de libération');
  });

})(typeof window !== 'undefined' ? window : globalThis);
