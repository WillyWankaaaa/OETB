/* ==========================================================================
   OETB v0.5.5 — Familles de plans (vague D de coagulation, géométrie v2)
   --------------------------------------------------------------------------
   Génère au moins cinq familles de plans distinctes pour un même programme
   (FAMILLE 95), en variant uniquement des paramètres déjà cadrés par la
   trame D-004 : travée (B10/B12/B14), nombre de niveaux, répartition de la
   grille (cols × rows). Chaque variante passe par le modèle commun complet
   (géométrie → métrés → règles → économie) : aucune valeur spéciale, aucune
   dérogation. La comparaison est un tableau multi-axes SANS score global
   (D-003) ; les verdicts restent EXPLORATION (D-013).
   ========================================================================== */

(function (global) {
  'use strict';

  var OETB = global.OETB = global.OETB || {};

  function definitionsDemo() {
    return [
      {
        id: 'PLAN-COMPACTE',
        libelle_fr: 'Compacte (référence)',
        description: 'Grille carrée 2×2, deux niveaux — preset FAMILLE 95.',
        entrees: {}
      },
      {
        id: 'PLAN-LINEAIRE',
        libelle_fr: 'Linéaire',
        description: 'Grille 1×4, deux niveaux — volume étroit et long.',
        entrees: { grille: { cols: 1, rows: 4 } }
      },
      {
        id: 'PLAN-PLAINPIED',
        libelle_fr: 'Plain-pied',
        description: 'Grille 2×4, un seul niveau — emprise maximale, pas de plancher intermédiaire.',
        entrees: { niveaux: 1, grille: { cols: 2, rows: 4 } }
      },
      {
        id: 'PLAN-TRAVEE-B10',
        libelle_fr: 'Petite travée B10',
        description: 'Travée 3,00 m, grille 3×2, deux niveaux — cellules de 9 m².',
        entrees: { travee_m: 3.0 }
      },
      {
        id: 'PLAN-TRAVEE-B14',
        libelle_fr: 'Grande travée B14',
        description: 'Travée 4,20 m, grille 2×2 (3 cellules/niveau nécessaires), deux niveaux — grandes portées, cellules de 17,64 m².',
        entrees: { travee_m: 4.2 }
      },
      {
        id: 'PLAN-TRAVEES-MIXTES',
        libelle_fr: 'Travées mixtes B10+B12',
        description: 'Grille 2×2, deux niveaux, travées 3,00 m et 3,60 m sur la longueur — deux portées différentes dans une même trame (V05-014).',
        entrees: { travees_mixtes: [3.0, 3.6], grille: { cols: 2, rows: 2 } }
      },
      {
        id: 'PLAN-EXTENSION',
        libelle_fr: 'Avec extension',
        description: 'Compacte 2×2 + annexe basse de 12 m² (profondeur 3,0 m) — priorité « extension » de FAMILLE 95, explorée honnêtement (DEMO, étude dédiée requise).',
        entrees: { extension_surface_m2: 12, extension_profondeur_m: 3.0 }
      }
    ];
  }

  /* Construit toutes les variantes du programme de la famille donnée.
     Une variante qui échoue (entrée refusée par le noyau) est signalée
     honnêtement comme erreur, jamais silencieusement écartée. */
  function generer(donnees) {
    var d = donnees || (global.OETB && global.OETB.DONNEES) || {};
    var famille = d.famille95;
    var programme = famille && famille.programme;
    var trame = famille && famille.trame;

    return definitionsDemo().map(function (def) {
      var entrees = {
        habitants: programme && programme.habitants,
        surface_demandee_m2: programme && programme.surface_demandee_m2,
        chambres_souhaitees: programme && programme.chambres_souhaitees,
        niveaux: (def.entrees && def.entrees.niveaux) || (programme && programme.niveaux) || 1,
        travee_m: (def.entrees && def.entrees.travee_m) || (trame && trame.travee_m),
        profondeur_m: trame && trame.profondeur_m,
        grille: (def.entrees && def.entrees.grille) || null,
        travees_mixtes: (def.entrees && def.entrees.travees_mixtes) || null,
        profondeurs_mixtes: (def.entrees && def.entrees.profondeurs_mixtes) || null,
        extension_surface_m2: (def.entrees && def.entrees.extension_surface_m2) || null,
        extension_profondeur_m: (def.entrees && def.entrees.extension_profondeur_m) || null
      };

      try {
        var modele = OETB.Modele.construire(entrees, d);
        OETB.Modele.validerModele(modele);
        var g = modele.geometrie;
        return {
          id: def.id,
          libelle_fr: def.libelle_fr,
          description: def.description,
          ok: true,
          modele: modele,
          resume: {
            geometrie_version: g.version,
            travee_m: g.travee_m,
            niveaux: g.niveaux,
            grille: g.cols + '×' + g.rows,
            brute_m2: g.surfaces.brute_cellules_m2.valeur,
            utile_m2: g.surfaces.utile_calculee_m2.valeur,
            emprise_m2: g.surfaces.emprise_m2.valeur,
            nb_chambres: g.espaces ? g.espaces.nb_chambres : null,
            nb_chambres_manquantes: g.espaces ? g.espaces.nb_chambres_manquantes : null,
            duree_montage_jours: (modele.metres.indicateurs && modele.metres.indicateurs.duree_montage)
              ? modele.metres.indicateurs.duree_montage.jours_estimes : null,
            cout_direct_demo: modele.economie.cout_direct.total_direct_demo,
            surf_utile_statut: (modele.regles.evaluations.filter(function (ev) { return ev.regle_id === 'PROG-SURF-UTILE'; })[0] || {}).resultat || null,
            mode_autorise: modele.regles.verdict.mode_autorise,
            construire_possible: modele.regles.verdict.construire_possible,
            nb_blocages: modele.regles.verdict.blocages.length
          }
        };
      } catch (e) {
        return {
          id: def.id,
          libelle_fr: def.libelle_fr,
          description: def.description,
          ok: false,
          erreur: (e && e.message) || String(e),
          modele: null,
          resume: null
        };
      }
    });
  }

  OETB.Variantes = {
    definitionsDemo: definitionsDemo,
    generer: generer
  };
})(typeof window !== 'undefined' ? window : globalThis);
