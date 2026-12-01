# On est tout bien — Instructions aux agents de développement

Objectif : préparer puis développer par étapes une version logicielle v0.5 de convergence (« Coagulation »). Le référentiel documentaire historique est en v0.3 ; le dernier prototype historique est en v0.4.

## Mise à jour v0.5 — Coagulation (premier noyau livré)

La première étape de convergence est réalisée dans `v05_coagulation/` : noyau géométrique déterministe, modèle de données commun, moteur d'évaluation de règles, économie à cinq objets, interface web française, tests automatiques (53 cas, commande `node v05_coagulation/tests/lanceur.mjs`). L'état détaillé et les prochaines étapes sont dans [ETAT_ACTUEL.md](ETAT_ACTUEL.md) ; l'architecture est décrite dans `v05_coagulation/docs/ARCHITECTURE_v0.5.md`.

Règles additionnelles pour toute IA reprenant le travail :
- Travailler dans `v05_coagulation/` ou un espace suivant numéroté ; ne jamais modifier les archives racine ni les données canoniques JSON sans test de synchronisation (`node v05_coagulation/outils/sync_donnees.mjs`).
- Toute nouvelle fonction entre avec ses tests ; toute divergence géométrie/métrés/coûts est une régression de A-13 et doit être rejetée par les tests.
- Les hypothèses de démonstration (épaisseurs, dimensions fabriquées, affectation d'espaces, prix) restent marquées DEMO/A_VÉRIFIER et ne quittent ce statut qu'avec une preuve typée (N-003).
- Les prototypes historiques v0.1–v0.4 sont absents du dépôt à la date de cette livraison ; ne pas les réinventer, chercher les originaux (empreintes dans INVENTAIRE_ET_VERIFICATIONS_v0.3.md).

## Mise à jour v0.5.1 — archives restaurées, vérification indépendante, CI

- Les archives manquantes ont été **restaurées** (`SOURCES_ORIGINALES/ON_EST_TOUT_BIEN_WORK_HANDOFF/`, 34 fichiers + `PROMPT_MAITRE_ORIGINAL.txt`) et **vérifiées automatiquement** : 34/34 SHA-256 et tailles conformes à l'inventaire, testé à chaque exécution (`tests/cas/archives.test.js`).
- La vérification indépendante du noyau a corrigé trois incohérences dimensionnelles de la 0.5.0 (surface utile, métré des cloisons, facturation des panneaux au m²) — détails et valeurs dans `v05_coagulation/docs/MATRICE_PROTOTYPES_et_VERIFICATION.md` §5 ; références V05-006/007/008 dans ETAT_ACTUEL.md.
- Valeurs de référence FAMILLE 95 v0.5.2 : utile **100,82 m²** (NON_SATISFAIT honnête sur 90–100 : excès de granularité, bornes non ajustées), coût direct DEMO **36 333,60 €** (vague A incluse), verdict inchangé (EXPLORATION, 2 blocages durs).
- **Vague A de coagulation (v0.5.2)** : portes intérieures dérivées des espaces, lots réseaux forfaitaires, durée de montage estimée (coefficients DEMO A_VÉRIFIER) — réintégration des métrés perdus du prototype v0.1, dans le modèle de données commun ; nouveaux prix sourcés `HYPOTHESE_DEMO_V051`.
- La CI GitHub Actions (`.github/workflows/tests.yml`) exécute les 57 tests à chaque push/pull request.
- Pour toute reprise de fonction : consulter la matrice de coagulation (même doc, §3–4) avant d'écrire du code ; réintégrer par le modèle de données commun, avec statuts et tests.

## Mise à jour v0.5.9 — vague H : plans côte à côte dans la vue Variantes

- **Plans côte à côte (UI uniquement, aucun changement de noyau ni de données)** : la vue Variantes affiche sous le tableau de comparaison une rangée de mini-canvas (360×220), un par variante calculée, dessinés par le MÊME moteur que la vue Géométrie (`vueVariantes(donnees, dessinerPlan)` ; `app.js` passe `dessinerPlan` en second argument).
- **Toujours sans score ni hiérarchie (D-003, N-009, EX-17)** : ordre des familles inchangé, aucune mise en avant, la légende de chaque plan rappelle « aucun score » ; une variante refusée par le noyau est signalée honnêtement à la place de son plan.
- CSS : `.plans-cote-a-cote` / `.plan-mini-bloc` / `canvas.plan-mini`. Vérifié par le harnais de fumée (7 mini-canvas dessinés). Tests noyau inchangés : **108 cas** (la vue ne touche pas au DOM testé par les tests noyau).

## Mise à jour v0.5.8 — vague G : volume d'extension (annexe basse)

- **Extension (annexe basse optionnelle, V05-015, PROVISOIRE)** : `Geometrie.deriver(entrees, trame, { extension_surface_m2: <n>, extension_profondeur_m: <p> })` — annexe d'UN niveau rattachée à la façade est (opposée à l'entrée), profondeur cadrée [2,4 ; 6,0] m et multiple du pas P, longueur = surface / profondeur. Surfaces, métrés, ouvertures et coûts dérivés honnêtement : murs exposés (2×L + P) × hauteur (mur partagé non compté), fenêtres d'annexe au pas (2 par long pan), espace « Extension (annexe basse) » sans cellules → +1 porte de liaison, **toiture = dernier niveau + annexe** (elle ne couvre qu'un niveau), version suffixée `-EXT<surface>`.
- **Garde-fou corpus (MASTER §13/§15, D-013)** : l'extension est une priorité de programme FAMILLE 95 « restent à préciser » — **le preset de référence ne l'active PAS** ; `geometrie.extension` porte `nature: 'ANNEXE_BASSE_SIMULATION'`, `statut: 'DEMO'` et une note « étude dédiée requise ; aucun futur droit à construire n'est garanti ». Simulation ≠ validation, jamais constructible.
- Exercé de bout en bout par une **septième famille de plans** `PLAN-EXTENSION` (compacte 2×2 + annexe 12 m², profondeur 3,0 m) : utile 112,82 m², PROG-SURF-UTILE honnêtement NON_SATISFAIT, coût direct DEMO 40 739,60 €, verdict EXPLORATION.
- Options transmises par `Modele.construire` depuis les entrées (comme grille/travées mixtes — les options de `deriver` sont lues dans le 3e argument). Tests : **108 cas** (9 nouveaux dans `tests/cas/extension.test.js`), tous réussis ; preset inchangé (utile 100,82 m², 36 333,60 €).

