# On est tout bien — AUDIT v0.3

- **Version :** 0.3 — analyse du 26 septembre 2026, Europe/Paris.
- **Réédition :** 30 septembre 2026, reconstituée depuis le contenu conservé dans la conversation après nettoyage de l'espace temporaire. Conclusions et identifiants conservés ; identité octet pour octet avec la première édition non garantie.
- **Statut :** audit documentaire achevé sur le corpus fourni ; diagnostic conceptuel, pas validation constructive.
- **Objectif :** établir ce qui peut être conservé, ce qui se contredit et les preuves à obtenir avant conception industrielle.
- **Dépendances :** prompt maître joint ; 34 fichiers du pack 0.3-pre, détaillés dans INVENTAIRE_ET_VERIFICATIONS_v0.3.md.
- **Décisions utilisées :** D-001 à D-015, sans modification de leurs statuts historiques.
- **Hypothèses :** France comme terrain de recherche initial, non comme marché choisi ; aucune parcelle, commande, usine ou équipe partenaire supposée acquise.
- **Sources :** chemins internes ci-dessous ; recherches externes E-01 à E-08 dans RECHERCHES_ET_ROADMAP_v0.3.md.
- **Risques :** confusion entre cohérence documentaire et performance réelle ; reprise de données de démonstration.
- **Questions ouvertes :** territoire, produit pilote, modèle contractuel, système constructif, financement et critères chiffrés.
- **Prochaine action :** examiner les propositions N-001 à N-012 et cadrer le pilote selon G1.

## Conclusion d'audit

Le corpus fournit une constitution de projet cohérente et une bonne liste des disciplines à réunir. Il ne fournit pas encore un domaine de construction validé : aucun dossier de calcul, procès-verbal d'essai, assemblage détaillé, devis réel ou règle réglementaire traduite et validée n'y est joint. Cette absence dans le pack ne prouve pas qu'aucun travail n'existe ailleurs ; aucun travail extérieur n'est présumé ici.

La principale dette est la distance entre les principes écrits et les objets capables de les faire respecter. La maintenance, la preuve, les interfaces, la qualification d'une configuration et le coût complet sont décrits, mais ne possèdent pas de contrats vérifiables suffisants. Les prototypes restent des archives utiles ; leur comportement ne doit pas définir la future plateforme.

La consolidation documentaire v0.3 est possible maintenant. Le choix d'une structure, l'autorisation de fabrication et le prototype logiciel v0.5 restent prématurés. Une maquette de référence physique devra éclairer les données avant leur gel, sans attendre que tous les générateurs soient réalisés.

## Méthode et limites

Lors de l'audit du 26 septembre : lecture intégrale du prompt, de la master spec, des instructions, de l'état et du registre, puis de tous les dossiers 00–17. Examen statique des quatre HTML : interface, calculs, règles, import/export, stockage, visualisations. Vérification ciblée de fonctions originales v0.4 dans un contexte JavaScript local ; aucun développement ni modification des prototypes. Aucun test utilisateur ni audit visuel complet n'est revendiqué. La réédition ne constitue pas un nouvel audit réglementaire.

Trois classes d'écarts sont séparées : **contradiction interne actuelle**, **ambiguïté/non-spécification**, **écart d'une archive à la cible actuelle**. Une hypothèse ouverte n'est pas qualifiée de contradiction parce qu'elle n'est pas prouvée.

Priorités de travail : **P0** à résoudre avant tout usage engageant sécurité, conformité ou fabrication ; **P1** avant gel des modèles métier et choix industriel ; **P2** avant extension du périmètre. Ces priorités ne sont ni des probabilités ni des scores de sécurité. Les constats de contenu sont ÉTABLIS au niveau documentaire ; leurs conséquences physiques potentielles restent À VÉRIFIER.

## A. Contradictions, ambiguïtés et écarts

