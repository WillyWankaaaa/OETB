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
      pack_source: regle.pack_source || null,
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

  /* ── Vague C (v0.5.4) — lecture du verdict (héritage v0.4, D-003/D-013) ──
     Regroupement des évaluations par cœurs et « prochaine action utile »
     dérivée des remèdes existants : aucune validation n'est inventée,
     aucun score global n'est produit. */

  var COEURS = [
    { cle: 'programme', libelle_fr: 'Programme d\'usage' },
    { cle: 'trame', libelle_fr: 'Trame (D-004)' },
    { cle: 'securite', libelle_fr: 'Sécurité incendie' },
    { cle: 'reglementaire', libelle_fr: 'Réglementaire' },
    { cle: 'maintenance', libelle_fr: 'Maintenance' },
    { cle: 'economie', libelle_fr: 'Économie' },
    { cle: 'non_classe', libelle_fr: 'Non classé' }
  ];

  var PREFIXES_COEUR = {
    'PROG-': 'programme',
    'TRAME-': 'trame',
    'SEC-': 'securite',
    'REG-': 'reglementaire',
    'MAINT-': 'maintenance',
    'ECO-': 'economie'
  };

  function coeurDeRegle(regleId) {
    var id = String(regleId || '');
    for (var prefixe in PREFIXES_COEUR) {
      if (id.indexOf(prefixe) === 0) { return PREFIXES_COEUR[prefixe]; }
    }
    return 'non_classe';
  }

  function libelleCoeur(cle) {
    for (var i = 0; i < COEURS.length; i++) {
      if (COEURS[i].cle === cle) { return COEURS[i].libelle_fr; }
    }
    return cle;
  }

  function grouperParCoeur(evaluations) {
    var groupes = [];
    var index = {};
    var evals = evaluations || [];
    for (var i = 0; i < evals.length; i++) {
      var cle = coeurDeRegle(evals[i].regle_id);
      if (index[cle] === undefined) {
        index[cle] = groupes.length;
        groupes.push({ cle: cle, libelle_fr: libelleCoeur(cle), evaluations: [], statut_coeur: null, synthese: null });
      }
      groupes[index[cle]].evaluations.push(evals[i]);
    }
    for (var g = 0; g < groupes.length; g++) {
      var groupe = groupes[g];
      var statut = 'SATISFAIT';
      for (var e = 0; e < groupe.evaluations.length; e++) {
        var r = groupe.evaluations[e].resultat;
        if (r === 'NON_SATISFAIT') { statut = 'NON_SATISFAIT'; break; }
        if (r === 'INCONNU') { statut = 'INCONNU'; }
      }
      groupe.statut_coeur = statut;
      groupe.synthese = statut === 'NON_SATISFAIT'
        ? 'Règle interne non satisfaite dans ce cœur (résultat de simulation, pas une conformité — D-013).'
        : statut === 'INCONNU'
          ? 'Validation externe ou donnée indispensable manquante : statut INCONNU (EX-02 : inconnu ≠ zéro).'
          : 'Règles internes satisfaites dans ce cœur (résultat interne de simulation — D-013).';
    }
    return groupes;
  }

  function prochaineActionUtile(evaluation) {
    var evals = (evaluation && evaluation.evaluations) || [];
    var verdict = (evaluation && evaluation.verdict) || {};
    var blocages = verdict.blocages || [];

    function evaluationParId(regleId) {
      for (var i = 0; i < evals.length; i++) {
        if (evals[i].regle_id === regleId) { return evals[i]; }
      }
      return null;
    }

    if (blocages.length > 0) {
      var dur = evaluationParId(blocages[0].regle_id);
      return {
        priorite: 'BLOCAGE_DUR',
        regle_id: blocages[0].regle_id,
        action: (dur && dur.remedies && dur.remedies[0]) || 'Traiter le blocage dur par une procédure documentée (N-002).',
        note: 'Blocage dur : aucune simulation ne le transforme en réussite (EX-11, N-002) ; les études externes restent requises (D-013).'
      };
    }

    var inconnu = null;
    var nonSat = null;
    for (var i = 0; i < evals.length; i++) {
      if (evals[i].resultat === 'INCONNU' && !inconnu) { inconnu = evals[i]; }
      if (evals[i].resultat === 'NON_SATISFAIT' && !nonSat) { nonSat = evals[i]; }
    }

    if (inconnu) {
      return {
        priorite: 'DONNEE_MANQUANTE',
        regle_id: inconnu.regle_id,
        action: (inconnu.remedies && inconnu.remedies[0]) || 'Réunir la donnée indispensable manquante (EX-02).',
        note: 'Une donnée manquante reste INCONNU, jamais une réussite (EX-02).'
      };
    }

    if (nonSat) {
      return {
        priorite: 'REGLE_NON_SATISFAITE',
        regle_id: nonSat.regle_id,
        action: (nonSat.remedies && nonSat.remedies[0]) || 'Revoir la configuration pour satisfaire la règle.',
        note: 'Règle de simulation non satisfaite : remède interne, sans portée réglementaire (D-013).'
      };
    }

    return {
      priorite: 'ETUDE_EXTERNE',
      regle_id: null,
      action: 'Figer cette variante d\'étude et lancer les études externes.',
      note: 'Compatible moteur ≠ certifié : les validations constructives restent à produire hors simulation (D-013, EX-24).'
    };
  }

  OETB.Regles = {
    evaluerPack: evaluerPack,
    evaluerRegle: evaluerRegle,
    creerContexteEvaluation: creerContexteEvaluation,
    COEURS: COEURS,
    coeurDeRegle: coeurDeRegle,
    grouperParCoeur: grouperParCoeur,
    prochaineActionUtile: prochaineActionUtile
  };
})(typeof window !== 'undefined' ? window : globalThis);
