(function (global) {
  'use strict';
  var OETB = global.OETB = global.OETB || {};
  var t = OETB.Testeur;
  var D = OETB.DONNEES;

  t.cas('Données : les cinq fichiers canoniques sont chargés', function () {
    t.vrai(!!D.trame, 'trame chargée');
    t.vrai(!!D.famille95, 'famille95 chargée');
    t.vrai(!!D.catalogue_demo, 'catalogue chargé');
    t.vrai(!!D.pack_regles_demo, 'pack de règles chargé');
    t.vrai(!!D.couts_demo, 'coûts chargés');
  });

  t.cas('Données : FAMILLE 95 conforme à MASTER §13', function () {
    var f = D.famille95;
    t.egal(f.programme.habitants, 4, '4 habitants');
    t.egal(f.programme.surface_demandee_m2, 95, '95 m² demandés');
    t.egal(f.programme.chambres_souhaitees, 3, '3 chambres');
    t.egal(f.programme.niveaux_max, 2, 'au plus deux niveaux');
    t.egal(f.programme.niveaux, 2, 'deux niveaux par défaut');
    t.egal(f.site.climat, 'CONTINENTAL', 'climat continental');
    t.egal(f.statut, 'BENCHMARK_CONCEPTUEL', 'benchmark conceptuel, rien de plus');
  });

  t.cas('Données : tous les prix DEMO référencent un composant du catalogue', function () {
    var ids = {};
    for (var i = 0; i < D.catalogue_demo.composants.length; i++) {
      ids[D.catalogue_demo.composants[i].component_id] = true;
    }
    var prix = D.couts_demo.prix_unitaires_demo;
    for (var j = 0; j < prix.length; j++) {
      t.vrai(!!ids[prix[j].composant_id], 'composant connu : ' + prix[j].composant_id);
      t.vrai(prix[j].valeur > 0, 'prix positif : ' + prix[j].composant_id);
      var sourcesFictives = ['ARCHIVE_PROTO_DEMO', 'HYPOTHESE_DEMO_V051'];
      t.vrai(sourcesFictives.indexOf(prix[j].source) !== -1, 'source fictive déclarée : ' + prix[j].composant_id);
    }
  });

  t.cas('Données : chaque règle du pack a id, sévérité, statut, logique, message (EX-10 minimal)', function () {
    var regles = D.pack_regles_demo.regles;
    t.vrai(regles.length >= 8, 'au moins huit règles de démonstration');
    for (var i = 0; i < regles.length; i++) {
      var r = regles[i];
      t.vrai(!!r.id, 'id présent');
      t.vrai(OETB.Statuts.severiteValide(r.severity), 'sévérité valide : ' + r.id);
      t.vrai(OETB.Statuts.STATUT_REGLE.indexOf(r.status) !== -1, 'statut de règle valide : ' + r.id);
      t.vrai(!!(r.logique && r.logique.type), 'logique définie : ' + r.id);
      t.vrai(!!r.message, 'message utilisateur : ' + r.id);
      t.vrai(r.source_refs && r.source_refs.length > 0, 'références de source : ' + r.id);
    }
  });

  t.cas('Données : au moins une règle dure et une règle de préférence dans le pack', function () {
    var severites = {};
    for (var i = 0; i < D.pack_regles_demo.regles.length; i++) {
      severites[D.pack_regles_demo.regles[i].severity] = true;
    }
    t.vrai(!!severites.HARD_SAFETY, 'HARD_SAFETY présente');
    t.vrai(!!severites.HARD_REGULATORY, 'HARD_REGULATORY présente');
    t.vrai(!!severites.PREFERENCE, 'PREFERENCE présente');
  });

  t.cas('Données : épaisseurs DEMO marquées A_VERIFIER (EX-06)', function () {
    t.egal(D.catalogue_demo.epaisseurs_demo_m.statut, 'A_VERIFIER', 'épaisseurs à vérifier');
    t.egal(D.catalogue_demo.dimensions_fabriquees_demo.statut, 'A_VERIFIER', 'dimensions fabriquées à vérifier');
  });

})(typeof window !== 'undefined' ? window : globalThis);
