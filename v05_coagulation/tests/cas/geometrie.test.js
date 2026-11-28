(function (global) {
  'use strict';
  var OETB = global.OETB = global.OETB || {};
  var t = OETB.Testeur;
  var aux = OETB.TestsAux;
  var D = OETB.DONNEES;

  t.cas('Trame : valeurs D-004 chargées et PROVISOIRES', function () {
    t.egal(D.trame.pas.M, 0.1, 'pas M');
    t.egal(D.trame.pas.P, 0.3, 'pas P');
    t.egal(D.trame.pas.F, 0.6, 'pas F');
    t.egal(D.trame.travees_m.B12, 3.6, 'travée B12');
    t.egal(D.trame.statut_decision, 'PROVISOIRE', 'statut D-004');
  });

  t.cas('Trame : la B14 (4,20 m) est acceptée malgré l\'écart des prototypes (A-10)', function () {
    var g = OETB.Geometrie.deriver({ surface_demandee_m2: 95, niveaux: 2, travee_m: 4.2, profondeur_m: 3.6 }, D.trame, { limites: D.trame.limites });
    t.egal(g.travee_m, 4.2, 'travée B14 acceptée');
  });

  t.cas('Géométrie : preset FAMILLE 95 → 4 cellules/niveau, brute 103,68 m² (convergence A-13)', function () {
    var g = OETB.Geometrie.deriver(aux.entreesPreset(), D.trame, { limites: D.trame.limites });
    t.egal(g.cellules_par_niveau, 4, 'cellules par niveau');
    t.egal(g.cellules_total, 8, 'cellules totales (2 niveaux)');
    t.proche(g.surfaces.brute_cellules_m2.valeur, 103.68, 0.001, 'surface brute');
    t.egal(g.aire_cellule_m2, 12.96, 'aire d\'une cellule 3,60 × 3,60');
  });

  t.cas('Géométrie : surface utile = brute − emprise des cloisons (cohérence dimensionnelle v0.5.1)', function () {
    var g = OETB.Geometrie.deriver(aux.entreesPreset(), D.trame, { limites: D.trame.limites });
    var s = g.surfaces;
    t.vrai(s.utile_calculee_m2.valeur < s.brute_cellules_m2.valeur, 'utile < brute');
    t.vrai(s.utile_calculee_m2.valeur > 0, 'utile > 0');
    t.proche(s.utile_calculee_m2.valeur, 100.82, 0.001, 'utile = 103,68 − 2,86 (emprise cloisons, intersections déduites)');
    t.proche(s.parois_m2.cloisons_emprise_au_sol_m2, 2.86, 0.001, 'emprise des cloisons au sol (m², pas un volume)');
    t.proche(s.parois_m2.cloisons, 77.22, 0.001, 'surface de paroi des cloisons (une face, m²)');
    t.vrai(s.parois_m2.cloisons !== s.parois_m2.cloisons_emprise_au_sol_m2, 'paroi ≠ emprise : deux grandeurs distinctes tracées');
  });

  t.cas('Géométrie : emprise supérieure à l\'aire du niveau', function () {
    var g = OETB.Geometrie.deriver(aux.entreesPreset(), D.trame, { limites: D.trame.limites });
    t.proche(g.surfaces.emprise_m2.valeur, 60.84, 0.001, 'emprise avec façades');
    t.vrai(g.surfaces.emprise_m2.valeur > 51.84, 'emprise > aire du niveau');
  });

  t.cas('Géométrie : toutes les dimensions externes sont multiples du pas M = 0,10', function () {
    var g = OETB.Geometrie.deriver(aux.entreesPreset(), D.trame, { limites: D.trame.limites });
    t.vrai(OETB.Trame.estMultiple(g.dimensions_exterieures_m.longueur, 0.1), 'longueur multiple de M');
    t.vrai(OETB.Trame.estMultiple(g.dimensions_exterieures_m.largeur, 0.1), 'largeur multiple de M');
    t.vrai(OETB.Trame.estMultiple(g.profondeur_m, 0.3), 'profondeur multiple de P');
  });

  t.cas('Géométrie : objets de surface présents (EX-05) dont réglementaire INCONNU', function () {
    var g = OETB.Geometrie.deriver(aux.entreesPreset(), D.trame, { limites: D.trame.limites });
    var s = g.surfaces;
    t.vrai(!!(s.demandee_m2 && s.brute_cellules_m2 && s.emprise_m2 && s.utile_calculee_m2 && s.parois_m2 && s.fabriquee), 'objets de surface présents');
    t.egal(s.reglementaire.statut, 'INCONNU', 'surface réglementaire INCONNU');
    t.egal(s.reglementaire.valeur, null, 'surface réglementaire non inventée');
  });

  t.cas('Géométrie : cote nominale ≠ quantité fabriquée (EX-06, chute visible)', function () {
    var g = OETB.Geometrie.deriver(aux.entreesPreset(), D.trame, { limites: D.trame.limites });
    var fab = g.surfaces.fabriquee;
    t.vrai(fab.panneaux_murs_m2 >= g.surfaces.parois_m2.murs_nets, 'panneaux fabriqués ≥ murs nets');
    t.proche(fab.chute_panneaux_murs_m2, fab.panneaux_murs_m2 - g.surfaces.parois_m2.murs_nets, 0.001, 'chute = fabriqué − net');
  });

  t.cas('Géométrie : déterminisme — version, surfaces et espaces identiques (EX-13)', function () {
    var g1 = OETB.Geometrie.deriver(aux.entreesPreset(), D.trame, { limites: D.trame.limites });
    var g2 = OETB.Geometrie.deriver(aux.entreesPreset(), D.trame, { limites: D.trame.limites });
    t.egal(g1.version, g2.version, 'même version');
    t.egal(g1.surfaces.utile_calculee_m2.valeur, g2.surfaces.utile_calculee_m2.valeur, 'même surface utile');
    t.egal(JSON.stringify(g1.espaces), JSON.stringify(g2.espaces), 'même affectation d\'espaces');
  });

  t.cas('Géométrie : rejet d\'une travée hors trame', function () {
    t.leve(function () {
      OETB.Geometrie.deriver({ surface_demandee_m2: 95, niveaux: 2, travee_m: 3.9, profondeur_m: 3.6 }, D.trame, { limites: D.trame.limites });
    }, 'hors trame', 'travée 3,90 refusée');
  });

  t.cas('Géométrie : rejet d\'une surface non positive', function () {
    t.leve(function () {
      OETB.Geometrie.deriver({ surface_demandee_m2: -5, niveaux: 2, travee_m: 3.6, profondeur_m: 3.6 }, D.trame, { limites: D.trame.limites });
    }, 'invalide', 'surface négative refusée');
  });

  t.cas('Espaces : preset → 3 chambres, cellule technique présente', function () {
    var g = OETB.Geometrie.deriver(aux.entreesPreset(), D.trame, { limites: D.trame.limites });
    var esp = OETB.Geometrie.affecterEspaces(g, { chambres_souhaitees: 3 });
    t.egal(esp.nb_chambres, 3, '3 chambres');
    t.egal(esp.nb_chambres_manquantes, 0, 'aucune chambre manquante');
    t.proche(esp.aire_cellule_min_m2, 12.96, 0.001, 'aire minimale de chambre');
    var types = esp.espaces.map(function (e) { return e.type; });
    t.vrai(types.indexOf('tech') !== -1, 'cellule technique présente');
    t.vrai(types.indexOf('sejour_cuisine') !== -1, 'séjour présent');
  });

  t.cas('Espaces : la cellule n\'est pas la pièce (note D-004 tracée)', function () {
    var g = OETB.Geometrie.deriver(aux.entreesPreset(), D.trame, { limites: D.trame.limites });
    var esp = OETB.Geometrie.affecterEspaces(g, { chambres_souhaitees: 3 });
    t.vrai(esp.note.indexOf('cellule') !== -1, 'note présente');
    t.egal(esp.statut_nature, 'SIMULATION_DEMO', 'nature simulation');
  });

})(typeof window !== 'undefined' ? window : globalThis);
