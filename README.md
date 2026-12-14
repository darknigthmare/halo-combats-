# Halo Combats — V14 : personnages, costumes et stages

La V14 ajoute **14 PNG référencés pour 12 fiches nouvellement illustrées** : **5 personnages, 3 costumes et 4 stages**. Le catalogue atteint **137 PNG**, **105 fiches illustrées** et **151 encore sans visuel**, sur 256 fiches. Les **123 PNG présents en V13 sont conservés octet pour octet**.

Le lot est intégré à la [PR nº 9](https://github.com/darknigthmare/halo-combats-/pull/9), avec la production V13 déjà présente sur cette branche. L’ensemble de la PR ajoute ainsi 26 PNG par rapport à V10. Les anciens fichiers restent accessibles ; les versions les plus propres d’Ethan et de l’Arbiter sont affichées par défaut.

## Ouvrir le projet

Ouvrir [index.html](index.html) depuis une copie complète du dépôt. Le catalogue possède des données embarquées et fonctionne aussi sans serveur. Pour une consultation HTTP locale :

~~~sh
python3 -m http.server 8080
~~~

Puis visiter [l’accueil local](http://localhost:8080/).

| Entrée | Contenu |
|---|---|
| [Nouveautés du catalogue V14](prototype/halo_universe_v14.html#nouveautes) | Douze fiches, images entières, variantes, sources et réserves. |
| [Bible active V14](docs/HALO_COMBATS_BIBLE_V14.md) | Incarnations, comptes, décisions de fidélité et travail restant. |
| [Stand de tir V13](prototype/halo_projectiles_v13.html) | M9, plasma, pointes, Needler et Dynamo ; simulation déjà livrée dans cette PR. |
| [Dernier Signal](prototype/halo_originals_v13.html) | Cinquante fiches originales de conception, recherche et dossiers détaillés. |
| [Classeur V13 — état historique](docs/HALO_COMBATS_PRODUCTION_V13.xlsx) | Compteurs et suivi V13 ; le suivi courant V14 est dans les données et la bible ci-dessus. |

## Nouveau lot visuel

| Groupe | Sujets |
|---|---|
| Personnages | Sarah Palmer Halo 4 ; Ava Lang, Ethan Graves, Marcus Hudson et Victor Ramos de Fireteam Raven. |
| Costumes | Major et Arbiter des cinématiques Blur de Halo 2: Anniversary ; Lasky officier de Halo 4. |
| Stages | Bibliothèque et salle de contrôle de Halo CE classique ; Metropolis et station Le Caire, zone Commons R-01, de Halo 2 classique. |

Les personnages et costumes sont des PNG indépendants avec transparence. Les quatre stages sont des **masters aplatis de 1672 × 941 px**, au format proche du 16:9. Les incarnations et les asymétries visibles sont comparées aux références ; les détails reconstruits restent signalés. Aucun nouveau fichier n’est certifié pixel pour pixel.

Les deux fichiers supplémentaires sont les versions avant retouche d’Ethan et de l’Arbiter. Ethan V01 garde le statut **À corriger** à cause d’une zone semi-transparente sous l’arme ; V02 corrige cette zone. La V02 de l’Arbiter améliore les faibles alpha périphériques. Le sélecteur conserve les deux versions de chaque sujet et affiche le statut propre à l’image sélectionnée.

La revue retient **13 fichiers candidats et 1 version à corriger**. Les corps et armes des versions retenues sont entiers. Les marges de Hudson et du Major sont serrées et devront être élargies avant animation. Les stages attendent leurs calques de parallaxe, objets indépendants, collisions et adaptation à une caméra de duel.

## Fidélité et couverture restante

Les sources sont documentées dans le [dossier de références](work/wave14/reference_audit.md). Les captures de contributeurs, rendus d’artiste, kits de presse et préversions sont distingués. Une référence téléchargée ne compte jamais comme un sprite produit.

Le [journal de génération](work/wave14/generation_results.json) contient **19 appels : 14 sorties et 5 refus du service**. Esparza, Jul ’Mdama et les costumes du Major CE, Halo 3 et Halo 5 tentés dans ce lot restent sans nouvelle image. Les références tronquées trouvées pour Yoroi/Tenrai, Eaglestrike et Cutter Halo Wars 2 ont été laissées en attente.

| Catégorie | Illustrées | Sans visuel |
|---|---:|---:|
| Personnages | 60 | 68 |
| Costumes | 5 | 19 |
| Stages | 12 | 34 |
| Boss | 22 | 12 |
| Projectiles | 6 | 13 |
| VFX | 0 | 5 |
| **Total** | **105** | **151** |

Le registre compte 112 œuvres ou composants, dont 50 disposent de fiches détaillées. Il ne couvre pas encore exhaustivement toutes les apparitions de Halo. Une fiche illustrée ne signifie pas un combattant animé ou jouable terminé.

## Validation V14

Le constructeur exige **Python 3 et Pillow** ; les tests du catalogue et de DOM utilisent Node.js et ses modules standards :

~~~sh
python3 scripts/build_wave14.py
node --test prototype/qa_v14/catalog.test.cjs
node prototype/qa_v14/catalog.dom.cjs
~~~

La passe ciblée valide **7 tests Node, 11 contrôles DOM et 79 contrôles dans Chromium réel** : 59 en HTTP et 20 en ouverture locale hors ligne. Elle vérifie notamment le passage Ethan V02 → V01 → V02 et le changement de statut correspondant. Les identifiants, fichiers et empreintes des 123 PNG historiques sont vérifiés.

Les vues bureau 1440 × 1000 et mobile simulée 390 × 844 n’ont présenté aucun débordement horizontal sur les parcours testés. Les quatorze images se chargent en HTTP et hors ligne. Les [rapports et quatorze captures](work/wave14/browser/) ainsi que la [synthèse finale](work/wave14/qa_summary.json) conservent les résultats, limites et empreintes.

Reçus : [tests Node](prototype/qa_v14/catalog_node_results.tap), [contrôles DOM](prototype/qa_v14/catalog_dom_results.json), [réconciliation](work/wave14/reconciliation.json). Les réceptions V13 restent datées et historiques ; elles ne sont pas déclarées réexécutées pour ce lot.

## Arsenal, extension et historique

Le [guide du stand](prototype/projectiles_v13/README.md) décrit les cinq équipements, les collisions, stocks, recharges, couverts et règles de simulation V13. Le stand possède une simulation déterministe à 60 Hz ; son raccord complet au duel reste à produire.

[Dernier Signal](docs/HALO_COMBATS_ORIGINAL_EXPANSION_V13.md) conserve ses **10 combattants, 20 arènes, 10 rôles ennemis et 10 rencontres de boss** en conception, avec 290 PNG et 4 fichiers audio planifiés. Le présent lot n’ajoute pas de sprite ou de mission jouable à cette extension originale.

- [Manifeste V14](data/asset_manifest_v14.json), [catalogue](data/universe_catalog_v14.json), [tâches](data/production_tasks_v14.json).
- [Références](work/wave14/reference_audit.md), [sorties et décisions](work/wave14/asset_records.json), [journal](work/wave14/generation_results.json).
- [Bible V13](docs/HALO_COMBATS_BIBLE_V13.md), [README V13](README_V13.md), [README V10](README_V10.md).
- [Trois guides, 68 sections et 311 exigences](docs/HALO_COMBATS_GUIDE_INTEGRATION_V10.md), [duel V8](prototype/halo_combats_lab_v8.html), [équipes V10](prototype/halo_extensions_v10.html).

Projet de fan non officiel. La fidélité 1:1 reste l’objectif vérifié sujet par sujet sur des références identifiées.
