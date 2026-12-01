(function (global) {
  'use strict';
  var OETB = global.OETB = global.OETB || {};
  var t = OETB.Testeur;
  var aux = OETB.TestsAux;

  function coeurDes(tous, cle) {
    for (var i = 0; i < tous.length; i++) {
      if (tous[i].cle === cle) { return tous[i]; }
    }
    return null;
  }

  t.cas('Lecture du verdict : 9 évaluations réparties en cœurs, chacune dans exactement un cœur', function () {
    var m = aux.construireModelePreset();
    var groupes = OETB.Regles.grouperParCoeur(m.regles.evaluations);
    t.egal(m.regles.evaluations.length, 9, '9 règles du pack DEMO');
    var total = 0;
    for (var i = 0; i < groupes.length; i++) { total += groupes[i].evaluations.length; }
    t.egal(total, 9, 'chaque évaluation classée une seule fois');
    t.egal(groupes.length, 6, 'six cœurs occupés pour le pack DEMO (non classé vide absent)');
    var cles = groupes.map(function (g) { return g.cle; });
    ['programme', 'trame', 'securite', 'reglementaire', 'maintenance', 'economie'].forEach(function (c) {
      t.vrai(cles.indexOf(c) !== -1, 'cœur présent : ' + c);
    });
  });

  t.cas('Lecture du verdict : statut d\u2019un cœur = pire statut de ses règles (NON_SATISFAIT > INCONNU > SATISFAIT)', function () {
    var m = aux.construireModelePreset();
    var groupes = OETB.Regles.grouperParCoeur(m.regles.evaluations);
    var programme = coeurDes(groupes, 'programme');
    t.egal(programme.statut_coeur, 'NON_SATISFAIT', 'programme : PROG-SURF-UTILE non satisfaite domine les SATISFAIT');
    t.egal(coeurDes(groupes, 'securite').statut_coeur, 'INCONNU', 'sécurité : avis incendie absent → INCONNU (EX-02)');
    t.egal(coeurDes(groupes, 'reglementaire').statut_coeur, 'INCONNU', 'réglementaire : aucun pack publié → INCONNU');
    t.egal(coeurDes(groupes, 'trame').statut_coeur, 'SATISFAIT', 'trame : B12 conforme à D-004');
    t.vrai(programme.synthese.indexOf('D-013') !== -1, 'synthèse du cœur porte sa nature de simulation');
  });

  t.cas('Lecture du verdict : préfixes inconnus classés « non classé », jamais perdus', function () {
    var fictives = [{ regle_id: 'XYZ-INCONNU', resultat: 'SATISFAIT' }];
    var groupes = OETB.Regles.grouperParCoeur(fictives);
    t.egal(groupes.length, 1, 'un seul groupe');
    t.egal(groupes[0].cle, 'non_classe', 'préfixe inconnu → non classé');
    t.egal(OETB.Regles.coeurDeRegle('PROG-X'), 'programme', 'préfixe PROG reconnu');
    t.egal(OETB.Regles.coeurDeRegle('SEC-X'), 'securite', 'préfixe SEC reconnu');
  });

  t.cas('Prochaine action utile : preset → blocage dur d\u2019abord, remède existant, jamais transformé en réussite', function () {
    var m = aux.construireModelePreset();
    var a = OETB.Regles.prochaineActionUtile(m.regles);
    t.egal(a.priorite, 'BLOCAGE_DUR', 'priorité = blocage dur');
    t.egal(a.regle_id, 'SEC-INCENDIE-EVAC', 'premier blocage dur du verdict');
    t.egal(a.action, "Fournir un avis d'expert incendie (EX-09)", 'remède déjà déclaré par la règle, non inventé');
    t.vrai(a.note.indexOf('EX-11') !== -1, 'note anti-contournement explicite');
  });

  t.cas('Prochaine action utile : sans blocage dur, INCONNU prioritaire sur NON_SATISFAIT', function () {
    var synthetique = {
      evaluations: [
        { regle_id: 'PROG-SURF-UTILE', resultat: 'NON_SATISFAIT', remedies: ['Ajuster la surface demandée'] },
        { regle_id: 'MAINT-ACCES-TECH', resultat: 'INCONNU', remedies: ['Tester un assemblage représentatif (EX-19)'] }
      ],
      verdict: { blocages: [] }
    };
    var a = OETB.Regles.prochaineActionUtile(synthetique);
    t.egal(a.priorite, 'DONNEE_MANQUANTE', 'INCONNU prioritaire (donnée indispensable)');
    t.egal(a.regle_id, 'MAINT-ACCES-TECH', 'règle INCONNU pointée');
    t.vrai(a.note.indexOf('EX-02') !== -1, 'inconnu ≠ réussite rappelé');
  });

  t.cas('Prochaine action utile : règle de simulation non satisfaite → remède interne tracé', function () {
    var synthetique = {
      evaluations: [
        { regle_id: 'PROG-CHAMBRES', resultat: 'SATISFAIT', remedies: [] },
        { regle_id: 'PROG-SURF-UTILE', resultat: 'NON_SATISFAIT', remedies: ['Ajuster la surface demandée', 'Changer de travée'] }
      ],
      verdict: { blocages: [] }
    };
    var a = OETB.Regles.prochaineActionUtile(synthetique);
    t.egal(a.priorite, 'REGLE_NON_SATISFAITE', 'priorité = règle non satisfaite');
    t.egal(a.action, 'Ajuster la surface demandée', 'premier remède déclaré');
    t.vrai(a.note.indexOf('D-013') !== -1, 'portée non réglementaire rappelée');
  });

  t.cas('Prochaine action utile : tout satisfait → études externes, jamais un feu vert constructif', function () {
    var synthetique = {
      evaluations: [
        { regle_id: 'PROG-NIVEAUX', resultat: 'SATISFAIT', remedies: [] },
        { regle_id: 'TRAME-TRAVEE', resultat: 'SATISFAIT', remedies: [] }
      ],
      verdict: { blocages: [] }
    };
    var a = OETB.Regles.prochaineActionUtile(synthetique);
    t.egal(a.priorite, 'ETUDE_EXTERNE', 'priorité = études externes');
    t.vrai(a.action.indexOf('études externes') !== -1, 'action orientée études externes');
    t.vrai(a.note.indexOf('D-013') !== -1, 'compatible ≠ certifié rappelé (jamais un feu vert)');
  });

  t.cas('Lecture du verdict : les fonctions de lecture ne muteent pas l\u2019évaluation', function () {
    var m = aux.construireModelePreset();
    var avant = JSON.stringify(m.regles);
    OETB.Regles.grouperParCoeur(m.regles.evaluations);
    OETB.Regles.prochaineActionUtile(m.regles);
    t.egal(JSON.stringify(m.regles), avant, 'évaluation inchangée après lecture');
  });
})(typeof window !== 'undefined' ? window : globalThis);
