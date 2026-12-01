# On est tout bien — ÉTAT_ACTUEL

- **Version :** v0.5.9 — Coagulation (restauration des archives, vérification indépendante, CI, vague A : métrés perdus, vague B : coûts vivants, vague C : lecture du verdict, vague D : géométrie v2 — ouvertures positionnées et familles de plans, vague E : import contrôlé de packs de règles, vague F : géométrie v2 suite — travées mixtes par façade, vague G : volume d'extension — annexe basse, vague H : plans côte à côte dans la vue Variantes).
- **Date :** branche `vibe/v0.5-coagulation-9afb9c`, après restauration des archives et corrections de la vérification indépendante.
- **Statut :** noyau géométrique + modèle de données commun + interface web + tests automatiques + intégrité d'archives vérifiée + CI GitHub Actions. Aucune validation constructive. Aucun domaine série. Rien n'est déclarable constructible (D-013).
- **Prochaine IA :** lire AGENTS.md, ce fichier, puis MASTER_SPEC_ON_EST_TOUT_BIEN_v0.3.md. Ne pas modifier les archives racine.

## 1. Ce qui existe maintenant

### 1.1 Archives préservées (non modifiées)
- Référentiel documentaire v0.3 complet à la racine : MASTER_SPEC, REGISTRE_DECISIONS, AUDIT, RECHERCHES_ET_ROADMAP, INVENTAIRE_ET_VERIFICATIONS, README_v0.3.
- Dossiers 02_TRAME à 17_ROADMAP inchangés (ontologie, règles, composants, économie, UX, R&D, décisions D-001→D-015, propositions N-001→N-012).

### 1.2 Archives restaurées (v0.5.1) — anciens manques résolus
- `SOURCES_ORIGINALES/ON_EST_TOUT_BIEN_WORK_HANDOFF/` : **restauré** depuis `OETB_SOURCES_A_RESTAURER.zip` (arborescence originale conservée).
- `15_PROTOTYPES_LOGICIEL/` : les quatre prototypes HTML (v0.1→v0.4) et les deux packs d'exemple sont **de retour**. **34/34 fichiers conformes** aux tailles et SHA-256 de INVENTAIRE_ET_VERIFICATIONS_v0.3.md, aucun fichier hors inventaire ; vérification automatisée dans `tests/cas/archives.test.js` (2 cas, Node uniquement).
- `PROMPT_MAITRE_ORIGINAL.txt` et l'archive ZIP de restauration sont conservés au dépôt.
- Conséquence : l'analyse fonctionnelle directe des prototypes est désormais possible — voir `v05_coagulation/docs/MATRICE_PROTOTYPES_et_VERIFICATION.md` (matrice conservées/améliorées/absentes/redondantes/à réintégrer + pistes de coagulation).

### 1.3 Application v0.5 — `v05_coagulation/`
Application web locale, en français, sans dépendance, sans API payante, sans base distante (D-002). Ouverture par double-clic sur `v05_coagulation/app/index.html` ; serveur local optionnel.

```
v05_coagulation/
  app/index.html                  interface (7 vues, dont Variantes)
  app/styles/app.css
  app/js/noyau/                   noyau déterministe, testable sans navigateur
    statuts.js                    vocabulaires v0.3 (évaluations EX-02, sévérités, maturités, preuves N-003)
    geometrie.js                  trame D-004 + géométrie canonique + surfaces + affectation d'espaces
    catalogue.js                  métrés dérivés de la géométrie (instances)
    regles.js                     moteur d'évaluation (packs, INCONNU, blocages durs EX-11)
    economie.js                   coût direct DEMO + cinq objets EX-20 (inconnu ≠ zéro EX-21)
    couts_vivants.js              import de packs de coûts JSON (schéma natif + héritages v0.3/v0.4), quarantaine, historique, persistance locale
    variantes.js                  familles de plans distinctes (≥ 5) pour un même programme, comparées sans score (D-003)
    modele.js                     assembleur du modèle commun + validation de cohérence
  app/js/ui/vues.js               vues (DOM construit, pas d'innerHTML sur données dynamiques)
  app/js/app.js                   contrôleur, onglets, plans canvas, export d'étude (EX-12)
  app/data/*.json                 données canoniques (trame, FAMILLE 95, catalogue, pack de règles, coûts)
  app/data/exemples/              packs de coûts et de règles d'exemple (schéma natif v0.5, valeurs DEMO)
  app/data/donnees.js             wrapper généré (outils/sync_donnees.mjs) pour usage double-clic
  tests/lanceur.mjs               lanceur Node (108 cas + synchronisation JSON)
  tests/index.html                mêmes tests dans le navigateur (intégrité d'archives : Node uniquement)
  tests/cas/*.test.js             géométrie, modèle, catalogue, règles, économie, convergence, statuts, données, archives, coûts vivants, lecture du verdict, variantes, packs de règles vivants, travées mixtes
  docs/ARCHITECTURE_v0.5.md       architecture et correspondance corpus ↔ code
  docs/MATRICE_PROTOTYPES_et_VERIFICATION.md  matrice prototypes → v0.5.1 + vérification indépendante + pistes de coagulation
  outils/sync_donnees.mjs         régénération de donnees.js depuis les JSON
```

### 1.4 Convergence réalisée (réponse directe à l'audit)
| Constat v0.3 | Traitement v0.5 |
|---|---|
| A-13 : trois surfaces divergentes dans le prototype v0.4 (8 cellules = 103,68 m² ; volume dessiné 155,52 m² ; coûts sur 95 m²) | Une seule géométrie canonique versionnée (`G-…`) alimente plans, métrés, règles et coûts. Vérifié par tests (`convergence.test.js`). |
| EX-05/N-007 : séparer les surfaces | demandée, brute de cellules, emprise, utile calculée (brute − **emprise** des cloisons, intersections déduites), parois (murs/ouvertures/cloisons **en paroi**/planchers/toiture), fabriquée (panneaux + chute) ; réglementaire = INCONNU non inventé. |
| EX-06 | cote nominale ≠ fabriquée ; épaisseurs et dimensions fabriquées marquées `A_VERIFIER`, chute visible. |
| EX-20/21, A-06, J-003 | cinq objets économiques distincts ; coût direct DEMO (fictif, affiché comme tel) ; coût complet, prix plancher, marge, surplus = INCONNUS avec motifs ; postes sans prix exclus des totaux et listés. |
| EX-02, A-05 | quatre résultats d'évaluation (SATISFAIT/NON_SATISFAIT/INCONNU/NON_APPLICABLE) ; données manquantes → INCONNU avec cause, jamais SATISFAIT. |
| EX-11, N-002, D-013 | règles dures INCONNU/NON_SATISFAIT → blocage constructif ; mode EXPLORATION uniquement ; note explicite anti-contournement. |
| D-003, D-015, J-001/J-004 | aucun score global, aucun eco_index ; vérifié par tests. |
| A-10 | la travée B14 (4,20 m) est acceptée par le noyau. |
| A-11 | maintenabilité : règle INCONNU tant qu'aucune intervention mesurée n'existe. |
| EX-13 | sorties déterministes, versionnées par la géométrie, référencées aux entrées. |

## 2. État des tests

Commande : `node v05_coagulation/tests/lanceur.mjs` → **108 cas, 108 réussis, 0 échec, synchronisation JSON OK** (exécuté sur la livraison v0.5.8). Mêmes tests dans le navigateur : `v05_coagulation/tests/index.html` (le test d'intégrité des archives, qui lit le système de fichiers, ne s'exécute qu'en Node).

Intégration continue : `.github/workflows/tests.yml` exécute le lanceur sur chaque push et pull request (Node 22, sans dépendance).

Couverture : trame (D-004, A-10), géométrie (bornes, multiples de M, déterminisme, six surfaces avec convention utile v0.5.1, EX-06), espaces (FAMILLE 95 : 3 chambres), catalogue (maturités EX-03, métrés dérivés, cloisons en paroi, **vague A : portes intérieures dérivées des espaces, lots réseaux, durée de montage DEMO**), règles (preset, INCONNU, blocages, EX-10, traçabilité de granularité, **vague C : cœurs de règles, prochaine action utile, non-mutation**), économie (référence 36 333,60 EUR DEMO, inconnu ≠ zéro, cohérence d'unités, sensibilité à la géométrie), convergence (A-13, J-003, D-003/D-015, EX-12), statuts (vocabulaires v0.3), **archives (34 SHA-256 vs inventaire, prototypes présents)**, **coûts vivants (vague B : packs natifs, quarantaine, rejet S-09, héritage archivé non appliqué, historique, réinitialisation, base canonique jamais mutee, meta.base_couts)**, **variantes (vague D : override de grille validé, ouvertures positionnées, 5 familles distinctes, comparaison sans score, preset reproduit à l'identique)**, **packs de règles vivants (vague E : import contrôlé EX-14, règle dur jamais importable EX-10/EX-11/N-002, quarantaine motivée, rejet S-09, remplacement tracé par pack_source, remplacement/ajout d'ids, historique, réinitialisation, pack canonique jamais mute, meta.base_regles)**, **travées mixtes (vague F : listes de travées/profondeurs validées contre la trame D-004, dérivation généralisée aux sommes, ouvertures au pas réel de chaque module, aires réelles par espace, grille conservatrice sur l'aire minimale sans grille explicite, non-régression du preset)**.

Limites des tests : aucun test de navigateur automatisé (rendu canvas vérifié par test de fumée minimal hors dépôt) ; aucune validation physique, réglementaire ou économique réelle — par conception (EX-09, jalons G2/G3 non engagés).

## 3. Décisions prises dans cette livraison (à inscrire au registre)

- **V05-001 (PROVISOIRE) :** la trame D-004 reste la trame du noyau ; valeurs et statut inchangés.
- **V05-002 (PROVISOIRE) :** épaisseurs DEMO (façade 0,30 m ; cloison 0,10 m ; plancher 0,30 m ; toiture 0,30 m) et hauteur de niveau 2,70 m — hypothèses A_VÉRIFIER, jamais des tolérances (A-23).
- **V05-003 (PROVISOIRE) :** convention de géométrie canonique : cellule = travée × profondeur ; façade à l'extérieur de la grille ; cloisons sur chaque ligne de grille ; une fenêtre par module de façade (rythme F) par niveau ; une porte d'entrée. Heuristique de démonstration déclarée.
- **V05-004 (PROVISOIRE) :** JSON = source canonique des données ; `donnees.js` généré pour le double-clic, avec test de synchronisation.
- **V05-005 (PROVISOIRE) :** export unique disponible = « export d'étude » identifié ; pas d'export de production (EX-12).

- **V05-006 (PROVISOIRE, v0.5.1) :** convention de surface utile : utile = brute − emprise au sol des cloisons (intersections déduites). La version 0.5.0 soustrayait par erreur un volume (m³). Le métré des cloisons est la surface de paroi (une face, L×h×niveaux). La vérification indépendante et les valeurs corrigées sont tracées dans `v05_coagulation/docs/MATRICE_PROTOTYPES_et_VERIFICATION.md` §5.
- **V05-007 (PROVISOIRE, v0.5.1) :** cohérence d'unités des coûts : un prix EUR/m² s'applique à la surface dérivée, un prix EUR/u à la quantité d'unités ; jamais un mélange.
- **V05-008 (PROVISOIRE, v0.5.1) :** les archives restaurées sont vérifiées automatiquement (SHA-256 contre l'inventaire) à chaque exécution des tests ; les prototypes restent des archives de référence, jamais un code à copier.
- **V05-009 (PROVISOIRE, v0.5.2 — vague A) :** réintégration des métrés perdus du prototype v0.1 : portes intérieures dérivées des espaces (une porte par espace fermé ; séjour-cuisine supposé ouvert sur la circulation — heuristique DEMO), lots réseaux forfaitaires (électricité, ventilation, plomberie, concentrés au noyau D-005) et durée de montage estimée (coefficients DEMO A_VÉRIFIER, base 2D). Les prix des nouveaux composants portent la source `HYPOTHESE_DEMO_V051` (jamais ARCHIVE à tort).
- **V05-011 (PROVISOIRE, v0.5.4 — vague C) :** lecture du verdict (héritage v0.4, sans changement de moteur) : les évaluations sont regroupées par **cœurs** (`Regles.grouperParCoeur`, préfixes de règles → programme, trame, sécurité incendie, réglementaire, maintenance, économie ; préfixe inconnu → « non classé », jamais perdu) ; le statut d'un cœur est le **pire statut** de ses règles — résumé de lecture, jamais un score global (D-003) ; une **« prochaine action utile »** (`Regles.prochaineActionUtile`) est dérivée uniquement des remèdes déjà déclarés par le pack (blocage dur → remède du blocage, sans contournement EX-11/N-002 ; sinon INCONNU → donnée à réunir EX-02 ; sinon NON_SATISFAIT → remède interne ; sinon → figer la variante et lancer les études externes, D-013). UI : carte prochaine action + cœurs toujours visibles, tableau détaillé derrière le **mode avancé** (bouton persistant, auditeur unique — A-18). coûts vivants : import local de packs JSON (schéma natif `oetb-pack-couts-v0.5` : `nom` + `prix_unitaires` {composant_id, valeur > 0, unite ∈ EUR/u, EUR/m2, EUR/lot}) ; schémas héritage `habitat-vivant-cost-pack-v0.3` et `habitat-clair-cost-pack-v0.4` reconnus et **archivés, jamais appliqués** (pas de correspondance honnête au catalogue — D-013 ; eco_index archivé avec note J-001/D-015) ; clés dangereuses (`__proto__`, `constructor`, `prototype`) → rejet total (S-09) ; entrées invalides → quarantaine motivée, entrées valides quand même appliquées ; chaque prix remplacé porte `source: 'PACK_IMPORT:<nom>'` + horodatage ; historique d'import journalisé ; persistance `localStorage` dégradée en mémoire si indisponible (Node, D-002) ; **la base canonique `OETB.DONNEES.couts_demo` n'est jamais mutee** — `appliquer()` travaille sur copie profonde et `coutsEffectifs()` choisit la base. Un pack appliqué reste local au navigateur (aucune écriture au dépôt).

- **V05-012 (PROVISOIRE, v0.5.5 — vague D) :** géométrie v2 : (a) **override de grille** — `Geometrie.deriver` accepte une grille {cols, rows} explicite (entiers ≥ 1, rejet sinon) pour les familles de plans ; la trame D-004 reste la contrainte et les conséquences (surfaces, règles) sont évaluées honnêtement ; sans override, la grille la plus carrée est choisie comme avant (régression gardée par test : preset identique, utile 100,82 m², 36 333,60 €) ; (b) **ouvertures positionnées** — `geometrie.ouvertures_positionnees` : une fenêtre par module de façade (rythme F) centrée dans le module, porte d'entrée à 0,65 × largeur sur la façade ouest, appui 1,0 m (DEMO A_VÉRIFIER, ajouté à `dimensions_fabriquees_demo`) ; le plan canvas dessine ces positions réelles ; (c) **familles de plans** — `Variantes.generer(donnees)` : cinq familles (compacte référence, linéaire 1×4, plain-pied 2×4 N1, petite travée B10, grande travée B14) passant chacune par le modèle commun complet ; comparaison multi-axes (utile, emprise, coût DEMO, chambres, montage, verdict) **sans score et sans hiérarchie automatique** (D-003, N-009, EX-17) ; une variante refusée par le noyau est signalée, jamais écartée en silence.

- **V05-013 (PROVISOIRE, v0.5.6 — vague E) :** import contrôlé de packs de règles (EX-14, sur le modèle des coûts vivants V05-010) : module noyau `app/js/noyau/regles_vivantes.js` (`OETB.ReglesVivantes`), schéma natif `oetb-pack-regles-v0.5` (`nom` + `regles` {id, severity, status, entree, logique, message, remedies, **source_refs (traçabilité obligatoire)**}) ; **garde-fou central : une règle HARD_SAFETY ou HARD_REGULATORY n'est JAMAIS importable** (quarantaine motivée EX-10/EX-11/N-002 — un import ne peut ni créer ni résoudre un blocage dur, seule une procédure documentée et publiée peut traiter sécurité/réglementaire) ; règle invalide (sévérité/statut/logique/bornes/remedies/source_refs) → quarantaine motivée, règles valides quand même appliquées ; doublon d'id dans un pack → seule la première entrée compte ; clés dangereuses → rejet total (S-09) ; schéma inconnu/absent → rejet (EX-14) ; règle appliquée tracée par `pack_source: 'PACK_IMPORT:<nom>'` + `date_application`, remplacement-par-id ou ajout dans le pack effectif ; pack canonique `OETB.DONNEES.pack_regles_demo` jamais mute ; `meta.base_regles {mode, packs}` dans le modèle ; la valeur `geometrie.surfaces.emprise_m2.valeur` est désormais exposée aux entrées de règles ; historique journalisé + persistance `localStorage` dégradée en mémoire si indisponible (Node, D-002). Un pack appliqué reste local au navigateur.

- **V05-014 (PROVISOIRE, v0.5.7 — vague F) :** géométrie v2 suite — **travées mixtes par façade** : `Geometrie.deriver(entrees, trame, { travees_mixtes: [b1, b2, …], profondeurs_mixtes: [p1, …] })` — une largeur de travée par colonne (façades sud/nord) et une profondeur par ligne (façades ouest/est), chaque valeur **tirée de la trame D-004** (B10/B12/B14 ; profondeurs dans les limites et multiples du pas P, rejet explicite sinon) ; longueur, largeur, emprise, aire de niveau, cloisons et ouvertures positionnées dérivées des **sommes** et du **pas réel de chaque module** (version `G-TM<b1+…>-<p1+…>-…` quand mixte, inchangée sinon) ; une liste fixe cols (resp. rows) à sa longueur — sans grille explicite, l'axe restant est complété de façon **conservatrice** (aire de cellule minimale) ; **aires réelles par espace** (`aire_m2` = Σ des cellules b_col × p_ligne) et `aire_cellule_min_m2` honnêtes ; incohérence liste/grille rejetée. Exercée de bout en bout par une sixième famille de plans `PLAN-TRAVEES-MIXTES` (B10+B12, 2×2 N2 : utile 92,30 m² — première évaluation SATISFAIT sur PROG-SURF-UTILE 90–100, coût DEMO 35 563,20 €, verdict toujours EXPLORATION). Aucune règle contournée, aucune validation inventée.

- **V05-015 (PROVISOIRE, v0.5.8 — vague G) :** géométrie v2 suite — **volume d'extension (annexe basse optionnelle)** : `Geometrie.deriver(entrees, trame, { extension_surface_m2: <n>, extension_profondeur_m: <p> })` — annexe basse d'UN niveau, rattachée à la façade est (opposée à l'entrée), profondeur cadrée [2,4 ; 6,0] m et multiple du pas P (rejet/cadrage explicite), longueur = surface demandée / profondeur (arrondie au pas), **garde-fou corpus : l'extension est une priorité de programme FAMILLE 95 « restent à préciser » (MASTER §13) — le preset de référence NE l'active PAS** ; `geometrie.extension` porte `nature: 'ANNEXE_BASSE_SIMULATION'`, `statut: 'DEMO'` et une note rappelant MASTER §15/D-013 (« étude dédiée requise, aucun futur droit à construire n'est garanti ») ; dérivations honnêtes : emprise/brute/utile augmentées de l'emprise d'annexe, murs extérieurs + (2×L + P) × hauteur (3 côtés exposés, mur partagé non compté), planchers + extEmprise, **toiture = dernier niveau + annexe** (une seule toiture, la toiture ne couvre qu'un niveau), fenêtres d'annexe positionnées au pas (2 par long pan, `cote: 'sud-annexe'` ou `'nord-annexe'`), espace « Extension (annexe basse) » sans cellules → +1 porte de liaison ; version suffixée `-EXT<surface>` ; options transmises par `Modele.construire` depuis les entrées. Exercée de bout en bout par une septième famille de plans `PLAN-EXTENSION` (compacte 2×2 + annexe 12 m², profondeur 3,0 m : utile 112,82 m², PROG-SURF-UTILE honnêtement NON_SATISFAIT, coût DEMO 40 739,60 €, verdict EXPLORATION, jamais constructible). 9 cas de tests dédiés (`extension.test.js`). Aucune règle contournée, aucune validation inventée, données canoniques inchangées (option de dérivation, pas une donnée).

Aucune de ces décisions ne prétend remplacer une décision D historique ; toutes sont réversibles et documentées.

## 4. Prochaines étapes (priorisées)

1. **~~Restaurer les archives manquantes~~ — FAIT en v0.5.1** (34/34 SHA-256 vérifiés, tests automatiques) ; **~~vague A de coagulation~~ — FAIT en v0.5.2** (portes intérieures, lots réseaux, durée de montage) ; **~~vague B — coûts vivants~~ — FAIT en v0.5.3** (import de packs JSON, héritages archivés, historique, persistance locale) ; **~~vague C — lecture du verdict~~ — FAIT en v0.5.4** (cœurs de règles, prochaine action utile, mode avancé) ; **~~géométrie v2 (première partie)~~ — FAIT en v0.5.5** (ouvertures positionnées, override de grille, cinq familles de plans comparées) ; **~~import contrôlé de packs de règles (EX-14)~~ — FAIT en v0.5.6** (quarantaine motivée, règles dures jamais importables EX-10/EX-11/N-002, pack canonique jamais mute). **~~Travées mixtes par façade~~ — FAIT en v0.5.7** (vague F, V05-014). **~~Volume d'extension (annexe basse)~~ — FAIT en v0.5.8** (vague G, V05-015 ; preset non activé, garde-fou MASTER §13/§15 affiché). Prochaine action de ce fil : **comparaison de variantes avec plans côte à côte** dans la vue Variantes.
2. **Géométrie v2 — reste à faire** : ~~variété de travées par façade~~ — FAIT en v0.5.7 (V05-014) ; ~~volume d'extension (annexe basse)~~ — FAIT en v0.5.8 (V05-015, preset non activé, garde-fou MASTER §13/§15) ; **~~plans côte à côte dans la vue Variantes~~ — FAIT en v0.5.9** (vague H) ; typologies non rectangulaires (patio, L) restent à faire.
3. **Interfaces comme objets de données** (EX-08) reliés aux composants : géométrie, efforts, fixations, jeux, contrôles — au moins une interface documentée bout en bout.
4. **~~Import contrôlé~~ de packs de règles (EX-14) — FAIT en v0.5.6 (vague E)** : volet coûts fait en v0.5.3 (`couts_vivants.js`), volet règles fait en v0.5.6 (`regles_vivantes.js`) ; extensions possibles : export d'un pack effectif, réédition d'un pack importé.
5. **Historique et sauvegarde locale** versionnée avec annuler/refaire (EX-13/15) — sans répéter les défauts A-17/A-18 des prototypes (**le journal d'imports de coûts et sa persistance locale sont FAIT en v0.5.3** ; reste annuler/refaire).
6. **Variantes et comparaison multi-objectifs** sans score global (N-009, EX-17) : non-dominées, inconnus séparés.
7. À chaque étape : tests d'abord, mise à jour de ETAT_ACTUEL.md et du registre, pull request limitée et réversible.

## 5. Rappel des garde-fous intangibles

- Préserver les archives racine ; tout nouveau travail dans `v05_coagulation/` (ou espace suivant numéroté).
- Jamais : eco_index probant (J-001), compatibilité = certification (J-002), coût DEMO = prix de marché (J-003), score global de sécurité (J-004), requalification de trame/matériau sans preuve (J-005).
- Toute affirmation nouvelle porte : statut, source, domaine, auteur, date.
- Aucune publication, déploiement ou fusion sans accord humain.
