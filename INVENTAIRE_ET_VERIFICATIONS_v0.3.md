# On est tout bien — Inventaire et vérifications v0.3

- **Analyse :** 26 septembre 2026. **Réédition :** 30 septembre 2026.
- **Statut :** périmètre documentaire et vérifications ciblées de l'audit initial ; contrôle des fichiers réédités.
- **Objectif :** tracer les sources et les limites des vérifications.
- **Dépendances / sources :** pack original et prompt joints.
- **Décisions utilisées :** D-012/D-013/D-015.
- **Hypothèses :** corpus fourni seul, aucun dossier extérieur présumé.
- **Risques :** confondre test de fonction et qualification du logiciel/bâtiment.
- **Questions ouvertes :** validations et essais R/G.
- **Prochaine action :** conserver cet inventaire avec la master.

## Périmètre

Le pack contient 34 fichiers : 22 Markdown, 7 JSON, 1 CSV, 4 HTML. Le prompt joint est une source supplémentaire. Lors de l'audit initial : lecture des documents métier et JSON, examen statique des textes d'interface et scripts des quatre prototypes. Aucun prototype modifié ou testé en navigateur ; aucun audit graphique/accessibilité complet revendiqué.

Les premières copies des livrables n'ont pas survécu au nettoyage automatique de l'espace temporaire. La sauvegarde persistante initiale avait échoué. Cette livraison est une reconstitution éditoriale depuis la conversation, conservant conclusions, décisions et identifiants. Ce n'est pas une récupération garantie octet pour octet ni un nouvel audit. Les sources jointes, en revanche, sont copiées sans modification.

## Inventaire des sources

Empreintes recalculées depuis le ZIP disponible le 30 septembre ; elles identifient les octets, pas une certification technique.

| Chemin dans le pack | Octets | SHA-256 |
|---|---:|---|
| 00_VISION/VISION.md | 883 | `753bff133fff33061367cd1fe8ef3bcccc07673304ec273e3458d759585553ec` |
| 01_CONSTITUTION/CONSTITUTION.md | 1264 | `f566b1334001c9798f412869326863ccb1555703271b1ae940dba93261e4ddc0` |
| 02_TRAME/TRAME_v0.2.1.md | 1215 | `6c9df67554210bcab81b9346fc0e8e411ff7864f6499ba95f63b18481a612146` |
| 03_ANATOMIE_TECHNIQUE/ANATOMIE_v0.2.2.md | 1329 | `59c3d04098ff2ff562a7a2a9917cfa366c92ed83fb3153350f7a833b7fe6f875` |
| 04_GENERATEUR_SPATIAL/GENERATEUR_v0.2.3.md | 1209 | `1d980f61bdb91c1a4b49514f2271b32b419f463bf4c3effd580d33325b9b9df5` |
| 05_TERRITOIRES_CULTURES/ENCHANTEMENT.md | 777 | `980ed5bc318cfb23d636a1e6fc5bb679629c26b8b39d42b8c403168c9df2e994` |
| 05_TERRITOIRES_CULTURES/TERRITOIRES_CULTURES.md | 1151 | `d0eda5e690a723373fe591df64adaac5288b564787dcb4676fea47f83bf5d64c` |
| 06_ONTOLOGIE/ONTOLOGIE.md | 1086 | `8027cccb8fcac72db9059cf9df73aaab37074dd1558edab9146a4da041342284` |
| 06_ONTOLOGIE/ontology_seed.json | 1665 | `4529152cb2dfa35a1ca649cb65ded6f7613c271cf268674391fd447ce679af50` |
| 07_REGLES/RULE_ENGINE_SPEC.md | 967 | `447d7197dc5242521f2db8cfed9cb92b9743eb8eb5d3a913c1db99d24dfb54a2` |
| 07_REGLES/rule_pack_schema.json | 1807 | `bd5f77178825a649a8a7cb2280982cc0b71cef27b85580c9da04c917fcdf4d7b` |
| 08_COMPOSANTS/COMPONENT_MODEL.md | 875 | `00d417f9a8530710925022e54f07c0e0d8be0b484b8e65c91ae1dcf718cc4487` |
| 08_COMPOSANTS/component_schema.json | 1233 | `85f1e96ab6e8f9372fe0d7b4a263bdfd0fe9ab031251c7b0d47311daef63f00e` |
| 09_PRODUCTION/PRODUCTION.md | 937 | `6c35f1a6c7736cd7f885bf88f68a1df094013b568c3440bda70de14d2dbf6647` |
| 10_ECONOMIE/ECONOMIE.md | 1151 | `eef0bee241fa7053229bc3ea96b98f76b58fc87c751135138281bec1c99c3e36` |
| 10_ECONOMIE/economics_schema.json | 845 | `7f80aa76780b069fcaf145e03f7b4706e200d107be8681d6908c1bb87deefdb1` |
| 11_MAINTENANCE/MAINTENANCE.md | 760 | `ff2fbc94f12f37d7c0456f0f910cb79c22df5cd5c589bb58d5944cef2f269449` |
| 12_UX_LOGICIEL/UX.md | 951 | `67e8f36ac75b85528a8bced20b401e88d7a91d052c5ab4b02ac2ba8280f58c31` |
| 13_RD_VALIDATION/RD_VALIDATION.md | 972 | `2715078069a7169955e9d3a84e4d928f6588c55b4fb15716f0587c76942a9d29` |
| 14_ENTREPRISE/ENTREPRISE.md | 976 | `4100d3436dcfdd48b5f58db242bb70cfeaf6eea99347888bfa64d1cb290047f5` |
| 15_PROTOTYPES_LOGICIEL/README_PROTOTYPES.md | 825 | `27a77cb093f32491c32f14bf9944e3d498bd4c5c6eff4c584b759bcdf785509d` |
| 15_PROTOTYPES_LOGICIEL/habitat_clair_v0.4_offline.html | 48933 | `97b8044ee73db0eac5f2a86c298264cce050f0690ad17dce8de0daddd358e6a4` |
| 15_PROTOTYPES_LOGICIEL/habitat_parametrique_offline.html | 27113 | `d1061ba7e50b56667f99cbc65699ab497410343aa74b09a2b251e588a2991e19` |
| 15_PROTOTYPES_LOGICIEL/habitat_vivant_v0.2_offline.html | 46103 | `522953c150a289827f7718f59db373dc08a0cce3fb094d78c392c47f08e96195` |
| 15_PROTOTYPES_LOGICIEL/habitat_vivant_v0.3_offline.html | 60966 | `b67ddd3a1ddc56b08e7d1195d244aed110ea7d4e03edc502566e6e5053487390` |
| 15_PROTOTYPES_LOGICIEL/pack_exemple_eco_economique_v0.3.json | 690 | `533399d45093776e0e966ca0f9eeaa8fefd96dfd3e68ec7552d9ce2f8bca4fec` |
| 15_PROTOTYPES_LOGICIEL/pack_exemple_habitat_clair_v0.4.json | 351 | `8bee112b79b3b96444341f1ab2210c79fe0a276fd6cc13ed01e5b76c23b92737` |
| 16_DECISIONS/decision_register.csv | 1568 | `e3afa8ef0d9db0343013b0cd740ed19b0844d02b727b668e519a4727c190fd43` |
| 17_ROADMAP/ROADMAP.md | 1648 | `441c23e913ab1b47f9ebec7e08299fa1ba5ed71a9fb6b119086dc8c740f7a2f3` |
| MASTER_SPEC_ON_EST_TOUT_BIEN.md | 9356 | `bb7d72a9e234162b0fa63d9adce9ee37a29f296acff1caf8bf5f2dfd34cedf42` |
| README.md | 582 | `d91e8f9d522b648b575a75b50578038ad294ded17a49b4e405926136eb7ba3c0` |
| STATUS_AND_OPEN_QUESTIONS.md | 1336 | `18af8e9f45c74f49f365438af328594bf6249ef8ff718161189749f830b5a1cb` |
| WORK_INSTRUCTIONS.md | 2793 | `12295474c0d3a6cea820040ce2078986eede2366267223dd4f527366ce529679` |
| project_state.json | 947 | `0d37d56a96fcd6a51b74d6bde0088508d32e30a9de3626d1391a66a16f5aaf10` |

