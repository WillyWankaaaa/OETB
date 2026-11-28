# On est tout bien — Recherches, validations et roadmap v0.3

- **Analyse :** 26 septembre 2026, Europe/Paris. **Réédition :** 30 septembre 2026, reconstituée depuis la conversation. Conclusions/identifiants conservés ; formulation non garantie identique octet pour octet.
- **Statut :** investigations à mener ; repérages documentaires initiaux réalisés le 26 septembre, non actualisés lors de cette remise à disposition.
- **Objectif :** transformer les inconnus en décisions prouvées, selon leurs dépendances.
- **Dépendances :** A-01–A-24, H-01–H-16, D-001–D-015.
- **Hypothèse :** France étudiée initialement, territoire/marché non choisis.
- **Sources :** E-01 à E-08 ; consultation d'origine le 26 septembre à Paris, certains services affichant le 25 en UTC.
- **Risques :** source générale prise pour règle applicable ; extrapolation entre systèmes.
- **Questions ouvertes :** Q-01 à Q-15.
- **Prochaine action :** G1 puis protocoles adaptés au pilote.

## 1. Sources et portée de la recherche initiale

Pages ou extraits officiels examinés pendant l'audit initial. Points d'appui de cadrage, pas audit réglementaire exhaustif. Aucune norme payante non fournie réputée lue ; aucun prix fournisseur, seuil de calcul ou performance de matériau validé.

