# MOTEUR DE RÈGLES — SPÉCIFICATION INITIALE

## Types de règles
- HARD_SAFETY : ne peut être contournée ;
- HARD_REGULATORY : selon champ d'application ;
- PLATFORM_DOMAIN : définit le domaine série ;
- ROBUSTNESS : durabilité/maintenance ;
- OPTIMIZATION : améliore coût/performance ;
- PREFERENCE : usage/architecture ;
- SYMBOLIC : facultative.

## Sorties
PASS
PASS_WITH_CONDITIONS
PRO_REVIEW_REQUIRED
EXPERIMENTAL
BLOCKED

## Toute règle doit stocker
id, version, territoire, champ d'application, source, date source, auteur/traducteur, statut de validation, variables d'entrée, logique, message utilisateur, actions correctives.

## Versionnement
Un projet garde un snapshot exact.
Une nouvelle règle ne réécrit pas les projets historiques.

## Sécurité
Aucun LLM ne peut autoriser une configuration bloquée par une règle dure.
Un override professionnel éventuel doit être explicite, signé/documenté et séparé de la règle d'origine.
