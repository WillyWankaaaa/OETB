/* ==========================================================================
   OETB v0.5.3 — Couts vivants (vague B de coagulation)
   --------------------------------------------------------------------------
   Import de packs de couts JSON autour de la base canonique DEMO.
   - Schema natif : oetb-pack-couts-v0.5 (prix unitaires appliques au catalogue).
   - Schemas heritage (v0.3 habitat vivant, v0.4 habitat clair) : reconnus,
     archives tels quels, JAMAIS appliques (pas de correspondance honnete
     aux composants du catalogue — D-013, D-015).
   - Cles dangereuses (__proto__, constructor, prototype) : rejet total (S-09).
   - Entrees invalides : mise en quarantaine (le reste du pack reste applique).
   - La base canonique OETB.DONNEES.couts_demo n'est JAMAIS mutee :
     appliquer() travaille sur une copie profonde.
   - Persistance locale (localStorage) degradee en memoire si indisponible
     (Node, navigation privee) — reste deterministe et hors ligne (D-002).
   ========================================================================== */

(function (global) {
  'use strict';

  var OETB = global.OETB = global.OETB || {};

  var SCHEMA_NATIF = 'oetb-pack-couts-v0.5';
  var SCHEMAS_HERITAGE = ['habitat-vivant-cost-pack-v0.3', 'habitat-clair-cost-pack-v0.4'];

  var CLES_DANGEREUSES = ['__proto__', 'constructor', 'prototype'];
  var UNITES_ACCEPTES = ['EUR/u', 'EUR/m2', 'EUR/lot'];

  var CLE_STOCKAGE_BASE = 'oetb-couts-vivants-base-v05';
  var CLE_STOCKAGE_HISTORIQUE = 'oetb-couts-vivants-historique-v05';

  var etat = {
    base_effective: null,
    packs_appliques: [],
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

  function composeExistant(catalogue, composantId) {
    if (!catalogue || !catalogue.composants) { return false; }
    for (var i = 0; i < catalogue.composants.length; i++) {
      var c = catalogue.composants[i];
      if ((c.component_id || c.composant_id || c.id) === composantId) { return true; }
    }
    return false;
  }

  function uniteDepuisCle(cle) {
    var correspondances = {
      material_eur_m2: 'EUR/m2',
      factory_eur_m2: 'EUR/m2',
      labor_h_m2: 'h/m2',
      labor_factor: 'facteur',
      maintenance_eur_m2_y: 'EUR/m2/an',
      eco_index: 'indice_non_scientifique'
    };
    return correspondances[cle] || 'INCONNUE';
  }

  /* Parcours recursif d'une base heritage : chaque feuille numerique ou
     textuelle est archivee avec son chemin complet, sans interpretation. */
  function collecterHeritage(noeud, chemin, sorties) {
    if (noeud === null || typeof noeud !== 'object') {
      if (typeof noeud === 'number' || typeof noeud === 'string' || typeof noeud === 'boolean') {
        var cle = chemin ? chemin.split('.').pop() : 'racine';
        var entree = { chemin: chemin || 'racine', cle: cle, valeur: noeud, unite: uniteDepuisCle(cle), statut: 'ARCHIVE_HERITAGE' };
        if (cle === 'eco_index') {
          entree.note = 'Indice non scientifique : non pris en compte (J-001, D-015).';
        }
        sorties.push(entree);
      }
      return;
    }
    var cles = Object.keys(noeud);
    for (var i = 0; i < cles.length; i++) {
      var cheminFils = chemin ? chemin + '.' + cles[i] : cles[i];
      collecterHeritage(noeud[cles[i]], cheminFils, sorties);
    }
  }

  /* Analyse un pack : renvoie { ok, mode, erreurs, quarantaine, appliques, heritage, nom }.
     Ne mute jamais le pack ni le catalogue. */
  function traiterPack(pack, catalogue) {
    var resultat = { ok: false, mode: null, erreurs: [], quarantaine: [], appliques: [], heritage: [], nom: null };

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

    var schema = pack.schema;
    if (typeof schema !== 'string' || schema.length === 0) {
      resultat.erreurs.push('Champ schema manquant : aucun import possible (EX-14).');
      return resultat;
    }

    if (SCHEMAS_HERITAGE.indexOf(schema) !== -1) {
      resultat.mode = 'HERITAGE';
      resultat.nom = (typeof pack.nom === 'string' && pack.nom.length > 0) ? pack.nom : schema;
      if (pack.database === null || typeof pack.database !== 'object' || Array.isArray(pack.database)) {
        resultat.erreurs.push('Pack d\'héritage sans base de données.');
        return resultat;
      }
      collecterHeritage(pack.database, 'database', resultat.heritage);
      if (resultat.heritage.length === 0) {
        resultat.erreurs.push('Aucune valeur d\'héritage trouvée.');
        return resultat;
      }
      resultat.ok = true;
      return resultat;
    }

    if (schema !== SCHEMA_NATIF) {
      resultat.erreurs.push('Schéma inconnu : ' + schema + ' (attendu : ' + SCHEMA_NATIF + ' ou ' + SCHEMAS_HERITAGE.join(' / ') + ').');
      return resultat;
    }

    resultat.mode = 'NATIVE';
    if (typeof pack.nom !== 'string' || pack.nom.length === 0) {
      resultat.erreurs.push('Champ nom requis pour un pack natif (traçabilité).');
      return resultat;
    }
    resultat.nom = pack.nom;

    if (!Array.isArray(pack.prix_unitaires) || pack.prix_unitaires.length === 0) {
      resultat.erreurs.push('prix_unitaires doit être un tableau non vide.');
      return resultat;
    }

    var dejaVus = {};
    for (var i = 0; i < pack.prix_unitaires.length; i++) {
      var entree = pack.prix_unitaires[i];
      if (entree === null || typeof entree !== 'object' || Array.isArray(entree)) {
        resultat.quarantaine.push({ index: i, composant_id: null, motif: 'Entrée non objet.' });
        continue;
      }
      var composantId = entree.composant_id;
      if (typeof composantId !== 'string' || !composeExistant(catalogue, composantId)) {
        resultat.quarantaine.push({ index: i, composant_id: composantId || null, motif: 'composant_id inconnu du catalogue.' });
        continue;
      }
      if (dejaVus[composantId]) {
        resultat.quarantaine.push({ index: i, composant_id: composantId, motif: 'Doublon dans le pack : seule la première entrée compte.' });
        continue;
      }
      var valeur = entree.valeur;
      if (typeof valeur !== 'number' || !isFinite(valeur) || valeur <= 0) {
        resultat.quarantaine.push({ index: i, composant_id: composantId, motif: 'valeur doit être un nombre strictement positif.' });
        continue;
      }
      var unite = entree.unite;
      if (UNITES_ACCEPTES.indexOf(unite) === -1) {
        resultat.quarantaine.push({ index: i, composant_id: composantId, motif: 'unité non acceptée (' + unite + ') : attendu EUR/u, EUR/m2, EUR/lot.' });
        continue;
      }
      dejaVus[composantId] = true;
      resultat.appliques.push({
        composant_id: composantId,
        valeur: valeur,
        unite: unite,
        source: 'PACK_IMPORT:' + pack.nom,
        note: (typeof entree.note === 'string' && entree.note.length > 0) ? entree.note : null
      });
    }

    if (resultat.appliques.length === 0) {
      resultat.erreurs.push('Aucun prix applicable dans ce pack (toutes les entrées sont en quarantaine).');
      return resultat;
    }

    resultat.ok = true;
    return resultat;
  }

  /* Applique un resultat positif de traiterPack sur une COPIE de la base
     canonique. Les prix remplaces sont traces (source, date, note). */
  function appliquer(resultat, coutsCanoniques) {
    var base = copieProfonde(coutsCanoniques);
    base.packs_appliques = (base.packs_appliques || []).slice();
    if (!Array.isArray(base.prix_unitaires_demo)) { base.prix_unitaires_demo = []; }

    var horodatage = maintenant();
    for (var i = 0; i < resultat.appliques.length; i++) {
      var applique = resultat.appliques[i];
      var remplace = false;
      for (var j = 0; j < base.prix_unitaires_demo.length; j++) {
        if (base.prix_unitaires_demo[j].composant_id === applique.composant_id) {
          base.prix_unitaires_demo[j] = {
            composant_id: applique.composant_id,
            valeur: applique.valeur,
            unite: applique.unite,
            source: 'PACK_IMPORT:' + resultat.nom,
            date_application: horodatage,
            note: applique.note
          };
          remplace = true;
          break;
        }
      }
      if (!remplace) {
        base.prix_unitaires_demo.push({
          composant_id: applique.composant_id,
          valeur: applique.valeur,
          unite: applique.unite,
          source: 'PACK_IMPORT:' + resultat.nom,
          date_application: horodatage,
          note: applique.note
        });
      }
    }

    base.packs_appliques.push({
      nom: resultat.nom,
      schema: resultat.mode === 'HERITAGE' ? 'heritage' : SCHEMA_NATIF,
      horodatage: horodatage,
      nb_prix_appliques: resultat.appliques.length,
      nb_quarantaine: resultat.quarantaine.length
    });

    return base;
  }

  function journaliser(type, details) {
    etat.historique.unshift({ date: maintenant(), type: type, details: details });
  }

  function persister() {
    if (typeof localStorage === 'undefined') { return; }
    try {
      localStorage.setItem(CLE_STOCKAGE_BASE, JSON.stringify({ base_effective: etat.base_effective, packs_appliques: etat.packs_appliques }));
      localStorage.setItem(CLE_STOCKAGE_HISTORIQUE, JSON.stringify(etat.historique));
    } catch (e) {
      journaliser('erreur_persistance', 'Écriture locale impossible : ' + (e && e.message ? e.message : String(e)));
    }
  }

  function importerEtAppliquer(pack, catalogue, coutsCanoniques) {
    var resultat = traiterPack(pack, catalogue);

    if (!resultat.ok) {
      journaliser('import_refuse', { schema: pack && pack.schema ? pack.schema : null, erreurs: resultat.erreurs });
      persister();
      return resultat;
    }

    if (resultat.mode === 'HERITAGE') {
      journaliser('heritage_archive', {
        schema: pack.schema,
        nom: resultat.nom,
        nb_valeurs: resultat.heritage.length,
        note: 'Valeurs d\'archive archivées, non appliquées (pas de correspondance honnête au catalogue).'
      });
      persister();
      return resultat;
    }

    etat.base_effective = appliquer(resultat, coutsCanoniques);
    etat.packs_appliques = etat.base_effective.packs_appliques;
    journaliser('pack_applique', { nom: resultat.nom, nb_prix_appliques: resultat.appliques.length, nb_quarantaine: resultat.quarantaine.length });
    persister();
    return resultat;
  }

  function reinitialiser() {
    etat.base_effective = null;
    etat.packs_appliques = [];
    journaliser('reinitialisation', 'Retour à la base canonique DEMO.');
    persister();
  }

  function coutsEffectifs(coutsCanoniques) {
    return etat.base_effective || coutsCanoniques;
  }

  function etatBase() {
    return {
      mode: etat.base_effective ? 'PACK_IMPORT' : 'CANONIQUE_DEMO',
      packs_appliques: etat.packs_appliques.slice(),
      historique: etat.historique.slice()
    };
  }

  OETB.CoutsVivants = {
    SCHEMA_NATIF: SCHEMA_NATIF,
    SCHEMAS_HERITAGE: SCHEMAS_HERITAGE,
    traiterPack: traiterPack,
    appliquer: appliquer,
    importerEtAppliquer: importerEtAppliquer,
    reinitialiser: reinitialiser,
    coutsEffectifs: coutsEffectifs,
    etatBase: etatBase
  };
})(typeof window !== 'undefined' ? window : globalThis);
