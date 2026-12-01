(function (global) {
  'use strict';
  var OETB = global.OETB = global.OETB || {};

  var VERSION_MOTEUR = '0.5.8-alpha';

  function construire(entrees, donnees) {
    var d = donnees || (global.OETB && global.OETB.DONNEES) || {};
    var trame = d.trame;
    var catalogue = d.catalogue_demo;
    var pack = d.pack_regles_demo;
    var couts = d.couts_demo;
    var famille95 = d.famille95;

    var limites = (trame && trame.limites) || {};

    var geometrie = OETB.Geometrie.deriver(entrees, trame, {
      limites: limites,
      epaisseurs_demo_m: catalogue && catalogue.epaisseurs_demo_m,
      hauteur_niveau_demo_m: catalogue && catalogue.hauteur_niveau_demo_m,
      dimensions_fabriquees_demo: catalogue && catalogue.dimensions_fabriquees_demo,
      grille: (entrees && entrees.grille) || null,
      travees_mixtes: (entrees && entrees.travees_mixtes) || null,
      profondeurs_mixtes: (entrees && entrees.profondeurs_mixtes) || null,
      extension_surface_m2: (entrees && entrees.extension_surface_m2) || null,
      extension_profondeur_m: (entrees && entrees.extension_profondeur_m) || null
    });

    var programme = {
      id: (famille95 && famille95.id) || 'PROGRAMME_LIBRE',
      habitants: geometrie.entrees.habitants,
      surface_demandee_m2: geometrie.entrees.surface_demandee_m2,
      chambres_souhaitees: geometrie.entrees.chambres_souhaitees,
      niveaux: geometrie.entrees.niveaux,
      climat: (famille95 && famille95.site && famille95.site.climat) || null
    };

    OETB.Geometrie.affecterEspaces(geometrie, programme);

    var metres = OETB.Catalogue.deriverMetres(geometrie, catalogue);

    var valeurs = {
      'geometrie.surfaces.utile_calculee_m2': geometrie.surfaces.utile_calculee_m2.valeur,
      'geometrie.surfaces.emprise_m2.valeur': geometrie.surfaces.emprise_m2.valeur,
      'geometrie.niveaux': geometrie.niveaux,
      'geometrie.travee_m': geometrie.travee_m,
      'espaces.nb_chambres': geometrie.espaces.nb_chambres,
      'espaces.aire_cellule_min_m2': geometrie.espaces.aire_cellule_min_m2,
      'programme.chambres_souhaitees': programme.chambres_souhaitees
    };

    var evaluation = OETB.Regles.evaluerPack(pack, valeurs, OETB.Regles.creerContexteEvaluation());
    var economie = OETB.Economie.assembler(metres, couts);

    return {
      meta: {
        moteur_version: VERSION_MOTEUR,
        statut: 'SIMULATION_EXPLORATION',
        nature: 'SIMULATION_DEMO',
        horodatage: new Date().toISOString(),
        decisions_respectees: ['D-002', 'D-003', 'D-004', 'D-013', 'D-015'],
        base_couts: {
          mode: (couts && couts.packs_appliques && couts.packs_appliques.length > 0) ? 'PACK_IMPORT' : 'CANONIQUE_DEMO',
          packs: (couts && couts.packs_appliques) || []
        },
        base_regles: {
          mode: (pack && pack.packs_importes && pack.packs_importes.length > 0) ? 'PACK_IMPORT' : 'CANONIQUE_DEMO',
          packs: (pack && pack.packs_importes) || []
        },
        refs_convergence: ['EX-05', 'EX-06', 'EX-20', 'EX-21', 'A-13', 'N-007']
      },
      programme: programme,
      benchmark: famille95 ? {
        id: famille95.id,
        statut: famille95.statut,
        avertissements: famille95.avertissements || []
      } : null,
      trame_ref: {
        version: trame.version,
        decision: trame.decision,
        statut_decision: trame.statut_decision
      },
      geometrie: geometrie,
      metres: metres,
      regles: evaluation,
      economie: economie,
      validation_constructive: {
        disponible: false,
        motif: 'Aucune preuve recevable (essai, revue, terrain) dans le corpus. Ce fichier est un export d\'étude identifié, pas une libération de fabrication (EX-12, D-013).'
      }
    };
  }

  function validerModele(modele) {
    if (!modele || !modele.meta || !modele.geometrie) {
      throw new Error('Modèle incomplet : meta et geometrie sont requis.');
    }
    if (modele.meta.nature !== 'SIMULATION_DEMO') {
      throw new Error('Nature de modèle inattendue : ' + modele.meta.nature);
    }
    if (!modele.geometrie.version) {
      throw new Error('Géométrie sans version — traçabilité rompue (EX-13).');
    }
    if (modele.metres.geometrie_version !== modele.geometrie.version) {
      throw new Error('Métrés et géométrie référencent des versions différentes (régression A-13).');
    }
    if (modele.regles.nature !== 'SIMULATION_DEMO') {
      throw new Error('Évaluation des règles hors nature simulation (D-013).');
    }
    return true;
  }

  OETB.Modele = {
    VERSION_MOTEUR: VERSION_MOTEUR,
    construire: construire,
    validerModele: validerModele
  };
})(typeof window !== 'undefined' ? window : globalThis);
