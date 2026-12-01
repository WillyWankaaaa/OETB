# On est tout bien — v0.5 Coagulation

Première application web fonctionnelle du projet : un noyau géométrique déterministe et un modèle de données commun, réunis autour du cas de référence **FAMILLE 95**, en français, sans dépendance, sans API payante, sans base de données distante.

## Lancer

- **Double-clic** sur `app/index.html` (aucun serveur requis).
- Ou avec un serveur local : `python3 -m http.server` depuis ce dossier, puis ouvrir `http://localhost:8000/app/`.
- Tests en ligne de commande : `node tests/lanceur.mjs` (108 cas attendus, tous réussis, y compris l'intégrité SHA-256 des archives restaurées, les métrés de la vague A, les coûts vivants de la vague B, la lecture du verdict de la vague C, les familles de plans de la vague D, l'import contrôlé de packs de règles de la vague E, les travées mixtes de la vague F, le volume d'extension de la vague G et les plans côte à côte de la vague H). Exécution automatique à chaque push/pull request via `.github/workflows/tests.yml`.
- Tests dans le navigateur : ouvrir `tests/index.html`.

## Les six vues

| Vue | Contenu |
|---|---|
| Programme | Preset FAMILLE 95 (benchmark conceptuel) et paramètres : habitants, surface demandée, chambres, niveaux, travée (B10/B12/B14), profondeur. |
| Géométrie | Plans par niveau (canvas), grille, dimensions, **les six objets de surface** (EX-05) avec provenance, affectation des espaces. |
| Composants & métrés | Quantités dérivées de la seule géométrie versionnée — aucune valeur saisie à la main. |
| Règles | Évaluations du pack de démonstration : SATISFAIT / NON_SATISFAIT / INCONNU / NON_APPLICABLE, blocages constructifs explicites. |
| Économie | Cinq objets EX-20 distincts ; coût direct DEMO (fictif) ; inconnu ≠ zéro (EX-21). |
| État & archives | Tableau de convergence vers le corpus v0.3, manques d'archives, prochaines étapes. |

## Ce que cette application N'EST PAS

- Ni un logiciel de calcul de structure, ni un dossier réglementaire, ni un devis.
- Aucun résultat n'est une validation constructive, une conformité ou un prix de marché (D-013, D-015, J-001→J-005).
- Les prix sont des valeurs **DEMO fictives** issues des archives ; le coût complet, le prix plancher, la marge et le surplus sont **INCONNUS** et affichés comme tels.
- FAMILLE 95 est un benchmark conceptuel (MASTER §13) : rien de ce qui en dérive n'est déclarable constructible.

## Données canoniques

Les fichiers `app/data/*.json` sont la source de vérité. Le fichier `app/data/donnees.js` est **généré** par `outils/sync_donnees.mjs` (pour permettre l'ouverture en double-clic) ; un test vérifie la synchronisation à chaque exécution du lanceur Node.

## Pour reprendre le développement

Lire d'abord `../ETAT_ACTUEL.md` puis `../AGENTS.md`.
