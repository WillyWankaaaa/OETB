# On est tout bien — Instructions aux agents de développement

Objectif : préparer puis développer par étapes une version logicielle v0.5 de convergence (« Coagulation »). Le référentiel documentaire historique est en v0.3 ; le dernier prototype historique est en v0.4.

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
