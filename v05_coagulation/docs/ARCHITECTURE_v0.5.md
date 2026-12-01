# ARCHITECTURE v0.5 — Coagulation

## 1. Principe directeur

Une **seule géométrie canonique versionnée** est la source de tout : surfaces, affectation d'espaces, métrés de composants, évaluations de règles, coûts. C'est la réponse directe au constat A-13 de l'audit v0.3 (trois objets de surface divergents dans le prototype v0.4) et à l'exigence EX-05/N-007 de la master spec.

Le noyau est déterministe, hors ligne, sans dépendance (D-002) ; les données sont des JSON canoniques ; les sorties portent leur nature (`SIMULATION_DEMO`) et leurs provenances (EX-13).

## 2. Couches

```
┌────────────────────────────────────────────────────────────┐
│ UI (app/index.html, js/ui/vues.js, js/app.js)              │
│  6 vues françaises · canvas · export d'étude (EX-12)       │
│  DOM construit sans innerHTML sur les données (A-17)       │
├────────────────────────────────────────────────────────────┤
│ Modèle commun (js/noyau/modele.js)                         │
│  assembleur + validation de cohérence inter-objets         │
├──────────────┬───────────────┬──────────────┬──────────────┤
│ Géométrie    │ Catalogue     │ Règles       │ Économie     │
│ (trame,      │ (métrés       │ (packs,      │ (coût direct │
│ surfaces,    │ dérivés,      │ évaluations, │ DEMO, cinq   │
│ espaces)     │ instances)    │ blocages)    │ objets EX-20)│
├──────────────┴───────────────┴──────────────┴──────────────┤
│ Coûts vivants (js/noyau/couts_vivants.js, v0.5.3) — packs  │
│  de coûts importés, quarantaine, héritages v0.3/v0.4       │
│  archivés, historique, persistance locale                  │
│ Règles vivants (js/noyau/regles_vivantes.js, v0.5.6) —     │
│  packs de règles importés (EX-14), quarantaine motivée,    │
│  règles dures jamais importables (EX-10/EX-11/N-002)       │
├──────────────┴───────────────┴──────────────┴──────────────┤
│ Statuts (js/noyau/statuts.js) — vocabulaires v0.3 partagés │
├────────────────────────────────────────────────────────────┤
│ Données canoniques JSON (app/data/) + wrapper généré       │
└────────────────────────────────────────────────────────────┘
```

Chaque couche ne connaît que les objets renvoyés par les couches inférieures ; aucune vue ne recalcule une valeur métier. Les fonctions du noyau sont testables sans navigateur (scripts classiques + espace de noms `OETB`).

## 3. Flux de calcul

1. `Trame` : valeurs D-004 (M 0,10 / P 0,30 / F 0,60 ; B10/B12/B14) + cadrage des entrées (bornes, multiples de P, rejet des travées hors trame).
2. `Geometrie.deriver()` : grille `cols × rows` par niveau (auto : la plus carrée ; **override explicite possible, v0.5.5** ; **travées mixtes par façade possibles, v0.5.7** — une largeur B10/B12/B14 par colonne et une profondeur par ligne, dérivées aux sommes, aires réelles par espace ; **annexe basse optionnelle possible, v0.5.8** — un niveau rattaché à la façade est, `geometrie.extension` DEMO/ANNEXE_BASSE_SIMULATION, garde-fou MASTER §13/§15 affiché, preset non activé), dimensions extérieures, **surfaces EX-05** (demandée, brute, emprise, utile, parois, fabriquée + chute ; réglementaire INCONNU non inventé), **ouvertures positionnées (v0.5.5, pas réel par module en v0.5.7)**, version `G-…` (préfixe `G-TM…` quand travées mixtes).
3. `Geometrie.affecterEspaces()` : affectation déterministe (heuristique DEMO) ; cellule ≠ pièce (D-004).
   Familles de plans (v0.5.5, vague D) : `Variantes.generer(donnees)` fait passer sept familles ; plans côte à côte de niveau 0 sous le tableau de comparaison depuis la v0.5.9 (même moteur de dessin, sans score — D-003) (travée/niveaux/grille) par tout le flux ci-dessous et les compare en tableau multi-axes sans score (D-003).
4. `Catalogue.deriverMetres()` : quantités par composant, toutes référencées à `geometrie.version`.
5. `Regles.evaluerPack()` : évaluations SATISFAIT/NON_SATISFAIT/INCONNU/NON_APPLICABLE (EX-02) ; règle dure en INCONNU/NON_SATISFAIT → blocage constructif (EX-11) ; mode EXPLORATION ; pas de score global (D-003). Packs de règles vivants (v0.5.6, vague E) : `ReglesVivantes.packEffectif()` fournit le pack canonique DEMO ou le pack enrichi par les imports (`pack_source: 'PACK_IMPORT:<nom>'`, `meta.base_regles`) ; **une règle HARD_SAFETY/HARD_REGULATORY importée est toujours mise en quarantaine** — un import ne peut ni créer ni résoudre un blocage dur (EX-10/EX-11/N-002) ; le pack canonique n'est jamais mute (V05-013).
   Lecture du verdict (v0.5.4, vague C) : `Regles.grouperParCoeur()` résume les évaluations par cœurs (pire statut, jamais un score) et `Regles.prochaineActionUtile()` dérive une action des remèdes déclarés (jamais une validation inventée).
