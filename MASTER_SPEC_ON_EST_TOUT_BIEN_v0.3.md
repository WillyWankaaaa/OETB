# On est tout bien — MASTER_SPEC v0.3

- **Version :** 0.3 ; analyse du 26 septembre 2026, Europe/Paris.
- **Réédition :** 30 septembre 2026, reconstituée depuis la conversation après nettoyage de l'espace temporaire. Conclusions et identifiants conservés ; identité octet pour octet non garantie.
- **Statut :** référentiel documentaire consolidé ; décisions historiques conservées, compléments proposés explicitement identifiés. Aucun domaine de construction qualifié à ce jour dans le corpus.
- **Objectif :** devenir le point d'entrée principal du projet, préparer ses validations puis les spécifications détaillées, sans lancer v0.5.
- **Dépendances :** prompt maître ; pack 0.3-pre ; AUDIT_ON_EST_TOUT_BIEN_v0.3.md ; REGISTRE_DECISIONS_v0.3.md ; RECHERCHES_ET_ROADMAP_v0.3.md.
- **Décisions utilisées :** D-001 à D-015 avec leurs statuts historiques ; N-001 à N-012 non assimilées à des décisions approuvées.
- **Hypothèses :** H-01 à H-16 de l'audit ; trame inchangée et non validée.
- **Sources :** corpus inventorié ; sources E-01 à E-08 limitées à leurs usages documentés.
- **Risques :** qualification prématurée, coûts incomplets, interfaces non prouvées, extension incontrôlée.
- **Questions ouvertes :** Q-01 à Q-15 ci-dessous.
- **Prochaine action :** fermer G1, puis organiser G2 ; aucune implémentation de produit dans cette livraison.

## 1. Autorité documentaire et règles de lecture

Cette version consolide la passation 0.3-pre. Pour reprendre le projet, lire cette master spec, le registre, l'audit puis le plan de recherche. Le prompt maître et les instructions directes de l'utilisateur restent applicables. En cas de conflit non résolu avec une décision historique, le signaler et consulter le registre ; une proposition N ne remplace pas silencieusement une décision D.

Les sources 0.3-pre et les prototypes restent des archives inchangées. La présente version ne les requalifie pas techniquement. Ses compléments constituent une base de travail examinable, et non une validation professionnelle ou une approbation du marché, du matériau ou du démonstrateur.

Identifiants : D décision historique ; N proposition de consolidation ; H hypothèse ; A constat ; K risque ; R recherche ; E source externe ; G jalon ; Q question ; EX exigence de cette spécification. Chaque identifiant reste stable ; toute modification porte sa date et son motif.

## 2. Mission et périmètre

**DÉCIDÉ dans le corpus :** construire une plateforme d'habitat reliant composants, interfaces, règles, données, fabrication et usages. Une grande liberté visible repose sur une rigueur technique invisible. Ce n'est pas un catalogue figé de maisons.

La vision englobe maison individuelle, mitoyenne, habitat groupé, petit collectif, logement social, hameau et éléments urbains. Ce sont des horizons ; aucun n'est le premier marché choisi. Ni une réussite sur une maison ni un composant qualifié ne permettent d'étendre automatiquement le domaine au collectif.

Le produit initial devra décrire utilisateur, client payeur, objet vendu, prestations incluses/exclues, territoire, parcelle ou sites de référence, type d'occupation, calendrier, budget et responsabilités. FAMILLE 95 reste un benchmark conceptuel, pas une commande ni une preuve de demande.

**Hors mission actuelle :** choix définitif de structure ou usine, schémas exécutables définitifs, calculs de bâtiment, prototype v0.5, dossier de fabrication et autorisation de chantier.

## 3. Constitution permanente

Ordre de priorité conservé :

1. Protection de la vie et sécurité.
2. Réglementation applicable.
3. Physique réelle du bâtiment.
4. Robustesse et durabilité.
5. Maintenance et réparabilité.
6. Simplicité pour les humains.
7. Écologie mesurable.
8. Viabilité économique.
9. Industrialisation et logistique.
10. Confort et usage.
11. Architecture.
12. Esthétique.
13. Culture.
14. Symbolique.

