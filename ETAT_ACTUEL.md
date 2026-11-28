# On est tout bien — ÉTAT_ACTUEL

- **Version :** v0.5 — Coagulation (premier noyau fonctionnel).
- **Date :** livraison de la branche `vibe/v0.5-coagulation-9afb9c`.
- **Statut :** noyau géométrique + modèle de données commun + interface web + tests automatiques. Aucune validation constructive. Aucun domaine série. Rien n'est déclarable constructible (D-013).
- **Prochaine IA :** lire AGENTS.md, ce fichier, puis MASTER_SPEC_ON_EST_TOUT_BIEN_v0.3.md. Ne pas modifier les archives racine.

## 1. Ce qui existe maintenant

### 1.1 Archives préservées (non modifiées)
- Référentiel documentaire v0.3 complet à la racine : MASTER_SPEC, REGISTRE_DECISIONS, AUDIT, RECHERCHES_ET_ROADMAP, INVENTAIRE_ET_VERIFICATIONS, README_v0.3.
- Dossiers 02_TRAME à 17_ROADMAP inchangés (ontologie, règles, composants, économie, UX, R&D, décisions D-001→D-015, propositions N-001→N-012).

### 1.2 Manques dans le dépôt (constatés, non résolus)
- `SOURCES_ORIGINALES/ON_EST_TOUT_BIEN_WORK_HANDOFF/` : référencé par AGENTS.md mais absent.
- `15_PROTOTYPES_LOGICIEL/` : les quatre prototypes HTML (v0.1→v0.4) et les deux packs d'exemple sont absents. Leurs tailles et empreintes SHA-256 sont conservées dans INVENTAIRE_ET_VERIFICATIONS_v0.3.md ; les retrouver et les replacer est la première action de restauration d'archives recommandée.
- Conséquence : l'inventaire des fonctions du prototype v0.4 s'appuie sur l'audit v0.3 (constats A-10 à A-18), seule source disponible.

### 1.3 Application v0.5 — `v05_coagulation/`
Application web locale, en français, sans dépendance, sans API payante, sans base distante (D-002). Ouverture par double-clic sur `v05_coagulation/app/index.html` ; serveur local optionnel.

```
v05_coagulation/
  app/index.html                  interface (6 vues)
  app/styles/app.css
  app/js/noyau/                   noyau déterministe, testable sans navigateur
    statuts.js                    vocabulaires v0.3 (évaluations EX-02, sévérités, maturités, preuves N-003)
    geometrie.js                  trame D-004 + géométrie canonique + surfaces + affectation d'espaces
    catalogue.js                  métrés dérivés de la géométrie (instances)
    regles.js                     moteur d'évaluation (packs, INCONNU, blocages durs EX-11)
    economie.js                   coût direct DEMO + cinq objets EX-20 (inconnu ≠ zéro EX-21)
    modele.js                     assembleur du modèle commun + validation de cohérence
  app/js/ui/vues.js               vues (DOM construit, pas d'innerHTML sur données dynamiques)
  app/js/app.js                   contrôleur, onglets, plans canvas, export d'étude (EX-12)
  app/data/*.json                 données canoniques (trame, FAMILLE 95, catalogue, pack de règles, coûts)
  app/data/donnees.js             wrapper généré (outils/sync_donnees.mjs) pour usage double-clic
  tests/lanceur.mjs               lanceur Node (53 cas + synchronisation JSON)
  tests/index.html                mêmes tests dans le navigateur
  tests/cas/*.test.js             géométrie, modèle, catalogue, règles, économie, convergence, statuts, données
  docs/ARCHITECTURE_v0.5.md       architecture et correspondance corpus ↔ code
  outils/sync_donnees.mjs         régénération de donnees.js depuis les JSON
```

### 1.4 Convergence réalisée (réponse directe à l'audit)
| Constat v0.3 | Traitement v0.5 |
|---|---|
| A-13 : trois surfaces divergentes dans le prototype v0.4 (8 cellules = 103,68 m² ; volume dessiné 155,52 m² ; coûts sur 95 m²) | Une seule géométrie canonique versionnée (`G-…`) alimente plans, métrés, règles et coûts. Vérifié par tests (`convergence.test.js`). |
| EX-05/N-007 : séparer les surfaces | demandée, brute de cellules, emprise, utile calculée, parois (murs/ouvertures/cloisons/planchers/toiture), fabriquée (panneaux + chute) ; réglementaire = INCONNU non inventé. |
| EX-06 | cote nominale ≠ fabriquée ; épaisseurs et dimensions fabriquées marquées `A_VERIFIER`, chute visible. |
| EX-20/21, A-06, J-003 | cinq objets économiques distincts ; coût direct DEMO (fictif, affiché comme tel) ; coût complet, prix plancher, marge, surplus = INCONNUS avec motifs ; postes sans prix exclus des totaux et listés. |
| EX-02, A-05 | quatre résultats d'évaluation (SATISFAIT/NON_SATISFAIT/INCONNU/NON_APPLICABLE) ; données manquantes → INCONNU avec cause, jamais SATISFAIT. |
| EX-11, N-002, D-013 | règles dures INCONNU/NON_SATISFAIT → blocage constructif ; mode EXPLORATION uniquement ; note explicite anti-contournement. |
| D-003, D-015, J-001/J-004 | aucun score global, aucun eco_index ; vérifié par tests. |
| A-10 | la travée B14 (4,20 m) est acceptée par le noyau. |
| A-11 | maintenabilité : règle INCONNU tant qu'aucune intervention mesurée n'existe. |
| EX-13 | sorties déterministes, versionnées par la géométrie, référencées aux entrées. |

