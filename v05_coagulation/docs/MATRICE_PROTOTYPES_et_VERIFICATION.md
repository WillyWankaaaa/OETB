# Matrice des prototypes historiques et vérification indépendante — v0.5.1

Document produit après restauration des archives (`OETB_SOURCES_A_RESTAURER.zip`) et vérification indépendante du noyau v0.5. Il alimente l'évolution cumulative : rien n'y est réécrit, tout est tracé.

## 1. Restauration des archives

- `SOURCES_ORIGINALES/ON_EST_TOUT_BIEN_WORK_HANDOFF/` (34 fichiers) : extraits de `OETB_SOURCES_A_RESTAURER.zip` en conservant l'arborescence originale.
- **34/34 fichiers conformes** à l'INVENTAIRE_ET_VERIFICATIONS_v0.3.md : tailles et SHA-256 identiques, aucun fichier hors inventaire. Vérification automatisée dans `tests/cas/archives.test.js` (Node uniquement, 2 cas).
- `SOURCES_ORIGINALES/PROMPT_MAITRE_ORIGINAL.txt` et l'archive ZIP elle-même sont conservés au dépôt.
- Les quatre prototypes sont désormais disponibles :
  - `habitat_parametrique_offline.html` (v0.1, « H01 »)
  - `habitat_vivant_v0.2_offline.html`, `habitat_vivant_v0.3_offline.html`
  - `habitat_clair_v0.4_offline.html` (référence UX)

## 2. Ce que chaque prototype apporta

| Prototype | Apports propres |
|---|---|
| v0.1 paramétrique | Configurateur offline ; BOM de 12 lignes incluant **lots techniques** (WIN-S fenêtres, DOO-I portes intérieures, ELE-T électricité, VEN-M ventilation, PLU-M plomberie) ; **durée de montage estimée (jours)** ; règles à trois niveaux (ok/warn/bad) ; code de modèle ; plan SVG. |
| v0.2 Habitat Vivant | Grille par niveau + **affectation sémantique des espaces** (core, wet, living, bed, calm, patio, flex) ; **cultures urbaines** (rendement kg, part de légumes frais, plan de plantation par orientation) ; **indice de sérénité** ; **vue 3D** ; **coupe** ; ambiances. |
| v0.3 Habitat Vivant | **Base de coûts locale éditable** (localStorage) ; **import/export de packs de coûts JSON** ; **historique de provenance des prix** (UPDATE_HISTORY horodaté) ; coût détaillé (matériaux, MOE, usine, transport, overhead, aléas, total) ; **maintenance annuelle** ; **optimiseur coût/production**. |
| v0.4 Habitat Clair | UX « fiabilité d'abord » : mode **débutant/avancé** ; signal global vert/orange/rouge avec textes honnêtes (« ne vaut pas certification ») ; **contrôles de cœur groupés** (structure, eau, incendie, thermique, sol, maintenance) ; **règles référencées à leurs documents de validation externes** ; **« prochaine action utile »** ; comparateur de remplissages ; optimiseur de variantes ; symbolique secondaire cachée par défaut. |