Une couche inférieure ne permet pas de violer une contrainte supérieure. **N-001 propose** de définir les contraintes minimales dures et les préférences comparables afin d'éviter qu'une « simplicité » non mesurée ne justifie la suppression d'un usage essentiel. Santé, accessibilité ou confort deviennent des contraintes dures quand leur applicabilité l'exige ; les dimensions ne sont pas hermétiques.

Méthode : **besoin → fonction → mécanisme → preuve → solution moderne → expression architecturale → signification culturelle éventuelle**. Les références historiques enrichissent les solutions ; elles ne valent pas preuve technique.

## 4. Statuts : cinq axes distincts

**EX-01 — D-013 conservé ; clarification N-003/004.** Aucun statut ne dispense d'expliciter objet, domaine, source, auteur et date.

| Axe | Valeurs | Signification |
|---|---|---|
| Décision | DECIDEE, PROVISOIRE, A_VALIDER, REJETEE | Gouvernance d'un choix, pas preuve physique. |
| Affirmation | ETABLI, A_VERIFIER, EXPERIMENTAL, INACCEPTABLE | Certitude suffisante pour un usage, ou conflit dur connu. |
| Configuration | SERIE, A_VALIDER, EXPERIMENTAL, INCOMPATIBLE | Maturité contextualisée, pas permis ni certification. |
| Composant historique | EXPERIMENTAL, PROTOTYPE, PLATFORM_VALIDATED, SERIES, RETIRED | Cycle de catalogue à compléter par preuves et domaine. |
| Évaluation — proposition | SATISFAIT, NON_SATISFAIT, INCONNU, NON_APPLICABLE | Résultat d'une règle sur un objet et ses données. |

PASS, PASS_WITH_CONDITIONS, PRO_REVIEW_REQUIRED, EXPERIMENTAL, BLOCKED restent des libellés historiques à migrer explicitement, pas un modèle complet. DRAFT/REVIEWED/VALIDATED/RETIRED concerne le cycle d'une règle. Les P0–P4 de l'ontologie sont conservés dans les archives ; la v0.3 propose des preuves typées (observation, calcul, simulation, essai, revue, terrain) avec leur portée, plutôt qu'une échelle mêlant esthétique et qualification.

**EX-02 — N-004 :** une donnée indispensable absente, contradictoire ou inexploitable donne INCONNU. NON_APPLICABLE exige justification. Une absence de règle n'est pas réussite implicite. Un blocage connu prévaut sur les préférences ; une revue requise reste ouverte jusqu'à réception de sa preuve.

**EX-03 — N-004 :** SERIE exige qualification de la configuration et des interfaces dans un domaine défini, preuves recevables et processus qualité. Des composants SERIES ne suffisent pas. Aucune configuration du pack n'est démontrée à ce niveau.

## 5. Décisions et changements

D-001 à D-015 sont repris avec leurs statuts. D-004, D-005, D-007 et D-011 restent provisoires. Toute modification structurante conserve ancien choix, difficulté, nouveau choix proposé, avantages, inconvénients, validation attendue, responsable et statut.

N-001 à N-012 sont les compléments de consolidation. Ils ne choisissent ni territoire ni matériau. Adoption d'une méthode et validation technique d'un système sont deux événements différents.

**EX-04 — D-012 complété par N-008 :** un changement de règle, composant, donnée ou modèle n'écrase pas l'ancien projet. Une réévaluation crée un résultat lié au précédent. Une erreur critique déclenche un signalement des projets affectés ; « figé » ne signifie pas « encore applicable ».

## 6. Trame et géométrie

| Paramètre provisoire | Valeur | Usage envisagé | À démontrer |
|---|---:|---|---|
| M | 0,10 m | Coordination fine | Interfaces et produits ; ce n'est pas une tolérance. |
| P | 0,30 m | Organisation du plan | Espaces utiles et programme. |
| F | 0,60 m | Rythme façade/mobilier/panneaux | Dimensions commerciales et pertes. |
| B10 | 3,00 m | Travée compacte | Structure, coût, usages. |
| B12 | 3,60 m | Travée principale envisagée | Pertinence de la dominante. |
| B14 | 4,20 m | Travée généreuse | Portée, fabrication, transport des éléments. |

D-004 PROVISOIRE, H-01 À VÉRIFIER. Compression/quotidien/respiration sont des intentions spatiales. Une cellule n'est pas une pièce. Cloisons et circulations ne sont pas limitées aux travées structurelles.