## Mise à jour v0.5.7 — vague F : géométrie v2 suite (travées mixtes par façade)

- **Travées mixtes (V05-014, PROVISOIRE)** : `Geometrie.deriver(entrees, trame, { travees_mixtes: [b1, …], profondeurs_mixtes: [p1, …] })` — une largeur de travée par colonne (façades sud/nord) et une profondeur par ligne (façades ouest/est), chaque valeur tirée de la trame D-004 (B10/B12/B14 ; profondeurs dans les limites, multiples du pas P — rejet explicite sinon). Longueur, largeur, emprise, aire de niveau, cloisons et ouvertures positionnées dérivées des sommes et du pas réel de chaque module ; version `G-TM<b1+…>-<p1+…>-…` quand mixte, format inchangé sinon (non-régression testée).
- Une liste fixe cols (resp. rows) à sa longueur ; sans grille explicite, l'axe restant est complété de façon conservatrice (aire de cellule minimale). Incohérence liste/grille rejetée avec erreur explicite.
- **Aires réelles par espace** : chaque espace porte désormais `aire_m2` (somme des aires de ses cellules b_col × p_ligne) ; `aire_cellule_min_m2` reste honnête. Sans liste, comportement identique à l'avant.
- Exercé de bout en bout par une **sixième famille de plans** `PLAN-TRAVEES-MIXTES` (B10+B12, grille 2×2, deux niveaux) : utile 92,30 m² — première évaluation **SATISFAIT** sur PROG-SURF-UTILE (90–100), coût direct DEMO 35 563,20 €, verdict toujours EXPLORATION, jamais constructible (D-013).
- Tests : **99 cas** (9 nouveaux dans `tests/cas/travees_mixtes.test.js`), tous réussis ; valeurs de référence du preset inchangées (utile 100,82 m², 36 333,60 €).

## Mise à jour v0.5.6 — vague E : import contrôlé de packs de règles (EX-14)