## Résultats des vérifications initiales conservés

1. **Extraction d'origine :** les 34 fichiers avaient été comparés aux octets du ZIP ; 7 JSON syntaxiquement analysés et 15 décisions uniques confirmées. La syntaxe n'est pas la validité métier.
2. **Schémas :** inspection des propriétés et required : scope/source_refs facultatifs et logic vide possible ; composant SERIES sans performances/sources, interfaces vides ; mass_kg sans minimum. Aucun test par moteur JSON Schema revendiqué : jsonschema n'était pas disponible. Conclusion issue des contraintes écrites.
3. **JavaScript original v0.4 isolé :** contexte sans DOM réel, stockage simulé vide et base DEMO. Cas area=95, grid=3.6, levels=2, typology=family, people=4, structure=wood, infill=woodfiber, maintenancePriority=8. derive : 8 cellules = 103,68 m² ; cols=3, rows=2, soit 155,52 m² dans renderScene. rules : maintenance=good sans accès géométrique. overall : warn pour validations externes. Aucune surface habitable ou performance physique prouvée.
4. **Optimisation :** aucune évaluation de règles dans les boucles v0.3/v0.4 ; contrôles recalculés après application, pas filtre préalable. Aucun coût DEMO présenté comme prix de marché.
5. **v0.3 stockage/événements :** lignes 833–834 et 873–910 : clé de v0.2 et écouteurs réinscrits au changement de vue. Constat statique, sans reproduction navigateur.
6. **Imports/rendu :** mergeDeep/setPath et innerHTML insuffisamment protégés/spécifiés ; aucune exploitation de sécurité effectuée.
7. **Limites positives :** blocage réglementaire permanent en v0.1–v0.3 ; avertissements feu/thermique/sol en v0.4. L'audit ne prétend pas qu'un feu vert réglementaire complet est émis ; risques de sous-statuts et reprise future.

## Contrôles de réédition

Les registres A-01–A-24, H-01–H-16, K-01–K-12, D-001–D-015, N-001–N-012, R-01–R-16, Q-01–Q-15 et les 25 exigences EX ont été contrôlés. Les décisions historiques gardent leurs statuts. Les N restent A_VALIDER. Aucun choix de marché/matériau/usine ajouté. Les recherches externes restent datées du 26 septembre et ne sont pas présentées comme actualisées le 30.

Le ZIP final est contrôlé pour son intégrité et contient les six documents, le prompt original et le pack original. Les sources du ZIP sont comparées aux fichiers fournis.
