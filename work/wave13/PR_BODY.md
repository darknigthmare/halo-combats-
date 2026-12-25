## Pourquoi

La base publiée V10 laissait 172 fiches sans visuel et les nouveaux projectiles à l’état de spécifications. L’extension originale demandée n’avait pas encore son dossier complet. Cette reprise ajoute un lot visuel traçable, un sous-ensemble d’arsenal testable et une conception originale consultable.

## Changements

- **12 nouveaux assets PNG, 11 sujets** : Agryna, Let ’Volir, Grunt Heavy, deux versions du Chevalier, corrections de Dinh/Mammoth, Mantis, Dynamo, pointe d’Empaleur, Guardian et hangar CE.
- **111 PNG historiques intacts**. Le catalogue contient 123 PNG, 93 fiches illustrées et 163 sans visuel, sur 256 fiches. Neuf anciennes fiches vides sont illustrées.
- **Stand de tir à cinq équipements** : trajectoires/collisions, adhérence, stocks/recharge, éclats plafonnés, cristaux Needler par cible et source, supercombine et champ Dynamo.
- Accueil, catalogue avec filtre du dernier lot, données embarquées hors ligne, bible active et classeur V13.
- **Dernier Signal** : 10 combattants, 20 arènes, 10 rôles ennemis, 10 rencontres de boss, 5 actes/20 missions, 5 duos et 5 activités bonus. Les 290 PNG et 4 fichiers audio sont des tâches prévues ; aucun asset ni combattant jouable de cette extension n’est annoncé comme livré.
- Références, prompts, refus, revues indépendantes, empreintes et lien de six exigences des guides au nouveau laboratoire.

## Vérification

- **88/88 tests Node** : régressions V9/V10, règles des projectiles et catalogue V13.
- **39/39 contrôles DOM simulé** : arsenal 13, catalogue 10, originaux 16. Le banc de l’arsenal décode les PNG et rasterise son Canvas.
- **31/31 contrôles des données originales** : liens, progression, catégories, propriétaires, sources et parité des données embarquées.
- Conservation vérifiée des 111 PNG historiques par SHA-256 ; tous les nouveaux fichiers sont reliés au manifeste.
- Contrôles et rendu du classeur consignés dans work/wave13/workbook_validation.json.

## Portée et réserves

Les PNG sont des poses fixes : la revue retient **10 candidats et 2 versions du Chevalier à corriger**. Sa V02 rétablit le sens de la lame, mais pas encore sa longueur et son placement exacts. Les deux décors sont des masters en plongée, sans calques de parallaxe indépendants. Aucun asset n’est certifié 1:1 intégralement.

Le stand reste séparé du duel V8 ; animations, boucliers, EMP de véhicule pilotable, sons et réseau ne sont pas livrés. Ses paramètres 2D appartiennent au projet.

**Aucune réception Chromium V13 réussie** : le binaire manque et le téléchargement standard a retourné HTTP 403. Les contrôles DOM ne valident pas le rendu CSS ou un appareil tactile réel.

26 appels de génération sont tracés : 12 sorties et 14 refus. Les six incarnations sans sortie restent au backlog. Les lots V11/V12 évoqués dans le contexte n’ont pas été récupérés ; cette PR repart exclusivement de la base GitHub V10 vérifiée.

## Revue

Ouvrir index.html depuis une copie complète du dépôt, puis le catalogue, le stand et Dernier Signal. Les sources et réserves détaillées se trouvent dans docs/HALO_COMBATS_BIBLE_V13.md et work/wave13/.
