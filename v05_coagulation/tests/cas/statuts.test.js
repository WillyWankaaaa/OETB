(function (global) {
  'use strict';
  var OETB = global.OETB = global.OETB || {};
  var t = OETB.Testeur;

  t.cas('Statuts : vocabulaire d\'évaluation EX-02 complet', function () {
    t.egal(OETB.Statuts.EVALUATION.join(','), 'SATISFAIT,NON_SATISFAIT,INCONNU,NON_APPLICABLE', 'quatre résultats');
  });

  t.cas('Statuts : sévérités du moteur de règles v0.2 conservées', function () {
    t.egal(OETB.Statuts.SEVERITE.length, 7, 'sept sévérités');
    t.egal(OETB.Statuts.SEVERITE[0], 'HARD_SAFETY', 'HARD_SAFETY premier');
  });

  t.cas('Statuts : maturités du passeport composant conservées', function () {
    t.egal(OETB.Statuts.MATURITE.join(','), 'EXPERIMENTAL,PROTOTYPE,PLATFORM_VALIDATED,SERIES,RETIRED', 'cinq maturités');
  });

  t.cas('Statuts : types de preuve v0.3 (N-003)', function () {
    t.egal(OETB.Statuts.TYPES_PREUVE.join(','), 'observation,calcul,simulation,essai,revue,terrain', 'six types de preuve');
  });

  t.cas('Statuts : blocage constructif uniquement pour les règles dures', function () {
    t.egal(OETB.Statuts.estConstructifBloquant([
      { severite: 'PREFERENCE', resultat: 'NON_SATISFAIT' },
      { severite: 'ROBUSTNESS', resultat: 'INCONNU' }
    ]), false, 'préférence/robustesse non bloquantes');
    t.egal(OETB.Statuts.estConstructifBloquant([
      { severite: 'HARD_SAFETY', resultat: 'INCONNU' }
    ]), true, 'sécurité inconnue = bloquant');
    t.egal(OETB.Statuts.estConstructifBloquant([
      { severite: 'HARD_REGULATORY', resultat: 'NON_SATISFAIT' }
    ]), true, 'réglementaire non satisfait = bloquant');
    t.egal(OETB.Statuts.estConstructifBloquant([
      { severite: 'HARD_SAFETY', resultat: 'SATISFAIT' }
    ]), false, 'sécurité satisfaite = non bloquant');
  });

  t.cas('Statuts : helper inconnu produit valeur null + motif', function () {
    var x = OETB.Statuts.inconnu('raison de test');
    t.egal(x.valeur, null, 'valeur null');
    t.egal(x.statut, 'INCONNU', 'statut INCONNU');
    t.egal(x.motif, 'raison de test', 'motif conservé');
  });

})(typeof window !== 'undefined' ? window : globalThis);
