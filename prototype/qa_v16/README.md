# Réception du catalogue V16

Ces contrôles partent du lot effectivement enregistré dans `work/wave16/asset_records.json`. Les nombres de PNG, de fiches illustrées et de manquants sont recalculés depuis les fichiers livrés. Aucune taille de lot envisagée n’est utilisée comme résultat attendu.

Depuis la racine du dépôt, après avoir finalisé les PNG, les records, le journal, la bible et les liens de navigation :

```sh
python3 scripts/build_wave16.py
node --test prototype/qa_v16/catalog.test.cjs
node prototype/qa_v16/catalog.dom.cjs
node prototype/qa_v16/catalog.browser.cjs
```

Le constructeur utilise Python 3 et Pillow. Les contrôles Node et DOM utilisent les modules standard de Node.js. Le contrôle navigateur utilise Playwright et Chromium ; Playwright peut être fourni par `CODEX_PRIMARY_RUNTIME_NODE_MODULES`. `HALO_CHROMIUM_PATH` permet de choisir le binaire ; sinon le script utilise `/tmp/chromium` lorsqu’il existe, puis le navigateur fourni à Playwright.

## Portée

- Les 147 PNG historiques V15 sont contrôlés par SHA-256. Leurs métadonnées et les identités des fiches restent inchangées.
- Les nouveaux PNG sont rapprochés du manifeste, des fiches, des références, des tâches visuelles et des compteurs. Les poses demandent un canal alpha transparent. Un nouveau candidat personnage, costume ou boss doit conserver une marge positive sur les quatre côtés au seuil alpha > 16. Ce contrôle mesure le fichier sans le transformer et ne remplace pas la revue artistique.
- Les gestionnaires de l’interface sont exercés avec les données embarquées : recherche, filtres combinés, fiches, variantes, pagination et ouverture hors ligne. Le parcours historique de correction d’Ethan reste une régression vérifiée.
- Chromium contrôle l’accueil, le catalogue, les nouveaux PNG, la navigation, les fenêtres de 1440 × 1000 et 390 × 844 ainsi que l’ouverture locale `file://` avec réseau désactivé. Les images doivent être affichées entières, dans leur orientation native, avec le statut de la variante sélectionnée.
- Le stand de tir et Dernier Signal doivent revenir au catalogue V16.

## Rapports

`catalog.dom.cjs` écrit `catalog_dom_results.json`. Chromium écrit son rapport et ses captures dans `prototype/qa_v16/browser/`, ou dans le dossier indiqué par `HALO_V16_QA_OUTPUT`.

`HALO_V16_QA_PHASE` sélectionne `http`, `mobile`, `offline` ou `variants`. La valeur par défaut `all` exécute toutes ces phases avec des contextes séparés. Si les phases sont lancées séparément, leurs contrôles de préparation communs ne doivent être comptés qu’une fois dans un bilan global.

Les rapports portent les empreintes des fichiers réellement exécutés. La présence de ces scripts ne vaut pas exécution réussie : seuls les rapports produits après finalisation du lot constituent des résultats. Les contrôles du catalogue ne valident ni le moteur de combat, ni les animations, ni la fidélité artistique 1:1, ni un appareil mobile physique.
