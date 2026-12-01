(function (global) {
  'use strict';
  var OETB = global.OETB = global.OETB || {};
  var t = OETB.Testeur;
  var aux = OETB.TestsAux;
  var D = OETB.DONNEES;

  t.cas('Règles : preset FAMILLE 95 → préférences évaluées honnêtement', function () {
    var m = aux.construireModelePreset();
    var attendus = {
      'PROG-SURF-UTILE': 'NON_SATISFAIT',
      'PROG-NIVEAUX': 'SATISFAIT',
      'PROG-CHAMBRES': 'SATISFAIT',
      'TRAME-TRAVEE': 'SATISFAIT',
      'PROG-CHAMBRE-SURFACE': 'SATISFAIT'
    };
    for (var id in attendus) {
      var e = aux.resultat(m.regles.evaluations, id);
      t.vrai(!!e, 'règle évaluée : ' + id);
      t.egal(e.resultat, attendus[id], 'résultat de ' + id);
    }
  });

  t.cas('Règles : données manquantes → INCONNU, jamais SATISFAIT (EX-02)', function () {
    var m = aux.construireModelePreset();
    var ids = ['SEC-INCENDIE-EVAC', 'REG-HABITATION-FR', 'MAINT-ACCES-TECH', 'ECO-COUT-COMPLET'];
    for (var i = 0; i < ids.length; i++) {
      var e = aux.resultat(m.regles.evaluations, ids[i]);
      t.egal(e.resultat, 'INCONNU', 'INCONNU pour ' + ids[i]);
      t.vrai(!!e.cause, 'cause tracée pour ' + ids[i]);
    }
  });

  t.cas('Règles : blocage constructif car règles dures en INCONNU (EX-11, D-013)', function () {
    var m = aux.construireModelePreset();
    t.egal(m.regles.verdict.construire_possible, false, 'construction impossible en l\'état');
    t.egal(m.regles.verdict.mode_autorise, 'EXPLORATION', 'mode EXPLORATION uniquement');
    t.egal(m.regles.verdict.blocages.length, 2, 'deux blocages durs (sécurité + réglementaire)');
  });

  t.cas('Règles : toute évaluation porte la nature SIMULATION_DEMO (D-013)', function () {
    var m = aux.construireModelePreset();
    for (var i = 0; i < m.regles.evaluations.length; i++) {
      t.egal(m.regles.evaluations[i].nature, 'SIMULATION_DEMO', 'nature de ' + m.regles.evaluations[i].regle_id);
    }
  });

  t.cas('Règles : pack de démonstration déclare sa couverture et ses lacunes (EX-10)', function () {
    var pack = D.pack_regles_demo;
    t.vrai(!!pack.couverture.couvre, 'couverture déclarée');
    t.vrai(pack.couverture.ne_couvre_pas.length >= 5, 'lacunes déclarées');
    t.egal(pack.jurisdiction, 'AUCUNE — pack de démonstration, sans valeur réglementaire', 'jurisdiction explicite');
  });

  t.cas('Règles : règles dures hors simulation ne peuvent être levées par le contexte', function () {
    var valeurs = {
      'geometrie.surfaces.utile_calculee_m2': 100.82,
      'geometrie.niveaux': 2,
      'geometrie.travee_m': 3.6,
      'espaces.nb_chambres': 3,
      'espaces.aire_cellule_min_m2': 12.96,
      'programme.chambres_souhaitees': 3
    };
    var ctx = OETB.Regles.creerContexteEvaluation();
    ctx.avis_incendie = { nature: 'SIMULATION_DEMO' };
    var ev = OETB.Regles.evaluerPack(D.pack_regles_demo, valeurs, ctx);
    var sec = aux.resultat(ev.evaluations, 'SEC-INCENDIE-EVAC');
    t.egal(sec.resultat, 'SATISFAIT', 'règle passée avec donnée présente');
    t.egal(ev.verdict.construire_possible, false, 'blocage maintenu via la règle réglementaire (pas de contournement global)');
  });

  t.cas('Règles : granularité cellulaire tracée — utile 100,82 m² dépasse de 0,82 m² l\'objectif 90–100 (résultat honnête, pas de bornes ajustées)', function () {
    var m = aux.construireModelePreset();
    var e = aux.resultat(m.regles.evaluations, 'PROG-SURF-UTILE');
    t.egal(e.resultat, 'NON_SATISFAIT', 'excès détecté, fourchette programme inchangée (90–100)');
    t.proche(e.valeur_evaluee, 100.82, 0.001, 'valeur évaluée = surface utile corrigée');
    t.vrai(e.remedies.length > 0, 'remèdes proposés');
  });

  t.cas('Règles : surface hors fourchette → NON_SATISFAIT, pas de score caché', function () {
    var m = OETB.Modele.construire({
      surface_demandee_m2: 60, niveaux: 1, travee_m: 3.0, profondeur_m: 3.0, chambres_souhaitees: 1
    }, OETB.DONNEES);
    var e = aux.resultat(m.regles.evaluations, 'PROG-SURF-UTILE');
    t.egal(e.resultat, 'NON_SATISFAIT', 'hors bornes détecté');
    t.vrai(e.remedies.length > 0, 'remèdes proposés');
  });

})(typeof window !== 'undefined' ? window : globalThis);
