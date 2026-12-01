(function (global) {
  'use strict';
  var OETB = global.OETB = global.OETB || {};

  function arrondi2(x) { return Math.round(x * 100) / 100; }
  function arrondi3(x) { return Math.round(x * 1000) / 1000; }

  function composantParId(catalogue, componentId) {
    var liste = (catalogue && catalogue.composants) || [];
    for (var i = 0; i < liste.length; i++) {
      if (liste[i].component_id === componentId) { return liste[i]; }
    }
    return null;
  }

  function deriverMetres(geometrie, catalogue) {
    if (!geometrie || !geometrie.espaces) {
      throw new Error('Géométrie non affectée : appeler Geometrie.affecterEspaces avant les métrés.');
    }
    var cols = geometrie.cols;
    var rows = geometrie.rows;
    var niveaux = geometrie.niveaux;
    var parois = geometrie.surfaces.parois_m2;
    var fab = geometrie.surfaces.fabriquee;
    var dimFab = geometrie.dimensions_fabriquees_demo;

    var provenance = 'derive_geometrie:' + geometrie.version;
    var aireFenetre = dimFab.fenetre_l_m * dimFab.fenetre_h_m;
    var surfaceFenetres = arrondi2(parois.ouvertures - dimFab.porte_l_m * dimFab.porte_h_m);
    var nbFenetres = Math.round(surfaceFenetres / aireFenetre);

    var listeEspaces = (geometrie.espaces && geometrie.espaces.espaces) || [];
    var nbEspacesNonEntree = 0;
    var nbSejours = 0;
    for (var e = 0; e < listeEspaces.length; e++) {
      if (listeEspaces[e].type !== 'entree_circulation') { nbEspacesNonEntree++; }
      if (listeEspaces[e].type === 'sejour_cuisine') { nbSejours++; }
    }
    var nbPortesInterieures = Math.max(0, nbEspacesNonEntree - nbSejours);

    var joursMontage = Math.ceil(
      fab.panneaux_murs_m2 / 40 +
      (parois.planchers + parois.toiture) / 60 +
      niveaux * 1.5
    );

    var def = [
      {
        composant_id: 'COMP-STRUCT-POTEAU-DEMO',
        quantite: (cols + 1) * (rows + 1) * niveaux,
        unite: 'u',
        detail: 'Un poteau par intersection de la grille, chaque niveau'
      },
      {
        composant_id: 'COMP-STRUCT-POUTRE-DEMO',
        quantite: (cols * (rows + 1) + rows * (cols + 1)) * niveaux,
        unite: 'u',
        detail: 'Poutres de la grille, chaque niveau'
      },
      {
        composant_id: 'COMP-PLANCHER-PANNEAU-DEMO',
        quantite: parois.planchers,
        unite: 'm2',
        detail: 'Surface de plancher intérieure, tous niveaux'
      },
      {
        composant_id: 'COMP-ENV-PANNEAU-MUR-DEMO',
        quantite: fab.nb_panneaux_murs,
        unite: 'u',
        surface_m2: fab.panneaux_murs_m2,
        detail: 'Panneaux entiers couvrant ' + parois.murs_nets + ' m² de murs nets (' + fab.chute_panneaux_murs_m2 + ' m² de chute)'
      },
      {
        composant_id: 'COMP-CLOISON-DEMO',
        quantite: parois.cloisons,
        unite: 'm2',
        detail: 'Surface de parois de cloisons intérieures (une face, intersections déduites)'
      },
      {
        composant_id: 'COMP-TOITURE-PANNEAU-DEMO',
        quantite: parois.toiture,
        unite: 'm2',
        detail: 'Surface de toiture (dernier niveau)'
      },
      {
        composant_id: 'COMP-MENU-FENETRE-120-DEMO',
        quantite: nbFenetres,
        unite: 'u',
        detail: 'Une fenêtre par module de façade (rythme F, démonstration)'
      },
      {
        composant_id: 'COMP-MENU-PORTE-090-DEMO',
        quantite: 1,
        unite: 'u',
        detail: 'Porte d\'entrée'
      },
      {
        composant_id: 'COMP-NOYAU-TECH-DEMO',
        quantite: 1,
        unite: 'u',
        detail: 'Noyau technique concentré (D-005, hypothèse)'
      },
      {
        composant_id: 'COMP-MENU-PORTE-INT-DEMO',
        quantite: nbPortesInterieures,
        unite: 'u',
        detail: 'Une porte par espace fermé ; séjour-cuisine supposé ouvert sur la circulation (heuristique DEMO, héritage v0.1 DOO-I)'
      },
      {
        composant_id: 'COMP-ELEC-LOT-DEMO',
        quantite: 1,
        unite: 'lot',
        detail: 'Lot électricité forfaitaire, concentré au noyau (héritage v0.1 ELE-T, hypothèse DEMO)'
      },
      {
        composant_id: 'COMP-VEN-LOT-DEMO',
        quantite: 1,
        unite: 'lot',
        detail: 'Lot ventilation forfaitaire (héritage v0.1 VEN-M, hypothèse DEMO)'
      },
      {
        composant_id: 'COMP-PLU-LOT-DEMO',
        quantite: 1,
        unite: 'lot',
        detail: 'Lot plomberie forfaitaire, concentré au noyau (héritage v0.1 PLU-M, hypothèse DEMO)'
      }
    ];

    var instances = def.map(function (d) {
      var comp = composantParId(catalogue, d.composant_id);
      if (!comp) {
        throw new Error('Composant introuvable dans le catalogue : ' + d.composant_id);
      }
      return {
        famille_id: comp.famille_id,
        component_id: comp.component_id,
        libelle_fr: comp.libelle_fr,
        maturite: comp.maturite,
        version: comp.version,
        quantite: arrondi2(d.quantite),
        unite: d.unite,
        surface_m2: d.surface_m2 || null,
        detail: d.detail,
        provenance: provenance
      };
    });

    return {
      statut: 'DEMO',
      geometrie_version: geometrie.version,
      instances: instances,
      indicateurs: {
        duree_montage: {
          statut: 'DEMO',
          jours_estimes: joursMontage,
          formule: 'plafond(panneaux_murs_m2 / 40 + (planchers + toiture) / 60 + niveaux × 1,5) — base 2D (D-005), héritage v0.1',
          coefficients: { m2_paroi_par_jour: 40, m2_plancher_toiture_par_jour: 60, jours_par_niveau: 1.5 },
          statut_coefficients: 'A_VERIFIER',
          provenance: provenance + ' + coefficients DEMO A_VERIFIER — simulation d\'ordonnancement grossière, pas un planning'
        }
      },
      note: 'Quantités dérivées de la seule géométrie canonique — pas de nombre saisi à la main (EX-05, réponse à A-13).'
    };
  }

  OETB.Catalogue = {
    deriverMetres: deriverMetres,
    composantParId: composantParId,
    arrondi2: arrondi2,
    arrondi3: arrondi3
  };
})(typeof window !== 'undefined' ? window : globalThis);