| ID | Nature / priorité | Preuve dans le corpus | Problème et traitement proposé |
|---|---|---|---|
| A-01 | Ambiguïté / P0 | MASTER §2 ; 01_CONSTITUTION, couches de permission | La constitution abrégée ne nomme pas explicitement la physique et introduit le domaine plateforme avant robustesse. Séparer hiérarchie de finalités et droit d'utilisation ; réaffirmer les 14 priorités, sans faire d'un domaine interne une autorité physique. N-001. |
| A-02 | Contradiction potentielle / P0 | 07_REGLES/RULE_ENGINE_SPEC : règle dure non contournable, puis « override professionnel éventuel » | Le périmètre de l'override est indéfini. Une signature ne supprime pas une contrainte dure. Distinguer correction de règle, non-applicabilité démontrée, procédure externe autorisée et dérogation à une préférence interne. Conserver le résultat original. N-002. |
| A-03 | Contradiction de contrat / P0 | 07_REGLES : liste « toute règle doit stocker » ; rule_pack_schema.json / required | Une règle HARD_SAFETY peut être marquée VALIDATED avec logique vide, sans source, champ, version propre ni relecteur. Le schéma ne garantit pas le texte. Ajouter un contrat de publication et une logique définie. N-003. |
| A-04 | Ambiguïté / P0 | 07_REGLES sorties ; MASTER §5 ; component_schema / maturity ; ONTOLOGIE P0–P4 | Les taxonomies désignent décisions, preuve, maturité, évaluation et autorisation, sans relations définies. P4 mélange preuve et intégration plateforme. Séparer les axes ; aucune promotion automatique. N-003/N-004. |
| A-05 | Ambiguïté / P0 | 12_UX : rouge « bloqué/hors domaine » ; MASTER §15 EXPLORER | Hors domaine validé ne signifie pas physiquement impossible ; donnée manquante ne signifie pas réussite. Ajouter inconnu et non-applicable au résultat d'évaluation ; afficher séparément restriction d'usage et incompatibilité. N-004. |
| A-06 | Contradiction de calcul possible / P1 | MASTER §13 : coût complet + salaires + qualité… ; ECONOMIE : ces postes sont déjà inclus | Risque de compter deux fois travail, garanties, R&D et réserves. Définir des postes exclusifs et séparer coût, prix, financement et surplus disponible. N-005. |
| A-07 | Tension d'ordonnancement / P1 | 17_ROADMAP : physique H après logiciel G ; 13_RD : démonstrateur prioritaire | Construire tous les modèles numériques avant l'essai d'interface risque de figer des hypothèses erronées. Faire démarrer les boucles physiques après cadrage et analyse de risques, avant gel métier. N-006. |
| A-08 | Ambiguïté / P1 | MASTER §7 ; D-007 ; 09_PRODUCTION | « 2D dominant » et production variable sont compatibles seulement si le premier est une hypothèse, pas le résultat imposé de la comparaison. Maintenir kit, 2D, 3D, conventionnel et hybride jusqu'au comparatif. |
| A-09 | Ambiguïté / P1 | MASTER §4 hors ligne idéal ; D-002 offline ; 11_MAINTENANCE | Hors ligne logiciel, absence de cloud bâtiment et autonomie énergétique sont différents. Spécifier les fonctions essentielles, la sauvegarde et la politique de mise à jour ; ne pas promettre autonomie sans alimentation. N-008. |
| A-10 | Écart archive/cible / P1 | TRAME : B14 4,20 ; HTML : options 2,40/3/3,60/4 ; v0.4 rules | Les prototypes n'implémentent pas la trame actuelle ; leur fonction bloque >4 m, ce qui bloquerait B14 si injecté. Aucun motif pour rejeter B14 sur cette base. |
| A-11 | Écart archive/cible / P0 | v0.4 rules, ligne 493 ; render, ligne 605 ; v0.1–0.3 maintenance | Une préférence ≥8 produit un statut favorable et un texte d'accès imposé, sans dimensions d'accès ni trajet de dépose. Une intention ne prouve pas la maintenance. N-007. |
| A-12 | Écart archive/cible / P0 | v0.3 optimizeForCost ; v0.4 optimize | Les optimiseurs ne filtrent pas avec rules/rulesFor. v0.3 utilise un mélange coût/eco_index ; v0.4 minimise le seul coût. Réévaluer les contraintes de chaque candidat avant comparaison et après changement. N-009. |
| A-13 | Écart archive/cible / P1 | v0.4 derive, renderScene, detailedCost, bom | Pour cible 95 m², 2 niveaux, trame 3,60 : 8 cellules = 103,68 m² ; volume dessiné 3×2 cellules par étage = 155,52 m² ; coûts fondés sur 95 m². Trois objets différents. Ne pas confondre ces surfaces avec des surfaces réglementaires. N-007. |
| A-14 | Écart archive/cible / P0 | v0.4 rules, lignes 483–495 | Hauteur admise selon matériau seul, protection humidité sur curseur /10, transport selon travée. Heuristiques explicitement non certifiées, sans modèle de charges, paroi ou colis. À exclure des règles de construction. |
| A-15 | Écart archive/cible / P1 | v0.2/0.3 derive : peace et yieldKg | Indice de paix pondéré par préférences ; rendements culturaux à coefficients fixes. Aucune mesure de bien-être, d'agronomie ni garantie alimentaire. Rejeter l'usage probant, conserver l'idée d'interroger les besoins. |
| A-16 | Ambiguïté de preuve / P1 | v0.4 dataQuality, ligne 618 ; importPack | Le nom du fichier importé devient une source non vide comptée comme donnée sourcée. « Exemple de mise à jour sourcée » v0.4 ne contient pas de véritable référence de donnée. Séparer historique d'import et preuve vérifiée. N-003. |
| A-17 | Écart archive/cible / P0 | v0.3/v0.4 mergeDeep, setPath, historique via innerHTML | Imports sans contrôle de schéma, bornes, unités ou clés autorisées ; fusion mutable avant recalcul ; chaînes injectées dans HTML. Risques d'intégrité et de contenu actif à tester dans un environnement dédié, non exploitation réalisée ici. N-008. |
| A-18 | Défaut archive / P1 | v0.3 lignes 833–834, 873–910 | Même clé de sauvegarde projet que v0.2 ; de nouveaux écouteurs de mise à jour/import/export/optimisation sont inscrits lors de chaque changement de vue. Risques de collision et d'actions répétées, établis statiquement. Ne pas migrer ces mécanismes tels quels. |
| A-19 | Ambiguïté / P1 | ontology_seed : PERCEPTION, USAGE, VIVANT ; anatomie | Références non définies dans le vocabulaire des organes ; fonctions « circulation » potentiellement confondues avec fluides. Créer des types et vocabulaires distincts, sans imposer une ontologie finale maintenant. N-010. |
| A-20 | Ambiguïté / P2 | ENCHANTEMENT : au moins un moment mémorable par logement/groupe | Une ambition qualitative devient une obligation sans mode d'évaluation. En faire un objectif de revue architecturale et d'usage, jamais un contrôle de conformité. N-011. |
| A-21 | Ambiguïté / P1 | STATUS : trois familles de toiture ; ANATOMIE : familles limitées | Les trois familles ne sont pas nommées ; les archives en proposent quatre. Ne pas choisir lesquelles par déduction. Nombre provisoire à comparer au pilote. |
| A-22 | Ambiguïté / P0 | MASTER §16 snapshots ; générateur « apprend » ; ENTREPRISE retours | Le snapshot conserve l'histoire mais ne définit ni alerte sur défaut découvert, ni réévaluation, ni gel des apprentissages. Versionner tout modèle appris, conserver replay historique et nouvelle évaluation séparée. N-008. |
| A-23 | Ambiguïté / P1 | TRAME M=0,10 « précision/interfaces » ; ANATOMIE tolérances | Le pas de coordination ne peut tenir lieu de tolérance de fabrication, jeu de pose, précision numérique ou largeur utile. Définir chaque grandeur séparément. N-007. |
| A-24 | Ambiguïté / P1 | MASTER §15 CONSTRUIRE domaine validé ; catalogue sans fiches qualifiées | Aucun domaine validé n'est documenté. Le mode ne peut présumer qu'une combinaison de composants SERIES est elle-même série ni autoriser un chantier. N-004. |

