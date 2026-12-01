(function (global) {
  'use strict';
  var OETB = global.OETB = global.OETB || {};

  var EPS = 1e-9;

  function proche(a, b, tol) {
    return Math.abs(a - b) <= (tol || EPS);
  }

  function estMultiple(x, pas) {
    var reste = Math.abs(x / pas - Math.round(x / pas));
    return reste < 1e-6;
  }

  function arrondi3(x) {
    return Math.round(x * 1000) / 1000;
  }

  function validerTrame(trame) {
    var defauts = { M: 0.1, P: 0.3, F: 0.6 };
    var travees = { B10: 3.0, B12: 3.6, B14: 4.2 };
    if (!trame) { trame = {}; }
    return {
      version: trame.version || '0.2.1',
      decision: trame.decision || 'D-004',
      statut_decision: trame.statut_decision || 'PROVISOIRE',
      pas: trame.pas || defauts,
      travees_m: trame.travees_m || travees,
      travee_dominante: trame.travee_dominante || 'B12',
      sources: trame.sources || ['02_TRAME/TRAME_v0.2.1.md']
    };
  }

  function traveesDisponibles(trame) {
    var t = validerTrame(trame);
    return Object.keys(t.travees_m).map(function (k) { return t.travees_m[k]; });
  }

  function validerEtCadrerEntrees(entrees, trameBrute, limites) {
    var t = validerTrame(trameBrute);
    var lim = limites || {};
    var e = entrees || {};

    var surface = Number(e.surface_demandee_m2);
    if (!isFinite(surface) || surface <= 0) {
      throw new Error('Surface demandée invalide : attendu un nombre positif, reçu ' + e.surface_demandee_m2);
    }
    surface = Math.min(Math.max(surface, lim.surface_demandee_min_m2 || 30), lim.surface_demandee_max_m2 || 400);

    var niveaux = Number(e.niveaux);
    if (!isFinite(niveaux) || niveaux < 1) {
      throw new Error('Nombre de niveaux invalide : attendu un entier ≥ 1, reçu ' + e.niveaux);
    }
    niveaux = Math.min(Math.round(niveaux), lim.niveaux_max || 2);

    var travee = Number(e.travee_m);
    var disponibles = traveesDisponibles(t);
    var trouvee = disponibles.filter(function (v) { return proche(v, travee); });
    if (trouvee.length === 0) {
      throw new Error('Travée ' + travee + ' m hors trame D-004 (disponibles : ' + disponibles.join(' / ') + ' m)');
    }
    travee = trouvee[0];

    var profondeur = Number(e.profondeur_m) || 3.6;
    if (!isFinite(profondeur) || profondeur <= 0) {
      throw new Error('Profondeur de cellule invalide : ' + e.profondeur_m);
    }
    profondeur = Math.min(Math.max(profondeur, lim.profondeur_min_m || 2.4), lim.profondeur_max_m || 6.0);
    if (!estMultiple(profondeur, 0.3)) {
      profondeur = Math.round(profondeur / 0.3) * 0.3;
    }

    var chambres = Number(e.chambres_souhaitees);
    if (!isFinite(chambres) || chambres < 0) { chambres = 0; }

    return {
      surface_demandee_m2: surface,
      niveaux: niveaux,
      travee_m: travee,
      profondeur_m: arrondi3(profondeur),
      chambres_souhaitees: Math.round(chambres),
      habitants: e.habitants || null
    };
  }

  function grillePour(nCellules) {
    var cols = Math.ceil(Math.sqrt(nCellules));
    var rows = Math.ceil(nCellules / cols);
    return { cols: cols, rows: rows };
  }

  function repeter(valeur, fois) {
    var liste = [];
    for (var i = 0; i < fois; i++) { liste.push(valeur); }
    return liste;
  }

  function somme(liste) {
    var s = 0;
    for (var i = 0; i < liste.length; i++) { s += liste[i]; }
    return s;
  }

  /* Géométrie v2 suite (V05-014) : validation d'une liste de travées mixtes.
     Chaque valeur doit appartenir à la trame D-004 (B10/B12/B14). */
  function validerListeTravees(liste, trameBrute, libelle) {
    if (!Array.isArray(liste) || liste.length === 0) {
      throw new Error(libelle + ' invalide : attendu un tableau non vide de travées de la trame D-004.');
    }
    var disponibles = traveesDisponibles(trameBrute);
    return liste.map(function (v) {
      var x = Number(v);
      if (!isFinite(x)) {
        throw new Error(libelle + ' invalide : valeur non numérique (' + v + ').');
      }
      var trouvee = disponibles.filter(function (d) { return proche(d, x); });
      if (trouvee.length === 0) {
        throw new Error(libelle + ' : travée ' + x + ' m hors trame D-004 (disponibles : ' + disponibles.join(' / ') + ' m).');
      }
      return trouvee[0];
    });
  }

  /* Géométrie v2 suite (V05-014) : validation d'une liste de profondeurs mixtes.
     Chaque valeur doit respecter les limites et le pas P de la trame. */
  function validerListeProfondeurs(liste, limites, libelle) {
    if (!Array.isArray(liste) || liste.length === 0) {
      throw new Error(libelle + ' invalide : attendu un tableau non vide de profondeurs.');
    }
    var min = (limites && limites.profondeur_min_m) || 2.4;
    var max = (limites && limites.profondeur_max_m) || 6.0;
    return liste.map(function (v) {
      var x = Number(v);
      if (!isFinite(x) || x <= 0) {
        throw new Error(libelle + ' invalide : valeur non numérique (' + v + ').');
      }
      if (x < min || x > max) {
        throw new Error(libelle + ' : profondeur ' + x + ' m hors limites (' + min + ' à ' + max + ' m).');
      }
      if (!estMultiple(x, 0.3)) {
        throw new Error(libelle + ' : profondeur ' + x + ' m hors pas P (multiple de 0,30 m requis).');
      }
      return arrondi3(x);
    });
  }

  function deriver(entrees, trameBrute, options) {
    var t = validerTrame(trameBrute);
    var opt = options || {};
    var ep = opt.epaisseurs_demo_m || { facade: 0.3, cloison: 0.1, plancher: 0.3, toiture: 0.3 };
    var hauteurNiveau = opt.hauteur_niveau_demo_m || 2.7;
    var dimFab = opt.dimensions_fabriquees_demo ||
      { panneau_mur_l_m: 1.2, panneau_mur_h_m: 2.4, fenetre_l_m: 1.2, fenetre_h_m: 1.2, porte_l_m: 0.9, porte_h_m: 2.1 };

    var e = validerEtCadrerEntrees(entrees, t, opt.limites);
    var b = e.travee_m;
    var p = e.profondeur_m;
    var niveaux = e.niveaux;

    /* Géométrie v2 suite (vague F, V05-014) : travées mixtes par façade.
       Une largeur de travée par colonne (façades sud/nord) et une profondeur
       par ligne (façades ouest/est), chaque valeur tirée de la trame D-004.
       La grille reste la contrainte ; les conséquences (surfaces, cloisons,
       ouvertures, aires par espace) sont dérivées honnêtement de la liste.
       Sans grille explicite, la grille automatique est calculée sur l'aire de
       cellule MINIMALE (conservateur). */
    var traveesCols = null;
    var profondeursRows = null;
    if (opt.travees_mixtes !== undefined && opt.travees_mixtes !== null) {
      traveesCols = validerListeTravees(opt.travees_mixtes, t, 'Liste de travées mixtes');
    }
    if (opt.profondeurs_mixtes !== undefined && opt.profondeurs_mixtes !== null) {
      profondeursRows = validerListeProfondeurs(opt.profondeurs_mixtes, opt.limites, 'Liste de profondeurs mixtes');
    }
    var mixte = traveesCols !== null || profondeursRows !== null;

    var bMin = traveesCols ? Math.min.apply(null, traveesCols) : b;
    var pMin = profondeursRows ? Math.min.apply(null, profondeursRows) : p;
    var aireCellule = arrondi3(bMin * pMin);
    var cellulesParNiveau = Math.ceil((e.surface_demandee_m2 / niveaux) / aireCellule);
    var grille = grillePour(cellulesParNiveau);
    /* Géométrie v2 (vague D) : override de grille pour les familles de plans
       (linéaire, plain-pied…). La trame D-004 reste la contrainte ; les
       conséquences (surfaces, règles) sont évaluées honnêtement par le noyau. */
    if (opt.grille) {
      var go = opt.grille;
      var gc = Number(go.cols);
      var gr = Number(go.rows);
      if (!isFinite(gc) || Math.round(gc) !== gc || gc < 1 || !isFinite(gr) || Math.round(gr) !== gr || gr < 1) {
        throw new Error('Grille personnalisée invalide : cols et rows doivent être des entiers ≥ 1 (reçu : ' + go.cols + ' × ' + go.rows + ').');
      }
      grille = { cols: Math.round(gc), rows: Math.round(gr) };
    } else if (mixte) {
      /* V05-014 : une liste de travées fixe cols à sa longueur ; une liste de
         profondeurs fixe rows. L'axe restant est complété de façon conservatrice
         (aire de cellule minimale). */
      var colsAuto = traveesCols ? traveesCols.length : grille.cols;
      var rowsAuto = profondeursRows ? profondeursRows.length : Math.max(1, Math.ceil(cellulesParNiveau / colsAuto));
      grille = { cols: colsAuto, rows: rowsAuto };
    }
    if (traveesCols && grille.cols !== traveesCols.length) {
      throw new Error('Incohérence travées mixtes / grille : ' + traveesCols.length + ' travées pour une grille de ' + grille.cols + ' colonnes.');
    }
    if (profondeursRows && grille.rows !== profondeursRows.length) {
      throw new Error('Incohérence profondeurs mixtes / grille : ' + profondeursRows.length + ' profondeurs pour une grille de ' + grille.rows + ' lignes.');
    }

    var cols = grille.cols;
    var rows = grille.rows;
    var cellulesGrille = cols * rows;

    var traveesColsFin = traveesCols || repeter(b, cols);
    var profondeursRowsFin = profondeursRows || repeter(p, rows);
    var sommeB = arrondi3(somme(traveesColsFin));
    var sommeP = arrondi3(somme(profondeursRowsFin));

    var L_ext = arrondi3(sommeB + 2 * ep.facade);
    var W_ext = arrondi3(sommeP + 2 * ep.facade);
    var emprise = arrondi3(L_ext * W_ext);

    var aireNiveau = arrondi3(sommeB * sommeP);
    var surfaceBrute = arrondi3(aireNiveau * niveaux);

    var longueurCloisonsParNiveau = arrondi3((cols - 1) * sommeP + (rows - 1) * sommeB);
    var croisementsCloisonsParNiveau = (cols - 1) * (rows - 1);
    var longueurCloisonsNetteParNiveau = arrondi3(longueurCloisonsParNiveau - croisementsCloisonsParNiveau * ep.cloison);
    var cloisonsEmprise = arrondi3(longueurCloisonsNetteParNiveau * ep.cloison * niveaux);
    var cloisonsParoi = arrondi3(longueurCloisonsNetteParNiveau * hauteurNiveau * niveaux);

    var surfaceUtile = arrondi3(surfaceBrute - cloisonsEmprise);

    var perimetreExt = arrondi3(2 * (L_ext + W_ext));
    var hauteurTotale = arrondi3(hauteurNiveau * niveaux + (niveaux - 1) * ep.plancher + ep.toiture);
    var mursExt = arrondi3(perimetreExt * hauteurNiveau * niveaux);

    /* Volume d'extension (vague G, V05-015) : annexe basse optionnelle,
       UN niveau, rattachée à la façade est (opposée à l'entrée, DEMO).
       FAMILLE 95 liste l'extension comme priorité de programme non chiffrée
       (« restent à préciser », MASTER §13) : le preset ne l'active PAS.
       Garde-fou (MASTER §15) : une extension demande une étude dédiée, aucun
       futur droit à construire n'est garanti — la nature reste SIMULATION_DEMO. */
    var extSurfaceDemandee = 0;
    if (opt.extension_surface_m2 !== undefined && opt.extension_surface_m2 !== null) {
      var es = Number(opt.extension_surface_m2);
      if (!isFinite(es) || es < 0) {
        throw new Error('Extension invalide : attendu une surface positive ou absente, reçu ' + opt.extension_surface_m2 + '.');
      }
      extSurfaceDemandee = es;
    }
    var extension = null;
    if (extSurfaceDemandee > 0) {
      var extP = Number(opt.extension_profondeur_m) || 3.0;
      var extMin = (opt.limites && opt.limites.profondeur_min_m) || 2.4;
      var extMax = (opt.limites && opt.limites.profondeur_max_m) || 6.0;
      extP = Math.min(Math.max(extP, extMin), extMax);
      if (!estMultiple(extP, 0.3)) { extP = Math.round(extP / 0.3) * 0.3; }
      extP = arrondi3(extP);
      var extL = arrondi3(extSurfaceDemandee / extP);
      var extEmprise = arrondi3(extL * extP);
      /* Un seul niveau, aucune cloison intérieure : utile de l'annexe = brute.
         Mur partagé avec le volume principal non compté (3 côtés exposés).
         Une fenêtre par module de 1,20 m (largeur de fenêtre) sur chaque long pan. */
      var extFenetresNb = 2 * Math.floor(extL / dimFab.fenetre_l_m);
      var extMursLineaire = arrondi3(2 * extL + extP);
      emprise = arrondi3(emprise + extEmprise);
      surfaceBrute = arrondi3(surfaceBrute + extEmprise);
      surfaceUtile = arrondi3(surfaceBrute - cloisonsEmprise);
      mursExt = arrondi3(mursExt + extMursLineaire * hauteurNiveau);
      extension = {
        statut: 'DEMO',
        nature: 'ANNEXE_BASSE_SIMULATION',
        surface_demandee_m2: extSurfaceDemandee,
        longueur_m: extL,
        profondeur_m: extP,
        emprise_m2: extEmprise,
        utile_m2: extEmprise,
        nb_fenetres: extFenetresNb,
        murs_lineaire_expose_m: extMursLineaire,
        note: 'Annexe basse DEMO (un niveau, sans cloison intérieure) rattachée à la façade est. Une extension demande une étude dédiée ; aucun futur droit à construire n\'est garanti (MASTER §15, D-013). Métrés et positions A_VÉRIFIER.'
      };
    }

    var modulesFacadeParNiveau = 2 * (cols + rows);
    var nbFenetres = modulesFacadeParNiveau * niveaux + (extension ? extension.nb_fenetres : 0);
    var surfaceFenetres = arrondi3(nbFenetres * dimFab.fenetre_l_m * dimFab.fenetre_h_m);
    var surfacePorte = arrondi3(dimFab.porte_l_m * dimFab.porte_h_m);
    var ouvertures = arrondi3(surfaceFenetres + surfacePorte);
    var mursNets = arrondi3(mursExt - ouvertures);

    /* Ouvertures positionnées (géométrie v2, vague D) : une fenêtre par module
       de façade (rythme F), centrée dans le module ; porte d'entrée sur la
       façade ouest. Positions en mètres depuis l'angle — DEMO A_VÉRIFIER. */
    var appuiFenetres = dimFab.fenetre_appui_demo_m || 1.0;
    var facades = [
      { cote: 'sud', longueur: L_ext, modules: cols, pasModules: traveesColsFin },
      { cote: 'nord', longueur: L_ext, modules: cols, pasModules: traveesColsFin },
      { cote: 'ouest', longueur: W_ext, modules: rows, pasModules: profondeursRowsFin },
      { cote: 'est', longueur: W_ext, modules: rows, pasModules: profondeursRowsFin }
    ];
    var ouverturesPositionnees = [];
    for (var niv = 0; niv < niveaux; niv++) {
      for (var f = 0; f < facades.length; f++) {
        var facade = facades[f];
        var cumul = 0;
        for (var m = 0; m < facade.modules; m++) {
          var pasM = facade.pasModules[m];
          ouverturesPositionnees.push({
            type: 'fenetre',
            cote: facade.cote,
            niveau: niv,
            position_m: arrondi3(ep.facade + cumul + pasM / 2),
            largeur_m: dimFab.fenetre_l_m,
            hauteur_m: dimFab.fenetre_h_m,
            appui_m: appuiFenetres
          });
          cumul += pasM;
        }
      }
    }
    ouverturesPositionnees.push({
      type: 'porte_entree',
      cote: 'ouest',
      niveau: 0,
      position_m: arrondi3(0.65 * W_ext),
      largeur_m: dimFab.porte_l_m,
      hauteur_m: dimFab.porte_h_m
    });
    if (extension) {
      /* Annexe : une fenêtre par module de 1,20 m sur chaque long pan (DEMO),
         positions mesurées depuis l'angle de l'annexe, niveau 0 uniquement. */
      for (var k = 0; k < extension.nb_fenetres / 2; k++) {
        var posAnnexe = arrondi3((k + 0.5) * dimFab.fenetre_l_m);
        ouverturesPositionnees.push({
          type: 'fenetre', cote: 'sud-annexe', niveau: 0,
          position_m: posAnnexe, largeur_m: dimFab.fenetre_l_m, hauteur_m: dimFab.fenetre_h_m, appui_m: appuiFenetres
        });
        ouverturesPositionnees.push({
          type: 'fenetre', cote: 'nord-annexe', niveau: 0,
          position_m: posAnnexe, largeur_m: dimFab.fenetre_l_m, hauteur_m: dimFab.fenetre_h_m, appui_m: appuiFenetres
        });
      }
    }

    var airePanneau = arrondi3(dimFab.panneau_mur_l_m * dimFab.panneau_mur_h_m);
    var nbPanneauxMurs = Math.ceil(mursNets / airePanneau);
    var mursFabriques = arrondi3(nbPanneauxMurs * airePanneau);
    var chuteMurs = arrondi3(mursFabriques - mursNets);

    var prefixeVersion;
    if (mixte) {
      prefixeVersion = 'G-TM' + traveesColsFin.map(function (x) { return Math.round(x * 100); }).join('+') +
        '-' + profondeursRowsFin.map(function (x) { return Math.round(x * 100); }).join('+');
    } else {
      prefixeVersion = 'G-' + Math.round(b * 100) + '-' + Math.round(p * 100);
    }
    var version = prefixeVersion + '-' + cols + 'x' + rows + '-N' + niveaux +
      '-EF' + Math.round(ep.facade * 100) + '-EC' + Math.round(ep.cloison * 100) +
      (extension ? '-EXT' + Math.round(extension.surface_demandee_m2) : '');
    if (extension) { extension.provenance = 'geometrie#' + version; }

    var geometrie = {
      version: version,
      statut_nature: 'SIMULATION_DEMO',
      trame: { version: t.version, decision: t.decision, statut_decision: t.statut_decision, pas: t.pas, sources: t.sources },
      hypothese_structure: 'Poteaux-poutres + planchers préfabriqués + enveloppe 2D (D-005 PROVISOIRE) — épaisseurs DEMO A_VÉRIFIER',
      entrees: e,
      travee_m: b,
      profondeur_m: p,
      travees_cols_m: traveesColsFin.slice(),
      profondeurs_rows_m: profondeursRowsFin.slice(),
      travees_mixtes: mixte,
      cols: cols,
      rows: rows,
      niveaux: niveaux,
      cellules_par_niveau: cellulesParNiveau,
      cellules_grille_par_niveau: cellulesGrille,
      cellules_total: cellulesGrille * niveaux,
      aire_cellule_m2: aireCellule,
      epaisseurs_m: ep,
      hauteur_niveau_m: hauteurNiveau,
      hauteur_totale_m: hauteurTotale,
      dimensions_exterieures_m: { longueur: L_ext, largeur: W_ext },
      dimensions_fabriquees_demo: dimFab,
      ouvertures_positionnees: {
        statut: 'DEMO',
        note: 'Une fenêtre par module de façade (rythme F), centrée ; porte d\'entrée à 0,65 × largeur sur la façade ouest. Positions DEMO A_VÉRIFIER (V05-012).',
        ouvertures: ouverturesPositionnees,
        provenance: 'geometrie#' + version
      },
      surfaces: {
        demandee_m2: { valeur: e.surface_demandee_m2, provenance: 'entrée programme' },
        brute_cellules_m2: { valeur: surfaceBrute, provenance: 'geometrie#' + version },
        emprise_m2: { valeur: emprise, provenance: 'geometrie#' + version },
        utile_calculee_m2: { valeur: surfaceUtile, provenance: 'geometrie#' + version + ' (brute − emprise des cloisons)' },
        parois_m2: {
          murs_exterieurs: mursExt,
          ouvertures: ouvertures,
          murs_nets: mursNets,
          cloisons: cloisonsParoi,
          cloisons_emprise_au_sol_m2: cloisonsEmprise,
          planchers: arrondi3(aireNiveau * niveaux + (extension ? extension.emprise_m2 : 0)),
          toiture: arrondi3(aireNiveau + (extension ? extension.emprise_m2 : 0)),
          provenance: 'geometrie#' + version
        },
        reglementaire: {
          valeur: null,
          statut: 'INCONNU',
          motif: 'Aucun modèle de surface réglementaire (SHAB ou équivalent) validé dans le corpus — ne pas inventer (EX-05, EX-09).'
        },
        fabriquee: {
          nb_panneaux_murs: nbPanneauxMurs,
          panneaux_murs_m2: mursFabriques,
          chute_panneaux_murs_m2: chuteMurs,
          provenance: 'geometrie#' + version + ' + dimensions fabriquées DEMO (A_VÉRIFIER)'
        }
      },
      espaces: null,
      extension: extension,
      provenance: {
        trame: 'TRAME v' + t.version + ' (D-004 ' + t.statut_decision + ')',
        epaisseurs: 'catalogue_demo.json (statut A_VERIFIER)',
        dimensions_fabriquees: 'catalogue_demo.json (statut A_VERIFIER)',
        convention: 'Une seule géométrie canonique alimente surfaces, métrés, règles et coûts (EX-05, réponse à A-13).'
      }
    };

    return geometrie;
  }

  function affecterEspaces(geometrie, programme) {
    var cols = geometrie.cols;
    var rows = geometrie.rows;
    var niveaux = geometrie.niveaux;
    var cellulesNiveau = cols * rows;
    var chambres = Math.max(0, Math.round((programme && programme.chambres_souhaitees) || 0));
    var tc = geometrie.travees_cols_m;
    var pr = geometrie.profondeurs_rows_m;

    /* V05-014 : aire réelle de chaque cellule (b_col × p_ligne) quand la
       géométrie est à travées mixtes ; aire uniforme sinon. */
    function aireCellule(cellule) {
      if (tc && pr) { return arrondi3(tc[cellule.col] * pr[cellule.row]); }
      return geometrie.aire_cellule_m2;
    }

    var cellules = [];
    for (var r = 0; r < rows; r++) {
      for (var c = 0; c < cols; c++) {
        cellules.push({ col: c, row: r });
      }
    }

    var espaces = [];
    var curseur = 0;

    function allouer(type, libelle, niveau, combien) {
      var liste = [];
      for (var i = 0; i < combien && curseur < cellulesNiveau; i++) {
        liste.push(cellules[curseur]);
        curseur++;
      }
      if (liste.length > 0) {
        var aire = 0;
        for (var k = 0; k < liste.length; k++) { aire += aireCellule(liste[k]); }
        espaces.push({ type: type, libelle_fr: libelle, niveau: niveau, cellules: liste, aire_m2: arrondi3(aire) });
      }
    }

    if (niveaux >= 2) {
      allouer('sejour_cuisine', 'Séjour-cuisine', 0, Math.max(2, Math.ceil(cellulesNiveau / 3)));
      allouer('sdb', 'Salle de bain', 0, 1);
      allouer('entree_circulation', 'Entrée / circulation', 0, 1);
      var resteRDC = cellulesNiveau - curseur;
      if (resteRDC > 0) {
        allouer('libre', 'Espace libre / évolutif', 0, resteRDC);
      }
      curseur = 0;
      for (var nCh = 1; nCh <= chambres; nCh++) {
        allouer('chambre', 'Chambre ' + nCh, 1, 1);
      }
      var restantEtage = cellulesNiveau - chambres;
      if (restantEtage > 0) {
        allouer('tech', 'Cellule technique', 1, 1);
        restantEtage--;
      }
      if (restantEtage > 0) {
        allouer('libre', 'Espace libre / évolutif', 1, restantEtage);
      }
    } else {
      allouer('sejour_cuisine', 'Séjour-cuisine', 0, Math.max(2, Math.ceil(cellulesNiveau / 4)));
      allouer('sdb', 'Salle de bain', 0, 1);
      allouer('entree_circulation', 'Entrée / circulation', 0, 1);
      for (var nCh2 = 1; nCh2 <= chambres; nCh2++) {
        allouer('chambre', 'Chambre ' + nCh2, 0, 1);
      }
      allouer('tech', 'Cellule technique', 0, 1);
      var resteSimple = cellulesNiveau - curseur;
      if (resteSimple > 0) {
        allouer('libre', 'Espace libre / évolutif', 0, resteSimple);
      }
    }

    if (geometrie.extension) {
      /* V05-015 : l'annexe basse est un espace à part entière (niveau 0,
         hors grille de cellules) ; elle ajoute une porte de liaison comptée
         dans les portes intérieures (composant non-séjour non-entrée). */
      espaces.push({
        type: 'extension',
        libelle_fr: 'Extension (annexe basse)',
        niveau: 0,
        cellules: [],
        aire_m2: geometrie.extension.emprise_m2
      });
    }

    var chambresEspaces = espaces.filter(function (es) { return es.type === 'chambre'; });
    var airesChambres = chambresEspaces.map(function (es) { return es.aire_m2; });
    var aireChambreMin = airesChambres.length ? Math.min.apply(null, airesChambres) : null;

    var affectation = {
      statut_nature: 'SIMULATION_DEMO',
      note: 'Affectation déterministe de démonstration (heuristique) — la cellule n\'est pas une pièce (D-004, MASTER §6).',
      espaces: espaces,
      nb_chambres: chambresEspaces.length,
      nb_chambres_manquantes: Math.max(0, chambres - chambresEspaces.length),
      aire_cellule_min_m2: aireChambreMin
    };
    geometrie.espaces = affectation;
    return affectation;
  }

  OETB.Trame = {
    validerTrame: validerTrame,
    traveesDisponibles: traveesDisponibles,
    estMultiple: estMultiple,
    proche: proche,
    arrondi3: arrondi3,
    validerEtCadrerEntrees: validerEtCadrerEntrees
  };

  OETB.Geometrie = {
    deriver: deriver,
    grillePour: grillePour,
    affecterEspaces: affecterEspaces
  };
})(typeof window !== 'undefined' ? window : globalThis);
