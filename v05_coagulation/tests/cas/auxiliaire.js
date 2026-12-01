(function (global) {
  'use strict';
  var OETB = global.OETB = global.OETB || {};

  function entreesPreset() {
    return {
      habitants: 4,
      surface_demandee_m2: 95,
      chambres_souhaitees: 3,
      niveaux: 2,
      travee_m: 3.6,
      profondeur_m: 3.6
    };
  }

  function construireModelePreset() {
    return OETB.Modele.construire(entreesPreset(), OETB.DONNEES);
  }

  function resultat(evaluations, regleId) {
    for (var i = 0; i < evaluations.length; i++) {
      if (evaluations[i].regle_id === regleId) {
        return evaluations[i];
      }
    }
    return null;
  }

  OETB.TestsAux = {
    entreesPreset: entreesPreset,
    construireModelePreset: construireModelePreset,
    resultat: resultat
  };
})(typeof window !== 'undefined' ? window : globalThis);