6. `CoutsVivants.coutsEffectifs()` (v0.5.3) : la base de coûts passée à l'économie est la base canonique DEMO ou la base effective enrichie par les packs importés (`prix_unitaires_demo` remplacés, `source: 'PACK_IMPORT:<nom>'`, `packs_appliques`) ; la base canonique n'est jamais mutee (V05-010).
7. `Economie.assembler()` : coût direct = Σ métrés × prix DEMO ; cinq objets EX-20 ; inconnus exclus des totaux et listés (EX-21, J-003).
8. `Modele.construire()` : assemble tout, avec `meta` (nature, décisions respectées, `base_couts` {mode, packs}, `base_regles` {mode, packs}) et `validation_constructive.disponible = false` (D-013, EX-12).

## 4. Découpage géométrique (convention V05-003, DEMO)

- Cellule = travée `b` × profondeur `p` (p multiple de 0,30) ; grille la plus carrée possible contenant `⌈surface demandée / niveaux / aire cellule⌉` cellules par niveau.
- Façade (0,30 m DEMO) posée à l'extérieur de la grille ; cloison (0,10 m DEMO) sur chaque ligne de grille ; plancher 0,30 m entre niveaux ; toiture 0,30 m ; hauteur de niveau 2,70 m.
- Ouvertures DEMO : une fenêtre 1,20 × 1,20 m par module de façade (rythme F) et par niveau ; une porte 0,90 × 2,10 m au RDC. Elles déduisent les murs nets ; les panneaux entiers (1,20 × 2,40 m) génèrent une chute visible (EX-06).
- Toutes ces conventions sont des **hypothèses A_VÉRIFIER**, isolées dans `catalogue_demo.json` et surchargées via les options de `deriver()`.

## 5. Preset FAMILLE 95 (benchmark conceptuel, MASTER §13)

4 habitants, 95 m² demandés, 3 chambres, 2 niveaux, travée B12 3,60 × profondeur 3,60 :
- 4 cellules/niveau, 8 cellules au total → **brute 103,68 m²** (valeur qui réconcilie le constat A-13), utile **100,82 m²** (brute − emprise des cloisons, convention corrigée en v0.5.1 — voir MATRICE_PROTOTYPES_et_VERIFICATION.md §5), emprise 60,84 m², hauteur totale 6,00 m.
- Préférences du programme : SATISFAIT ; sécurité, réglementaire, maintenance, coût complet : **INCONNUS** → blocage constructif, mode EXPLORATION.

## 6. Correspondance corpus ↔ code

| Référence corpus | Implémentation / test |
|---|---|
| D-002 | noyau sans réseau, déterministe ; `modele.test.js` |
| D-003, D-015, J-001/J-004 | aucun score/eco_index ; `convergence.test.js` |
| D-004, A-10 | `geometrie.js` (trame) ; `geometrie.test.js` |
| D-013, EX-24 | `statut_nature` partout, mode EXPLORATION ; `regles.test.js` |
| EX-02, A-05 | quatre résultats + causes ; `regles.test.js` |
| EX-05, EX-06, A-13, A-23 | surfaces séparées, chute, versions uniques ; `geometrie.test.js`, `convergence.test.js` |
| EX-10 | couverture/lacunes du pack ; `regles.test.js`, `donnees.test.js` |
| EX-11, N-002 | blocages durs non contournables ; `regles.test.js` |
| EX-12 | export d'étude identifié ; `convergence.test.js`, `app.js` |
| EX-13 | déterminisme + versions ; `geometrie.test.js`, `modele.test.js` |
| EX-20, EX-21, A-06, J-003 | cinq objets, inconnu ≠ zéro ; `economie.test.js` |
| EX-03, A-24 | maturités sans SÉRIE ni validé plateforme ; `catalogue.test.js` |
| A-11 | règle MAINT-ACCES-TECH en INCONNU ; `regles.test.js` |
| A-17/A-18 (défauts prototypes) | pas d'innerHTML sur données, pas d'écouteurs réinscrits ; architecture UI |

## 7. Limites assumées de cette livraison

- Géométrie en cellules régulières : pas d'ouverture positionnée, pas de variation de travée par façade, pas de toiture inclinée.
- Affectation d'espaces heuristique (une chambre = une cellule) ; pas de graphe de proximité ni de générateur de topologies (phase E de la roadmap).
- Prix DEMO à titre d'illustration du mécanisme, jamais comme valeurs.
- Pas d'import de packs (EX-14 prévu), pas d'historique/annulation (EX-13/15 prévus), pas de mode CONSTRUIRE (impossible sans domaine validé, A-24).
- Les prototypes v0.1–v0.4 ont été restaurés en v0.5.1 dans `SOURCES_ORIGINALES/` (SHA-256 vérifiés par les tests) ; ils restent des archives de référence, jamais un code à copier. Matrice de convergence : MATRICE_PROTOTYPES_et_VERIFICATION.md.
