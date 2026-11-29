/* GÉNÉRÉ AUTOMATIQUEMENT par outils/sync_donnees.mjs — ne pas éditer à la main.
   Source canonique : les fichiers JSON de app/data/. Test de synchronisation : tests/cas/donnees.test.js */
(function (global) {
  'use strict';
  var OETB = global.OETB = global.OETB || {};
  OETB.DONNEES = OETB.DONNEES || {};

  OETB.DONNEES.trame = {
  "version": "0.2.1",
  "decision": "D-004",
  "statut_decision": "PROVISOIRE",
  "libelle": "Trame dimensionnelle — coordination M/P/F et travées B10/B12/B14",
  "pas": {
    "M": 0.1,
    "P": 0.3,
    "F": 0.6
  },
  "travees_m": {
    "B10": 3,
    "B12": 3.6,
    "B14": 4.2
  },
  "travee_dominante": "B12",
  "roles_spatiaux": {
    "B10": "compression",
    "B12": "quotidien",
    "B14": "respiration"
  },
  "limites": {
    "profondeur_min_m": 2.4,
    "profondeur_max_m": 6,
    "niveaux_min": 1,
    "niveaux_max": 2,
    "surface_demandee_min_m2": 30,
    "surface_demandee_max_m2": 400
  },
  "hypothese_production": "Panneaux 2D majoritaires + 3D localisé (D-007 PROVISOIRE)",
  "a_valider": [
    "Pertinence de 3,00 / 3,60 / 4,20 selon structure, marché, transport, matériaux et usages",
    "Compatibilité avec dimensions réelles d'éléments disponibles",
    "Économie des portées",
    "Impact des tolérances"
  ],
  "sources": [
    "02_TRAME/TRAME_v0.2.1.md",
    "MASTER_SPEC_ON_EST_TOUT_BIEN_v0.3.md §6",
    "16_DECISIONS/decision_register.csv (D-004)"
  ]
};

  OETB.DONNEES.famille95 = {
  "id": "FAMILLE_95",
  "statut": "BENCHMARK_CONCEPTUEL",
  "libelle": "FAMILLE 95 — benchmark conceptuel",
  "definition": "4 habitants, 90–100 m², 3 chambres, au plus deux niveaux, faible coût, climat continental, extension, maintenabilité. Objectif d'au moins cinq familles distinctes si admissibles.",
  "programme": {
    "habitants": 4,
    "surface_demandee_m2": 95,
    "chambres_souhaitees": 3,
    "niveaux": 2,
    "niveaux_max": 2,
    "priorites": [
      "faible_cout",
      "extension",
      "maintenabilite"
    ]
  },
  "site": {
    "climat": "CONTINENTAL",
    "precision": "Climat, surface et extension restent à préciser (R-01, MASTER §13)"
  },
  "trame": {
    "travee_m": 3.6,
    "profondeur_m": 3.6
  },
  "avertissements": [
    "Benchmark conceptuel, pas une commande ni une preuve de demande (MASTER §2).",
    "Aucune configuration dérivée n'est déclarée constructible (D-013).",
    "Surface, climat et extension restent à préciser (MASTER §13)."
  ],
  "sources": [
    "MASTER_SPEC_ON_EST_TOUT_BIEN_v0.3.md §13",
    "04_GENERATEUR_SPATIAL/GENERATEUR_v0.2.3.md — benchmark initial"
  ]
};

  OETB.DONNEES.catalogue_demo = {
  "version": "0.5.1-demo",
  "statut": "DEMO",
  "libelle": "Catalogue de démonstration — familles et composants fictifs, hors qualification",
  "avertissement": "Aucun composant ici n'est qualifié. Les maturités ci-dessous décrivent une intention de cycle de catalogue, pas un état validé (MASTER §4, EX-03).",
  "hypothese_structure": "Poteaux-poutres + planchers préfabriqués + enveloppe 2D (D-005 PROVISOIRE)",
  "epaisseurs_demo_m": {
    "facade": 0.3,
    "cloison": 0.1,
    "plancher": 0.3,
    "toiture": 0.3,
    "statut": "A_VERIFIER",
    "note": "Épaisseurs de démonstration dérivées de la trame M=0,10 ; aucune preuve constructive (EX-06 : cote nominale ≠ cote fabriquée ≠ tolérance)."
  },
  "hauteur_niveau_demo_m": 2.7,
  "dimensions_fabriquees_demo": {
    "panneau_mur_l_m": 1.2,
    "panneau_mur_h_m": 2.4,
    "fenetre_l_m": 1.2,
    "fenetre_h_m": 1.2,
    "porte_l_m": 0.9,
    "porte_h_m": 2.1,
    "statut": "A_VERIFIER",
    "fenetre_appui_demo_m": 1
  },
  "familles": [
    {
      "famille_id": "STRUCT",
      "libelle_fr": "Structure primaire",
      "organe": "squelette"
    },
    {
      "famille_id": "PLANCHER",
      "libelle_fr": "Planchers préfabriqués",
      "organe": "squelette"
    },
    {
      "famille_id": "ENVELOPPE",
      "libelle_fr": "Enveloppe 2D",
      "organe": "peau"
    },
    {
      "famille_id": "TOITURE",
      "libelle_fr": "Toiture",
      "organe": "peau"
    },
    {
      "famille_id": "CLOISON",
      "libelle_fr": "Cloisons non porteuses",
      "organe": "morphologie"
    },
    {
      "famille_id": "MENUISERIE",
      "libelle_fr": "Ouvertures",
      "organe": "peau"
    },
    {
      "famille_id": "NOYAU_TECHNIQUE",
      "libelle_fr": "Noyau technique concentré",
      "organe": "circulation_des_fluides"
    },
    {
      "famille_id": "RESEAUX",
      "libelle_fr": "Lots techniques (réseaux)",
      "organe": "circulation_des_fluides"
    }
  ],
  "composants": [
    {
      "component_id": "COMP-STRUCT-POTEAU-DEMO",
      "famille_id": "STRUCT",
      "version": "0.1-demo",
      "maturite": "EXPERIMENTAL",
      "libelle_fr": "Poteau bois (démonstration)",
      "interfaces": [
        "STRUCT/POTEAU-POUTRE (candidat, non dimensionné)"
      ]
    },
    {
      "component_id": "COMP-STRUCT-POUTRE-DEMO",
      "famille_id": "STRUCT",
      "version": "0.1-demo",
      "maturite": "EXPERIMENTAL",
      "libelle_fr": "Poutre bois (démonstration)",
      "interfaces": [
        "STRUCT/POTEAU-POUTRE (candidat, non dimensionné)"
      ]
    },
    {
      "component_id": "COMP-PLANCHER-PANNEAU-DEMO",
      "famille_id": "PLANCHER",
      "version": "0.1-demo",
      "maturite": "EXPERIMENTAL",
      "libelle_fr": "Panneau de plancher préfabriqué (démonstration)",
      "interfaces": [
        "STRUCT/POUTRE-PLANCHER (candidat, non dimensionné)"
      ]
    },
    {
      "component_id": "COMP-ENV-PANNEAU-MUR-DEMO",
      "famille_id": "ENVELOPPE",
      "version": "0.1-demo",
      "maturite": "EXPERIMENTAL",
      "libelle_fr": "Panneau de façade 2D (démonstration)",
      "interfaces": [
        "ENV/FACADE-PLANCHER (candidat, non dimensionné)"
      ]
    },
    {
      "component_id": "COMP-CLOISON-DEMO",
      "famille_id": "CLOISON",
      "version": "0.1-demo",
      "maturite": "EXPERIMENTAL",
      "libelle_fr": "Cloison non porteuse (démonstration)",
      "interfaces": [
        "CLOISON/PLANCHER (candidat, non dimensionné)"
      ]
    },
    {
      "component_id": "COMP-TOITURE-PANNEAU-DEMO",
      "famille_id": "TOITURE",
      "version": "0.1-demo",
      "maturite": "EXPERIMENTAL",
      "libelle_fr": "Panneau de toiture (démonstration)",
      "interfaces": [
        "TOIT/FACADE (candidat, non dimensionné)"
      ]
    },
    {
      "component_id": "COMP-MENU-FENETRE-120-DEMO",
      "famille_id": "MENUISERIE",
      "version": "0.1-demo",
      "maturite": "PROTOTYPE",
      "libelle_fr": "Fenêtre 1,20 × 1,20 m (démonstration)",
      "interfaces": [
        "MENU/PAROI (candidat, non dimensionné)"
      ]
    },
    {
      "component_id": "COMP-MENU-PORTE-090-DEMO",
      "famille_id": "MENUISERIE",
      "version": "0.1-demo",
      "maturite": "PROTOTYPE",
      "libelle_fr": "Porte d'entrée 0,90 × 2,10 m (démonstration)",
      "interfaces": [
        "MENU/PAROI (candidat, non dimensionné)"
      ]
    },
    {
      "component_id": "COMP-NOYAU-TECH-DEMO",
      "famille_id": "NOYAU_TECHNIQUE",
      "version": "0.1-demo",
      "maturite": "EXPERIMENTAL",
      "libelle_fr": "Noyau technique (démonstration)",
      "interfaces": [
        "RESEAUX/NOYAU (candidat, non dimensionné)"
      ]
    },
    {
      "component_id": "COMP-MENU-PORTE-INT-DEMO",
      "famille_id": "MENUISERIE",
      "version": "0.5.1-demo",
      "maturite": "EXPERIMENTAL",
      "libelle_fr": "Bloc-porte intérieur 0,90 × 2,10 m (démonstration)",
      "statut": "A_VERIFIER",
      "interfaces": [
        "MENUISERIE/PORTE-INT-CLOISON (candidat, non dimensionné)"
      ]
    },
    {
      "component_id": "COMP-ELEC-LOT-DEMO",
      "famille_id": "RESEAUX",
      "version": "0.5.1-demo",
      "maturite": "EXPERIMENTAL",
      "libelle_fr": "Lot électricité — tableau + distribution (démonstration)",
      "statut": "A_VERIFIER",
      "interfaces": [
        "RESEAUX/ELEC-NOYAU (candidat, non dimensionné)"
      ]
    },
    {
      "component_id": "COMP-VEN-LOT-DEMO",
      "famille_id": "RESEAUX",
      "version": "0.5.1-demo",
      "maturite": "EXPERIMENTAL",
      "libelle_fr": "Lot ventilation (démonstration)",
      "statut": "A_VERIFIER",
      "interfaces": [
        "RESEAUX/VEN-NOYAU (candidat, non dimensionné)"
      ]
    },
    {
      "component_id": "COMP-PLU-LOT-DEMO",
      "famille_id": "RESEAUX",
      "version": "0.5.1-demo",
      "maturite": "EXPERIMENTAL",
      "libelle_fr": "Lot plomberie — distribution concentrée (démonstration)",
      "statut": "A_VERIFIER",
      "interfaces": [
        "RESEAUX/PLU-NOYAU (candidat, non dimensionné)"
      ]
    }
  ],
  "sources": [
    "08_COMPOSANTS/COMPONENT_MODEL.md",
    "08_COMPOSANTS/component_schema.json",
    "03_ANATOMIE_TECHNIQUE/ANATOMIE_v0.2.2.md"
  ]
};

  OETB.DONNEES.pack_regles_demo = {
  "pack_id": "OETB_DEMO_COEUR_05",
  "version": "0.5.0-demo",
  "jurisdiction": "AUCUNE — pack de démonstration, sans valeur réglementaire",
  "statut_nature": "SIMULATION_DEMO",
  "avertissement": "Pack de démonstration évalué en mode EXPLORATION. Aucun pack réglementaire réel n'existe dans le corpus (EX-10). Un résultat SATISFAIT ici est un résultat interne de simulation, pas une conformité (D-013).",
  "couverture": {
    "couvre": [
      "programme FAMILLE 95 (préférences)",
      "cohérence trame/géométrie",
      "démonstration des inconnus"
    ],
    "ne_couvre_pas": [
      "incendie",
      "thermique/RE2020",
      "acoustique",
      "structure",
      "fondations",
      "accessibilité",
      "assainissement",
      "électricité",
      "toute exigence réglementaire réelle"
    ]
  },
  "regles": [
    {
      "id": "PROG-SURF-UTILE",
      "severity": "PREFERENCE",
      "status": "DRAFT",
      "entree": "geometrie.surfaces.utile_calculee_m2",
      "logique": {
        "type": "entre_bornes",
        "min": 90,
        "max": 100
      },
      "message": "Surface utile calculée dans la fourchette du programme FAMILLE 95 (90–100 m²).",
      "remedies": [
        "Ajuster la surface demandée",
        "Changer de travée ou de nombre de niveaux"
      ],
      "source_refs": [
        "MASTER_SPEC_ON_EST_TOUT_BIEN_v0.3.md §13"
      ]
    },
    {
      "id": "PROG-NIVEAUX",
      "severity": "PREFERENCE",
      "status": "DRAFT",
      "entree": "geometrie.niveaux",
      "logique": {
        "type": "max",
        "max": 2
      },
      "message": "Nombre de niveaux compatible avec le programme FAMILLE 95 (au plus deux).",
      "remedies": [
        "Revenir à un ou deux niveaux"
      ],
      "source_refs": [
        "MASTER_SPEC_ON_EST_TOUT_BIEN_v0.3.md §13"
      ]
    },
    {
      "id": "PROG-CHAMBRES",
      "severity": "PREFERENCE",
      "status": "DRAFT",
      "entree": "espaces.nb_chambres",
      "logique": {
        "type": "min_ref",
        "ref": "programme.chambres_souhaitees"
      },
      "message": "Nombre de chambres issues de l'affectation des cellules.",
      "remedies": [
        "Augmenter la surface demandée",
        "Réduire la surface du séjour",
        "Passer à deux niveaux"
      ],
      "source_refs": [
        "MASTER_SPEC_ON_EST_TOUT_BIEN_v0.3.md §13"
      ]
    },
    {
      "id": "TRAME-TRAVEE",
      "severity": "PLATFORM_DOMAIN",
      "status": "DRAFT",
      "entree": "geometrie.travee_m",
      "logique": {
        "type": "inclut",
        "valeurs": [
          3,
          3.6,
          4.2
        ]
      },
      "message": "Travée conforme à la trame provisoire D-004 (B10/B12/B14).",
      "remedies": [
        "Choisir une travée de la trame : 3,00 / 3,60 / 4,20 m"
      ],
      "source_refs": [
        "02_TRAME/TRAME_v0.2.1.md",
        "D-004"
      ]
    },
    {
      "id": "PROG-CHAMBRE-SURFACE",
      "severity": "PREFERENCE",
      "status": "DRAFT",
      "entree": "espaces.aire_cellule_min_m2",
      "logique": {
        "type": "min",
        "min": 9
      },
      "message": "Chaque chambre dispose d'au moins une cellule de 9 m² ou plus (heuristique de démonstration).",
      "remedies": [
        "Augmenter travée ou profondeur",
        "Allouer deux cellules par chambre"
      ],
      "source_refs": [
        "A-11 : heuristique déclarée, non une exigence mesurée"
      ]
    },
    {
      "id": "SEC-INCENDIE-EVAC",
      "severity": "HARD_SAFETY",
      "status": "DRAFT",
      "entree": "contexte.avis_incendie",
      "logique": {
        "type": "donnees_presentes",
        "champs": [
          "avis_incendie"
        ]
      },
      "message": "Aucune donnée incendie/évacuation disponible : le volet sécurité ne peut être évalué que comme INCONNU. Toute allégeance constructive est interdite en l'état.",
      "remedies": [
        "Fournir un avis d'expert incendie (EX-09)",
        "Rester en mode EXPLORATION"
      ],
      "source_refs": [
        "MASTER_SPEC_ON_EST_TOUT_BIEN_v0.3.md §9-10",
        "EX-02",
        "A-05"
      ]
    },
    {
      "id": "REG-HABITATION-FR",
      "severity": "HARD_REGULATORY",
      "status": "DRAFT",
      "entree": "contexte.pack_reglementaire_applique",
      "logique": {
        "type": "donnees_presentes",
        "champs": [
          "pack_reglementaire_applique"
        ]
      },
      "message": "Aucun pack réglementaire publié, versionné et disponible dans le corpus (EX-10). L'applicabilité attend territoire, typologie et date (MASTER §10).",
      "remedies": [
        "Formaliser un pack réglementaire (EX-10) avant tout usage engageant",
        "Rester en mode EXPLORATION"
      ],
      "source_refs": [
        "MASTER_SPEC_ON_EST_TOUT_BIEN_v0.3.md §10",
        "D-012",
        "D-013"
      ]
    },
    {
      "id": "MAINT-ACCES-TECH",
      "severity": "ROBUSTNESS",
      "status": "DRAFT",
      "entree": "contexte.interventions_mesurees",
      "logique": {
        "type": "donnees_presentes",
        "champs": [
          "interventions_mesurees"
        ]
      },
      "message": "Aucune intervention de maintenance mesurée (trajet d'accès, dépose, temps actif). Une intention de maintenabilité ne prouve pas la maintenance (A-11).",
      "remedies": [
        "Tester un assemblage représentatif (EX-19)",
        "Documenter les trajets d'accès/dépose"
      ],
      "source_refs": [
        "MASTER_SPEC_ON_EST_TOUT_BIEN_v0.3.md §15",
        "A-11",
        "EX-19"
      ]
    },
    {
      "id": "ECO-COUT-COMPLET",
      "severity": "OPTIMIZATION",
      "status": "DRAFT",
      "entree": "contexte.cout_complet",
      "logique": {
        "type": "donnees_presentes",
        "champs": [
          "cout_complet"
        ]
      },
      "message": "Le coût complet n'est pas calculable : méthode d'allocation non validée (EX-20, R-09/10).",
      "remedies": [
        "Revue financière des allocations (N-005)",
        "Confronter au marché (R-09)"
      ],
      "source_refs": [
        "MASTER_SPEC_ON_EST_TOUT_BIEN_v0.3.md §16",
        "EX-20",
        "EX-21"
      ]
    }
  ],
  "sources": [
    "07_REGLES/RULE_ENGINE_SPEC.md",
    "07_REGLES/rule_pack_schema.json",
    "MASTER_SPEC_ON_EST_TOUT_BIEN_v0.3.md §4, §10"
  ]
};

  OETB.DONNEES.couts_demo = {
  "version": "0.5.1-demo",
  "statut": "DEMO",
  "devise": "EUR",
  "taxe": "HT",
  "avertissement": "Prix unitaires FICTIFS : issus des archives de prototypes (ARCHIVE_PROTO_DEMO) ou hypothèses v0.5.1 (HYPOTHESE_DEMO_V051). Aucun montant de marché, aucune cible, aucun coût de maison validé (J-003, MASTER §16). Inconnu ≠ zéro (EX-21).",
  "prix_unitaires_demo": [
    {
      "composant_id": "COMP-STRUCT-POTEAU-DEMO",
      "valeur": 90,
      "unite": "EUR/u",
      "source": "ARCHIVE_PROTO_DEMO"
    },
    {
      "composant_id": "COMP-STRUCT-POUTRE-DEMO",
      "valeur": 120,
      "unite": "EUR/u",
      "source": "ARCHIVE_PROTO_DEMO"
    },
    {
      "composant_id": "COMP-PLANCHER-PANNEAU-DEMO",
      "valeur": 40,
      "unite": "EUR/m2",
      "source": "ARCHIVE_PROTO_DEMO"
    },
    {
      "composant_id": "COMP-ENV-PANNEAU-MUR-DEMO",
      "valeur": 25,
      "unite": "EUR/m2",
      "source": "ARCHIVE_PROTO_DEMO"
    },
    {
      "composant_id": "COMP-CLOISON-DEMO",
      "valeur": 20,
      "unite": "EUR/m2",
      "source": "ARCHIVE_PROTO_DEMO"
    },
    {
      "composant_id": "COMP-TOITURE-PANNEAU-DEMO",
      "valeur": 50,
      "unite": "EUR/m2",
      "source": "ARCHIVE_PROTO_DEMO"
    },
    {
      "composant_id": "COMP-MENU-FENETRE-120-DEMO",
      "valeur": 400,
      "unite": "EUR/u",
      "source": "ARCHIVE_PROTO_DEMO"
    },
    {
      "composant_id": "COMP-MENU-PORTE-090-DEMO",
      "valeur": 600,
      "unite": "EUR/u",
      "source": "ARCHIVE_PROTO_DEMO"
    },
    {
      "composant_id": "COMP-NOYAU-TECH-DEMO",
      "valeur": 3500,
      "unite": "EUR/u",
      "source": "ARCHIVE_PROTO_DEMO"
    },
    {
      "composant_id": "COMP-MENU-PORTE-INT-DEMO",
      "valeur": 350,
      "unite": "EUR/u",
      "source": "HYPOTHESE_DEMO_V051"
    },
    {
      "composant_id": "COMP-ELEC-LOT-DEMO",
      "valeur": 2500,
      "unite": "EUR/lot",
      "source": "HYPOTHESE_DEMO_V051"
    },
    {
      "composant_id": "COMP-VEN-LOT-DEMO",
      "valeur": 3000,
      "unite": "EUR/lot",
      "source": "HYPOTHESE_DEMO_V051"
    },
    {
      "composant_id": "COMP-PLU-LOT-DEMO",
      "valeur": 2200,
      "unite": "EUR/lot",
      "source": "HYPOTHESE_DEMO_V051"
    }
  ],
  "allocation_cout_complet": {
    "statut": "INCONNU",
    "motif": "Méthode d'allocation non validée (EX-20, R-09/10). Postes exclusifs non arbitrés ; risque de double compte (A-06).",
    "postes": [
      "overhead",
      "qualite",
      "garanties_sav",
      "assurances",
      "rd_minimale",
      "renouvellement_outil",
      "bfr_reserve",
      "reserve_risque"
    ]
  },
  "cinq_objets_ex20": {
    "cout_direct": "DEMO",
    "cout_complet": "INCONNU",
    "prix_plancher_soutenable": "INCONNU",
    "marge": "INCONNU",
    "surplus_affectable": "INCONNU"
  },
  "sources": [
    "10_ECONOMIE/ECONOMIE.md",
    "10_ECONOMIE/economics_schema.json",
    "MASTER_SPEC_ON_EST_TOUT_BIEN_v0.3.md §16"
  ]
};

})(typeof window !== 'undefined' ? window : globalThis);
