(function (global) {
  'use strict';
  var OETB = global.OETB = global.OETB || {};
  var t = OETB.Testeur;
  var aux = OETB.TestsAux;
  var D = OETB.DONNEES;

  function entrees(grille, surcharges) {
    var p = D.famille95.programme;
    var tr = D.famille95.trame;
    return Object.assign({
      habitants: p.habitants,
      surface_demandee_m2: p.surface_demandee_m2,
      chambres_souhaitees: p.chambres_souhaitees,
      niveaux: p.niveaux,
      travee_m: tr.travee_m,
      profondeur_m: tr.profondeur_m,
      grille: grille
    }, surcharges || {});
  }

  t.cas('Géométrie v2 : override de grille 1×4 accepté, surfaces et version recalculées', function () {
    var g = OETB.Geometrie.deriver(entrees(null), D.trame, {
      epaisseurs_demo_m: D.catalogue_demo.epaisseurs_demo_m,
      hauteur_niveau_demo_m: D.catalogue_demo.hauteur_niveau_demo_m,
      dimensions_fabriquees_demo: D.catalogue_demo.dimensions_fabriquees_demo,
      grille: { cols: 1, rows: 4 }
    });
    t.egal(g.cols, 1, 'cols = 1');
    t.egal(g.rows, 4, 'rows = 4');
    t.vrai(g.version.indexOf('1x4') !== -1, 'version = 1x4');
    t.proche(g.dimensions_exterieures_m.longueur, 4.2, 0.001, 'longueur = 1×3,6 + 2×0,3');
    t.proche(g.dimensions_exterieures_m.largeur, 15.0, 0.001, 'largeur = 4×3,6 + 2×0,3');
    t.proche(g.surfaces.brute_cellules_m2.valeur, 103.68, 0.001, 'brute inchangée (8 cellules)');
    t.vrai(g.surfaces.utile_calculee_m2.valeur < g.surfaces.brute_cellules_m2.valeur, 'utile = brute − emprise cloisons');
  });

  t.cas('Géométrie v2 : override de grille invalide rejeté (0, négatif, non entier)', function () {
    [0, -2, 1.5].forEach(function (mauvais) {
      var leve = false;
      try {
        OETB.Geometrie.deriver(entrees(null), D.trame, { grille: { cols: mauvais, rows: 4 } });
      } catch (e) {
        leve = true;
        t.vrai(String(e.message).indexOf('Grille personnalisée invalide') === 0, 'message explicite pour cols=' + mauvais);
      }
      t.vrai(leve, 'rejet attendu pour cols=' + mauvais);
    });
    var leveModele = false;
    try {
      OETB.Modele.construire(entrees({ cols: 0, rows: 4 }), D);
    } catch (e2) {
      leveModele = true;
    }
    t.vrai(leveModele, 'grille invalide rejetée aussi via Modele.construire');
  });

  t.cas('Géométrie v2 : ouvertures positionnées — comptes exacts, positions dans la façade', function () {
    var g = OETB.Geometrie.deriver(entrees(null), D.trame, {
      epaisseurs_demo_m: D.catalogue_demo.epaisseurs_demo_m,
      hauteur_niveau_demo_m: D.catalogue_demo.hauteur_niveau_demo_m,
      dimensions_fabriquees_demo: D.catalogue_demo.dimensions_fabriquees_demo
    });
    var ops = g.ouvertures_positionnees;
    t.egal(ops.statut, 'DEMO', 'statut DEMO explicite');
    var fenetres = ops.ouvertures.filter(function (o) { return o.type === 'fenetre'; });
    var portes = ops.ouvertures.filter(function (o) { return o.type === 'porte_entree'; });
    t.egal(fenetres.length, 2 * (g.cols + g.rows) * g.niveaux, 'une fenêtre par module de façade et par niveau');
    t.egal(portes.length, 1, 'une porte d\'entrée');
    t.egal(portes[0].cote, 'ouest', 'porte sur la façade ouest');
    t.proche(portes[0].position_m, 0.65 * g.dimensions_exterieures_m.largeur, 0.001, 'porte à 0,65 × largeur (position du plan)');
    fenetres.forEach(function (o) {
      t.vrai(o.position_m > 0 && o.position_m < (o.cote === 'sud' || o.cote === 'nord'
        ? g.dimensions_exterieures_m.longueur : g.dimensions_exterieures_m.largeur), 'position dans la façade : ' + o.cote + ' @ ' + o.position_m);
      t.proche(o.appui_m, 1.0, 0.001, 'appui DEMO 1,0 m');
    });
    t.egal(fenetres.length, g.surfaces.parois_m2.ouvertures > 0 ? fenetres.length : -1, 'cohérence avec surfaces');
  });

  t.cas('Variantes : au moins cinq familles, toutes distinctes et valides', function () {
    var variantes = OETB.Variantes.generer(D);
    t.vrai(variantes.length >= 5, 'au moins 5 familles');
    var versions = {};
    variantes.forEach(function (v) {
      t.vrai(v.ok, 'variante valide : ' + v.id);
      t.vrai(!versions[v.resume.geometrie_version], 'géométrie distincte : ' + v.resume.geometrie_version);
      versions[v.resume.geometrie_version] = true;
      OETB.Modele.validerModele(v.modele);
    });
    t.egal(Object.keys(versions).length, variantes.length, 'toutes les géométries diffèrent');
  });

  t.cas('Variantes : la famille compacte reproduit le preset de référence (utile 100,82 m², 36 333,60 €)', function () {
    var compacte = OETB.Variantes.generer(D).filter(function (v) { return v.id === 'PLAN-COMPACTE'; })[0];
    t.vrai(compacte.ok, 'compacte valide');
    t.proche(compacte.resume.utile_m2, 100.82, 0.001, 'utile = référence v0.5.1');
    t.proche(compacte.resume.cout_direct_demo, 36333.6, 0.01, 'coût direct = référence vague A');
    t.egal(compacte.resume.grille, '2×2', 'grille carrée auto');
  });

  t.cas('Variantes : comparaison multi-axes sans score (D-003) et verdicts honnêtes', function () {
    var variantes = OETB.Variantes.generer(D);
    variantes.forEach(function (v) {
      t.egal(v.modele.regles.verdict.mode_autorise, 'EXPLORATION', 'mode EXPLORATION pour ' + v.id);
      t.egal(v.modele.regles.verdict.construire_possible, false, 'jamais constructible (blocages durs) : ' + v.id);
      t.vrai(v.resume.cout_direct_demo > 0, 'coût direct DEMO positif : ' + v.id);
      var texte = JSON.stringify(v.resume);
      t.vrai(texte.indexOf('score') === -1, 'aucun score dans le résumé : ' + v.id);
    });
    var plainPied = variantes.filter(function (v) { return v.id === 'PLAN-PLAINPIED'; })[0];
    var compacte = variantes.filter(function (v) { return v.id === 'PLAN-COMPACTE'; })[0];
    t.vrai(plainPied.resume.emprise_m2 > compacte.resume.emprise_m2, 'plain-pied : emprise plus grande (comparaison honnête)');
    t.proche(plainPied.resume.brute_m2, compacte.resume.brute_m2, 0.01, 'plain-pied : même brute de cellules');
  });
})(typeof window !== 'undefined' ? window : globalThis);