- **Import de packs de règles JSON (V05-013, PROVISOIRE)** : module noyau `app/js/noyau/regles_vivantes.js` (`OETB.ReglesVivantes`), sur le modèle des coûts vivants (v0.5.3). Schéma natif `oetb-pack-regles-v0.5` : `nom` + `regles` avec id, severity, status (DRAFT/REVIEWED/VALIDATED/RETIRED), entree (chemin de valeur), logique (types `donnees_presentes`, `entre_bornes`, `max`, `min`, `min_ref`, `inclut`), message, remedies, **source_refs (tableau non vide — toute affirmation porte sa source)**.
- **Garde-fou central (EX-10, EX-11, N-002)** : une règle HARD_SAFETY ou HARD_REGULATORY n'est **JAMAIS importable** — quarantaine motivée ; un import ne peut ni créer ni résoudre un blocage dur. Sécurité et réglementaire passent uniquement par des procédures documentées et publiées.
- Quarantaine motivée pour toute règle invalide (sévérité/statut inconnus, type de logique non reconnu, bornes inversées, remedies non tableau, source_refs vide) ; les règles valides d'un même pack sont quand même appliquées. Doublon d'id : seule la première entrée compte. Clés dangereuses → rejet total (S-09). Schéma inconnu/absent → rejet (EX-14).
- Traçabilité : chaque règle appliquée porte `pack_source: 'PACK_IMPORT:<nom>'` + `date_application` ; remplacement-par-id ou ajout dans le pack effectif ; **le pack canonique `OETB.DONNEES.pack_regles_demo` n'est jamais mute** ; `Regles.evaluerRegle` expose `pack_source` ; `Modele.construire` ajoute `meta.base_regles {mode, packs}` et expose désormais `geometrie.surfaces.emprise_m2.valeur` aux entrées de règles. UI : seconde barre d'import persistante (auditeurs enregistrés une seule fois — A-18), carte « Packs de règles vivants » en lecture seule dans la vue Règles, colonne Source du tableau avancé.
- Tests : **90 cas** (8 nouveaux dans `tests/cas/regles_import.test.js`), tous réussis ; valeurs de référence FAMILLE 95 inchangées. Pack d'exemple : `app/data/exemples/pack_regles_exemple_v05.json` (règle PREFERENCE fictive, J-003).

## Mise à jour v0.5.5 — vague D : géométrie v2 (première partie)

- **Override de grille (V05-012, PROVISOIRE)** : `Geometrie.deriver(entrees, trame, { grille: {cols, rows} })` — entiers ≥ 1, rejet explicite sinon ; la grille la plus carrée reste le comportement par défaut (preset FAMILLE 95 identique : utile 100,82 m², 36 333,60 € — régression gardée par test). `Modele.construire` transmet `entrees.grille`.
- **Ouvertures positionnées** : `geometrie.ouvertures_positionnees` (DEMO A_VÉRIFIER) — une fenêtre par module de façade (rythme F) centrée, porte d'entrée à 0,65 × largeur sur la façade ouest, appui 1,0 m (nouvelle clé `fenetre_appui_demo_m` dans `dimensions_fabriquees_demo`, donnees.js régénéré). Le plan canvas dessine ces positions réelles.
- **Familles de plans** : `Variantes.generer(donnees)` (`app/js/noyau/variantes.js`) — cinq familles (compacte, linéaire 1×4, plain-pied 2×4 N1, B10 3×2, B14 2×2) passant chacune par le modèle commun complet ; vue « Variantes » (comparaison multi-axes **sans score**, D-003/N-009/EX-17 ; verdicts honnêtes ; variante refusée signalée, jamais écartée en silence).
- Tests : **82 cas** (6 nouveaux dans `tests/cas/variantes.test.js`), tous réussis ; valeurs de référence du preset inchangées.

## Mise à jour v0.5.4 — vague C : lecture du verdict