### Doublons à gérer sans perdre l'histoire

Vision et priorités se répètent dans MASTER, CONSTITUTION, VISION, STATUS et project_state. Le prix plancher apparaît dans MASTER, ECONOMIE, instructions et prompt ; les statuts dans au moins cinq modèles ; les pipelines dans MASTER, GENERATEUR et ROADMAP. Ce sont des synthèses utiles, mais sans relation d'autorité explicite. La v0.3 devient le point d'entrée documentaire ; les annexes l'étayent, les anciens fichiers restent figés. Les codes anglais peuvent être des identifiants machine, les libellés français leurs traductions : ce n'est pas une contradiction en soi.

## B. Hypothèses fragiles : comment les réfuter

Toutes sont **À VÉRIFIER**, sauf H-15 qui relève aussi de l'EXPERIMENTAL. Aucune n'est promue ÉTABLI par la rédaction de cette version.

| ID | Hypothèse / source | Test discriminant et cause d'abandon | Dépendance |
|---|---|---|---|
| H-01 | Trame 0,10/0,30/0,60 ; travées 3/3,60/4,20 — D-004 | Même programme avec épaisseurs, ouvertures, ameublement, structure, débit matière et déchets ; abandon d'une travée si aucun bénéfice justifié face aux surcoûts. | R-04 |
| H-02 | Poteaux-poutres — D-005 | Comparer à panneaux porteurs et solution courante ; inclure stabilité latérale, assemblages, déformations et feu. | R-03/04 |
| H-03 | Enveloppe largement indépendante — ANATOMIE | Détails de jonctions et mouvements différentiels ; continuités eau/air/thermique/acoustique/feu et remplacement. | R-05 |
| H-04 | Interface fondations standard — ANATOMIE | Plusieurs contraintes de sol, niveaux et tolérances ; standardiser une famille si les efforts imposent des variantes. | R-03/05 |
| H-05 | Noyau concentré — D-005 | Comparer noyau, bande et distribution répartie : longueurs, pentes, nettoyage, acoustique, place et dépose. | R-06 |
| H-06 | 2D dominant / 3D dense — D-007 | Coût livré et posé à programme équivalent, avec cadence, rebut, stocks, protection, transport et grue. | R-08/09 |
| H-07 | Trois familles de toiture — STATUS | Tester besoins, site, interfaces et coûts ; pas de nombre avant définition des familles. | R-04/05 |
| H-08 | Forte diversité avec peu de composants — VISION | Références, interfaces uniques, changements d'outillage et dossiers d'étude supplémentaires. | R-08/13 |
| H-09 | Remplacement simple de toute pièce — MAINTENANCE | Intervention 1:1 avec outils, protection, dépose, remise en état et contrôle ; dommages collatéraux. | R-07 |
| H-10 | Bâtiment évolutif sur décennies — VISION/TRAME | Extension, division et surélévation séparément ; réserves, accès chantier et futur droit applicable non acquis. | R-03/06/07 |
| H-11 | Prix bas et surplus distribuable — ECONOMIE | Faible cadence, retards d'encaissement, reprise série, fournisseur perdu ; trésorerie protégée avant affectation. | R-09/10 |
| H-12 | Paille/terre-paille/chanvre avantageux — ANATOMIE | Systèmes de même service : épaisseur, séchage, manutention, durabilité, preuves et ACV. | R-05/11 |
| H-13 | FAMILLE 95 représentative — GENERATEUR | Besoins clients et cas difficiles ; benchmark existant, pas marché validé. | R-01/13 |
| H-14 | Fonctions essentielles locales et manuelles — MAINTENANCE | Définir fonctions et coupures ; tester autonomie et besoins d'alimentation de secours. | R-06/12 |
| H-15 | Générateur territorial et apprentissage empirique — GENERATEUR/ONTOLOGIE | Diversité, pertinence située, reproductibilité, droits et biais ; réfuter les indicateurs inadéquats. | R-13/14 |
| H-16 | Enchantement à faible coût — ENCHANTEMENT | Variantes avec/sans geste architectural : coût complet et retours habitants ; préférences non universelles. | R-14 |