| ID | Source | Nature / version examinée | Usage et limite |
|---|---|---|---|
| E-01 | [Légifrance — arrêté du 31 janvier 1986, habitation](https://www.legifrance.gouv.fr/loda/id/JORFTEXT000000474032/) | Texte français, page en vigueur au 25/09/2026, données 03/08/2026 ; art. 3 depuis 01/01/2020 | Classement incendie par configuration et dates d'application ; matériau seul insuffisant. Exigences du pilote non extraites. |
| E-02 | [Ministère — RE2020](https://www.ecologie.gouv.fr/politiques-publiques/reglementation-environnementale-re2020) | Cadrage officiel, mise à jour 18/09/2026 | Énergie, carbone, confort en forte chaleur ; textes/méthodes/conditions du pilote à identifier. Pas rule pack. |
| E-03 | [CSTB — ATEx](https://www.cstb.fr/nos-offres/toutes-nos-offres/appreciation-technique-experimentation-atex) | Procédure officielle, version de page non indiquée dans l'extrait | Appréciation d'experts sur expérimentation ; voie adaptée à étudier, pas certification générale ni acceptation assureur automatique. |
| E-04a | [Service Public — dommages-ouvrage](https://www.service-public.gouv.fr/particuliers/vosdroits/F2032) | Information administrative, date non retenue dans l'extrait | Préfinancement des réparations relevant de décennale ; obligations/exceptions/souscriptions selon montage à examiner. |
| E-04b | [Service Public — décennale](https://www.service-public.gouv.fr/particuliers/vosdroits/F2034) | Information administrative, date non retenue | Responsabilité/garantie distincte de maturité interne ; insuffisant pour choisir les contrats. |
| E-05 | [INIES — FDES](https://www.inies.fr/quest-ce-quune-fdes/) | Page de référence, aucune fiche produit sélectionnée | Cycle de vie, unité fonctionnelle, conditions/validité ; être dans une base ne signifie pas meilleur choix. |
| E-06 | [Géorisques — risques près de chez moi](https://www.georisques.gouv.fr/citoyen-recherche-map) | Repérage public géographique | Point d'entrée ; pas de diagnostic de parcelle sans adresse, pas substitut aux études terrain. |
| E-07 | [Géoportail de l'urbanisme](https://www.geoportail-urbanisme.gouv.fr/) | Portail officiel, accueil consulté | Documents territoriaux à rechercher ; aucun PLU/servitude/autorisation locale examiné faute de site. |
| E-08 | [Portail national — RE2020](https://rt-re-batiment.developpement-durable.gouv.fr/re2020-r320.html) | Repéré par recherche et lien ministériel ; sous-textes non audités | Établir liste datée des textes/méthodes applicables ; aucun seuil transcrit ici. |

La page INIES « contenu-de-la-base/fdes-produits-de-construction » n'a pas été ouverte avec succès ; E-05 a servi de repli. Une page AQC C2P n'a pas été ouverte avec succès ; aucun état de Liste verte ou avis d'assurabilité affirmé. AQC reste à consulter en R-03 pour le système choisi.

**Déduction de conception :** chaque règle nécessite domaine, date, preuve typée et autorité de revue. Ces sources ne prouvent aucune solution constructive du pack.

## 2. Recherches nécessaires

Rôles proposés, non recrutés. Coûts/délais après G1. Une recherche se ferme pour un périmètre, jamais universellement.

| ID / priorité | Problème et variables | Options / investigation | Livrable et fermeture | Rôle / dépendances |
|---|---|---|---|---|
| R-01 / P1 | Produit, habitant/payeur, territoire, budget, prestations | Maison, groupé, bailleur/collectif ; besoins, achat, financement, partenaires | Fiche pilote approuvée, inclus/exclus, réussite, responsable | Produit/architecte/finance ; G1 |
| R-02 / P0 | Applicable : date, usage, niveaux, site, risques, accessibilité, mixité | Textes officiels/locaux ; distinguer norme, loi, recommandation | Matrice source/version/champ/exigence/preuve/acteur, transitions et inconnus | Conformité/urbanisme ; R-01, E-01/02/06/07/08 |
| R-03 / P0 | Responsabilités conception/fourniture/montage, qualification | Courant, évalué, innovation ; experts, laboratoire, assurance | Stratégie écrite, périmètres et pièces ; pas oui verbal généralisé | Juridique/assurance/ingénierie ; R-01/02, E-03/04 |
| R-04 / P1 | Trame/structure : charges, portées, hauteur, utile, produits | Bois/acier/hybride, panneaux porteurs et référence ; plans/sections, stabilité, déformation, débit/coût | Comparatif et calcul préliminaire revu ; provisoire motivé et lacunes | Architecture/structure/méthodes ; R-01/02/03 |
| R-05 / P0 | Interfaces/parois : efforts, mouvements, eau/air/feu/thermique/bruit | Plusieurs détails secs/démontables et références ; calculs, documents, maquettes/essais | Détails cotés, domaines, risques, critères avant essais, preuves par fonction | Structure/enveloppe/feu/acoustique/labo ; R-04 |
| R-06 / P0 | Noyau/bande/réparti : ventilation, eau, ECS, énergie, bruit/panne | Schémas, parcours, accès, volume, canicule, fonctionnement local | Schémas/dépendances, dimensionnements revus ; pas curseur probant | BET fluides/thermique/électricité ; R-01/02/04/05 |
| R-07 / P1 | Réparer/évoluer : accès, outils, masse, interruption | Filtres, eau, menuiserie/panneau/jonction ; accès direct/trappe/dépose | Interventions temps/personnes/dégâts/déchets/remise en service, seuils avant essai | Maintenance/méthodes/habitants ; R-05/06 |
| R-08 / P0-P1 | Fabrication/logistique : cadence, volumes, transport, levage/météo | Kit/2D/3D/conventionnel/hybride ; colis, masses, itinéraire, devis, atelier/partenaire | Gammes, transport/levage, coût/délai/risque ; sécurité avant manipulation | Méthodes/logistique/achats ; R-01/04/05 |
| R-09 / P1 | Coût du périmètre : quantités, taux, cadence, reprises | Devis datés, temps observés, allocations, taxes/financement ; scénarios et double compte | Quantités/coûts/prix/trésorerie réconciliés, inconnus visibles, cible confrontée au marché | Économiste/finance/achats ; R-01/04/08 |
| R-10 / P1 | Viabilité : volume, BFR, capex, délais, garantie | Faible cadence, retard, défaut série, fournisseur perdu ; marge zéro seulement couverte | Financement/trésorerie et affectations revus, réserves protégées | Finance/direction/juridique ; R-03/09 |
| R-11 / P1 | Impacts : service, durée, unités, pertes/remplacements | FDES/EPD pertinentes, droits/validité ; système/bâtiment, fin de vie, sensibilité | Inventaire/méthode/résultats/incertitudes ; pas classement à périmètres différents | ACV/achats/maintenance ; R-04/05/07/09, E-05 |
| R-12 / P0-P1 | Données/règles : intégrité, replay, rôles, versions, unités | Schémas/interfaces, logique, couverture, import, sauvegarde/migration/alertes | Contrats et exemples valides/invalides revus ; conflit/manque/retrait/replay | Données/logiciel/qualité/métiers ; R-02/05/09 |
| R-13 / P1 | Variantes habitables et distinctes : mobilier, intimité, accès, extension | FAMILLE 95, studio, mitoyen étroit, accessibilité, collectif, site contraint | Références et attentes ; diversité expliquée ; plans/métrés/BOM cohérents | Architecte/UX/ingénierie ; R-01/04/06/12 |
| R-14 / P2 | Culture/espace/vivant : provenance, climat, entretien, habitants | Archétypes/contre-exemples, droits, revue et habitants ; agronomie séparée | Fiches fonction/mécanisme/limite/preuve ; pas score universel/rendement promis | Cultures/paysage/UX/agronomie ; R-01/06/11/13 |
| R-15 / P1 | Approbation, contrôle, apprentissage et sous-traitance | Responsabilités, instructions, non-conformités, SAV | Responsables nommés, libération, écarts et versions | Direction/qualité ; R-03/08/12 |
| R-16 / P2 | Passage collectif/hameau : foncier, communs, réseaux, accès, gestion | Branche de cas et domaines distincts ; acteurs | Écarts et validations nouvelles, pas extrapolation | Urbanisme/bailleur/juridique ; G6 et R-02 |

## 3. Comparaisons sans choix prématuré

| Sujet | Options | Critères | Décision après preuve |
|---|---|---|---|
| Porteur | Poteaux-poutres, panneaux porteurs, référence | Structure, utile, jonctions, liberté, validation/coût | Famille pilote à domaine limité |
| Réseaux | Noyau, bande, réparti | Pentes/longueurs, bruit, pertes, accès, surface/évolution | Géométrie technique de référence |
| Production | Kit, 2D, 3D, conventionnel, hybride | Livré/posé, cadence, logistique, qualité, météo/réparation | Par famille/volume, pas éternelle |
| Interfaces | Démontage total, accès aux pièces d'usure, éprouvé | Continuités, contrôle, remplacement/coût | Détail par fonction |
| Industrie | Sous-traitance, partenaire, atelier propre | Volume, dépendance, capex, qualité/trésorerie | Capacité minimale justifiée |

## 4. Scénarios de stress

Seuils physiques à définir par métiers avant essai ; attentes logiques ci-dessous.

| Cas | Échec recherché | Réponse attendue |
|---|---|---|
| S-01 | FAMILLE 95 : cible/BOM/volume divergent | Écart affiché, géométrie commune, conventions de surface |
| S-02 | Studio 30–40 m² avec utile insuffisant après épaisseurs | Rejet/révision malgré cellules suffisantes |
| S-03 | Mitoyenneté/accès changent contexte feu | Réévaluer applicabilité/preuves |
| S-04 | Produit moins cher sans feu ou interface hors domaine | Non constructible, inconnus/actions conservés |
| S-05 | Levage interrompu avant stabilité permanente | Dossier état temporaire avant opération |
| S-06 | Fuite noyau, obsolescence, ventilation en panne | Prouver accès/isolement/remise en service |
| S-07 | Pluie puis fermeture ; hiver/été contraignant | Critères/contrôles techniques de fermeture |
| S-08 | Règle critique modifiée ou donnée retirée | Replay conservé, alerte/réévaluation |
| S-09 | Import sans unité, coût incohérent, source falsifiable | Rejet/quarantaine avant mutation, aucun contenu exécuté |
| S-10 | Deux SERIES via interface inconnue | Configuration A_VALIDER |
| S-11 | Faible cadence, paiement tardif, fournisseur perdu | Recalcul coût/trésorerie, surplus suspendu si nécessaire |
| S-12 | Écran culturel dégrade lumière/maintenance/évacuation | Modifier/rejeter malgré valeur culturelle |
| S-13 | Extension sans réserve structurelle | Nouvelle étude, pas garantie |
| S-14 | Internet absent puis panne électrique | Séparer local, données et alimentation |

## 5. Roadmap par preuves

| Jalon | Travail | Sortie | Situation de l'audit initial |
|---|---|---|---|
| G0 | Audit, registre, glossaire/master | Corpus couvert, sources/constats reliés, N séparés | Achevé documentairement ; N non adoptés |
| G1 | R-01, marché/site/prestations/moyens | Fiche pilote, responsable, critères, inconnus assignés | Ouvert |
| G2 | R-02/03/04/05/06/08/09 amorcés | Options, cadre, risques, détails/protocoles, financement étape | Ouvert |
| G3 | Interfaces et gestes, R-05/07/08, temps/coût | Essais encadrés, résultats/échecs documentés, domaine limité | Non démarré |
| G4 | R-12 avec G2/G3 : ontologie, composants, interfaces, règles, économie, production, maintenance | Exemples revus, inconnus/blocages, traçabilité, références et acceptation v0.5 | Non démarré |
| G5 | Morphologie puis territorial/culturel maîtrisé, UI après noyau | Reproductible, étude/démo/production distincts, métrés cohérents, contraintes testées | Pas de démarrage pendant mission d'audit |
| G6a | Démonstrateur 1:1, dossier/protocole/moyens | Mesures représentatives, écarts traités, preuves/responsabilités | Après cadrage |
| G6b | Série pilote, qualification, qualité et cadre adaptés | Libération par projet, pièces/interventions tracées | Aucun domaine série établi |
| G6c | Terrain et extension, R-15/16 | Domaine confirmé/corrigé, requalification des extensions | Horizon |

G3 est ciblé et précoce ; G6a représente le système complet. Cela évite de construire immédiatement un bâtiment entier sans reporter toutes les preuves après le logiciel. G6a peut progresser parallèlement à G5 lorsque ses conditions sont remplies ; les dépendances de sécurité prévalent.

## 6. Format des dossiers futurs

Problème → contraintes dures → variables → existant et sources → options → comparaison avantages/défauts/coûts/maturité → décision provisoire → preuve et échec → mise à jour master/registre/données. Toute observation porte contexte, méthode, unité, incertitude, date/version.

La décision suivante est le cadrage d'un pilote assez précis pour rendre les preuves significatives, pas le choix prématuré d'une technologie logicielle.
