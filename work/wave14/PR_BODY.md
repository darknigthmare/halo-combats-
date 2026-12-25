## Pourquoi

Le catalogue V13 comptait encore 163 fiches sans visuel. Ce lot poursuit les personnages, costumes et stages avec des références identifiées, rend les variantes contrôlables et met à jour les compteurs sans perdre les assets historiques.

## Ajouts V14

- **14 PNG pour 12 fiches nouvellement illustrées** : 5 personnages, 3 costumes et 4 stages.
- Personnages : Sarah Palmer Halo 4 et les quatre ODST de Fireteam Raven — Ava Lang, Ethan Graves, Marcus Hudson et Victor Ramos.
- Costumes : Major et Arbiter des cinématiques Blur de Halo 2: Anniversary ; Lasky officier de Halo 4.
- Stages : Bibliothèque et salle de contrôle CE classique ; pont de New Mombasa / Metropolis et habitat Commons R-01 de la station Le Caire, Halo 2 classique.
- Ethan et Arbiter conservent leurs deux versions ; V02 est préférée. Ethan V01 reste explicitement « À corriger ».
- Catalogue V14, filtre nouveautés, références, réserves, manifeste, tâches, bible et accueil actualisés. Le badge du détail suit désormais l’image sélectionnée ; les retours du stand et de Dernier Signal ouvrent V14.

| État du catalogue | V13 | V14 |
|---|---:|---:|
| PNG distincts | 123 | 137 |
| Fiches illustrées | 93 | 105 |
| Fiches sans visuel | 163 | 151 |

Les 256 identités de fiches, les 123 PNG historiques et leurs métadonnées sont conservés. Comparée à sa base V10, la PR complète contient désormais **26 nouveaux PNG et 21 fiches nouvellement illustrées** ; les 111 PNG V10 restent inchangés.

## Contenu V13 déjà présent dans cette PR

- 12 PNG, dont les corrections Dinh/Mammoth et les deux essais du Chevalier, plus le catalogue V13 conservé.
- Stand de tir à cinq équipements : M9, plasma, pointes, Needler et Dynamo, avec collisions, stocks, recharge et effets de zone.
- Dossier de conception Dernier Signal : 10 combattants, 20 arènes, 10 rôles ennemis et 10 rencontres de boss. Ses 290 PNG et 4 fichiers audio restent planifiés ; aucun contenu original jouable n’est annoncé comme produit.

## Validation V14

- **7/7 tests Node ciblés** et **11/11 contrôles DOM**.
- **79 contrôles Chromium réels réussis** : 59 HTTP et 20 en `file://` avec le réseau désactivé, plus 4 contrôles de préparation des captures finales.
- Les 14 images chargent ; les 12 fiches récentes, filtres, compteurs, navigation et variantes sont vérifiés.
- Parcours Ethan V02 → V01 → V02 : Candidat → À corriger → Candidat.
- Bureau 1440 × 1000 et mobile simulée 390 × 844 : aucun débordement horizontal sur les parcours testés, aucune erreur JavaScript ou requête échouée enregistrée.
- Conservation SHA-256 des 123 PNG V13 ; `git diff --check` propre.

Les reçus V13 antérieurs restent archivés : 88 tests Node, 39 contrôles DOM et 31 contrôles des données originales. Ils ne sont pas déclarés réexécutés pour la V14. La réception navigateur V14 ne constitue pas un nouveau test exhaustif du moteur de combat.

## Limites documentées

Les nouveaux personnages et costumes sont des poses fixes à transparence native. Les quatre stages sont des masters RGB aplatis de 1672 × 941 px ; leurs calques de parallaxe et collisions restent à produire. Les nouveaux fichiers sont 13 candidats et 1 version historique à corriger ; aucune certification globale 1:1 ni animation complète n’est annoncée.

Le journal V14 contient 19 appels, 14 sorties et 5 refus du service. Esparza, Jul ’Mdama et les variantes CE, Halo 3 et Halo 5 du Major tentées restent manquants. Les références tronquées de Yoroi/Tenrai, Eaglestrike et Cutter attendent un dossier plus complet.

La bible active, le dossier de références, les revues indépendantes, les empreintes et les rapports navigateur sont dans `docs/HALO_COMBATS_BIBLE_V14.md` et `work/wave14/`. Les 151 fiches sans visuel décrivent le catalogue courant ; le registre de 112 œuvres n’est pas encore un inventaire exhaustif de toutes les apparitions.