Les appréciations « bon », « très bon domaine » et « très prometteur » des stress tests de TRAME sont des jugements conceptuels sans plans ni métrés joints. Elles ne sont pas des résultats d'essai.

## C. Angles morts et approfondissements requis

| Domaine | Ce qui existe / ce qui manque | Conséquence |
|---|---|---|
| Marché et rôles | Typologies nombreuses ; aucun client pilote, produit livré ou payeur choisi | Définir qui achète quoi, responsabilités et service. |
| Site et urbanisme | Ancrage culturel ; pas de parcelle, topographie, accès, servitudes, risques ni réseaux | Pas de projet constructible sans R-01/02. |
| Structure | Pas de chemin de charges, contreventement, stabilité provisoire, assemblage ni contrôle de déformation | Étudier systèmes et interfaces. |
| Incendie | Pas de classement du bâtiment, compartimentage, évacuation ou détails de traversées | Ne pas réutiliser matériau/niveaux comme règle. |
| Santé et confort | Ventilation, hygrothermie et acoustique listées ; débits, humidité chantier, bruit, émissions et été non définis | Exigences et protocoles par domaine. |
| Accessibilité et usage | Pas de surfaces définies, girations, mobilier, vieillissement, enfants, aidants ou besoins sensoriels | Espaces utiles et parcours réels. |
| Énergie et fluides | Organes décrits ; schémas, puissance, ECS, assainissement, comptage, coupures et mise en service absents | Dépendances fonctionnelles explicites. |
| Maintenance | Aucune tolérance de dépose, disponibilité pièces, responsabilité ni mesure de service | R-07 et registre interventions. |
| Chantier/logistique | Pas d'itinéraire, masses, centre de gravité, déchargement, protection pluie ou arrêt chantier | États transporté, stocké, monté, temporaire. |
| Économie | Zéros, quantités non vérifiées, marché/cadence/financement/taxes/périmètre absents | Inconnu ≠ zéro ; comparer bâtiment livré. |
| Organisation/assurance | Métiers listés ; aucun responsable assigné, libération ou engagement assureur | Stratégie écrite adaptée. |
| Écologie | Pas d'unité fonctionnelle, quantité, durée, entretien, version, scénario de fin de vie | Service comparable avant classement. |
| Données/logiciel | Pas de contrats interfaces/projet, permissions, migrations, secours, intégrité ou erreurs de calcul | Spécifier avant implémentation. |
| Urbanisme collectif | Gestion foncière, communs, mobilité, mixité, gouvernance et réseaux non traités | Branche dédiée, pas extrapolation maison. |
| Paysage/vivant | Sol, eau, entretien, biodiversité, croissance et protocole agronomique absents | Option contextualisée. |
| Culture/droits | Pas de corpus historique sourcé, droits d'image, attribution, diversité intra-culturelle ou consentement symbolique | Spécialistes et habitants ; aucun classement universel. |

