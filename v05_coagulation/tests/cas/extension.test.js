(function (global) {
  'use strict';
  var OETB = global.OETB = global.OETB || {};
  var t = OETB.Testeur;
  var D = OETB.DONNEES;

  /* Comme la grille et les travées mixtes, l'extension est une OPTION de
     dérivation ; via Modele.construire, elle vient des entrées de programme. */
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

  t.cas('Extension (V05-015) : sans option, géométrie et modèle identiques au preset (aucune annexe, garde-fou respecté)', function () {
    var g = OETB.Geometrie.deriver(entrees(), D.trame, options());
    t.egal(g.extension, null, 'pas d\u0027extension par défaut');
    t.egal(g.version, 'G-360-360-2x2-N2-EF30-EC10', 'version sans suffixe EXT');
    t.proche(g.surfaces.utile_calculee_m2.valeur, 100.82, 0.001, 'utile preset 100,82 m²');
    var m = OETB.Modele.construire(entrees(), D);
    t.proche(m.economie.cout_direct.total_direct_demo, 36333.6, 0.01, 'coût de référence 36 333,60 € inchangé');
  });

  t.cas('Extension 12 m² : annexe basse dérivée (longueur 4,0 × profondeur 3,0), surfaces totales honnêtes, version suffixée', function () {
    var g = OETB.Geometrie.deriver(entrees(), D.trame, options({ extension_surface_m2: 12, extension_profondeur_m: 3.0 }));
    t.vrai(g.extension !== null, 'extension présente');
    t.egal(g.extension.nature, 'ANNEXE_BASSE_SIMULATION', 'nature annexe basse DEMO');
    t.proche(g.extension.longueur_m, 4.0, 0.001, 'longueur = 12 / 3,0');
    t.proche(g.extension.emprise_m2, 12.0, 0.001, 'emprise annexe = 12 m²');
    t.vrai(g.version.indexOf('-EXT12') !== -1, 'version suffixée -EXT12');
    t.proche(g.surfaces.emprise_m2.valeur, 60.84 + 12, 0.001, 'emprise totale = 60,84 + 12');
    t.proche(g.surfaces.brute_cellules_m2.valeur, 103.68 + 12, 0.001, 'brute totale = 103,68 + 12');
    t.proche(g.surfaces.utile_calculee_m2.valeur, 100.82 + 12, 0.001, 'utile totale = 100,82 + 12 (annexe sans cloison)');
    t.proche(g.surfaces.parois_m2.planchers, 103.68 + 12, 0.001, 'planchers incluent la dalle de l\u0027annexe');
    t.proche(g.surfaces.parois_m2.toiture, 51.84 + 12, 0.001, 'toiture (dernier niveau + annexe) = 51,84 + 12');
  });

  t.cas('Extension : garde-fou corpus affiché — étude dédiée requise, aucun droit à construire garanti, jamais constructible', function () {
    var g = OETB.Geometrie.deriver(entrees(), D.trame, options({ extension_surface_m2: 12 }));
    t.vrai(g.extension.note.indexOf('étude dédiée') !== -1, 'note : étude dédiée requise');
    t.vrai(g.extension.note.indexOf('aucun futur droit à construire') !== -1, 'note : aucun droit à construire garanti (MASTER §15)');
    var m = OETB.Modele.construire(entrees({ extension_surface_m2: 12, extension_profondeur_m: 3.0 }), D);
    t.egal(m.regles.verdict.mode_autorise, 'EXPLORATION', 'verdict EXPLORATION même avec extension');
    t.vrai(m.regles.verdict.construire_possible === false, 'jamais constructible (D-013)');
    t.vrai(m.validation_constructive.disponible === false, 'validation constructive toujours indisponible');
  });

  t.cas('Extension : évaluation honnête de PROG-SURF-UTILE — 112,82 m² reste NON_SATISFAIT (au-dessus de 90–100)', function () {
    var m = OETB.Modele.construire(entrees({ extension_surface_m2: 12, extension_profondeur_m: 3.0 }), D);
    var ev = null;
    for (var i = 0; i < m.regles.evaluations.length; i++) {
      if (m.regles.evaluations[i].regle_id === 'PROG-SURF-UTILE') { ev = m.regles.evaluations[i]; }
    }
    t.egal(ev.resultat, 'NON_SATISFAIT', 'l\u0027extension n\u0027améliore pas magiquement la règle de surface');
    t.proche(ev.valeur_evaluee, 112.82, 0.001, 'valeur évaluée = utile totale');
  });

  t.cas('Extension : entrées invalides rejetées (négative, non numérique), profondeur cadrée dans les limites et le pas P', function () {
    var leve = false;
    try { OETB.Geometrie.deriver(entrees(), D.trame, options({ extension_surface_m2: -5 })); }
    catch (e) { leve = true; t.vrai(e.message.indexOf('Extension invalide') === 0, 'erreur explicite surface négative'); }
    t.vrai(leve, 'surface négative rejetée');
    var leve2 = false;
    try { OETB.Geometrie.deriver(entrees(), D.trame, options({ extension_surface_m2: 'douze' })); }
    catch (e2) { leve2 = true; }
    t.vrai(leve2, 'surface non numérique rejetée');
    var g = OETB.Geometrie.deriver(entrees(), D.trame, options({ extension_surface_m2: 12, extension_profondeur_m: 9.0 }));
    t.proche(g.extension.profondeur_m, 6.0, 0.001, 'profondeur annexe cadrée au maximum (6,0 m)');
    var g2 = OETB.Geometrie.deriver(entrees(), D.trame, options({ extension_surface_m2: 12, extension_profondeur_m: 3.5 }));
    t.proche(g2.extension.profondeur_m, 3.6, 0.001, 'profondeur annexe cadrée au pas P (3,5 → 3,6)');
  });

  t.cas('Extension : fenêtres d\u0027annexe comptées et positionnées (un module de 1,20 m par long pan, DEMO)', function () {
    var g = OETB.Geometrie.deriver(entrees(), D.trame, options({ extension_surface_m2: 12, extension_profondeur_m: 3.0 }));
    t.egal(g.extension.nb_fenetres, 6, '3 modules de 1,20 m par long pan (4,0 m) × 2 pans');
    var annexe = g.ouvertures_positionnees.ouvertures.filter(function (o) { return o.cote === 'sud-annexe' || o.cote === 'nord-annexe'; });
    t.egal(annexe.length, 6, '6 fenêtres d\u0027annexe positionnées');
    t.egal(annexe[0].niveau, 0, 'annexe au niveau 0 uniquement');
    t.proche(annexe[0].position_m, 0.6, 0.001, 'première fenêtre centrée dans son module (0,3 + 0,6/2… = 0,6 m de l\u0027angle annexe)');
    t.proche(g.surfaces.parois_m2.murs_exterieurs - OETB.Geometrie.deriver(entrees(), D.trame, options()).surfaces.parois_m2.murs_exterieurs,
      (2 * 4.0 + 3.0) * 2.7, 0.01, 'murs extérieurs augmentés du périmètre exposé (2×4,0 + 3,0) × hauteur');
  });

  t.cas('Extension : espace annexe affecté (niveau 0, aire 12 m²) → porte de liaison comptée (6 au lieu de 5)', function () {
    var g = OETB.Geometrie.deriver(entrees(), D.trame, options({ extension_surface_m2: 12, extension_profondeur_m: 3.0 }));
    OETB.Geometrie.affecterEspaces(g, { chambres_souhaitees: 3 });
    var extEsp = null;
    for (var i = 0; i < g.espaces.espaces.length; i++) {
      if (g.espaces.espaces[i].type === 'extension') { extEsp = g.espaces.espaces[i]; }
    }
    t.vrai(extEsp !== null, 'espace extension présent');
    t.egal(extEsp.niveau, 0, 'annexe au niveau 0');
    t.proche(extEsp.aire_m2, 12.0, 0.001, 'aire de l\u0027annexe = 12 m²');
    var m = OETB.Modele.construire(entrees({ extension_surface_m2: 12, extension_profondeur_m: 3.0 }), D);
    var porteInt = null;
    for (var j = 0; j < m.metres.instances.length; j++) {
      if (m.metres.instances[j].component_id === 'COMP-MENU-PORTE-INT-DEMO') { porteInt = m.metres.instances[j]; }
    }
    t.egal(porteInt.quantite, 6, 'porte de liaison ajoutée (5 → 6 portes intérieures)');
  });

  t.cas('Extension + modèle : coût recalculé via le flux complet, déterministe (D-002), preset jamais touché', function () {
    var m1 = OETB.Modele.construire(entrees({ extension_surface_m2: 12, extension_profondeur_m: 3.0 }), D);
    var m2 = OETB.Modele.construire(entrees({ extension_surface_m2: 12, extension_profondeur_m: 3.0 }), D);
    t.vrai(m1.economie.cout_direct.total_direct_demo > 36333.6, 'coût augmenté par l\u0027annexe (murs, dalle, toiture, fenêtres)');
    t.egal(m1.economie.cout_direct.total_direct_demo, m2.economie.cout_direct.total_direct_demo, 'déterministe : deux exécutions, même total');
    OETB.Modele.validerModele(m1);
    t.proche(OETB.Modele.construire(entrees(), D).economie.cout_direct.total_direct_demo, 36333.6, 0.01, 'preset sans extension inchangé après tout cela');
  });

  t.cas('Extension : septième famille de plans PLAN-EXTENSION — passe par tout le flux, comparée sans score', function () {
    var variantes = OETB.Variantes.generer(D);
    t.egal(variantes.length, 7, 'sept familles de plans');
    var ext = null;
    for (var i = 0; i < variantes.length; i++) {
      if (variantes[i].id === 'PLAN-EXTENSION') { ext = variantes[i]; }
    }
    t.vrai(ext && ext.ok, 'variante extension construite sans erreur');
    t.proche(ext.resume.utile_m2, 112.82, 0.001, 'utile mixte 112,82 m²');
    t.proche(ext.resume.cout_direct_demo, 40739.6, 0.01, 'coût DEMO cohérent avec le calcul direct');
    t.egal(ext.resume.mode_autorise, 'EXPLORATION', 'verdict toujours EXPLORATION');
    var versions = {};
    variantes.forEach(function (v) { versions[v.resume.geometrie_version] = true; });
    t.egal(Object.keys(versions).length, 7, 'toutes les géométries restent distinctes');
  });
})(typeof window !== 'undefined' ? window : globalThis);
