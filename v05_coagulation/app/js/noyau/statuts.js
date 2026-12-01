(function (global) {
  'use strict';
  var OETB = global.OETB = global.OETB || {};

  var EVALUATION = ['SATISFAIT', 'NON_SATISFAIT', 'INCONNU', 'NON_APPLICABLE'];
  var SEVERITE = ['HARD_SAFETY', 'HARD_REGULATORY', 'PLATFORM_DOMAIN', 'ROBUSTNESS', 'OPTIMIZATION', 'PREFERENCE', 'SYMBOLIC'];
  var MATURITE = ['EXPERIMENTAL', 'PROTOTYPE', 'PLATFORM_VALIDATED', 'SERIES', 'RETIRED'];
  var NATURE_RESULTAT = ['SIMULATION_DEMO', 'VALIDATION_CONSTRUCTIVE'];
  var TYPES_PREUVE = ['observation', 'calcul', 'simulation', 'essai', 'revue', 'terrain'];
  var STATUT_REGLE = ['DRAFT', 'REVIEWED', 'VALIDATED', 'RETIRED'];

  function evaluationValide(v) { return EVALUATION.indexOf(v) !== -1; }
  function severiteValide(s) { return SEVERITE.indexOf(s) !== -1; }
  function maturiteValide(m) { return MATURITE.indexOf(m) !== -1; }

  function inconnu(motif) {
    return { valeur: null, statut: 'INCONNU', motif: motif || null };
  }

  function estConstructifBloquant(evaluations) {
    var bloquant = false;
    for (var i = 0; i < (evaluations || []).length; i++) {
      var e = evaluations[i];
      if ((e.severite === 'HARD_SAFETY' || e.severite === 'HARD_REGULATORY') &&
          (e.resultat === 'NON_SATISFAIT' || e.resultat === 'INCONNU')) {
        bloquant = true;
      }
    }
    return bloquant;
  }

  OETB.Statuts = {
    EVALUATION: EVALUATION,
    SEVERITE: SEVERITE,
    MATURITE: MATURITE,
    NATURE_RESULTAT: NATURE_RESULTAT,
    TYPES_PREUVE: TYPES_PREUVE,
    STATUT_REGLE: STATUT_REGLE,
    evaluationValide: evaluationValide,
    severiteValide: severiteValide,
    maturiteValide: maturiteValide,
    inconnu: inconnu,
    estConstructifBloquant: estConstructifBloquant
  };
})(typeof window !== 'undefined' ? window : globalThis);
