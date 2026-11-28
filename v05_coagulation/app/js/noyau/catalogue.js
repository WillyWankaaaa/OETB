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
