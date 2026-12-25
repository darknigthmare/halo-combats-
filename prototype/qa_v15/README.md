# Réception du catalogue V15

La réception part des PNG et des métadonnées effectivement livrés. Les compteurs et la sélection du dernier lot sont recalculés depuis les fiches ; aucun nombre attendu n’est fixé à la taille envisagée du lot.

Depuis la racine du dépôt :

```sh
python3 scripts/build_wave15.py
node --test prototype/qa_v15/catalog.test.cjs
node prototype/qa_v15/catalog.dom.cjs
node prototype/qa_v15/catalog.browser.cjs
```

Le constructeur nécessite Python 3 et Pillow. Les deux premiers contrôles JavaScript utilisent les modules standard de Node.js. Le contrôle navigateur utilise Playwright et Chromium ; Playwright peut être fourni par `CODEX_PRIMARY_RUNTIME_NODE_MODULES` ou par les dépendances locales. `HALO_CHROMIUM_PATH` permet de choisir le binaire ; sinon le script utilise `/tmp/chromium` lorsqu’il existe, puis le navigateur fourni à Playwright.

## Ce qui est vérifié

- Conservation des PNG V14 par SHA-256, des métadonnées des images et des identités du catalogue.
- Correspondance des PNG, fiches, manifeste, tâches visuelles, références et compteurs.
- Chargement des données embarquées, recherche, filtres combinés, navigation et variantes.
- Ouverture HTTP avec fenêtres de 1440 × 1000 et 390 × 844 ; images entières, sans miroir, absence de débordement horizontal.
- Ouverture locale `file://` avec réseau désactivé ; chargement de chaque nouvelle image et conservation du parcours historique Ethan V02 → V01 → V02.
- Retour du stand de tir et de Dernier Signal vers le catalogue actif.

`catalog.dom.cjs` produit `catalog_dom_results.json`. Le contrôle Chromium écrit ses rapports et trois captures dans `prototype/qa_v15/browser/`, ou dans le dossier indiqué par `HALO_V15_QA_OUTPUT`. `HALO_V15_QA_PHASE` sélectionne `http`, `mobile`, `offline` ou `variants` ; chaque lancement démarre un nouveau processus Chromium. La valeur par défaut `all` exécute ces phases avec des contextes séparés.

## Réception enregistrée le 14 décembre 2026

- **7 / 7 tests Node** : `catalog_node_results.txt` (reporter texte du runtime).
- **11 / 11 contrôles DOM simulé** : `catalog_dom_results.json`.
- **79 contrôles Chromium distincts réussis**, issus de quatre processus séparés : 36 HTTP, 11 mobile, 26 hors ligne et 9 variantes. Ces 82 résultats d’exécution contiennent trois répétitions du contrôle initial du lot, compté une seule fois dans les 79.
- Les dix nouveaux PNG sont chargés en HTTP et hors ligne. Les dimensions, cadrages entiers, orientations, badges et incarnations de chaque image sont contrôlés. Les deux modes vérifient également le changement de statut d’Ethan V02 → V01 → V02.
- Les rapports des quatre segments sont dans [`work/wave15/browser/`](../../work/wave15/browser/) : `report_http.json`, `report_mobile.json`, `report_offline.json` et `report_variants.json`. Les fichiers exécutés ont les mêmes empreintes dans les quatre segments.

Deux tentatives de navigation continue ont été interrompues par un plantage du renderer. Leurs rapports sont conservés sous `report_attempt1.json` et `report_attempt2.json`, avec le script exact `continuous_attempts.cjs`. La cause n’a pas été déterminée ; les observations disponibles ne prouvent pas un manque de mémoire. Les résultats des passages interrompus ne sont pas ajoutés aux 79 contrôles distincts.

Une première capture mobile montrait une image non peinte alors que ses dimensions étaient disponibles. Le test attend désormais `image.decode()` puis deux images d’animation avant de contrôler la modale. Le segment mobile a été relancé et la nouvelle capture a été relue visuellement ; le PNG est visible en entier. Cette correction concerne la synchronisation du test, pas le produit.

Ces contrôles évaluent le catalogue et ses liens. La réception par processus séparés ne vaut pas validation d’une longue session continue. Elle ne constitue pas non plus une validation du moteur de combat, des animations, de la fidélité artistique ou d’un appareil mobile physique. Les rapports indiquent les empreintes des fichiers réellement exécutés et les contrôles réellement passés.