**EX-05 — N-007 :** un modèle géométrique canonique doit relier espaces, limites, ouvertures, épaisseurs, niveaux, composants et interfaces. Plans, métrés, simulations, coûts et nomenclature référencent sa même version. Séparer surface demandée, utile calculée, emprise, surfaces de parois, surfaces réglementaires applicables et quantité fabriquée.

**EX-06 — N-007 :** distinguer cote nominale, cote fabriquée, tolérance, jeu de montage, déformation admissible, précision numérique et encombrement transporté. Le colis porte dimensions réelles emballées, masse et manutention ; sa largeur ne se déduit pas de la travée seule.

## 7. Architecture constructive : options ouvertes

D-005/D-007 PROVISOIRE : poteaux-poutres multi-matériaux, planchers préfabriqués, enveloppe 2D relativement indépendante, noyau concentré, cloisons majoritairement non porteuses, fondations adaptées avec interface standard, familles limitées de toiture ; préférence de recherche pour 2D majoritaire et 3D localisé quand pertinent.

D-006 DÉCIDÉ : bois, acier et hybrides ouverts jusqu'à comparatifs. Le béton apparaît dans les archives ; il peut servir de référence comparative sans être sélectionné.

Comparer plusieurs stratégies plausibles pour le pilote, dont une référence disponible. Comparer des **systèmes complets**, pas un matériau isolé : stabilité, enveloppe, assemblages, réseaux, transport, montage, maintenance, coût et écologie. Les trois familles de toiture ne sont ni nommées ni approuvées ; ne pas figer un nombre non justifié.

## 8. Anatomie et interfaces

Vocabulaire pédagogique conservé : squelette, peau, poumons, thermorégulation, circulation des fluides, système nerveux, immunitaire, métabolisme, articulations, mémoire, croissance, cicatrisation. Il ne remplace pas les disciplines d'ingénierie.

**EX-07 — N-007/010 :** plusieurs composants peuvent assurer une fonction ; un composant peut servir plusieurs fonctions sans duplication quantitative. Séparer circulation des personnes et des fluides.

**EX-08 — N-007 :** chaque interface candidate précise parties/versions, géométrie, efforts/mouvements, fixations, jeux/tolérances, continuités requises, inspection, séquence, contrôle, dépose, outils, remplacement et domaine. Aux fondations, intégrer le site ; aucune universalité présumée.

Points critiques initiaux : structure/fondations, poteau/poutre/plancher, façade/plancher, façade/toiture, menuiserie/paroi, traversées et accès au noyau. Objets de recherche, pas détails dimensionnés.

## 9. Exigences techniques et preuves

**EX-09 — N-003/006 :** fiche par domaine : besoin, applicabilité, exigences, entrées, méthode, incertitudes, preuve, responsable, critère d'acceptation défini avant essai, résultat.

Domaines selon pilote : géotechnique/fondations ; stabilité permanente et provisoire ; incendie/évacuation ; eau/air ; hygrothermie/séchage ; thermique/été ; ventilation/qualité d'air ; acoustique ; électricité ; eau/ECS/assainissement ; accessibilité/sécurité d'usage ; vieillissement ; fixation ; transport/levage ; maintenance ; qualité usine/chantier.

Obligation, norme, règle de l'art, recommandation, donnée fabricant et choix de conception sont distincts. Champs et responsabilités explicites. Simulation favorable ≠ essai ; essai composant ≠ qualification d'ouvrage.

## 10. Réglementation et règle machine

D-012/D-013 conservés. FR/HABITATION/INCENDIE/2026-X est un nom conceptuel, pas un pack disponible. France est une piste ; l'applicabilité attend territoire, typologie et date du projet.

**EX-10 — N-003 :** publication d'une règle : identité/version, nature, texte précis, organisme/article, date d'effet/transitions, territoire, champ/exclusions, entrées/unités, logique définie, inconnus, message, remèdes, auteur/relecteur, preuve et cas de vérification. Chaque pack déclare couverture et lacunes.

**EX-11 — N-002 :** aucun override ne transforme une violation connue en réussite. Erreur de traduction → nouvelle version ; non-applicabilité → motif ; procédure d'équivalence/dérogation externe → base applicable et dossier recevable. Résultat antérieur et périmètre visibles. Aucun LLM n'autorise seul un blocage dur.