## D. Dette technique conceptuelle

1. **Géométrie non canonique (A-13).** Surfaces, dessin et nomenclature ne partagent pas le même objet. Une image ne prouve pas des quantités.
2. **Composant trop permissif.** Le schéma autorise SERIES sans preuve, sans géométrie, avec interfaces vides ; mass_kg n'a pas de minimum. Performance/cost/maintenance sont des objets libres. Un schéma syntaxique ne remplace pas un circuit d'approbation.
3. **Faux schéma économique.** economics_schema.json est un exemple d'instance avec zéros, pas un JSON Schema. ontology_seed.json contient quatre exemples, pas une ontologie complète.
4. **Règles sans langage.** logic est libre ; unités, opérateurs, inconnus, applicabilité, priorités et exceptions ne sont pas définis.
5. **Indicateurs substitués aux mesures.** Préférence, source non vide et score DEMO ne prouvent rien physiquement.
6. **Sélection prématurée.** Front multi-objectifs, comparabilité, admissibilité et incertitudes manquent.
7. **Traçabilité incomplète.** Les exports ne reconstruisent pas nécessairement moteur, géométrie, règles, données, auteur et calcul. localStorage n'est pas un passeport de plusieurs décennies.
8. **Choix logiciels précoces.** SQLite dans ROADMAP reste une option, pas une décision métier figée.
9. **BOM fictive.** Coefficients fixes de poteaux/poutres ne font pas une nomenclature de fabrication : fixations, pertes, lots, unités et pose restent à établir.
10. **Anatomie métaphorique.** Outil de communication, pas architecture technique ni motif de compter plusieurs fois un composant multifonction.

Les archives ne sont pas corrigées pendant cette mission. N-012 identifie les mécanismes à ne pas reprendre.

## E. Décisions solides à conserver

« Solide » signifie justifiée pour orienter le travail, pas preuve constructive.

- D-001 : protection et contraintes supérieures avant expression ; hiérarchie complète.
- D-002 : noyau déterministe, auditable et indépendant d'une IA payante ; frontières du hors ligne à définir.
- D-003 : pas de score global magique ; aucune compensation d'une contrainte dure.
- D-006 : ne pas choisir bois/acier/hybride sans comparaison de systèmes.
- D-008/D-009 : cultures par fonctions, mécanismes et contexte ; traduction moderne.
- D-010 : prix plancher avant surplus, après clarification comptable.
- D-012 : packs versionnés, historique immuable et surveillance des défauts.
- D-013 : compatibilité distincte de conformité et certification.
- D-014/D-015 : impacts mesurés, eco_index exclu comme preuve.
- Vision plateforme, réparabilité, simplicité et fonctions essentielles locales : exigences à rendre testables.