Défauts connus de ces prototypes (non réintroduits) : surfaces confondues (l'aire demandée sert de plancher, de murs via ×1,35 et de coût), aucun statut INCONNU, écouteurs réinscrits à chaque vue (v0.3), innerHTML sur des données, éco_index non scientifique, règles heuristiques présentées sans lacune déclarée.

## 3. Matrice fonctionnalités — prototypes → v0.5.1

| Fonctionnalité | Origine | État dans v0.5.1 | Décision |
|---|---|---|---|
| Dérivation grille (travée × profondeur, niveaux) | v0.2–v0.4 | `OETB.Geometrie.deriver` versionnée, contrainte à la trame D-004 | **Améliorée** (trame imposée, bornes, erreurs en français) |
| Une seule géométrie pour tout | — (absente) | surfaces → métrés → règles → coûts → dessin, même version | **Nouvelle** (réponse A-13) |
| Surfaces séparées (EX-05) | — | demandée/brute/emprise/utile/parois/fabriquée + réglementaire INCONNU | **Nouvelle** (v0.1–v0.4 confondaient tout) |
| Plan 2D | v0.1–v0.4 | canvas `dessinerPlan` (murs, **ouvertures positionnées v0.5.5**, porte, cotes) | **Améliorée** (positions réelles des ouvertures, sans SVG 3D) |
| Affectation sémantique des espaces | v0.2 | `affecterEspaces` (séjour/sdb/entrée/chambres/tech) déterministe | **Améliorable** — enrichir vers les types v0.2 (wet/core/living/calm/patio) |
| Métrés dérivés (poteaux, poutres, plancher, murs, toiture, fenêtres, porte, noyau) | v0.1–v0.4 | `Catalogue.deriverMetres`, provenance géométrie versionnée | **Améliorée** (plus de nombres saisis à la main) |
| **Lots techniques (élec/ventilation/plomberie)** | v0.1 | **Réintégrée en v0.5.2** (lots forfaitaires DEMO, famille RESEAUX) | **FAIT** |
| **Portes intérieures** | v0.1 | **Réintégrée en v0.5.2** (dérivée des espaces, séjour-hub exclu, heuristique tracée) | **FAIT** |
| **Durée de montage (jours)** | v0.1 | **Réintégrée en v0.5.2** (`metres.indicateurs.duree_montage`, coefficients A_VÉRIFIER) | **FAIT** |
| Coût direct multi-lignes | v0.3–v0.4 | `Economie.calculerCoutDirect` (PU fictifs d'archive tracés) | **Améliorée** (quantités dérivées, inconnu ≠ zéro) |
| Base de coûts éditable + packs JSON | v0.3 | JSON canonique + `donnees.js` généré ; **import de packs en v0.5.3** (`couts_vivants.js`, schéma natif + héritages v0.3/v0.4) | **FAIT** |
| **Historique de provenance des prix** | v0.3 | `source_prix` par ligne ; **journal horodaté + packs_appliques en v0.5.3** (`PACK_IMPORT:<nom>` + `meta.base_couts`) | **FAIT** |
| **Maintenance annuelle (EUR/an)** | v0.3 | **Absente** | **À réintégrer** (simulation DEMO séparée des cinq objets EX-20) |
| **Overhead / aléas (coût complet partiel)** | v0.3–v0.4 | INCONNU (EX-20 : allocation non validée) | **Absente à dessein** — ne réintégrer qu'avec une méthode d'allocation validée |
| Optimiseur coût / comparateur de variantes | v0.3–v0.4 | **Absente** | **À réintégrer plus tard** (tableau multi-axes, jamais un score global — D-003) |
| Règles à statuts + lacunes | v0.4 (statuts 3 niveaux) | `Regles.evaluerPack` : SATISFAIT/NON_SATISFAIT/INCONNU + sévérité + cause | **Améliorée** (EX-02 : l'absence de donnée est INCONNU, jamais réussite) |
| Règles référencées à leurs docs de validation | v0.4 | `source_refs` par règle | **Conservée** |
| Contrôles de cœur groupés (6 groupes) | v0.4 | **Réintégrée en v0.5.4** (`Regles.grouperParCoeur` : programme, trame, sécurité, réglementaire, maintenance, économie ; pire statut par cœur — résumé, pas un score D-003) | **FAIT** |
| « Prochaine action utile » | v0.4 | **Réintégrée en v0.5.4** (`Regles.prochaineActionUtile` : dérivée des remèdes déclarés ; blocage dur → EX-11/N-002, INCONNU → EX-02, sinon études externes D-013) | **FAIT** |
| Mode débutant/avancé | v0.4 | **Réintégrée en v0.5.4** (bouton persistant, tableau détaillé derrière le mode avancé) | **FAIT** |
| Signal global vert/orange/rouge | v0.4 | Remplacé par verdict `mode_autorise`/`construire_possible` | **Améliorée** (pas de « feu vert » trompeur : compatible ≠ certifié, D-013) |
| Cultures urbaines (rendement, plantations) | v0.2, v0.4 | **Absente** | **À réintégrer plus tard** (module séparé, coefficients marqués DEMO/heuristiques) |
| Indice de sérénité | v0.2 | **Absente** | **Redondante à réviser** : indicateur pondéré subjectif ; à ne réintégrer qu'en indicateur mono-dimension explicitement heuristique, jamais cumulé en score (D-003) |
| Vue 3D + coupe | v0.2 | **Absente** | **À réintégrer plus tard** (canvas, après le plan 2D positionné) |
| Typologies (patio, ville, collectif…) et styles culturels | v0.1–v0.2 | **Absente** (une seule grille) — **cinq familles de plans paramétriques réintégrées en v0.5.5** (`Variantes.generer` : travée/niveaux/grille, comparées sans score) ; typologies non rectangulaires restent à faire | **Partiellement réintégrée** |
| Éco-index | v0.3 | **Absente à dessein** (D-015) | **Rejetée** |
| Import/export de packs | v0.3–v0.4 | Export d'étude JSON uniquement (EX-12) | **Partiellement conservée** — l'import de packs de coûts est l'extension naturelle |
| Persistance locale (localStorage) | v0.3 | **Réintégrée en v0.5.3** pour les coûts vivants (clés `oetb-couts-vivants-*-v05`, dégradée en mémoire si indisponible) | **FAIT** |

## 4. Pistes de coagulation (vagues)

1. **Vague A — métrés perdus : FAIT en v0.5.2.** Portes intérieures dérivées des espaces (une porte par espace fermé ; séjour-cuisine supposé hub ouvert — heuristique DEMO tracée), lots réseaux forfaitaires ELE/VEN/PLU (concentrés au noyau D-005), durée de montage estimée (`metres.indicateurs.duree_montage`, coefficients DEMO A_VÉRIFIER, base 2D). Nouveaux composants dans le catalogue (famille RESEAUX), prix sourcés `HYPOTHESE_DEMO_V051`. Zéro changement d'architecture : lignes de `deriverMetres` + entrées catalogue/coûts.
2. **Vague B — coûts vivants : FAIT en v0.5.3.** Import local de packs de coûts JSON autour de la base canonique : schéma natif `oetb-pack-couts-v0.5` (`nom` + `prix_unitaires` {composant_id, valeur > 0, unite ∈ EUR/u, EUR/m2, EUR/lot}) ; packs héritage v0.3/v0.4 reconnus et **archivés, jamais appliqués** (D-013 ; eco_index archivé avec note J-001/D-015) ; clés dangereuses → rejet total (S-09) ; entrées invalides → quarantaine motivée ; chaque prix remplacé porte `source: 'PACK_IMPORT:<nom>'` + horodatage ; journal d'imports + persistance localStorage dégradée en mémoire (Node, D-002) ; `meta.base_couts` {mode, packs} exposée par le modèle. La base canonique `OETB.DONNEES.couts_demo` n'est jamais mutee ; l'export d'étude EX-12 reste la seule sortie. Module : `app/js/noyau/couts_vivants.js` ; exemple : `app/data/exemples/pack_couts_exemple_v05.json`.
3. **Vague C — lecture du verdict : FAIT en v0.5.4.** Regroupement des évaluations par cœurs (`Regles.grouperParCoeur`, six cœurs + non classé, statut = pire statut, jamais un score — D-003), « prochaine action utile » (`Regles.prochaineActionUtile`, dérivée des remèdes existants : blocage dur / donnée manquante / règle non satisfaite / études externes — EX-11, EX-02, D-013), mode avancé pour le tableau détaillé. Zéro changement de moteur ni de données canoniques : fonctions pures de lecture + UI.
4. **Vague D — espaces v0.2** : enrichir `affecterEspaces` (types wet/core/living/calm, patio), portes intérieures dérivées, métré cloisons par espace.
5. **Vague E — multi-familles : FAIT (partiel) en v0.5.5.** Cinq familles de plans distinctes pour FAMILLE 95 générées par paramètres de trame (`Variantes.generer` : compacte 2×2 N2, linéaire 1×4, plain-pied 2×4 N1, B10 3×2, B14 2×2), chacune passant par le modèle commun complet (géométrie → métrés → règles → économie DEMO) et comparées en tableau multi-axes **sans score global** (D-003, N-009, EX-17). Reste à faire : typologies non rectangulaires (L, patio, ville) nécessitant une topologie de grille plus riche.
6. **Vagues ultérieures** : cultures urbaines, 3D/coupe, typologies, maintenance annuelle.

Règle de coagulation : toute fonctionnalité réintégrée entre par le modèle de données commun et porte son statut (DEMO/INCONNU) ; les heuristiques des prototypes restent marquées comme telles ; aucune reprise sans test.

## 5. Vérification indépendante du noyau v0.5 — corrections v0.5.1

Méthode : recalcul complet hors du code (Python, à partir des seules hypothèses documentées) et comparaison aux sorties réelles du moteur (Node). Trois incohérences dimensionnelles détectées, toutes corrigées sans changer l'architecture :

| # | Objet | Avant (v0.5.0) | Après (v0.5.1) | Justification |
|---|---|---|---|---|
| 1 | Surface utile | brute − **L×t×h×niveaux** = 103,68 − 7,776 = 95,904 « m² ». Le terme soustrait est un **volume** (m³), pas une surface. | brute − **emprise des cloisons** (L net × t × niveaux, intersections déduites) = 103,68 − 2,86 = **100,82 m²** | Convention « surface habitable » : on déduit l'emprise au sol des cloisons, pas leur volume (EX-05). Intersections des cloisons comptées une seule fois. |
| 2 | Métré cloisons | 7,78 « m² » (en réalité le même volume) | **77,22 m² de paroi** (une face, intersections déduites) | Le métré d'une cloison est sa surface de paroi (L×h×niveaux), cohérent avec un prix EUR/m². |
| 3 | Ligne « panneaux de façade » | 50 **u** × 25 **EUR/m²** = 1 250 — nombre d'unités multiplié par un prix au m² | **144 m² × 25 EUR/m² = 3 600** | Cohérence d'unités : un prix au m² s'applique à la surface dérivée (`surface_m2`), jamais à un nombre d'unités. |

Conséquences pour le preset FAMILLE 95 (version géométrie inchangée `G-360-360-2x2-N2-EF30-EC10`) :

- Surface utile : **100,82 m²** (au lieu de 95,904). La grille 2×2 dépasse de **0,82 m²** l'objectif programme 90–100 m² : la règle `PROG-SURF-UTILE` passe de SATISFAIT à **NON_SATISFAIT**, avec ses remèdes affichés. C'est un résultat honnête : la granularité cellulaire (12,96 m²) ne permet pas de descendre sous 100,82 m² d'utile pour ce programme ; les bornes du programme ne sont pas ajustées pour « faire passer » la configuration (leçon A-13 : ne jamais caler un calcul sur la règle).
- Coût direct DEMO : **26 883,60 €** (au lieu de 23 144,80 €), entièrement réconcilié ligne à ligne avec la géométrie versionnée. (Depuis la vague A, v0.5.2 : **36 333,60 €** avec portes intérieures et lots réseaux.)
- Verdict inchangé : mode **EXPLORATION**, `construire_possible = false`, 2 blocages durs INCONNU (incendie, réglementaire) — la règle de programme en échec n'ajoute pas de blocage constructif.
- Épaisseurs, dimensions fabriquées et prix unitaires restent **DEMO / A_VÉRIFIER** ; la surface réglementaire reste INCONNU (non inventée).

Tests : 57 cas (53 précédents préservés et mis à jour sur les seules valeurs corrigées, + 2 cas d'intégrité d'archives, + 1 cas de cohérence d'unités, + 1 cas de traçabilité de granularité). Synchronisation JSON ↔ donnees.js inchangée (aucune donnée canonique modifiée).

## 6. Ce qui reste DEMO et A_VÉRIFIER

- Épaisseurs (0,30 façade, 0,10 cloison, 0,30 plancher, 0,30 toiture), hauteur 2,70 m, dimensions fabriquées, prix unitaires, une fenêtre par module de façade, une porte d'entrée, forfait noyau technique : **hypothèses de démonstration**, jamais des valeurs constructives.
- Les règles du pack sont DRAFT et sans juridiction ; aucune valeur de sortie n'est une certification (D-013).
- Voir ETAT_ACTUEL.md pour l'état complet et les prochaines étapes.
