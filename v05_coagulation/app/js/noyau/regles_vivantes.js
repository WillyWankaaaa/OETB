/* ==========================================================================
   OETB v0.5.6 — Packs de règles vivants (import contrôlé, EX-14)
   --------------------------------------------------------------------------
   Import local de packs de règles JSON autour du pack canonique DEMO,
   sur le modèle des coûts vivants (v0.5.3) :
   - Schéma natif : oetb-pack-regles-v0.5 (nom + regles[]).
   - Garde-fou central (EX-11, N-002, EX-10) : une règle HARD_SAFETY ou
     HARD_REGULATORY n'est JAMAIS importable. Sécurité et réglementaire ne
     peuvent être traitées que par des procédures documentées et publiées ;
     un import ne peut donc ni créer ni résoudre un blocage dur.
   - Règles invalides → quarantaine motivée ; règles valides appliquées.
   - Clés dangereuses (__proto__, constructor, prototype) → rejet total (S-09).
   - Une règle importée remplace la règle canonique de même id (traçée par
     pack_source) ; les nouveaux ids sont ajoutés.
   - Le pack canonique OETB.DONNEES.pack_regles_demo n'est JAMAIS mute :
     appliquer() travaille sur une copie profonde.
   - Historique journalisé + persistance localStorage dégradée en mémoire
     si indisponible (Node, D-002).
   ========================================================================== */

