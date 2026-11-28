# On est tout bien — Instructions aux agents de développement

Objectif : préparer puis développer par étapes une version logicielle v0.5 de convergence (« Coagulation »). Le référentiel documentaire historique est en v0.3 ; le dernier prototype historique est en v0.4.

## Mise à jour v0.5 — Coagulation (premier noyau livré)

La première étape de convergence est réalisée dans `v05_coagulation/` : noyau géométrique déterministe, modèle de données commun, moteur d'évaluation de règles, économie à cinq objets, interface web française, tests automatiques (53 cas, commande `node v05_coagulation/tests/lanceur.mjs`). L'état détaillé et les prochaines étapes sont dans [ETAT_ACTUEL.md](ETAT_ACTUEL.md) ; l'architecture est décrite dans `v05_coagulation/docs/ARCHITECTURE_v0.5.md`.

Règles additionnelles pour toute IA reprenant le travail :
- Travailler dans `v05_coagulation/` ou un espace suivant numéroté ; ne jamais modifier les archives racine ni les données canoniques JSON sans test de synchronisation (`node v05_coagulation/outils/sync_donnees.mjs`).
- Toute nouvelle fonction entre avec ses tests ; toute divergence géométrie/métrés/coûts est une régression de A-13 et doit être rejetée par les tests.
- Les hypothèses de démonstration (épaisseurs, dimensions fabriquées, affectation d'espaces, prix) restent marquées DEMO/A_VÉRIFIER et ne quittent ce statut qu'avec une preuve typée (N-003).
- Les prototypes historiques v0.1–v0.4 sont absents du dépôt à la date de cette livraison ; ne pas les réinventer, chercher les originaux (empreintes dans INVENTAIRE_ET_VERIFICATIONS_v0.3.md).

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