## 2. État des tests

Commande : `node v05_coagulation/tests/lanceur.mjs` → **53 cas, 53 réussis, 0 échec, synchronisation JSON OK** (exécuté sur la livraison). Mêmes tests dans le navigateur : `v05_coagulation/tests/index.html`.

Couverture : trame (D-004, A-10), géométrie (bornes, multiples de M, déterminisme, six surfaces, EX-06), espaces (FAMILLE 95 : 3 chambres), catalogue (maturités EX-03, métrés dérivés), règles (preset, INCONNU, blocages, EX-10), économie (référence 23 144,80 EUR DEMO, inconnu ≠ zéro, sensibilité à la géométrie), convergence (A-13, J-003, D-003/D-015, EX-12), statuts (vocabulaires v0.3).

Limites des tests : aucun test de navigateur automatisé (rendu canvas vérifié par test de fumée minimal hors dépôt) ; aucune validation physique, réglementaire ou économique réelle — par conception (EX-09, jalons G2/G3 non engagés).

## 3. Décisions prises dans cette livraison (à inscrire au registre)

- **V05-001 (PROVISOIRE) :** la trame D-004 reste la trame du noyau ; valeurs et statut inchangés.
- **V05-002 (PROVISOIRE) :** épaisseurs DEMO (façade 0,30 m ; cloison 0,10 m ; plancher 0,30 m ; toiture 0,30 m) et hauteur de niveau 2,70 m — hypothèses A_VÉRIFIER, jamais des tolérances (A-23).
- **V05-003 (PROVISOIRE) :** convention de géométrie canonique : cellule = travée × profondeur ; façade à l'extérieur de la grille ; cloisons sur chaque ligne de grille ; une fenêtre par module de façade (rythme F) par niveau ; une porte d'entrée. Heuristique de démonstration déclarée.
- **V05-004 (PROVISOIRE) :** JSON = source canonique des données ; `donnees.js` généré pour le double-clic, avec test de synchronisation.
- **V05-005 (PROVISOIRE) :** export unique disponible = « export d'étude » identifié ; pas d'export de production (EX-12).

Aucune de ces décisions ne prétend remplacer une décision D historique ; toutes sont réversibles et documentées.

## 4. Prochaines étapes (priorisées)

1. **Restaurer les archives manquantes** : retrouver `15_PROTOTYPES_LOGICIEL/` (empreintes dans l'inventaire) et `SOURCES_ORIGINALES/`, puis compléter l'inventaire des fonctions v0.4 avant toute reprise de fonction.
2. **Géométrie v2** : ouvertures positionnées, variété de travées par façade, extension (FAMILLE 95 : extension explicitement au programme), au moins cinq familles de plans distinctes avec comparaison.
3. **Interfaces comme objets de données** (EX-08) reliés aux composants : géométrie, efforts, fixations, jeux, contrôles — au moins une interface documentée bout en bout.
4. **Import contrôlé** de packs de règles/coûts (EX-14) : validation de schéma, unités, bornes, rejet de clés dangereuses, quarantaine (S-09).
5. **Historique et sauvegarde locale** versionnée avec annuler/refaire (EX-13/15) — sans répéter les défauts A-17/A-18 des prototypes.
6. **Variantes et comparaison multi-objectifs** sans score global (N-009, EX-17) : non-dominées, inconnus séparés.
7. À chaque étape : tests d'abord, mise à jour de ETAT_ACTUEL.md et du registre, pull request limitée et réversible.

## 5. Rappel des garde-fous intangibles

- Préserver les archives racine ; tout nouveau travail dans `v05_coagulation/` (ou espace suivant numéroté).
- Jamais : eco_index probant (J-001), compatibilité = certification (J-002), coût DEMO = prix de marché (J-003), score global de sécurité (J-004), requalification de trame/matériau sans preuve (J-005).
- Toute affirmation nouvelle porte : statut, source, domaine, auteur, date.
- Aucune publication, déploiement ou fusion sans accord humain.