(function (global) {
  'use strict';

  var OETB = global.OETB = global.OETB || {};

  var SCHEMA_NATIF = 'oetb-pack-regles-v0.5';
  var CLES_DANGEREUSES = ['__proto__', 'constructor', 'prototype'];
  var TYPES_LOGIQUE = ['donnees_presentes', 'entre_bornes', 'max', 'min', 'min_ref', 'inclut'];
  var SEVERITES_NON_IMPORTABLES = ['HARD_SAFETY', 'HARD_REGULATORY'];

  var CLE_STOCKAGE_PACK = 'oetb-regles-vivantes-pack-v05';
  var CLE_STOCKAGE_HISTORIQUE = 'oetb-regles-vivantes-historique-v05';

  var etat = {
    pack_effectif: null,
    packs_importes: [],
    historique: []
  };

  function maintenant() {
    return new Date().toISOString();
  }

  function copieProfonde(valeur) {
    return JSON.parse(JSON.stringify(valeur));
  }

  function contientCleDangereuse(noeud, chemin, collecteur) {
    if (noeud === null || typeof noeud !== 'object') { return; }
    var cles = Object.keys(noeud);
    for (var i = 0; i < cles.length; i++) {
      var cle = cles[i];
      var cheminFils = chemin ? chemin + '.' + cle : cle;
      if (CLES_DANGEREUSES.indexOf(cle) !== -1) {
        collecteur.push(cheminFils);
      }
      contientCleDangereuse(noeud[cle], cheminFils, collecteur);
    }
  }

  function estChaineNonVide(v) {
    return typeof v === 'string' && v.length > 0;
  }

  function estNombreFinia(v) {
    return typeof v === 'number' && isFinite(v);
  }

  function logiqueValide(logique) {
    if (logique === null || typeof logique !== 'object' || Array.isArray(logique)) { return 'logique manquante ou non objet.'; }
    if (TYPES_LOGIQUE.indexOf(logique.type) === -1) {
      return 'type de logique non reconnu (' + logique.type + ') : attendu ' + TYPES_LOGIQUE.join(', ') + '.';
    }
    if (logique.type === 'donnees_presentes') {
      if (!Array.isArray(logique.champs) || logique.champs.length === 0 || !logique.champs.every(estChaineNonVide)) {
        return 'logique.donnees_presentes : champs doit être un tableau non vide de chaînes.';
      }
      return null;
    }
    if (logique.type === 'entre_bornes') {
      if (!estNombreFinia(logique.min) || !estNombreFinia(logique.max)) {
        return 'logique.entre_bornes : min et max doivent être des nombres finis.';
      }
      if (logique.min > logique.max) {
        return 'logique.entre_bornes : min doit être ≤ max.';
      }
      return null;
    }
    if (logique.type === 'max' || logique.type === 'min') {
      if (!estNombreFinia(logique[logique.type])) {
        return 'logique.' + logique.type + ' : borne doit être un nombre fini.';
      }
      return null;
    }
    if (logique.type === 'min_ref') {
      if (!estChaineNonVide(logique.ref)) {
        return 'logique.min_ref : ref (entrée de référence) est requise.';
      }
      return null;
    }
    if (logique.type === 'inclut') {
      if (!Array.isArray(logique.valeurs) || logique.valeurs.length === 0 || !logique.valeurs.every(estNombreFinia)) {
        return 'logique.inclut : valeurs doit être un tableau non vide de nombres finis.';
      }
      return null;
    }
    return 'type de logique non reconnu.';
  }

  /* Valide une règle candidate. Renvoie null si valide, sinon le motif. */
  function motiferRegle(regle) {
    if (regle === null || typeof regle !== 'object' || Array.isArray(regle)) {
      return 'Règle non objet.';
    }
    if (!estChaineNonVide(regle.id)) {
      return 'id requis (chaîne non vide).';
    }
    if (SEVERITES_NON_IMPORTABLES.indexOf(regle.severity) !== -1) {
      return 'Règle dur (' + regle.severity + ') non importable : seule une procédure documentée et publiée (EX-10) peut traiter sécurité/réglementaire (EX-11, N-002).';
    }
    if (!OETB.Statuts.severiteValide(regle.severity)) {
      return 'sévérité inconnue (' + regle.severity + ').';
    }
    if (OETB.Statuts.STATUT_REGLE.indexOf(regle.status) === -1) {
      return 'statut de règle inconnu (' + regle.status + ') : attendu ' + OETB.Statuts.STATUT_REGLE.join(', ') + '.';
    }
    if ((!regle.logique || regle.logique.type !== 'donnees_presentes') && !estChaineNonVide(regle.entree)) {
      return 'entree (chemin de valeur) requise pour ce type de logique.';
    }
    var motifLogique = logiqueValide(regle.logique);
    if (motifLogique) { return motifLogique; }
    if (regle.message !== undefined && regle.message !== null && !estChaineNonVide(regle.message)) {
      return 'message doit être une chaîne non vide.';
    }
    if (!Array.isArray(regle.remedies) || !regle.remedies.every(estChaineNonVide)) {
      return 'remedies doit être un tableau de chaînes non vides.';
    }
    if (!Array.isArray(regle.source_refs) || regle.source_refs.length === 0 || !regle.source_refs.every(estChaineNonVide)) {
      return 'source_refs doit être un tableau non vide : toute affirmation porte sa source.';
    }
    return null;
  }

  /* Analyse un pack de règles. Renvoie { ok, erreurs, quarantaine, appliquees, nom }. */
  function traiterPack(pack) {
    var resultat = { ok: false, erreurs: [], quarantaine: [], appliquees: [], nom: null };

    if (pack === null || typeof pack !== 'object' || Array.isArray(pack)) {
      resultat.erreurs.push('Le pack doit être un objet JSON.');
      return resultat;
    }

    var clesDangereuses = [];
    contientCleDangereuse(pack, '', clesDangereuses);
    if (clesDangereuses.length > 0) {
      resultat.erreurs.push('Clés dangereuses détectées et rejetées (S-09) : ' + clesDangereuses.join(', '));
      return resultat;
    }

    if (pack.schema !== SCHEMA_NATIF) {
      resultat.erreurs.push('Schéma inconnu ou absent : ' + (pack.schema || '(aucun)') + ' (attendu : ' + SCHEMA_NATIF + ') (EX-14).');
      return resultat;
    }

    if (!estChaineNonVide(pack.nom)) {
      resultat.erreurs.push('Champ nom requis pour un pack de règles (traçabilité).');
      return resultat;
    }
    resultat.nom = pack.nom;

    if (!Array.isArray(pack.regles) || pack.regles.length === 0) {
      resultat.erreurs.push('regles doit être un tableau non vide.');
      return resultat;
    }

    var dejaVus = {};
    for (var i = 0; i < pack.regles.length; i++) {
      var regle = pack.regles[i];
      var motif = motiferRegle(regle);
      if (motif) {
        resultat.quarantaine.push({ index: i, regle_id: (regle && regle.id) || null, motif: motif });
        continue;
      }
      if (dejaVus[regle.id]) {
        resultat.quarantaine.push({ index: i, regle_id: regle.id, motif: 'Doublon dans le pack : seule la première entrée compte.' });
        continue;
      }
      dejaVus[regle.id] = true;
      resultat.appliquees.push(copieProfonde(regle));
    }

    if (resultat.appliquees.length === 0) {
      resultat.erreurs.push('Aucune règle applicable dans ce pack (toutes les règles sont en quarantaine).');
      return resultat;
    }

    resultat.ok = true;
    return resultat;
  }

  /* Applique un résultat positif sur une COPIE du pack canonique. */
  function appliquer(resultat, packCanonique) {
    var pack = copieProfonde(packCanonique);
    pack.packs_importes = (pack.packs_importes || []).slice();

    var horodatage = maintenant();
    for (var i = 0; i < resultat.appliquees.length; i++) {
      var regle = resultat.appliquees[i];
      regle.pack_source = 'PACK_IMPORT:' + resultat.nom;
      regle.date_application = horodatage;
      var remplacee = false;
      for (var j = 0; j < pack.regles.length; j++) {
        if (pack.regles[j].id === regle.id) {
          pack.regles[j] = regle;
          remplacee = true;
          break;
        }
      }
      if (!remplacee) {
        pack.regles.push(regle);
      }
    }

    pack.packs_importes.push({
      nom: resultat.nom,
      schema: SCHEMA_NATIF,
      horodatage: horodatage,
      nb_regles_appliquees: resultat.appliquees.length,
      nb_quarantaine: resultat.quarantaine.length
    });

    return pack;
  }

  function journaliser(type, details) {
    etat.historique.unshift({ date: maintenant(), type: type, details: details });
  }

  function persister() {
    if (typeof localStorage === 'undefined') { return; }
    try {
      localStorage.setItem(CLE_STOCKAGE_PACK, JSON.stringify({ pack_effectif: etat.pack_effectif, packs_importes: etat.packs_importes }));
      localStorage.setItem(CLE_STOCKAGE_HISTORIQUE, JSON.stringify(etat.historique));
    } catch (e) {
      journaliser('erreur_persistance', 'Écriture locale impossible : ' + (e && e.message ? e.message : String(e)));
    }
  }

  function importerEtAppliquer(pack, packCanonique) {
    var resultat = traiterPack(pack);
    if (!resultat.ok) {
      journaliser('import_refuse', { schema: pack && pack.schema ? pack.schema : null, erreurs: resultat.erreurs });
      persister();
      return resultat;
    }
    etat.pack_effectif = appliquer(resultat, packCanonique);
    etat.packs_importes = etat.pack_effectif.packs_importes;
    journaliser('pack_applique', { nom: resultat.nom, nb_regles_appliquees: resultat.appliquees.length, nb_quarantaine: resultat.quarantaine.length });
    persister();
    return resultat;
  }

  function reinitialiser() {
    etat.pack_effectif = null;
    etat.packs_importes = [];
    journaliser('reinitialisation', 'Retour au pack canonique DEMO.');
    persister();
  }

  function packEffectif(packCanonique) {
    return etat.pack_effectif || packCanonique;
  }

  function etatBase() {
    return {
      mode: etat.pack_effectif ? 'PACK_IMPORT' : 'CANONIQUE_DEMO',
      packs_importes: etat.packs_importes.slice(),
      historique: etat.historique.slice()
    };
  }

  OETB.ReglesVivantes = {
    SCHEMA_NATIF: SCHEMA_NATIF,
    traiterPack: traiterPack,
    appliquer: appliquer,
    importerEtAppliquer: importerEtAppliquer,
    reinitialiser: reinitialiser,
    packEffectif: packEffectif,
    etatBase: etatBase
  };
})(typeof window !== 'undefined' ? window : globalThis);