**EX-12 — N-004 :** libération de fabrication distincte du moteur, dépendant du dossier complet, des validations compétentes et des conditions applicables. Pas d'export de production libéré avant ce passage ; exports d'étude identifiés.

## 11. Logiciel et données : niveau conceptuel

Cible conservée : catalogue + base versionnée + règles + géométrie paramétrique + exploration + simulateurs + économie + production/export + interface. Noyau indépendant d'une IA payante, déterministe, auditable, testable et hors ligne pour les fonctions définies. IA facultative pour dialogue, recherche, classification assistée et explication.

**EX-13 — N-008 :** résultat reproductible référencé aux entrées, moteur/version, règles/snapshot, catalogue, géométrie, données économiques/environnementales, modèles et paramètres. Conserver initialisation et conditions d'un générateur aléatoire ; tout modèle appris reste dans une version revue.

**EX-14 — N-008 :** contrôler formats, types, unités, bornes, références, provenance et versions avant import transactionnel. Rejeter clés dangereuses, rendre les textes sans exécution, montrer conflits et permettre restauration. Pas de coût DEMO repris silencieusement pour combler un manque.

**EX-15 — N-008 :** définir sauvegarde, export ouvert, restauration, migrations, rôles, intégrité et conservation. Décrire les fonctions essentielles du bâtiment indépendamment du logiciel/cloud ; hors ligne ne signifie pas autonome sans énergie.

Objets métier à spécifier : projet/site/programme, espaces, famille/composant/instance, interface, assemblage, configuration, affirmation/preuve, règle/pack/évaluation, opération/contrôle, observation coût, donnée environnementale, intervention, passeport, décision et changement. Aucun choix final de base ou de langage ici.

## 12. Catalogue et passeport

Distinguer famille et instance. Relier identité/version/fournisseur/statut, dimensions/masse, interfaces, performances conditionnelles, fabrication, transport, montage, contrôles, coûts, impacts, accès/remplacement et preuves.

**EX-16 — N-003/007 :** qualification du système, variantes et domaine, pas du seul nom du matériau. Un successeur exige analyse des interfaces et performances affectées ; compatibilité géométrique insuffisante.

Passeport : conçu, réellement posé, lots utiles, écarts acceptés, réceptions/contrôles, fournisseurs, interventions, plans, versions, règles et substitutions. Accès sans dépendance à un service unique. Durées, droits et formats attendent R-12.

## 13. Exploration et arbitrages

Besoins → contraintes → programme → graphe → topologies → trame/géométrie → règles dures → simulations → coûts → analyse multi-objectifs → familles → explications. Filtrer tôt les contraintes évaluables, puis réévaluer après changement pertinent.

**EX-17 — N-009 :** variantes à programme et service explicites ; séparer incompatibles, incomplètes, expérimentales et admissibles. L'inconnu indispensable ne devient pas constructible. Conserver les non-dominées plutôt qu'un score global.

Dimensions séparées : sécurité et complétude ; maturité ; coût/incertitude ; carbone/autres impacts ; maintenance ; lumière ; confort ; intimité ; évolutivité ; fabrication ; chantier ; compacité ; extérieur. Qualitatif avec méthode de revue ; préférences humaines ≠ performance physique.

FAMILLE 95 : 4 habitants, 90–100 m², 3 chambres, au plus deux niveaux, faible coût, climat continental, extension, maintenabilité ; objectif d'au moins cinq familles distinctes si admissibles. Si moins de cinq sont possibles, expliquer sans inventer ni assouplir les contraintes. Surface, climat et extension restent à préciser.

## 14. Production et logistique

Comparer kit, panneaux 2D, modules 3D, conventionnel, hybrides ; préférence 2D/3D testable et réversible.

**EX-18 — N-007/009 :** relier composants et opérations : matières/chutes, outils, temps, personnel, contrôles, défauts/reprises, stock, emballage, dimensions/masse, itinéraire, grue, montage, stabilité temporaire, météo, mise hors d'eau. Temps de travail distinct du délai calendaire.

Évaluer le coût de la diversité : références spéciales, assemblages, réglages, stocks et validations. QR/détrompage sont des moyens, pas des preuves. BOM cohérente avec géométrie et version libérée.

## 15. Maintenance et évolutivité

