## Pourquoi

La V14 laissait 151 fiches sans visuel. La V15 illustre neuf de ces fiches avec des références identifiées, conserve les variantes et rend l’incarnation du visuel sélectionné explicite dans sa légende.

## Ajouts V15

- **10 PNG pour 9 fiches nouvellement illustrées** : Kelly-087 Halo 5, Romeo Halo 3: ODST, Gretchen Ketola, Johnson CE classique, CHIMERA dans la configuration officielle illustrée de l’Armor Hall Saison 3, Genesis / Gateway, Sunaion, Boneyard / Junkyard et le Karve paria.
- Romeo possède deux versions : **V02 préférée**, entièrement cadrée ; V01 conservée **À corriger** à cause de ses marges.
- Catalogue V15, nouveautés, manifeste, tâches, bible et accueil actualisés. La légende affiche l’incarnation propre à l’image sélectionnée ; son statut suit la variante. Les retours du stand de tir et de Dernier Signal ouvrent V15.
- Les **137 PNG V14**, leurs métadonnées et les 256 identités de fiches sont conservés. Les dix nouveaux fichiers sont des copies exactes des sorties du générateur.

| État du catalogue | V14 | V15 |
|---|---:|---:|
| PNG distincts | 137 | 147 |
| Fiches illustrées | 105 | 114 |
| Fiches sans visuel | 151 | 142 |

Comparée à sa base V10, la PR complète contient **36 nouveaux PNG et 30 fiches nouvellement illustrées**.

## Contenu antérieur conservé dans cette PR

- **V14 : 14 PNG pour 12 fiches** — Sarah Palmer, les quatre ODST de Fireteam Raven, costumes du Major et de l’Arbiter H2A et de Lasky H4 ; Bibliothèque, salle de contrôle, pont de New Mombasa et habitat du Caire. Ethan et Arbiter gardent leurs variantes.
- **V13 : 12 PNG**, stand de tir à cinq équipements — M9, plasma, pointes, Needler et Dynamo — avec collisions, stocks, recharge et effets de zone.
- **Dernier Signal** : dossier de conception de 10 combattants, 20 arènes, 10 rôles ennemis et 10 rencontres de boss. Ses 290 PNG et quatre fichiers audio restent planifiés.

## Validation V15

- **7/7 tests Node**, **11/11 contrôles DOM** ; empreintes des fichiers exécutés conservées.
- **79 contrôles Chromium distincts réussis dans quatre sessions séparées** : HTTP, mobile simulé, ouverture locale hors ligne et variantes historiques. Le contrôle initial commun n’est compté qu’une fois.
- Les **10 nouveaux PNG chargent en HTTP et en `file://` sans réseau**. Compteurs, neuf fiches récentes, filtres, incarnation, image entière sans miroir et retours de navigation vérifiés.
- Ethan V02 → V01 → V02 conserve les statuts Candidat → À corriger → Candidat.
- Bureau 1440 × 1000 et mobile simulé 390 × 844 : aucun débordement horizontal constaté sur les vues contrôlées.
- Les deux premières tentatives en session continue ont subi un plantage du moteur de rendu Chromium. Les rapports sont conservés ; la cause reste indéterminée. Les sessions séparées réussies ne valident pas la stabilité d’une longue session continue.

Les reçus V13/V14 restent des résultats historiques. Cette réception ne réexécute pas toute la validation du moteur de combat et n’est pas un test sur téléphone physique.

## Fidélité et limites

Les références distinguent illustrations officielles, anciens kits de presse réhébergés et captures de contributeurs. Les contrôles portent notamment sur la prothèse gauche de Gretchen, la casquette CE de Johnson, l’armure HERMES GEN2 de Kelly et la configuration CHIMERA précise.

Les personnages, costumes et le Karve sont des poses fixes à transparence native. Les trois décors sont des masters RGB aplatis de 1672 × 941 px ; leurs calques de parallaxe, objets indépendants et collisions restent à produire. **Neuf fichiers sont candidats et une version historique est à corriger. Aucune certification globale 1:1, animation ou nouveau combattant jouable n’est déclarée.** Les microdétails reconstruits, marges de Kelly et franges fines de certains contours sont documentés.

Le journal V15 contient **13 appels, 10 sorties et trois refus du service**. Le Didact, le Major Halo 4 et Cortana Halo 4 restent sans PNG. Les références tronquées ou les lieux ambigus restent en attente.

## Accès au lot

- [Bible active V15](https://github.com/darknigthmare/halo-combats-/blob/content/halo-v13-reprise-assets-gameplay/docs/HALO_COMBATS_BIBLE_V15.md)
- [Synthèse de réception](https://github.com/darknigthmare/halo-combats-/blob/content/halo-v13-reprise-assets-gameplay/work/wave15/qa_summary.json)
- [Capture du catalogue](https://github.com/darknigthmare/halo-combats-/blob/content/halo-v13-reprise-assets-gameplay/work/wave15/browser/catalogue-desktop.png)
- [Dossier de références](https://github.com/darknigthmare/halo-combats-/blob/content/halo-v13-reprise-assets-gameplay/work/wave15/reference_audit.md)

Les 142 fiches sans visuel décrivent le catalogue courant. Le registre de 112 œuvres ou composants, dont 50 détaillés, ne constitue pas encore un inventaire exhaustif de toutes les apparitions de Halo.
