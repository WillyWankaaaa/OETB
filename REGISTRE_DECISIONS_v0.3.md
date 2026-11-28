# On est tout bien — Registre des décisions v0.3

- **Analyse :** 26 septembre 2026. **Réédition :** 30 septembre 2026, reconstituée depuis la conversation ; conclusions/identifiants conservés, identité octet pour octet non garantie.
- **Statut :** consolidation ; aucune approbation nouvelle présumée.
- **Objectif :** conserver les choix historiques et rendre les changements évaluables.
- **Dépendances / sources :** CSV 0.3-pre, prompt, audit et master spec.
- **Décisions utilisées :** D-001 à D-015.
- **Hypothèses :** H-01 à H-16 ; aucun système validé dans le pack.
- **Risques :** confondre publication documentaire et adoption.
- **Questions ouvertes / prochaine action :** examiner N-001 à N-012 en G1, puis validations techniques propres.

## 1. Registre historique conservé

Date d'origine : 26 septembre 2026. Formulations résumées fidèlement ; CSV original inchangé dans le pack. Aucun statut promu.

| ID | Décision actuelle | Statut | Traitement |
|---|---|---|---|
| D-001 | Sécurité et physique avant esthétique/culture/symbolique | DECIDEE | Hiérarchie complète ; N-001. |
| D-002 | Noyau déterministe, offline, sans dépendance IA payante | DECIDEE | N-008 précise contrats. |
| D-003 | Pas de faux score global de sécurité | DECIDEE | Pas de score magique, conformément au prompt. |
| D-004 | Trame 0,10/0,30/0,60 + B10/B12/B14 | PROVISOIRE | Valeurs inchangées ; R-04. |
| D-005 | Poteaux-poutres + enveloppe 2D + noyau concentré | PROVISOIRE | R-04/05/06. |
| D-006 | Ne pas figer bois/acier/hybride avant comparatif | DECIDEE | Conservé. |
| D-007 | Tester 2D majoritaire + 3D localisé | PROVISOIRE | R-08/09. |
| D-008 | Bibliothèque fonctions/mécanismes, pas styles | DECIDEE | N-010. |
| D-009 | Extérieur territorial ; intérieur hybride après validation moderne | DECIDEE | R-14. |
| D-010 | Prix plancher soutenable avant marge/surplus | DECIDEE | N-005 clarifie définitions. |
| D-011 | Surplus affectable à réinvestissement/solidarité/enseignement/etc. | PROVISOIRE | Aucun pourcentage/véhicule choisi. |
| D-012 | Packs versionnés ; pas de réécriture silencieuse | DECIDEE | N-003/008. |
| D-013 | Compatible moteur ≠ certifié/conforme | DECIDEE | N-002/004. |
| D-014 | Mesurer impacts ; naturel n'implique pas meilleur | DECIDEE | R-11. |
| D-015 | eco_index = démonstration uniquement | DECIDEE | Aucune conversion en ACV. |

## 2. Propositions motivées

**Tous les N sont A_VALIDER.** Ils apparaissent dans la master comme contrats proposés, pas comme décisions techniques approuvées. Adoption d'une méthode et qualification d'un système restent distinctes.

| ID | Actuel et problème | Proposition | Avantages | Inconvénients / coût | Validation / rôle |
|---|---|---|---|---|---|
| N-001 | Hiérarchie MASTER vs couches CONSTITUTION ; physique/domaine ambigus (A-01) | Conserver 14 priorités ; séparer finalités, contraintes et autorisation | Lecture cohérente, histoire préservée | Classer chaque exigence | Cas usage/simplicité/sécurité ; produit/ingénierie |
| N-002 | Override non borné malgré règles dures (A-02) | Pas de levée arbitraire ; correction, non-applicabilité, procédure externe tracées | Signature sans passe-droit | Circuit exigeant | Cas règle erronée/champ absent/alternative ; conformité/juridique |
| N-003 | Preuve/statuts libres et schémas permissifs (A-03/04/16) | Contrats de preuve et de publication ; champs par usage ; axes séparés | Traçabilité et inconnus visibles | Documentation, données incomplètes | Exemples acceptés/rejetés ; données/métiers |
| N-004 | Rouge mélange hors domaine/impossible ; CONSTRUIRE non qualifié (A-05/24) | Quatre résultats, restriction séparée, libération indépendante | Moins de fausse confiance | Nuances UX | Inconnu, non-applicable, conflit, assemblage SERIES ; UX/conformité |
| N-005 | Double compte et confusion réserves/coûts (A-06) | Postes exclusifs, coût/prix/trésorerie distincts, inconnu ≠ zéro | Évite rentabilité fictive | Revue financière | Réconciliation fictive puis réelle ; finance |
| N-006 | Physique après logiciel, démonstrateur prioritaire ailleurs (A-07) | Essais ciblés G2–G3 avant gel, logiciel après critères | Réfute tôt | Dépense physique précoce | Question limitée, risques/ressources ; ingénierie/méthodes |
| N-007 | Dessin/BOM/coût divergents, maintenance déclarative (A-11/13/23) | Géométrie commune, métrés, interfaces et gestes mesurés | Cohérence et réfutabilité | Modèle exigeant | 95 m², jeux/tolérances, dépose ; architecture/méthodes |
| N-008 | Offline/apprentissage/snapshot sans contrat ; import libre (A-09/17/18/22) | Versions immuables, réévaluation/alertes, import contrôlé, restauration ; cloud ≠ énergie | Reproductibilité, continuité | Migration, permissions, conservation | Import invalide, restauration, replay, défaut ; données/qualité |
| N-009 | Optimisation sans règles, coût/eco_index fusionnés (A-12) | Admissibilité, services équivalents, multi-objectifs, inconnus séparés | Compromis explicites | Calcul et front plus large | Moins cher interdit, manque coût, Pareto ; produit/ingénierie |
| N-010 | Organes indéfinis, P0–P4 hétérogènes, peu de sources (A-04/19) | Vocabulaire typé, provenance/conditions, seed non définitif | Moins de confusion/stéréotypes | Curation/droits | Archétypes et contre-exemples ; cultures/données |
| N-011 | Moment mémorable obligatoire sans évaluation (A-20) | Objectif qualitatif avec habitants, sous contraintes | Préserve poésie sans faux contrôle | Revue humaine | Variantes et coût incrémental ; architecte/UX |
| N-012 | Archives UX susceptibles de reprise technique | Archives figées ; intentions UX revues ; pas de reprise probante des prix/seuils/scores/BOM/imports | Histoire préservée, migration explicite | Refonte métier | Inventaire de réemploi avant v0.5 ; produit/logiciel |

## 3. Pratiques rejetées pour l'usage probant

Application des décisions et du prompt ; pas rejet des archives.

| ID | Pratique | Statut | Base |
|---|---|---|---|
| J-001 | eco_index scientifique | REJETEE | D-015 |
| J-002 | Compatibilité = certification/conformité | REJETEE | D-013 |
| J-003 | Coût DEMO = prix de marché | REJETEE | MASTER §18 ; prompt |
| J-004 | Score global compensant sécurité/qualité | REJETEE | D-003 ; prompt §10 |
| J-005 | Requalifier trame/matériau sans preuve ni registre | REJETEE | Instructions ; D-004/006 |

## 4. Choix non effectués

Territoire, marché, structure, enveloppe, toitures, usine, partenaires, budget, calendrier contractuel, surplus et technologie logicielle restent ouverts. La consolidation n'approuve aucune décision à la place de l'utilisateur ou des spécialistes.