Accès, identification, inspection, remplacement et documentation fondamentaux. Une petite panne ne devrait pas détruire des parties saines évitables.

**EX-19 — N-007 :** intervention : pièce/localisation, consignation, outils, trajet d'accès/dépose, masse, personnel, temps actif, indisponibilité, consommables, éléments sains déposés/abîmés, déchets et remise en service. Tester sur assemblage représentatif avant promesse.

Prévoir absence d'Internet, panne d'automatisme, coupure partielle et obsolescence fournisseur. Commande manuelle appropriée et vérifiée. Réaménagement, extension, division, surélévation demandent chacun une étude. Aucun futur droit à construire garanti.

## 16. Économie soutenable

D-010 conservé ; D-011 provisoire. Coûts des prototypes DEMO/FICTIFS. Aucun montant de marché, cible ou coût de maison validé dans cette version.

**EX-20 — N-005 :** cinq objets distincts, sans compter deux fois un poste :

| Objet | Définition proposée |
|---|---|
| Coût direct | Ressources directement affectées au périmètre livré, quantités/unités. |
| Coût complet | Direct + allocations non déjà incluses : structure, qualité, assurance, garanties/SAV, R&D minimale, consommation de l'outil, selon méthode approuvée. |
| Prix plancher soutenable | Prix minimal du périmètre/période couvrant coût et besoins économiques additionnels non déjà couverts ; confronter au financement, fiscalité et trésorerie. |
| Marge | Prix moins base de coût explicitement nommée ; préciser montant, taux et dénominateur. |
| Surplus affectable | Montant réellement allouable après obligations, risques, financement et réserves ; résultat comptable ≠ liquidités disponibles. |

BFR, investissement, amortissement et réserve de trésorerie visibles dans leurs plans propres ; ne pas tout assimiler à des charges unitaires. Méthode attend R-09/10 et revue financière.

**EX-21 — N-005 :** chiffrage daté, monnaie, territoire, HT/TTC, quantités, sources, cadence, inclus/exclus, validité, incertitude. Définir terrain, études, fondations, réseaux, équipements, finitions, logistique et service selon périmètre. Inconnu ≠ zéro.

Tester faible cadence, aléas, délais avant affectation. Industrie, solidarité, formation, environnement, associations, réserve restent possibles après pérennité protégée. Aucun pourcentage ni statut juridique choisi.

## 17. Écologie et cycle de vie

D-014/D-015. Naturel n'est pas un indicateur. Extraction, fabrication, transport, construction, exploitation, entretien, remplacement, réemploi, fin de vie à service comparable.

**EX-22 — N-003/009 :** produit/système, unité fonctionnelle, quantité, durée/scénario, périmètre, source/version/validité. ACV/FDES/EPD pertinentes pour l'emploi. Manques et défauts visibles ; ne pas convertir eco_index en kg CO₂e.

30/50/100 ans sont des scénarios, pas des garanties de durée de vie. Éviter de sommer des couches déjà incluses dans une déclaration. R-11 définit méthode et accès.

## 18. Territoires, cultures, paysage et qualité spatiale

D-008/D-009 : ancrage extérieur, morphologie intérieure, atmosphère, usages et symbolique facultative distincts. Graphe : cultures ↔ époques ↔ formes ↔ fonctions ↔ mécanismes ↔ systèmes ↔ solutions contemporaines ↔ composants.

**EX-23 — N-010 :** archétype : provenance, période, variantes, fonctions documentées, conditions, limites, traduction moderne, preuves. Ne pas généraliser patio/écran à toutes cultures et tous climats. Les quatre seed sont P1, pas corpus historique validé.

Ancrage + influence principale + secondaire + accents restent une recommandation. Curseurs culturels ≠ pourcentages techniques. Symbolique non imposée ; spiritualité non présentée comme loi physique.

Enchantement : lumière, seuils, cadrage, matière, vivant, rythme, calme, surprise, patine, rituels, mémoire, ordre. **N-011** : moment mémorable comme objectif de revue avec habitants, pas contrôle binaire. Cultures végétales : lumière, eau, accès, entretien et charges étudiés ; rendements d'archive non promis.

## 19. UX et opérateurs

DÉBUTANT/EXPERT règle profondeur ; CONSTRUIRE/EXPLORER règle domaine. Aucun ne réduit la sécurité.

