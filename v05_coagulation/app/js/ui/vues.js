(function (global) {
  'use strict';
  var OETB = global.OETB = global.OETB || {};

  function el(tag, classe, texte) {
    var e = document.createElement(tag);
    if (classe) { e.className = classe; }
    if (texte !== undefined && texte !== null) { e.textContent = String(texte); }
    return e;
  }

  function badge(statut) {
    var map = {
      'SATISFAIT': 'badge-ok',
      'NON_SATISFAIT': 'badge-ko',
      'INCONNU': 'badge-inconnu',
      'NON_APPLICABLE': 'badge-demo',
      'DEMO': 'badge-demo',
      'A_VERIFIER': 'badge-verif'
    };
    return el('span', map[statut] || 'badge-demo', statut);
  }

  function carte(titre) {
    var c = el('section', 'carte');
    if (titre) { c.appendChild(el('h2', null, titre)); }
    return c;
  }

  function table(tetes, lignes) {
    var table_ = el('table');
    var thead = el('thead');
    var tr = el('tr');
    tetes.forEach(function (th) {
      tr.appendChild(el('th', /nombre|quantit|m²|montant|valeur|qté/i.test(th) ? 'nombre' : null, th));
    });
    thead.appendChild(tr);
    table_.appendChild(thead);
    var tbody = el('tbody');
    lignes.forEach(function (ligne) {
      var trL = el('tr');
      ligne.forEach(function (cellule) {
        if (cellule && typeof cellule.appendChild === 'function' && cellule.tagName) {
          trL.appendChild(cellule);
        } else {
          trL.appendChild(el('td', null, cellule));
        }
      });
      tbody.appendChild(trL);
    });
    table_.appendChild(tbody);
    return table_;
  }

  function fmt(x, unite) {
    if (x === null || x === undefined) { return '—'; }
    var s = (Math.round(x * 100) / 100).toLocaleString('fr-FR', { maximumFractionDigits: 2 });
    return unite ? s + ' ' + unite : s;
  }

  function code(txt) {
    var td = el('td');
    td.appendChild(el('code', 'inline', txt));
    return td;
  }

  /* ─────────── Vue Programme ─────────── */
  function vueProgramme(modele, surRecalcul) {
    var frag = document.createDocumentFragment();

    var preset = OETB.DONNEES.famille95;
    var cPreset = carte('Cas de référence : ' + preset.libelle);
    cPreset.appendChild(el('p', null, preset.definition));
    var ul = el('ul');
    (preset.avertissements || []).forEach(function (a) { ul.appendChild(el('li', null, a)); });
    cPreset.appendChild(ul);
    var btn = el('button', null, 'Appliquer le preset FAMILLE 95');
    btn.type = 'button';
    btn.addEventListener('click', function () {
      surRecalcul({
        habitants: preset.programme.habitants,
        surface_demandee_m2: preset.programme.surface_demandee_m2,
        chambres_souhaitees: preset.programme.chambres_souhaitees,
        niveaux: preset.programme.niveaux,
        travee_m: preset.trame.travee_m,
        profondeur_m: preset.trame.profondeur_m
      });
    });
    cPreset.appendChild(btn);
    cPreset.appendChild(el('p', 'note', 'Sources : ' + (preset.sources || []).join(' · ')));
    frag.appendChild(cPreset);

    var cForm = carte('Programme');
    var e = modele.geometrie.entrees;

    function champ(id, libelle, valeur, min, max, pas) {
      var d = el('div', 'champ');
      var lab = el('label', null, libelle);
      lab.htmlFor = id;
      d.appendChild(lab);
      var inp = el('input');
      inp.id = id;
      inp.type = 'number';
      inp.value = valeur;
      inp.min = min;
      inp.max = max;
      inp.step = pas;
      inp.addEventListener('change', function () { surRecalcul(lireFormulaire()); });
      d.appendChild(inp);
      return d;
    }

    cForm.appendChild(champ('inp-habitants', 'Habitants', e.habitants || 4, 1, 12, 1));
    cForm.appendChild(champ('inp-surface', 'Surface demandée (m²)', e.surface_demandee_m2, 30, 400, 1));
    cForm.appendChild(champ('inp-chambres', 'Chambres souhaitées', e.chambres_souhaitees, 0, 6, 1));
    cForm.appendChild(champ('inp-niveaux', 'Niveaux', e.niveaux, 1, 2, 1));

    var dTrav = el('div', 'champ');
    var labTrav = el('label', null, 'Travée (trame D-004 PROVISOIRE)');
    labTrav.htmlFor = 'inp-travee';
    var selTrav = el('select');
    selTrav.id = 'inp-travee';
    [['3', 'B10 — 3,00 m (compression)'], ['3.6', 'B12 — 3,60 m (quotidien, dominante)'], ['4.2', 'B14 — 4,20 m (respiration)']]
      .forEach(function (opt) {
        var o = el('option', null, opt[1]);
        o.value = opt[0];
        if (Math.abs(Number(opt[0]) - e.travee_m) < 1e-9) { o.selected = true; }
        selTrav.appendChild(o);
      });
    selTrav.addEventListener('change', function () { surRecalcul(lireFormulaire()); });
    dTrav.appendChild(labTrav);
    dTrav.appendChild(selTrav);
    cForm.appendChild(dTrav);

    cForm.appendChild(champ('inp-profondeur', 'Profondeur de cellule (m, multiple de 0,30)', e.profondeur_m, 2.4, 6, 0.3));
    cForm.appendChild(el('p', 'note', 'Le recalcul est automatique et déterministe : même entrée, même géométrie (D-002, EX-13).'));
    frag.appendChild(cForm);

    return frag;

    function lireFormulaire() {
      return {
        habitants: Number(document.getElementById('inp-habitants').value) || 4,
        surface_demandee_m2: Number(document.getElementById('inp-surface').value),
        chambres_souhaitees: Number(document.getElementById('inp-chambres').value) || 0,
        niveaux: Number(document.getElementById('inp-niveaux').value),
        travee_m: Number(document.getElementById('inp-travee').value),
        profondeur_m: Number(document.getElementById('inp-profondeur').value)
      };
    }
  }

  /* ─────────── Vue Géométrie ─────────── */
  function vueGeometrie(modele, dessinerPlan) {
    var frag = document.createDocumentFragment();
    var g = modele.geometrie;
    var s = g.surfaces;

    var cInfo = carte('Géométrie canonique — ' + g.version);
    cInfo.appendChild(el('p', null, g.hypothese_structure));
    cInfo.appendChild(el('p', 'note', 'Trame : ' + g.provenance.trame + ' · Épaisseurs : ' + g.provenance.epaisseurs));
    cInfo.appendChild(el('p', 'note', g.provenance.convention));
    cInfo.appendChild(el('p', null, 'Grille : ' + g.cols + ' colonnes × ' + g.rows + ' rangées par niveau, ' + g.niveaux + ' niveau(x), cellule ' + fmt(g.travee_m, 'm') + ' × ' + fmt(g.profondeur_m, 'm') + ' (' + fmt(g.aire_cellule_m2, 'm²') + ').'));
    cInfo.appendChild(el('p', null, 'Dimensions extérieures : ' + fmt(g.dimensions_exterieures_m.longueur, 'm') + ' × ' + fmt(g.dimensions_exterieures_m.largeur, 'm') + ' · hauteur totale ' + fmt(g.hauteur_totale_m, 'm') + '.'));
    frag.appendChild(cInfo);

    var cPlans = carte('Plans par niveau (démonstration, échelle indicative)');
    for (var n = 0; n < g.niveaux; n++) {
      var bloc = el('div', 'plan-bloc');
      bloc.appendChild(el('h3', null, n === 0 ? 'Niveau 0 — rez-de-chaussée' : 'Niveau ' + n));
      var canvas = el('canvas', 'plan');
      canvas.width = 760;
      canvas.height = 460;
      bloc.appendChild(canvas);
      cPlans.appendChild(bloc);
      dessinerPlan(canvas, g, n);
    }
    frag.appendChild(cPlans);

    var cSurf = carte('Surfaces — un seul objet de géométrie alimente tout (EX-05, réponse à A-13)');
    cSurf.appendChild(table(
      ['Objet de surface', 'Valeur', 'Statut', 'Provenance'],
      [
        ['Surface demandée (programme)', el('td', 'nombre', fmt(s.demandee_m2.valeur, 'm²')), badge('DEMO'), s.demandee_m2.provenance],
        ['Surface brute des cellules', el('td', 'nombre', fmt(s.brute_cellules_m2.valeur, 'm²')), badge('DEMO'), s.brute_cellules_m2.provenance],
        ['Emprise au sol (avec façades)', el('td', 'nombre', fmt(s.emprise_m2.valeur, 'm²')), badge('DEMO'), s.emprise_m2.provenance],
        ['Surface utile calculée (brute − cloisons)', el('td', 'nombre', fmt(s.utile_calculee_m2.valeur, 'm²')), badge('DEMO'), s.utile_calculee_m2.provenance],
        ['Murs extérieurs', el('td', 'nombre', fmt(s.parois_m2.murs_exterieurs, 'm²')), badge('DEMO'), s.parois_m2.provenance],
        ['dont ouvertures (fenêtres + porte)', el('td', 'nombre', fmt(s.parois_m2.ouvertures, 'm²')), badge('DEMO'), s.parois_m2.provenance],
        ['Murs nets', el('td', 'nombre', fmt(s.parois_m2.murs_nets, 'm²')), badge('DEMO'), s.parois_m2.provenance],
        ['Cloisons intérieures', el('td', 'nombre', fmt(s.parois_m2.cloisons, 'm²')), badge('DEMO'), s.parois_m2.provenance],
        ['Planchers (tous niveaux)', el('td', 'nombre', fmt(s.parois_m2.planchers, 'm²')), badge('DEMO'), s.parois_m2.provenance],
        ['Toiture', el('td', 'nombre', fmt(s.parois_m2.toiture, 'm²')), badge('DEMO'), s.parois_m2.provenance],
        ['Panneaux de murs fabriqués', el('td', 'nombre', fmt(s.fabriquee.panneaux_murs_m2, 'm²')), badge('DEMO'), s.fabriquee.provenance],
        ['dont chute de panneaux', el('td', 'nombre', fmt(s.fabriquee.chute_panneaux_murs_m2, 'm²')), badge('DEMO'), s.fabriquee.provenance],
        ['Surface réglementaire applicable', el('td', 'nombre', '—'), badge('INCONNU'), s.reglementaire.motif]
      ]
    ));
    cSurf.appendChild(el('p', 'note', 'EX-06 : cote nominale ≠ cote fabriquée ≠ tolérance ≠ jeu de montage. Les épaisseurs et dimensions fabriquées DEMO sont A_VÉRIFIER ; aucune tolérance n\'est définie à ce stade.'));
    frag.appendChild(cSurf);

    var cEsp = carte('Affectation des espaces (heuristique de démonstration)');
    cEsp.appendChild(el('p', 'note', modele.geometrie.espaces.note));
    var lignes = modele.geometrie.espaces.espaces.map(function (es) {
      return [
        es.libelle_fr,
        es.niveau === 0 ? 'RDC' : 'Niveau ' + es.niveau,
        el('td', 'nombre', es.cellules.length),
        el('td', 'nombre', fmt(es.aire_m2 !== undefined ? es.aire_m2 : es.cellules.length * g.aire_cellule_m2, 'm²'))
      ];
    });
    cEsp.appendChild(table(['Espace', 'Niveau', 'Cellules', 'Aire brute'], lignes));
    frag.appendChild(cEsp);

    return frag;
  }

  /* ─────────── Vue Composants ─────────── */
  function vueComposants(modele) {
    var frag = document.createDocumentFragment();
    var c = carte('Métrés dérivés de la géométrie ' + modele.metres.geometrie_version);
    c.appendChild(el('p', 'note', modele.metres.note));

    var lignes = modele.metres.instances.map(function (inst) {
      var maturite = el('td');
      maturite.appendChild(badge(inst.maturite === 'PROTOTYPE' ? 'DEMO' : 'A_VERIFIER'));
      maturite.appendChild(el('span', null, ' ' + inst.maturite));
      return [
        inst.libelle_fr,
        code(inst.component_id),
        maturite,
        el('td', 'nombre', fmt(inst.quantite, inst.unite)),
        inst.detail
      ];
    });
    c.appendChild(table(['Composant', 'Identifiant', 'Maturité', 'Quantité', 'Détail du métré'], lignes));

    c.appendChild(el('h3', null, 'Interfaces'));
    c.appendChild(el('p', 'note', 'Interfaces candidates listées dans le catalogue (non dimensionnées) : structure/fondations, poteau/poutre/plancher, façade/plancher, façade/toiture, menuiserie/paroi — objets de recherche, pas de détails dimensionnés (MASTER §8, EX-08).'));
    c.appendChild(el('p', 'note', 'Aucun composant du catalogue n\'est SÉRIE ni PLATFORM_VALIDATED : une combinaison de composants n\'est pas une configuration qualifiée (EX-03, A-24).'));
    frag.appendChild(c);
    return frag;
  }

  /* ─────────── Vue Règles ─────────── */
  function vueRegles(modele, modeAvance) {
    var frag = document.createDocumentFragment();
    var v = modele.regles.verdict;

    var cVerdict = carte('Verdict du moteur de règles');
    var vd = el('div', 'verdict');
    vd.appendChild(el('p', null, 'Mode autorisé : ' + v.mode_autorise + ' — construction possible : ' + (v.construire_possible ? 'oui' : 'non') + '.'));
    vd.appendChild(el('p', 'note', v.note_d013));
    vd.appendChild(el('p', 'note', v.note_d003));
    vd.appendChild(el('p', 'note', v.note_ex11));
    cVerdict.appendChild(vd);

    if (v.blocages.length > 0) {
      cVerdict.appendChild(el('h3', null, 'Blocages constructifs actifs'));
      var lignesBloc = v.blocages.map(function (b) {
        return [b.regle_id, b.severite, badge(b.resultat), b.cause || ''];
      });
      cVerdict.appendChild(table(['Règle', 'Sévérité', 'Résultat', 'Cause'], lignesBloc));
    }
    frag.appendChild(cVerdict);

    var action = OETB.Regles.prochaineActionUtile(modele.regles);
    var cAction = carte('Prochaine action utile (dérivée des remèdes, héritage v0.4)');
    var ligneAction = el('p', null, '[' + action.priorite + '] ' + action.action + (action.regle_id ? ' — règle : ' + action.regle_id + '.' : ''));
    cAction.appendChild(ligneAction);
    cAction.appendChild(el('p', 'note', action.note));
    cAction.appendChild(el('p', 'note', 'Déduite des remèdes déjà déclarés par le pack de règles : aucune validation nouvelle n\'est inventée, aucun score n\'est produit (D-003).'));
    frag.appendChild(cAction);

    var cCoeurs = carte('Contrôles par cœur (regroupement v0.4)');
    var cœurs = OETB.Regles.grouperParCoeur(modele.regles.evaluations);
    var lignesCoeurs = cœurs.map(function (c) {
      var noms = c.evaluations.map(function (e) { return e.regle_id; }).join(', ');
      return [c.libelle_fr, badge(c.statut_coeur), c.synthese, noms];
    });
    cCoeurs.appendChild(table(['Cœur', 'Statut du cœur', 'Synthèse', 'Règles du cœur'], lignesCoeurs));
    cCoeurs.appendChild(el('p', 'note', 'Le statut d\'un cœur est le pire statut de ses règles (NON_SATISFAIT > INCONNU > SATISFAIT) ; c\'un résumé de lecture, jamais un score global (D-003).'));
    frag.appendChild(cCoeurs);

    if (modeAvance) {
      var cEval = carte('Évaluations détaillées — pack ' + modele.regles.pack_id + ' v' + modele.regles.version);
      var lignes = modele.regles.evaluations.map(function (e) {
        var res = el('td');
        res.appendChild(badge(e.resultat));
        return [
          e.regle_id,
          e.severite,
          res,
          el('td', 'nombre', e.valeur_evaluee === null ? '—' : fmt(e.valeur_evaluee)),
          e.cause || e.message || '',
          (e.remedies || []).join(' · '),
          e.pack_source || 'pack canonique'
        ];
      });
      cEval.appendChild(table(['Règle', 'Sévérité', 'Résultat', 'Valeur', 'Message / cause', 'Remèdes', 'Source'], lignes));
      cEval.appendChild(el('p', 'note', 'Nature de chaque évaluation : ' + modele.regles.nature + '. Un SATISFAIT est un résultat interne de simulation dans le périmètre affiché, pas une conformité (EX-24, D-013).'));
      frag.appendChild(cEval);
    }

    var baseRegles = OETB.ReglesVivantes.etatBase();
    var cPacks = carte('Packs de règles vivants (import local, EX-14)');
    cPacks.appendChild(el('p', 'note', 'Base active : ' + (modele.meta.base_regles ? modele.meta.base_regles.mode : 'CANONIQUE_DEMO') + '. Une règle importée remplace la règle canonique de même identifiant (traçée « Source » dans le tableau détaillé) ; les règles dur (sécurité, réglementaire) ne sont JAMAIS importables (EX-10, EX-11, N-002).'));
    if (baseRegles.packs_importes.length > 0) {
      var lignesPacks = baseRegles.packs_importes.map(function (pk) {
        return [
          pk.nom,
          pk.horodatage,
          el('td', 'nombre', String(pk.nb_regles_appliquees)),
          el('td', 'nombre', String(pk.nb_quarantaine))
        ];
      });
      cPacks.appendChild(table(['Pack importé', 'Horodatage', 'Règles appliquées', 'Quarantaine'], lignesPacks));
    } else {
      cPacks.appendChild(el('p', null, 'Aucun pack importé : le pack canonique DEMO est utilisé tel quel.'));
    }
    if (baseRegles.historique.length > 0) {
      var lignesHist = baseRegles.historique.map(function (h) {
        return [h.date, h.type, typeof h.details === 'string' ? h.details : JSON.stringify(h.details)];
      });
      cPacks.appendChild(table(['Date', 'Événement', 'Détails'], lignesHist));
    }
    frag.appendChild(cPacks);

    return frag;
  }

  /* ─────────── Vue Économie ─────────── */
  function vueEconomie(modele) {
    var frag = document.createDocumentFragment();
    var eco = modele.economie;
    var cd = eco.cout_direct;

    var cDirect = carte('Coût direct — ' + cd.devise + ' ' + cd.taxe + ' · statut DEMO');
    cDirect.appendChild(el('p', 'note', cd.avertissement));
    var lignes = cd.lignes.map(function (l) {
      var statut = el('td');
      statut.appendChild(badge(l.statut));
      var montant = el('td', 'nombre', l.montant === null ? 'INCONNU (exclu)' : fmt(l.montant, cd.devise));
      return [
        l.libelle_fr,
        el('td', 'nombre', fmt(l.quantite, l.unite)),
        l.prix_unitaire === undefined ? '—' : el('td', 'nombre', fmt(l.prix_unitaire) + ' ' + (l.unite_prix || '')),
        statut,
        montant
      ];
    });
    lignes.push([
      el('strong', null, 'Total coût direct (postes connus)'),
      el('td'), el('td'), el('td'),
      el('td', 'nombre', fmt(cd.total_direct_demo, cd.devise))
    ]);
    cDirect.appendChild(table(['Poste', 'Quantité', 'Prix unitaire', 'Statut', 'Montant'], lignes));
    cDirect.appendChild(el('p', 'note', cd.note));
    frag.appendChild(cDirect);

    var cObjets = carte('Les cinq objets économiques distincts (EX-20) — inconnu ≠ zéro (EX-21)');
    var lignesObjets = eco.cinq_objets_ex20.map(function (o) {
      return [
        o.objet,
        o.definition,
        badge(o.statut),
        o.statut === 'DEMO' ? el('td', 'nombre', fmt(o.valeur, cd.devise)) : el('td', 'nombre', '—'),
        o.motif || o.note || ''
      ];
    });
    cObjets.appendChild(table(['Objet', 'Définition', 'Statut', 'Valeur', 'Motif'], lignesObjets));
    if (eco.inconnus.length > 0) {
      cObjets.appendChild(el('p', 'inconnus-liste', 'Postes sans prix DEMO, exclus des totaux : ' + eco.inconnus.join(', ')));
    }
    frag.appendChild(cObjets);

    var baseCouts = OETB.CoutsVivants.etatBase();
    var cVivants = carte('Base de coûts vivants (import local, hors ligne)');
    cVivants.appendChild(el('p', 'note', 'Base active : ' + (modele.meta.base_couts ? modele.meta.base_couts.mode : 'CANONIQUE_DEMO') + '. Un pack importé remplace des prix unitaires DEMO dans cette session de navigateur uniquement ; la base canonique du dépôt n\'est jamais modifiée.'));
    if (baseCouts.packs_appliques.length > 0) {
      var lignesPacks = baseCouts.packs_appliques.map(function (pk) {
        return [
          pk.nom,
          pk.schema,
          pk.horodatage,
          el('td', 'nombre', String(pk.nb_prix_appliques)),
          el('td', 'nombre', String(pk.nb_quarantaine))
        ];
      });
      cVivants.appendChild(table(['Pack appliqué', 'Schéma', 'Horodatage', 'Prix appliqués', 'Quarantaine'], lignesPacks));
    } else {
      cVivants.appendChild(el('p', null, 'Aucun pack importé : la base canonique DEMO est utilisée telle quelle.'));
    }
    if (baseCouts.historique.length > 0) {
      var lignesHist = baseCouts.historique.map(function (h) {
        return [h.date, h.type, typeof h.details === 'string' ? h.details : JSON.stringify(h.details)];
      });
      cVivants.appendChild(table(['Date', 'Événement', 'Détails'], lignesHist));
    }
    frag.appendChild(cVivants);

    return frag;
  }

  /* ─────────── Vue État & archives ─────────── */
  function vueEtat(modele) {
    var frag = document.createDocumentFragment();

    var cConv = carte('Convergence v0.5 — ce que cette application réunit déjà');
    var lignesConv = [
      ['A-13 — trois surfaces divergentes (v0.4)', 'Une seule géométrie canonique alimente plans, métrés, règles et coûts.', badge('SATISFAIT')],
      ['EX-05 — six objets de surface séparés', 'Demandée, brute, emprise, utile, parois, fabriquée ; réglementaire INCONNU non inventé.', badge('SATISFAIT')],
      ['EX-20/21 — économie en cinq objets, inconnu ≠ zéro', 'Coût direct DEMO ; complet, plancher, marge, surplus INCONNUS et listés.', badge('SATISFAIT')],
      ['D-013/EX-24 — simulation ≠ validation constructive', 'Chaque évaluation porte sa nature ; mode EXPLORATION uniquement.', badge('SATISFAIT')],
      ['EX-11 — aucun contournement de blocage dur', 'Règles dures INCONNU → blocage constructif, note affichée.', badge('SATISFAIT')],
      ['D-003/D-015 — pas de score global ni eco_index', 'Absent du modèle et vérifié par les tests.', badge('SATISFAIT')],
      ['R-02 — packs réglementaires réels', 'Aucun pack publié ; couverture/lacunes déclarées (EX-10).', badge('INCONNU')],
      ['R-05/06 — interfaces et réseaux prouvés', 'Interfaces candidates non dimensionnées.', badge('INCONNU')],
      ['R-09/10 — coûts confrontés au marché', 'Prix DEMO fictifs d\'archive uniquement (J-003).', badge('INCONNU')]
    ];
    cConv.appendChild(table(['Sujet (référence corpus)', 'État dans v0.5', 'Statut'], lignesConv));
    frag.appendChild(cConv);

    var cArch = carte('Archives et sources');
    cArch.appendChild(el('p', null, 'Le référentiel v0.3 (master spec, registre des décisions, audit, recherches, inventaire) est préservé sans modification à la racine du dépôt. Les dossiers 02 à 17 restent intacts.'));
    cArch.appendChild(el('p', null, 'Les prototypes historiques v0.1 à v0.4 (SOURCES_ORIGINALES/ON_EST_TOUT_BIEN_WORK_HANDOFF/15_PROTOTYPES_LOGICIEL/) ont été restaurés depuis l\'archive de restauration : les 34 fichiers du handoff correspondent exactement aux tailles et empreintes SHA-256 de l\'INVENTAIRE_ET_VERIFICATIONS_v0.3.md (vérification automatique dans les tests). Les prototypes restent des archives de référence : le noyau v0.5 ne les imite pas et n\'importe pas leurs défauts (A-11 à A-18, J-001 à J-005) ; la matrice de coagulation est dans v05_coagulation/docs/MATRICE_PROTOTYPES_et_VERIFICATION.md.'));
    cArch.appendChild(el('p', 'note', 'Résultat du moteur : ' + modele.meta.moteur_version + ' · décisions respectées : ' + modele.meta.decisions_respectees.join(', ') + '.'));
    frag.appendChild(cArch);

    var cSuite = carte('Prochaines étapes proposées (ETAT_ACTUEL.md)');
    var ol = el('ol');
    [
      'Enrichir le modèle géométrique : ouvertures positionnées, tolérances et jeux (EX-06), variations de travées par façade.',
      'Formaliser les interfaces candidates comme objets de données (EX-08) reliés aux composants du catalogue.',
      'Introduire des variantes d\'affectation d\'espaces et le comparatif multi-familles de FAMILLE 95 (au moins cinq familles distinctes).',
      'Préparer l\'import contrôlé de packs de règles et de coûts (EX-14) avec rejet de clés dangereuses.',
      'Historique/annuler-refaire et sauvegarde locale versionnée (EX-13/15).'
    ].forEach(function (txt) { ol.appendChild(el('li', null, txt)); });
    cSuite.appendChild(ol);
    frag.appendChild(cSuite);

    return frag;
  }

  /* ───────── Vue Variantes (vague D — familles de plans) ───────── */
  function vueVariantes(donnees, dessinerPlan) {
    var frag = document.createDocumentFragment();

    var cIntro = carte('Familles de plans — comparaison sans score (D-003)');
    cIntro.appendChild(el('p', 'note', 'Sept familles de plans distinctes pour le même programme FAMILLE 95, toutes contraintes à la trame D-004 : variation de travée (B10/B12/B14), de nombre de niveaux, de répartition de la grille (v0.5.5), de travées mixtes par façade (V05-014) et d\'extension en annexe basse (V05-015, DEMO — étude dédiée requise, aucun droit à construire garanti, MASTER §13/§15). Chaque variante passe par le modèle commun complet (géométrie, métrés, règles, économie DEMO). Comparaison multi-axes : aucun score, aucune hiérarchie automatique — le choix reste humain (N-009, EX-17).'));
    frag.appendChild(cIntro);

    var variantes = OETB.Variantes.generer(donnees);
    var cTableau = carte('Variantes générées — ' + variantes.length + ' familles');
    var lignes = variantes.map(function (v) {
      if (!v.ok) {
        return [v.libelle_fr, badge('INCONNU'), 'Entrée refusée par le noyau : ' + v.erreur, '—', '—', '—', '—', '—', '—'];
      }
      var r = v.resume;
      var utile = el('td', 'nombre', fmt(r.utile_m2) + ' m²');
      var ligne = [
        el('strong', null, v.libelle_fr),
        r.geometrie_version,
        utile,
        el('td', 'nombre', fmt(r.emprise_m2) + ' m²'),
        el('td', 'nombre', fmt(r.cout_direct_demo, 'EUR')),
        el('td', 'nombre', r.nb_chambres + (r.nb_chambres_manquantes > 0 ? ' (manque ' + r.nb_chambres_manquantes + ')' : '')),
        el('td', 'nombre', r.duree_montage_jours === null ? '—' : r.duree_montage_jours + ' j'),
        badge(r.surf_utile_statut || 'INCONNU'),
        r.mode_autorise + ' · ' + r.nb_blocages + ' blocage(s) dur(s)'
      ];
      return ligne;
    });
    cTableau.appendChild(table(['Famille', 'Géométrie', 'Utile', 'Emprise', 'Coût direct DEMO', 'Chambres', 'Montage', 'Surface programme', 'Verdict'], lignes));
    cTableau.appendChild(el('p', 'note', 'Aucune variante n\'est « constructible » : le verdict reste EXPLORATION tant que les blocages durs (sécurité incendie, réglementaire) ne sont pas traités par des procédures externes documentées (EX-11, D-013). Le coût est DEMO (J-003).'));
    frag.appendChild(cTableau);

    var cPlans = carte('Plans côte à côte — niveau 0 (v0.5.9, vague H)');
    cPlans.appendChild(el('p', 'note', 'Le plan de niveau 0 de chaque variante, dessiné par le même moteur que la vue Géométrie. Même échelle d\'affichage, pas de hiérarchie : aucun plan n\'est mis en avant (D-003). Une variante refusée par le noyau reste signalée honnêtement, sans plan.'));
    var rangee = el('div', 'plans-cote-a-cote');
    var nbPlansDessines = 0;
    variantes.forEach(function (v) {
      var bloc = el('div', 'plan-mini-bloc');
      bloc.appendChild(el('strong', null, v.libelle_fr));
      if (!v.ok) {
        bloc.appendChild(el('p', 'note', 'Plan indisponible : entrée refusée par le noyau — ' + v.erreur));
      } else {
        var canvas = el('canvas', 'plan plan-mini');
        canvas.width = 360;
        canvas.height = 220;
        bloc.appendChild(canvas);
        bloc.appendChild(el('p', 'note', 'Géométrie ' + v.resume.geometrie_version + ' — utile ' + fmt(v.resume.utile_m2) + ' m², coût DEMO ' + fmt(v.resume.cout_direct_demo, 'EUR') + ' (aucun score).'));
        if (typeof dessinerPlan === 'function') {
          dessinerPlan(canvas, v.modele.geometrie, 0);
          nbPlansDessines += 1;
        }
      }
      rangee.appendChild(bloc);
    });
    cPlans.appendChild(rangee);
    frag.appendChild(cPlans);

    var cDetails = carte('Descriptions des familles');
    variantes.forEach(function (v) {
      cDetails.appendChild(el('p', null, v.libelle_fr + ' — ' + v.description + (v.ok ? ' (géométrie ' + v.resume.geometrie_version + ')' : '')));
    });
    frag.appendChild(cDetails);

    return frag;
  }

  OETB.Vues = {
    vueProgramme: vueProgramme,
    vueGeometrie: vueGeometrie,
    vueComposants: vueComposants,
    vueRegles: vueRegles,
    vueEconomie: vueEconomie,
    vueEtat: vueEtat,
    vueVariantes: vueVariantes
  };
})(typeof window !== 'undefined' ? window : globalThis);
