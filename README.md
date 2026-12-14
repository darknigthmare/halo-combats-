# Halo Combats — V13 : nouveaux visuels, arsenal et Dernier Signal

La V13 ajoute **12 PNG** issus de références inspectées, un **stand de tir à cinq équipements** et la conception de l’extension originale **Dernier Signal**. Elle reprend la dernière base réellement présente sur GitHub, V10, et conserve ses **111 PNG octet pour octet**.

Le catalogue compte maintenant **256 fiches**, **123 PNG distincts**, **93 fiches illustrées** et **163 encore sans visuel**. Neuf fiches auparavant vides reçoivent une image ; Dinh et le Mammoth reçoivent des corrections. Deux versions du Chevalier sont conservées et restent à corriger. Une image disponible ne signifie pas un personnage animé terminé.

## Ouvrir le projet

Ouvrir [index.html](index.html) depuis une copie complète du dépôt, ou lancer :

~~~sh
python3 -m http.server 8080
~~~

Puis visiter [l’accueil local](http://localhost:8080/).

| Entrée | Contenu |
|---|---|
| [Nouveautés du catalogue V13](prototype/halo_universe_v13.html#nouveautes) | Images entières, variantes, sources, réserves et filtre du dernier lot. |
| [Stand de tir V13](prototype/halo_projectiles_v13.html) | M9, plasma, pointes, Needler et Dynamo ; collisions, stocks, recharge et effets de zone. |
| [Dernier Signal](prototype/halo_originals_v13.html) | 50 fiches originales de conception, recherche et dossiers détaillés. |
| [Bible active V13](docs/HALO_COMBATS_BIBLE_V13.md) | État livré, règles, suites de production et liens aux trois guides complets. |
| [Classeur V13](docs/HALO_COMBATS_PRODUCTION_V13.xlsx) | Catalogue, nouveaux PNG, réserves et suivi séparé de l’extension originale. |

## Les images produites

Agryna, Let ’Volir, Grunt Heavy Reach, Mantis Halo 4, Dynamo, pointe d’Empaleur, Guardian Halo 3 et hangar de Truth and Reconciliation rejoignent le catalogue. Dinh et le Mammoth ont de nouvelles versions. Le Chevalier dispose de deux essais : sa V02 corrige le sens de la lame, mais sa longueur et son placement restent à reprendre.

La revue indépendante retient **10 candidats et 2 images à corriger**, couvrant **11 sujets distincts**. Les deux décors sont des masters aplatis en plongée. Les calques de parallaxe, vues latérales de duel et animations ne sont pas livrés.

Le journal conserve les **26 appels de génération**, dont **12 sorties et 14 refus**. Kelly, Romeo, le Didacte et les versions CE, Halo 2 et Halo 5 du Major tentées dans ce lot restent sans nouvelle image. Aucune référence téléchargée n’est comptée comme un sprite produit.

## Arsenal et extension

Le [guide du stand](prototype/projectiles_v13/README.md) décrit les règles exécutées, les commandes et les paramètres propres à l’adaptation 2D. Le stand possède une simulation déterministe à 60 Hz ; il demeure distinct du moteur de duel V8.

[Dernier Signal](docs/HALO_COMBATS_ORIGINAL_EXPANSION_V13.md) documente **10 combattants, 20 arènes, 10 rôles ennemis et 10 rencontres de boss**, sur cinq actes et vingt missions. Les kits, relations, phases, déblocages et composants sont spécifiés. **290 PNG et 4 fichiers audio sont planifiés ; aucun visuel, son ou combattant jouable de cette extension n’est produit dans ce lot.**

## Validation reproductible

~~~sh
python3 scripts/build_wave13.py
node --test prototype/qa_v9/catalog.test.cjs prototype/qa_v10/catalog.test.cjs prototype/qa_v10/extensions.test.cjs prototype/qa_v13/projectiles.test.cjs prototype/qa_v13/catalog.test.cjs
python3 work/wave13/original_validate.py
node prototype/qa_v13/projectiles.dom.cjs
node prototype/qa_v13/catalog.dom.cjs
node work/wave13/original_dom_check.cjs
~~~

Les contrôles DOM utilisent un environnement simulé ; le stand ajoute un décodage PNG et une rasterisation Canvas native. Les dépendances de réception sont documentées dans leurs scripts. **Chromium n’a pas pu être lancé : aucun contrôle navigateur V13 n’est déclaré réussi.** Son exécutable manque et le téléchargement standard a retourné HTTP 403. Les résultats V10 archivés ne constituent pas une réception V13.

La passe finale valide **88 tests Node**, **39 contrôles DOM simulé** et **31 contrôles des données originales**. Le [reçu Node complet](work/wave13/node_all_results.tap) conserve les 88 résultats ; les autres reçus sont liés depuis les guides de chaque module.

## Données et preuves

- [Manifeste des PNG](data/asset_manifest_v13.json), [catalogue](data/universe_catalog_v13.json), [tâches](data/production_tasks_v13.json).
- [Dossier de références](work/wave13/reference_audit.md), [revue indépendante](work/wave13/independent_asset_review.json), [journal de génération](work/wave13/generation_results.json).
- [Réconciliation et empreintes](work/wave13/reconciliation.json), [contrôles V13](prototype/qa_v13/).
- [Trois guides, 68 sections et 311 exigences](docs/HALO_COMBATS_GUIDE_INTEGRATION_V10.md), [complément d’implémentation V13](data/guide_delta_v13.json).

Historique conservé : [README V10](README_V10.md), [bible V10](docs/HALO_COMBATS_BIBLE_V10.md), [duel V8](prototype/halo_combats_lab_v8.html), [équipes V10](prototype/halo_extensions_v10.html).

Projet de fan non officiel. La fidélité 1:1 reste un objectif vérifié sujet par sujet ; aucun nouveau PNG n’est certifié pixel pour pixel.
