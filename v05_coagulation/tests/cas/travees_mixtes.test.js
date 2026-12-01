(function (global) {
  'use strict';
  var OETB = global.OETB = global.OETB || {};
  var t = OETB.Testeur;
  var D = OETB.DONNEES;

  /* Comme l'override de grille (V05-012), les listes de travées/profondeurs
     mixtes sont des OPTIONS de dérivation ; les entrées restent le programme. */
  function options(surcharges) {
    return Object.assign({
      limites: D.trame.limites,
      epaisseurs_demo_m: D.catalogue_demo.epaisseurs_demo_m,
      hauteur_niveau_demo_m: D.catalogue_demo.hauteur_niveau_demo_m,
      dimensions_fabriquees_demo: D.catalogue_demo.dimensions_fabriquees_demo
    }, surcharges || {});
  }

  function entrees(surcharges) {
    var p = D.famille95.programme;
    var tr = D.famille95.trame;
    return Object.assign({
      habitants: p.habitants,
      surface_demandee_m2: p.surface_demandee_m2,
      chambres_souhaitees: p.chambres_souhaitees,
      niveaux: p.niveaux,
      travee_m: tr.travee_m,
      profondeur_m: tr.profondeur_m
    }, surcharges || {});
  }

  t.cas('Travées mixtes (V05-014) : liste B10+B12 acceptée, dimensions et version dérivées de la somme', function () {
    var g = OETB.Geometrie.deriver(entrees(), D.trame, options({ travees_mixtes: [3.0, 3.6], grille: { cols: 2, rows: 2 } }));
    t.vrai(g.travees_mixtes === true, 'drapeau travees_mixtes');
    t.egal(g.travees_cols_m.length, 2, 'deux travées en colonnes');
    t.proche(g.travees_cols_m[0], 3.0, 0.001, 'travée 1 = B10');
    t.proche(g.travees_cols_m[1], 3.6, 0.001, 'travée 2 = B12');
    t.proche(g.dimensions_exterieures_m.longueur, 7.2, 0.001, 'longueur = 3,0 + 3,6 + 2×0,3');
    t.proche(g.dimensions_exterieures_m.largeur, 7.8, 0.001, 'largeur = 2×3,6 + 2×0,3');
    t.proche(g.surfaces.brute_cellules_m2.valeur, 95.04, 0.001, 'brute = 6,6 × 7,2 × 2 niveaux');
    t.vrai(g.version.indexOf('G-TM300+360-360+360-') === 0, 'version mixte = G-TM300+360-360+360-…');
    t.proche(g.surfaces.utile_calculee_m2.valeur, 92.3, 0.001, 'utile = brute − emprise des cloisons (somme généralisée)');
  });

  t.cas('Travées mixtes : non-régression — sans liste, dérivation et version identiques au preset (V05-012 préservé)', function () {
    var g = OETB.Geometrie.deriver(entrees(), D.trame, options());
    t.vrai(g.travees_mixtes === false, 'drapeau travees_mixtes = false');
    t.egal(g.version, 'G-360-360-2x2-N2-EF30-EC10', 'version uniforme inchangée');
    t.proche(g.surfaces.utile_calculee_m2.valeur, 100.82, 0.001, 'utile preset 100,82 m²');
    t.proche(g.surfaces.emprise_m2.valeur, 60.84, 0.001, 'emprise preset 60,84 m²');
    t.egal(g.travees_cols_m.length, g.cols, 'liste de travées = cols (uniforme)');
  });

  t.cas('Travées mixtes : travée hors trame rejetée, liste non numérique rejetée', function () {
    var leve = false;
    try {
      OETB.Geometrie.deriver(entrees(), D.trame, options({ travees_mixtes: [3.0, 3.9], grille: { cols: 2, rows: 2 } }));
    } catch (e) {
      leve = true;
      t.vrai(e.message.indexOf('hors trame D-004') !== -1, 'erreur explicite hors trame (3,9 m)');
    }
    t.vrai(leve, 'travée 3,9 m rejetée');
    var leve2 = false;
    try {
      OETB.Geometrie.deriver(entrees(), D.trame, options({ travees_mixtes: [3.0, 'abc'], grille: { cols: 2, rows: 2 } }));
    } catch (e) {
      leve2 = true;
      t.vrai(e.message.indexOf('non numérique') !== -1, 'erreur explicite non numérique');
    }
    t.vrai(leve2, 'liste non numérique rejetée');
  });

  t.cas('Travées mixtes : incohérence liste / grille rejetée dans les deux sens', function () {
    var leve = false;
    try {
      OETB.Geometrie.deriver(entrees(), D.trame, options({ travees_mixtes: [3.0, 3.6, 4.2], grille: { cols: 2, rows: 2 } }));
    } catch (e) {
      leve = true;
      t.vrai(e.message.indexOf('Incohérence travées mixtes / grille') !== -1, 'erreur explicite incohérence cols');
    }
    t.vrai(leve, '3 travées pour 2 colonnes rejeté');
    var leve2 = false;
    try {
      OETB.Geometrie.deriver(entrees(), D.trame, options({ profondeurs_mixtes: [3.0, 3.6], grille: { cols: 2, rows: 3 } }));
    } catch (e) {
      leve2 = true;
      t.vrai(e.message.indexOf('Incohérence profondeurs mixtes / grille') !== -1, 'erreur explicite incohérence rows');
    }
    t.vrai(leve2, '2 profondeurs pour 3 lignes rejetées');
  });

  t.cas('Profondeurs mixtes (V05-014) : liste acceptée, largeur et version dérivées, hors limites / hors pas rejetés', function () {
    var g = OETB.Geometrie.deriver(entrees(), D.trame, options({ profondeurs_mixtes: [3.0, 3.6], grille: { cols: 2, rows: 2 } }));
    t.proche(g.profondeurs_rows_m[0], 3.0, 0.001, 'profondeur ligne 1 = 3,0');
    t.proche(g.dimensions_exterieures_m.largeur, 7.2, 0.001, 'largeur = 3,0 + 3,6 + 2×0,3');
    t.vrai(g.version.indexOf('G-TM360+360-300+360-') === 0, 'version reflète les profondeurs mixtes (travées uniformes répétées)');
    var leve = false;
    try {
      OETB.Geometrie.deriver(entrees(), D.trame, options({ profondeurs_mixtes: [2.1, 3.6], grille: { cols: 2, rows: 2 } }));
    } catch (e) {
      leve = true;
      t.vrai(e.message.indexOf('hors limites') !== -1, 'erreur explicite hors limites (2,1 m)');
    }
    t.vrai(leve, 'profondeur 2,1 m rejetée');
    var leve2 = false;
    try {
      OETB.Geometrie.deriver(entrees(), D.trame, options({ profondeurs_mixtes: [3.5, 3.6], grille: { cols: 2, rows: 2 } }));
    } catch (e) {
      leve2 = true;
      t.vrai(e.message.indexOf('multiple de 0,30') !== -1, 'erreur explicite hors pas P (3,5 m)');
    }
    t.vrai(leve2, 'profondeur 3,5 m rejetée (pas P)');
  });

  t.cas('Travées mixtes : ouvertures positionnées au pas réel de chaque module (cumul des travées)', function () {
    var g = OETB.Geometrie.deriver(entrees(), D.trame, options({ travees_mixtes: [3.0, 3.6], grille: { cols: 2, rows: 2 } }));
    var sud = g.ouvertures_positionnees.ouvertures.filter(function (o) { return o.cote === 'sud' && o.niveau === 0; });
    t.egal(sud.length, 2, 'deux fenêtres sur la façade sud');
    t.proche(sud[0].position_m, 1.8, 0.001, 'fenêtre 1 centrée dans le module B10 (0,3 + 3,0/2)');
    t.proche(sud[1].position_m, 5.1, 0.001, 'fenêtre 2 centrée dans le module B12 (0,3 + 3,0 + 3,6/2)');
    var ouest = g.ouvertures_positionnees.ouvertures.filter(function (o) { return o.cote === 'ouest' && o.niveau === 0 && o.type === 'fenetre'; });
    t.proche(ouest[0].position_m, 2.1, 0.001, 'ouest au pas uniforme 3,6 (inchangé)');
  });

  t.cas('Travées mixtes : aires réelles par espace (aire de chaque cellule b_col × p_ligne)', function () {
    var g = OETB.Geometrie.deriver(entrees(), D.trame, options({ travees_mixtes: [3.0, 3.6], grille: { cols: 2, rows: 2 } }));
    OETB.Geometrie.affecterEspaces(g, { chambres_souhaitees: 3 });
    var sejour = g.espaces.espaces.filter(function (e) { return e.type === 'sejour_cuisine'; })[0];
    t.proche(sejour.aire_m2, 23.76, 0.001, 'séjour-cuisine = 10,8 + 12,96 (deux cellules de largeurs différentes)');
    var ch1 = g.espaces.espaces.filter(function (e) { return e.libelle_fr === 'Chambre 1'; })[0];
    t.proche(ch1.aire_m2, 10.8, 0.001, 'chambre 1 = 3,0 × 3,6 (première cellule, colonne B10)');
    t.proche(g.espaces.aire_cellule_min_m2, 10.8, 0.001, 'aire minimale des chambres honnête (10,8, pas 12,96)');
  });

  t.cas('Travées mixtes sans grille explicite : cols fixé par la liste, rows complété sur l\u0027aire de cellule MINIMALE (conservateur)', function () {
    var g = OETB.Geometrie.deriver(entrees(), D.trame, options({ travees_mixtes: [3.0, 4.2] }));
    t.proche(g.aire_cellule_m2, 3.0 * 3.6, 0.001, 'aire de référence = aire minimale (B10 × 3,6)');
    t.egal(g.cols, 2, 'cols = nombre de travées de la liste');
    t.vrai(g.rows >= 1, 'lignes complétées de façon conservatrice : ' + g.rows);
    t.vrai(g.travees_mixtes === true, 'drapeau mixte posé');
    t.vrai(g.cellules_grille_par_niveau * g.niveaux * g.aire_cellule_m2 >= 95, 'grille couvrant la demande au sens conservateur');
  });

  t.cas('Travées mixtes + modèle complet : la variante mixte passe par tout le flux, évaluée honnêtement (SATISFAIT sur 90–100), verdict toujours EXPLORATION', function () {
    var variantes = OETB.Variantes.generer(D);
    t.vrai(variantes.length >= 6, 'au moins six familles de plans');
    var mixte = variantes.filter(function (v) { return v.id === 'PLAN-TRAVEES-MIXTES'; })[0];
    t.vrai(mixte && mixte.ok, 'variante mixte construite sans erreur');
    t.proche(mixte.resume.utile_m2, 92.3, 0.001, 'utile mixte 92,30 m²');
    t.egal(mixte.resume.surf_utile_statut, 'SATISFAIT', 'PROG-SURF-UTILE SATISFAIT (92,30 dans 90–100) — évaluation honnête, pas de contournement');
    t.egal(mixte.resume.mode_autorise, 'EXPLORATION', 'verdict toujours EXPLORATION');
    t.vrai(mixte.resume.construire_possible === false, 'jamais constructible (blocages durs intacts, D-013)');
    var preset = variantes.filter(function (v) { return v.id === 'PLAN-COMPACTE'; })[0];
    t.proche(preset.resume.cout_direct_demo, 36333.6, 0.01, 'coût de référence du preset inchangé');
  });
})(typeof window !== 'undefined' ? window : globalThis);