**EX-24 — N-004 :** CONSTRUIRE dans domaine qualifié contextualisé ; EXPLORER présente des pistes non qualifiées avec limites. Vert = résultat interne dans périmètre affiché. Dire évalué/inconnu/requis/bloquant et comment poursuivre ; pas couleur seule.

Montrer position, actions, validations, manques, étapes. Erreur : problème, cause, conséquence, remèdes. Historique, annuler/refaire, recherche, filtres, comparaison, favoris, confort prolongé au niveau approprié.

Opérateurs : client, commercial, architecte, ingénieur, acheteur, usine, logistique, chauffeur, monteur, contrôleur, technicien, gestionnaire, habitant. Supprimer une décision inutile, automatiser sans perte de sécurité ou rendre évidente ; traçabilité accessible aux rôles compétents.

## 20. Entreprise, validation et jalons

Compétences selon pilote/moyens : produit, architecture, ingénierie, méthodes, logiciel/données, achats, qualité, production, UX, maintenance, finance ; experts structure, feu, géotechnique, acoustique, laboratoire, droit, assurance, ACV, paysage/cultures.

**EX-25 — N-006/008 :** tout résultat engageant a un responsable et une revue adaptée. Défaut terrain → changement contrôlé, pas règle automatiquement apprise en production.

G0 documentaire achevé ; G1 cadrage ; G2 options/risques/preuves ; G3 interfaces/coûts/gestes testés ; G4 contrats revus ; G5 v0.5 ; G6 démonstrateur/qualification/pilote/terrain. Preuves physiques avant gel numérique, selon protocole sûr. Détail dans le plan de recherche.

## 21. Questions ouvertes

| ID | Question | Attendu |
|---|---|---|
| Q-01 | Marché initial ? | Besoin client, produit, achat. |
| Q-02 | Zone initiale ? | Territoire/site, applicabilité. |
| Q-03 | Structure ? | Comparatif, calculs, qualification. |
| Q-04 | Enveloppe ? | Composition, détails, preuves, remplacement. |
| Q-05 | Préfabrication ? | Comparatif livré/posé, volumes. |
| Q-06 | Usine minimale ? | Cadence, équipements, flux, financement ; usine propre non présumée. |
| Q-07 | Coût cible ? | Budget client et coût complet. |
| Q-08 | Juridique/assurance ? | Rôles, contrats, périmètres assurables. |
| Q-09 | Partenaires ? | Compétences, responsabilités, disponibilité. |
| Q-10 | Démonstrateur ? | Question qu'il tranche et protocole. |
| Q-11 | Maintenabilité ? | Interventions et seuils validés. |
| Q-12 | Mise à jour des règles ? | Publication, snapshot, couverture, migrations. |
| Q-13 | ACV/durabilité ? | Pertinence, droits, limites. |
| Q-14 | Hors catalogue ? | Exploration → études → qualification sans promotion implicite. |
| Q-15 | Surplus ? | Modèle financier et gouvernance après obligations. |

## 22. Glossaire

- **Plateforme :** systèmes, interfaces, règles et processus réutilisables dans un domaine.
- **Domaine validé :** contextes/variantes couverts par preuves recevables, pas universalité.
- **Preuve :** pièce traçable liée à affirmation et conditions ; nommer une source ne valide pas.
- **Configuration :** assemblage contextualisé d'instances, géométrie, données et règles.
- **Qualification :** démonstration d'aptitude dans domaine/usage selon circuit défini.
- **Conformité :** appréciation vis-à-vis d'exigences applicables, périmètre explicite.
- **Certification :** attestation selon dispositif identifié ; aucun pouvoir auto-attribué au moteur.
- **Snapshot :** état conservé ; actualisation → nouvelle évaluation.
- **Pareto :** options non dominées sur critères retenus, aucune contrainte dure levée.
- **BOM :** quantités identifiées d'une configuration ; estimations heuristiques dans les archives.
- **DEMO :** illustration exclue des preuves et promesses commerciales.

## 23. Reprise par un prochain intervenant

Commencer par G1. Conserver les identifiants. Nouvelle affirmation : statut, source, domaine. N ne sont pas des choix approuvés. Ne pas importer prix, seuils, scores ou quantités HTML comme production. Vérifier G4/G5 avant développement et sécurité du protocole avant prototype physique.
