# Halo Combats — V16 : neuf fiches supplémentaires illustrées

La V16 ajoute **10 PNG pour 9 fiches auparavant sans visuel** : **4 personnages ou moniteurs, 4 stages et le Condor de Halo Wars 2**. Le catalogue atteint **157 PNG**, **123 fiches illustrées** et **133 encore sans visuel**, sur 256 fiches. Les **147 PNG V15 sont conservés octet pour octet**.

Le lot poursuit la [PR nº 9](https://github.com/darknigthmare/halo-combats-/pull/9), sur la branche `content/halo-v13-reprise-assets-gameplay`. Avec V13, V14 et V15, cette PR apporte **46 PNG et 39 fiches nouvellement illustrées** par rapport à V10.

## Ouvrir le projet

Ouvrir [index.html](index.html) depuis une copie complète du dépôt. Le catalogue fonctionne avec ses données embarquées, y compris sans serveur. Pour une consultation HTTP locale :

```sh
python3 -m http.server 8080
```

Puis visiter [l’accueil local](http://localhost:8080/).

| Entrée | Contenu |
|---|---|
| [Nouveautés V16](prototype/halo_universe_v16.html#nouveautes) | Neuf fiches, dix images entières, variantes, sources et réserves. |
| [Bible active V16](docs/HALO_COMBATS_BIBLE_V16.md) | Incarnations, comptes, décisions de fidélité et manquants. |
| [Stand de tir V13](prototype/halo_projectiles_v13.html) | M9, plasma, pointes, Needler et Dynamo, déjà livrés dans la PR. |
| [Dernier Signal](prototype/halo_originals_v13.html) | Cinquante fiches originales de conception, scénario et kits. |
| [Classeur V13 historique](docs/HALO_COMBATS_PRODUCTION_V13.xlsx) | État V13 ; le suivi courant V16 est dans la bible et les données ci-dessus. |

## Nouveau lot

| Groupe | Sujets et versions | PNG |
|---|---|---:|
| Personnages | Fernando Esparza, modèle source promotionnel Infinite ; Ellen Anders, tenue de laboratoire cinématique Halo Wars 2009. | 2 |
| Moniteurs | 2401 Penitent Tangent, coque Halo 2 classique ; 343 Guilty Spark, coque Halo 3. | 2 |
| Stages | NMPD HQ extérieur ODST ; rue coloniale de Meridian Station H5 ; salle des anneaux de la Citadelle H3 ; Silent Auditorium intact. | 5 |
| Vaisseau | Condor armé Halo Wars 2, vue avant trois-quarts du dossier artiste Kai Du. | 1 |

La **Citadelle possède deux versions** : V02 préférée, avec sept anneaux distinguables lors de la revue ; V01 conservée **À corriger** pour ses contours lointains ambigus. Le statut et l’incarnation de la légende suivent l’image sélectionnée. Dix PNG correspondent donc à neuf sujets.

Les cinq silhouettes sont des PNG individuels à transparence native. Les cinq images de décors sont des **masters RGB aplatis de 1672 × 941 px** ; leurs calques de parallaxe, objets indépendants et collisions restent à produire. Le lot comporte **neuf candidats statiques et une version à corriger**. Les microdétails reconstruits et les particularités d’alpha sont documentés dans la [revue indépendante](work/wave16/independent_review_v16.md).

## Références et manquants

L’[audit de références](work/wave16/reference_audit_v16.md) et l’[inventaire des sources](work/wave16/reference_inventory_v16.json) distinguent modèles d’artistes, anciens kits de presse, rendus promotionnels et captures de contributeurs. Meridian correspond à la station coloniale ; l’image de Pinnacle Station écartée en V15 ne sert pas de référence à ce lot.

Le [journal V16](work/wave16/generation_results.json) contient **14 appels, 10 sorties et 4 refus du service**. Kinsano Cyclops, Johnson Green Machine, EAGLESTRIKE et YOROI restent sans nouveau PNG. Aucun costume n’a été produit dans cette vague. Les refus historiques du Didact, du Major H4 et de Cortana H4 restent consignés dans V15.

| Catégorie | Illustrées | Sans visuel |
|---|---:|---:|
| Personnages | 67 | 61 |
| Costumes | 7 | 17 |
| Stages | 19 | 27 |
| Boss et événements | 24 | 10 |
| Projectiles | 6 | 13 |
| VFX | 0 | 5 |
| **Total** | **123** | **133** |

Le registre compte 112 œuvres ou composants, dont 50 ont des fiches détaillées. Il ne couvre pas encore toutes les apparitions de Halo. Une fiche illustrée mesure la présence d’une image ; les poses fixes et masters ne constituent pas encore un combattant animé ou une arène jouable.

## Validation

```sh
python3 scripts/build_wave16.py
node --test prototype/qa_v16/catalog.test.cjs
node prototype/qa_v16/catalog.dom.cjs
node prototype/qa_v16/catalog.browser.cjs
```

Le constructeur exige Python 3 et Pillow. Les contrôles Node/DOM utilisent les modules standards ; le navigateur nécessite Playwright et Chromium. Le [guide de réception](prototype/qa_v16/README.md) décrit les variables de configuration et les phases séparées HTTP, mobile simulé, hors ligne et variantes historiques.

Les résultats effectivement exécutés sont consignés dans la [synthèse de réception V16](work/wave16/qa_summary.json). La [réconciliation](work/wave16/reconciliation.json) contrôle les empreintes des 147 PNG historiques, les dix sorties nouvelles et les compteurs. Les contrôles techniques ne certifient pas la fidélité artistique et ne refont pas toute la réception du moteur de combat.

La réception V16 passe : **7/7 tests Node, 11/11 contrôles DOM et 79 contrôles Chromium distincts** dans quatre processus séparés. Les dix PNG chargent en HTTP et hors ligne ; les variantes Citadelle V02/V01 affichent leurs propres statuts et incarnations. Les quatre phases passent dès leur premier lancement, sans erreur JavaScript, requête échouée ni plantage observé. Les captures bureau et mobile simulé ont été relues.

## Données et historique

- [Catalogue V16](data/universe_catalog_v16.json), [manifeste](data/asset_manifest_v16.json), [tâches](data/production_tasks_v16.json), [records](work/wave16/asset_records.json), [prompts](work/wave16/generation_prompts.json).
- [Revue indépendante complète](work/wave16/independent_review_v16.json), [synthèse lisible](work/wave16/independent_review_v16.md) et [références](work/wave16/reference_inventory_v16.json).
- [Bible V15](docs/HALO_COMBATS_BIBLE_V15.md), [README V15](README_V15.md), [bible V14](docs/HALO_COMBATS_BIBLE_V14.md), [bible V13](docs/HALO_COMBATS_BIBLE_V13.md).
- [Trois guides, 68 sections et 311 exigences](docs/HALO_COMBATS_GUIDE_INTEGRATION_V10.md), [laboratoire de duel V8](prototype/halo_combats_lab_v8.html), [équipes V10](prototype/halo_extensions_v10.html).

Le [stand V13](prototype/projectiles_v13/README.md) et l’[extension originale Dernier Signal](docs/HALO_COMBATS_ORIGINAL_EXPANSION_V13.md) conservent leurs états documentés. Les 290 PNG et quatre fichiers audio planifiés pour Dernier Signal restent à produire.

Projet de fan non officiel. La fidélité 1:1 demeure l’objectif de production, évalué sur les références identifiées. Aucune nouvelle animation ni certification globale 1:1 n’est déclarée dans ce lot.
