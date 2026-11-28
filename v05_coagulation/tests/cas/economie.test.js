(function (global) {
  'use strict';
  var OETB = global.OETB = global.OETB || {};
  var t = OETB.Testeur;
  var aux = OETB.TestsAux;
  var D = OETB.DONNEES;

  t.cas('Économie : coût direct DEMO strictement positif et sommé depuis les métrés', function () {
    var m = aux.construireModelePreset();
    t.egal(m.economie.cout_direct.statut, 'DEMO', 'statut DEMO');
    t.vrai(m.economie.cout_direct.total_direct_demo > 0, 'total > 0');
    var somme = 0;
    for (var i = 0; i < m.economie.cout_direct.lignes.length; i++) {
      var l = m.economie.cout_direct.lignes[i];
      if (l.montant !== null) { somme += l.montant; }
    }
    t.proche(somme, m.economie.cout_direct.total_direct_demo, 0.01, 'total = somme des lignes');
  });

  t.cas('Économie : coût direct du preset = 36 333,60 EUR DEMO (valeur de référence v0.5.2, vague A incluse)', function () {
    var m = aux.construireModelePreset();
    t.proche(m.economie.cout_direct.total_direct_demo, 36333.6, 0.01, 'coût direct de référence');
  });

  t.cas('Économie vague A : portes intérieures et lots réseaux facturés, héritage v0.1 tracé', function () {
    var m = aux.construireModelePreset();
    var lignes = {};
    for (var i = 0; i < m.economie.cout_direct.lignes.length; i++) {
      lignes[m.economie.cout_direct.lignes[i].component_id] = m.economie.cout_direct.lignes[i];
    }
    t.proche(lignes['COMP-MENU-PORTE-INT-DEMO'].montant, 1750, 0.01, '5 portes intérieures × 350 EUR/u');
    t.proche(lignes['COMP-ELEC-LOT-DEMO'].montant, 2500, 0.01, 'lot électricité');
    t.proche(lignes['COMP-VEN-LOT-DEMO'].montant, 3000, 0.01, 'lot ventilation');
    t.proche(lignes['COMP-PLU-LOT-DEMO'].montant, 2200, 0.01, 'lot plomberie');
    t.egal(lignes['COMP-MENU-PORTE-INT-DEMO'].source_prix, 'HYPOTHESE_DEMO_V051', 'provenance des nouveaux prix tracée, jamais ARCHIVE à tort');
  });

  t.cas('Économie : cohérence d\'unités — prix au m² appliqués à la surface, pas aux unités (v0.5.1)', function () {
    var m = aux.construireModelePreset();
    var lignes = {};
    for (var i = 0; i < m.economie.cout_direct.lignes.length; i++) {
      lignes[m.economie.cout_direct.lignes[i].component_id] = m.economie.cout_direct.lignes[i];
    }
    t.egal(lignes['COMP-ENV-PANNEAU-MUR-DEMO'].quantite, 144, 'panneaux facturés en m² (surface dérivée), pas en 50 u');
    t.egal(lignes['COMP-ENV-PANNEAU-MUR-DEMO'].unite, 'm2', 'unité facturée = m2');
    t.proche(lignes['COMP-ENV-PANNEAU-MUR-DEMO'].montant, 3600, 0.01, '144 m² × 25 EUR/m²');
    t.proche(lignes['COMP-CLOISON-DEMO'].quantite, 77.22, 0.01, 'cloisons facturées en m² de paroi');
    t.proche(lignes['COMP-CLOISON-DEMO'].montant, 1544.4, 0.01, '77,22 m² × 20 EUR/m²');
  });

  t.cas('Économie : les cinq objets EX-20 présents, un seul en DEMO, les autres INCONNU', function () {
    var m = aux.construireModelePreset();
    var objets = m.economie.cinq_objets_ex20;
    t.egal(objets.length, 5, 'cinq objets');
    t.egal(objets[0].statut, 'DEMO', 'coût direct DEMO');
    for (var i = 1; i < 5; i++) {
      t.egal(objets[i].statut, 'INCONNU', 'objet inconnu : ' + objets[i].objet);
      t.egal(objets[i].valeur, null, 'aucune valeur inventée pour ' + objets[i].objet);
    }
  });

  t.cas('Économie : inconnu ≠ zéro — les postes inconnus sont exclus et listés (EX-21)', function () {
    var m = aux.construireModelePreset();
    t.vrai(m.economie.regle_inconnu_non_zero.indexOf('EX-21') !== -1, 'règle explicite');
    for (var i = 0; i < m.economie.cout_direct.lignes.length; i++) {
      var l = m.economie.cout_direct.lignes[i];
      if (l.statut === 'INCONNU') {
        t.egal(l.montant, null, 'montant null, pas zéro');
        t.vrai(m.economie.inconnus.indexOf(l.component_id) !== -1, 'inconnu listé');
      }
    }
  });

  t.cas('Économie : les quantités chiffrées proviennent de la géométrie, pas d\'un 95 fixe (A-13)', function () {
    var m1 = OETB.Modele.construire({ surface_demandee_m2: 120, niveaux: 1, travee_m: 3.6, profondeur_m: 3.6, chambres_souhaitees: 2 }, OETB.DONNEES);
    var m2 = OETB.Modele.construire({ surface_demandee_m2: 60, niveaux: 1, travee_m: 3.6, profondeur_m: 3.6, chambres_souhaitees: 1 }, OETB.DONNEES);
    t.vrai(m1.economie.cout_direct.total_direct_demo > m2.economie.cout_direct.total_direct_demo, 'coût croît avec la surface');
    t.proche(m1.geometrie.surfaces.utile_calculee_m2.valeur, 149.46, 0.01, 'utile recalculé pour 120 m² (grille 4×3)');
    t.egal(m1.geometrie.cellules_total, 12, '12 cellules pour 120 m²');
    t.egal(m2.geometrie.cellules_total, 6, '6 cellules pour 60 m²');
  });

})(typeof window !== 'undefined' ? window : globalThis);