- **Regroupement par cœurs (V05-011, PROVISOIRE)** : `Regles.grouperParCoeur(evaluations)` — préfixes de règles (PROG-/TRAME-/SEC-/REG-/MAINT-/ECO-) → six cœurs (programme d'usage, trame D-004, sécurité incendie, réglementaire, maintenance, économie) ; préfixe inconnu → « non classé », jamais perdu. Statut d'un cœur = pire statut de ses règles : résumé de lecture, **jamais un score global** (D-003).
- **« Prochaine action utile »** : `Regles.prochaineActionUtile(evaluation)` — dérivée uniquement des remèdes déjà déclarés par le pack : blocage dur → remède du blocage (jamais de contournement, EX-11/N-002) ; sinon INCONNU → donnée à réunir (EX-02) ; sinon NON_SATISFAIT → remède interne ; sinon → figer la variante et lancer les études externes (D-013 : jamais un feu vert constructif).
- **UI** : la vue Règles montre toujours verdict + prochaine action + cœurs ; le tableau détaillé passe derrière le bouton **« Mode avancé »** (élément persistant de l'en-tête, auditeur enregistré une seule fois — A-18).
- Tests : **76 cas** (8 nouveaux dans `tests/cas/verdict_lecture.test.js`), tous réussis ; valeurs de référence FAMILLE 95 inchangées.

## Mise à jour v0.5.3 — vague B : coûts vivants

- **Import de packs de coûts JSON (V05-010, PROVISOIRE)** : module noyau `app/js/noyau/couts_vivants.js` (`OETB.CoutsVivants`), barre d'import persistante dans `app/index.html` (auditeurs enregistrés une seule fois — leçon A-18 ; rendu DOM sans innerHTML — A-17).
- Schéma natif `oetb-pack-couts-v0.5` : `nom` + `prix_unitaires` [{composant_id, valeur > 0, unite ∈ EUR/u, EUR/m2, EUR/lot}] ; exemple livré dans `app/data/exemples/pack_couts_exemple_v05.json` (valeurs DEMO).
- Schémas héritage v0.3/v0.4 reconnus et **archivés, jamais appliqués** (pas de correspondance honnête au catalogue — D-013 ; eco_index archivé avec note J-001/D-015).
- Garde-fous testés : clés dangereuses → rejet total (S-09) ; entrées invalides → quarantaine motivée, entrées valides quand même appliquées ; **la base canonique `OETB.DONNEES.couts_demo` n'est jamais mutee** ; persistance `localStorage` dégradée en mémoire (Node, D-002).
- Traçabilité : chaque prix remplacé porte `source: 'PACK_IMPORT:<nom>'` + horodatage ; le modèle expose `meta.base_couts` {mode, packs} ; historique d'imports affiché dans la vue Économie.
- Tests : **68 cas** (9 nouveaux dans `tests/cas/couts_vivants.test.js`), tous réussis ; valeurs de référence FAMILLE 95 inchangées (utile 100,82 m², coût canonique DEMO 36 333,60 €).

Le reste de ce fichier décrit la mission initiale, inchangée.

## Lecture initiale
1. README_v0.3.md
2. MASTER_SPEC_ON_EST_TOUT_BIEN_v0.3.md
3. REGISTRE_DECISIONS_v0.3.md
4. AUDIT_ON_EST_TOUT_BIEN_v0.3.md
5. RECHERCHES_ET_ROADMAP_v0.3.md
6. INVENTAIRE_ET_VERIFICATIONS_v0.3.md
7. SOURCES_ORIGINALES/ON_EST_TOUT_BIEN_WORK_HANDOFF/ : instructions historiques, schémas JSON et prototypes, en particulier 15_PROTOTYPES_LOGICIEL/habitat_clair_v0.4_offline.html.

## Contraintes
- Préserver les sources historiques et le référentiel v0.3 sans modifications ; créer les nouveaux fichiers dans un espace distinct.
- Traiter les décisions historiques comme références et les propositions N comme non validées. Ne pas inventer de preuve ni de validation constructive.
- Identifier les fonctions effectivement implémentées avant de les refaire. Distinguer implémentation, hypothèse et proposition.
- Privilégier un logiciel web local, sans API payante ni dépendance à un service distant. HTML/CSS/JavaScript/JSON sont une préférence initiale, pas une décision historique.
- Unifier géométrie, surfaces, quantités et coûts à partir d'un modèle commun. Utiliser FAMILLE 95 comme cas de test conceptuel, sans le déclarer constructible.
- Procéder par petites modifications testables. Documenter les décisions, les limites, les tests réellement exécutés et leurs résultats.
- Maintenir ETAT_ACTUEL.md pour que la prochaine IA puisse reprendre le projet.
- Ne pas publier, déployer, activer de service payant ou fusionner une proposition sans accord humain.

## Première mission
Lire les sources prioritaires, inventorier les fonctions du dernier prototype et leurs dépendances, produire ETAT_ACTUEL.md et un plan de convergence priorisé avec critères de réussite. Identifier les arbitrages nécessaires ; ne pas lancer de réécriture majeure. Préparer une proposition de modification limitée et réversible.
