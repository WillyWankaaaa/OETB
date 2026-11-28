(function (global) {
  'use strict';
  var OETB = global.OETB = global.OETB || {};
  var t = OETB.Testeur;
  var aux = OETB.TestsAux;
  var D = OETB.DONNEES;

  t.cas('Catalogue : maturités dans le vocabulaire v0.3 uniquement', function () {
    var comps = D.catalogue_demo.composants;
    for (var i = 0; i < comps.length; i++) {
      t.vrai(OETB.Statuts.maturiteValide(comps[i].maturite), 'maturité valide pour ' + comps[i].component_id);
      t.vrai(comps[i].maturite !== 'SERIES', 'aucun composant déclaré SÉRIE (EX-03)');
      t.vrai(comps[i].maturite !== 'PLATFORM_VALIDATED', 'aucun composant déclaré validé plateforme (EX-03)');
    }
  });

  t.cas('Catalogue : chaque composant référence une famille connue', function () {
    var familles = {};
    for (var i = 0; i < D.catalogue_demo.familles.length; i++) {
      familles[D.catalogue_demo.familles[i].famille_id] = true;
    }
    var comps = D.catalogue_demo.composants;
    for (var j = 0; j < comps.length; j++) {
      t.vrai(!!familles[comps[j].famille_id], 'famille connue pour ' + comps[j].component_id);
    }
  });

  t.cas('Métrés : quantités strictement positives et unifiées', function () {
    var m = aux.construireModelePreset();
    for (var i = 0; i < m.metres.instances.length; i++) {
      var inst = m.metres.instances[i];
      t.vrai(inst.quantite > 0, 'quantité > 0 pour ' + inst.component_id);
      t.vrai(!!inst.unite, 'unité présente pour ' + inst.component_id);
    }
  });

  t.cas('Métrés : ouvertures déduites des murs, fenêtres cohérentes avec la porte', function () {
    var m = aux.construireModelePreset();
    var inst = {};
    for (var i = 0; i < m.metres.instances.length; i++) {
      inst[m.metres.instances[i].component_id] = m.metres.instances[i];
    }
    t.egal(inst['COMP-MENU-PORTE-090-DEMO'].quantite, 1, 'une porte');
    t.vrai(inst['COMP-MENU-FENETRE-120-DEMO'].quantite >= 8, 'au moins une fenêtre par travée de façade');
    var fab = m.geometrie.surfaces.fabriquee;
    t.vrai(fab.panneaux_murs_m2 >= m.geometrie.surfaces.parois_m2.murs_nets, 'fabriqué couvre le net');
  });

  t.cas('Métrés : refus si la géométrie n\'a pas d\'espaces affectés', function () {
    var g = OETB.Geometrie.deriver(aux.entreesPreset(), D.trame, { limites: D.trame.limites });
    t.leve(function () {
      OETB.Catalogue.deriverMetres(g, D.catalogue_demo);
    }, 'affecterEspaces', 'métrés sans espaces refusés');
  });

})(typeof window !== 'undefined' ? window : globalThis);
