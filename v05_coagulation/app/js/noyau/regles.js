(function (global) {
  'use strict';
  var OETB = global.OETB = global.OETB || {};

  function arrondi3(x) { return Math.round(x * 1000) / 1000; }

  function creerContexteEvaluation() {
    return {
      avis_incendie: null,
      pack_reglementaire_applique: null,
      interventions_mesurees: null,
      cout_complet: null
    };
  }

  function evaluerRegle(regle, contexte, valeurs) {
    var logique = regle.logique || {};
    var type = logique.type;
    var resultat;
    var valeurReelle = null;
    var cause = null;

    if (type === 'donnees_presentes') {
      var champs = logique.champs || [];
      var absents = [];
      for (var i = 0; i < champs.length; i++) {
        if (contexte[champs[i]] === null || contexte[champs[i]] === undefined) {
          absents.push(champs[i]);
        }
      }
      if (absents.length > 0) {
        resultat = 'INCONNU';
        cause = 'Donnée indispensable absente : ' + absents.join(', ') + ' (EX-02 : inconnu ≠ zéro, absence ≠ réussite).';
      } else {
        resultat = 'SATISFAIT';
      }
    } else {
      valeurReelle = (valeurs || {})[regle.entree];
      if (valeurReelle === null || valeurReelle === undefined || !isFinite(Number(valeurReelle))) {
        resultat = 'INCONNU';
        cause = 'Valeur d\'entrée indisponible : ' + regle.entree + ' (EX-02).';
      } else {
        valeurReelle = Number(valeurReelle);
        if (type === 'entre_bornes') {
          resultat = (valeurReelle >= logique.min && valeurReelle <= logique.max) ? 'SATISFAIT' : 'NON_SATISFAIT';
        } else if (type === 'max') {
          resultat = (valeurReelle <= logique.max) ? 'SATISFAIT' : 'NON_SATISFAIT';
        } else if (type === 'min') {
          resultat = (valeurReelle >= logique.min) ? 'SATISFAIT' : 'NON_SATISFAIT';
        } else if (type === 'min_ref') {
          var ref = (valeurs || {})[logique.ref];
          if (ref === null || ref === undefined || !isFinite(Number(ref))) {
            resultat = 'INCONNU';
            cause = 'Référence indisponible : ' + logique.ref + ' (EX-02).';
          } else {
            resultat = (valeurReelle >= Number(ref)) ? 'SATISFAIT' : 'NON_SATISFAIT';
          }
        } else if (type === 'inclut') {
          var ok = false;
          var valeursAttendues = logique.valeurs || [];
          for (var j = 0; j < valeursAttendues.length; j++) {
            if (Math.abs(valeurReelle - valeursAttendues[j]) < 1e-9) { ok = true; }
          }
          resultat = ok ? 'SATISFAIT' : 'NON_SATISFAIT';
        } else {
          resultat = 'INCONNU';
          cause = 'Type de logique non défini : ' + type + ' (EX-02 : une absence de règle exploitable n\'est pas une réussite).';
        }
      }
    }

    return {
      regle_id: regle.id,
      severite: regle.severity,
      statut_regle: regle.status,
      resultat: resultat,
      valeur_evaluee: (valeurReelle === null ? null : arrondi3(valeurReelle)),
      cause: cause,
      message: regle.message || null,
      remedies: regle.remedies || [],
      nature: 'SIMULATION_DEMO',
      source_refs: regle.source_refs || []
    };
  }

  function evaluerPack(pack, valeurs, contexte) {
    var ctx = contexte || creerContexteEvaluation();
    var evaluations = [];
    var regles = (pack && pack.regles) || [];

    for (var i = 0; i < regles.length; i++) {
      var e = evaluerRegle(regles[i], ctx, valeurs || {});
      if (!OETB.Statuts.evaluationValide(e.resultat)) {
        throw new Error('Résultat d\'évaluation invalide pour ' + e.regle_id + ' : ' + e.resultat);
      }
      if (!OETB.Statuts.severiteValide(e.severite)) {
        throw new Error('Sévérité invalide pour ' + e.regle_id + ' : ' + e.severite);
      }
      evaluations.push(e);
    }

    var blocages = evaluations.filter(function (e) {
      return (e.severite === 'HARD_SAFETY' || e.severite === 'HARD_REGULATORY') &&
        (e.resultat === 'NON_SATISFAIT' || e.resultat === 'INCONNU');
    });

    return {
      pack_id: pack.pack_id,
      version: pack.version,
      jurisdiction: pack.jurisdiction,
      nature: 'SIMULATION_DEMO',
      evaluations: evaluations,
      verdict: {
        mode_autorise: 'EXPLORATION',
        construire_possible: blocages.length === 0,
        blocages: blocages.map(function (b) {
          return { regle_id: b.regle_id, severite: b.severite, resultat: b.resultat, cause: b.cause };
        }),
        note_ex11: 'Aucun assistant (LLM ou humain) ne transforme un blocage dur en réussite : seule une procédure documentée (correction de règle, non-applicabilité démontrée, procédure externe) peut le traiter, en conservant le résultat original (N-002, EX-11).',
        note_d013: 'Compatible moteur ≠ certifié/conforme : un résultat SATISFAIT est un résultat interne de simulation (D-013).',
        note_d003: 'Aucun score global de sécurité n\'est produit (D-003).'
      }
    };
  }

  OETB.Regles = {
    evaluerPack: evaluerPack,
    evaluerRegle: evaluerRegle,
    creerContexteEvaluation: creerContexteEvaluation
  };
})(typeof window !== 'undefined' ? window : globalThis);