D-004, D-005, D-007 et D-011 restent PROVISOIRE. Toitures, benchmark et usine ne deviennent pas des décisions parce qu'ils ont été mentionnés.

## F. Recherches nécessaires

R-01 à R-16, E-01 à E-08, rôles et critères de sortie sont dans RECHERCHES_ET_ROADMAP_v0.3.md. Recherche initiale menée sur incendie, RE2020, évaluation technique, assurance, FDES et site. Normes de dimensionnement, prix fournisseurs et résultats physiques ne sont pas réputés vérifiés. Chaque recherche doit produire champ d'application, preuve, décision ou incertitude maintenue. Aucun seuil réglementaire numérique créé ici.

## G. Risques majeurs

Probabilités et coûts non chiffrés faute de données. Propriétaires proposés par fonction, sans personne désignée.

| ID / priorité | Scénario | Signal précoce | Réduction / fermeture | Propriétaire |
|---|---|---|---|---|
| K-01 / P0 | Vert interprété comme autorisation de construire | PASS sans preuve | N-003/004 ; messages et exports engageants contrôlés | Conformité |
| K-02 / P0 | Assemblage hors domaine, défaillance réelle | Pièces qualifiées combinées sans essai | Calculs/essais d'assemblage, domaine et revue | Ingénierie |
| K-03 / P0 | Eau/air/feu/acoustique dégradés à une interface | Détails sans continuité ou réparation | R-05/07 ; contrôle après montage/remplacement | Enveloppe |
| K-04 / P0 | Accident transport/levage/montage | Masse/prise/stabilité provisoire inconnues | Dossier opérations avant manipulation | Méthodes/chantier |
| K-05 / P0 | Erreur réglementaire ou assurance inadaptée | Territoire/date/rôle absent | R-02/03 ; preuves et engagements adaptés | Conformité/juridique |
| K-06 / P1 | Sous-estimation, usine sous-chargée, trésorerie insuffisante | Prix DEMO, stocks croissants | R-09/10 ; coût complet et scénario défavorable | Finance |
| K-07 / P1 | Standardisation prématurée, exceptions multiples | Composant spécial par projet | Comparatif et cas variés | Produit/méthodes |
| K-08 / P1 | Pièce inaccessible ou fournisseur disparu | Dépendance à référence unique | R-07/08 ; alternatives requalifiées | Maintenance/achats |
| K-09 / P0 | Base altérée, défaut repris, résultat irrépétable | Import libre, historique écrasé | N-008 ; import contrôlé, restauration, alerte | Données/qualité |
| K-10 / P1 | Promesse écologique/bien-être infondée | Score interne présenté comme résultat | R-11/14 ; preuve contextuelle | ACV/UX |
| K-11 / P1 | Habitat inutilisable malgré gabarits | Programme réduit à surface/habitants | R-13/14 ; usages et vieillissement | Architecte/UX |
| K-12 / P1 | Dispersion maison/ville/générateurs | Aucun pilote borné | G1 et dépenses conditionnées aux preuves | Direction produit |

## H. Roadmap révisée

1. G0 : audit et consolidation — réalisés ; N restent des propositions.
2. G1 : pilote, territoire, bénéficiaires, prestations, budget, responsables.
3. G2 : comparer des systèmes complets ; cadre réglementaire/assurance/preuves ; détails critiques.
4. G3 : essais ciblés de composants/interfaces et maintenance ; coûts/logistique documentés ; correction d'hypothèses.
5. G4 : ontologie, contrats de données, règles et cas de référence informés par les preuves.
6. G5 : v0.5 bornée après validation conceptuelle suffisante ; aucune assimilation à une autorisation de construire.
7. G6 : démonstrateur 1:1, qualification, série pilote et retour terrain avant extension.

Usages, cultures, économie et production alimentent G1–G4 ; leurs générateurs viennent après stabilisation des contrats. Le démonstrateur peut être préparé dès G2, mais sa construction dépend de son propre dossier de sécurité. Maison, collectif et hameau ne partagent pas automatiquement le même domaine.
