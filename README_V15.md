# Halo Combats — V15 : neuf fiches supplémentaires illustrées

La V15 ajoute **10 PNG pour 9 fiches auparavant sans visuel** : **3 personnages, 2 costumes, 3 stages et 1 vaisseau/événement**. Le catalogue atteint **147 PNG**, **114 fiches illustrées** et **142 encore sans visuel**, sur 256 fiches. Les **137 PNG V14 sont conservés octet pour octet**.

Le lot poursuit la [PR nº 9](https://github.com/darknigthmare/halo-combats-/pull/9), sur la même branche. Avec V13 et V14, cette PR apporte **36 PNG et 30 fiches nouvellement illustrées** par rapport à V10.

## Ouvrir le projet

Ouvrir [index.html](index.html) depuis une copie complète du dépôt. Le catalogue fonctionne avec ses données embarquées, y compris sans serveur. Pour une consultation HTTP locale :

```sh
python3 -m http.server 8080
```

Puis visiter [l’accueil local](http://localhost:8080/).

| Entrée | Contenu |
|---|---|
| [Nouveautés V15](prototype/halo_universe_v15.html#nouveautes) | Neuf fiches, images entières, variantes, sources et réserves. |
| [Bible active V15](docs/HALO_COMBATS_BIBLE_V15.md) | Incarnations, comptes, décisions de fidélité et manquants. |
| [Stand de tir V13](prototype/halo_projectiles_v13.html) | M9, plasma, pointes, Needler et Dynamo, déjà livrés dans la PR. |
| [Dernier Signal](prototype/halo_originals_v13.html) | Cinquante fiches originales de conception, scénario et kits. |
| [Classeur V13 historique](docs/HALO_COMBATS_PRODUCTION_V13.xlsx) | État V13 ; le suivi courant V15 est dans la bible et les données ci-dessus. |

## Nouveau lot

| Groupe | Sujets | PNG |
|---|---|---:|
| Personnages | Kelly-087 Halo 5 ; Romeo Halo 3: ODST ; Gretchen Ketola Spartan-IV. | 4 |
| Costumes | Johnson CE classique ; CHIMERA, configuration officielle illustrée de l’Armor Hall Saison 3. | 2 |
| Stages | Boneyard / Junkyard Reach ; Gateway de Genesis / The Breaking ; passerelles et générateurs de Sunaion. | 3 |
| Vaisseau | Karve paria, profil issu du dossier de référence Encyclopedia. | 1 |

Romeo possède deux versions : **V02 préférée**, entièrement cadrée ; V01 conservée **À corriger** à cause de ses marges. La légende et le badge suivent l’image sélectionnée. L’incarnation du visuel apparaît maintenant dans cette légende, indépendamment de l’œuvre de la fiche.

Les personnages, costumes et le Karve sont des PNG individuels à transparence native. Les trois décors sont des **masters RGB aplatis de 1672 × 941 px** ; leurs calques de parallaxe, objets indépendants et collisions restent à produire. Aucun nouveau moveset, clip animé ou combattant jouable n’est annoncé dans ce lot.

Les versions sont comparées aux références : prothèse gauche de Gretchen, casquette CE de Johnson, HERMES GEN2 de Kelly et configuration CHIMERA précise. Les microdétails reconstruits, marges de Kelly et franges fines de certains contours restent documentés. **Neuf fichiers sont candidats et une version est à corriger ; aucun n’est certifié pixel pour pixel.**

## Sources et manquants

L’[audit de références](work/wave15/reference_audit.md), les [références personnages](work/wave15/character_reference_audit.json) et les [références costumes](work/wave15/additional_costume_reference_audit.json) distinguent illustrations officielles, anciens kits de presse réhébergés et captures de contributeurs. Les fichiers sources ne sont pas comptés comme des assets produits.

Le [journal V15](work/wave15/generation_results.json) contient **13 appels, 10 sorties et 3 refus du service**. Le Didact, le Major Halo 4 et Cortana Halo 4 restent sans PNG. Les références tronquées et les lieux ambigus restent en attente.

| Catégorie | Illustrées | Sans visuel |
|---|---:|---:|
| Personnages | 63 | 65 |
| Costumes | 7 | 17 |
| Stages | 15 | 31 |
| Boss et événements | 23 | 11 |
| Projectiles | 6 | 13 |
| VFX | 0 | 5 |
| **Total** | **114** | **142** |

Le registre compte 112 œuvres ou composants, dont 50 ont des fiches détaillées. Il ne couvre pas encore toutes les apparitions de Halo.

## Validation

```sh
python3 scripts/build_wave15.py
node --test prototype/qa_v15/catalog.test.cjs
node prototype/qa_v15/catalog.dom.cjs
node prototype/qa_v15/catalog.browser.cjs
```

Le constructeur exige Python 3 et Pillow. Les contrôles Node/DOM utilisent les modules standards ; le navigateur nécessite Playwright et Chromium. La [synthèse de réception V15](work/wave15/qa_summary.json) consigne **7/7 tests Node, 11/11 contrôles DOM et 79 contrôles Chromium distincts réussis dans quatre processus séparés**. Les dix nouveaux PNG chargent en HTTP et hors ligne ; compteurs, filtres, variantes, incarnations, navigation et largeur mobile simulée sont contrôlés.

Deux tentatives continues ont rencontré un plantage de Chromium, de cause indéterminée ; leurs rapports sont conservés. Les quatre segments réussis ne valident pas la stabilité d’une longue session continue. Les tests ne certifient pas la fidélité artistique et ne refont pas toute la réception du moteur de combat.

## Données et historique

- [Catalogue V15](data/universe_catalog_v15.json), [manifeste](data/asset_manifest_v15.json), [tâches](data/production_tasks_v15.json), [records](work/wave15/asset_records.json), [réconciliation et empreintes](work/wave15/reconciliation.json).
- [Revue indépendante des cinq visuels principaux](work/wave15/independent_initial_review.json), [revue des costumes](work/wave15/independent_costumes_review.json).
- [Bible V14](docs/HALO_COMBATS_BIBLE_V14.md), [README V14](README_V14.md), [bible V13](docs/HALO_COMBATS_BIBLE_V13.md), [README V13](README_V13.md).
- [Trois guides, 68 sections et 311 exigences](docs/HALO_COMBATS_GUIDE_INTEGRATION_V10.md), [laboratoire de duel V8](prototype/halo_combats_lab_v8.html), [équipes V10](prototype/halo_extensions_v10.html).

Le [stand V13](prototype/projectiles_v13/README.md) et l’[extension originale Dernier Signal](docs/HALO_COMBATS_ORIGINAL_EXPANSION_V13.md) conservent leurs états documentés. Les 290 PNG et quatre fichiers audio planifiés pour Dernier Signal restent à produire.

Projet de fan non officiel. La fidélité 1:1 demeure l’objectif de production, vérifié sujet par sujet sur des références identifiées.
