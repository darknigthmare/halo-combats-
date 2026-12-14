# Halo Combats — laboratoire de projectiles V13

Le [stand de tir](../halo_projectiles_v13.html) rend jouables cinq équipements d’**Halo Infinite** : M9, plasma, Jovokada, Needler et Dynamo. Cette tranche reprend les identités et contrats du [dossier V10](../../data/projectiles_v10.json), avec collisions spatiales, stocks, recharge et effets de zone. Le profil de référence reste **CU32 du 30 avril 2024** ; il ne prétend pas reproduire l’équilibrage actuel d’Infinite.

Le stand s’ouvre depuis le dépôt complet, directement en `file://` ou avec un serveur HTTP local. Il ne fait aucun `fetch`, ne demande aucune dépendance au joueur et ne sauvegarde aucune donnée personnelle. L’exécution navigateur n’a toutefois pas pu être réceptionnée dans cet environnement : voir les preuves ci-dessous.

## Utilisation

| Action | Commande |
|---|---|
| Choisir un équipement | Cartes ou touches 1–5 |
| Viser | Pointeur dans l’arène ou curseur d’angle |
| Lancer / tirer | Clic, Espace ou bouton ; maintenir pour le Needler |
| Se déplacer | Gauche / droite, Q / D, A / D, ou boutons tactiles |
| Recharger le Needler | R ou Recharger |
| Pause / reprise | P, boutons ou perte de focus |
| Renouveler les stocks | Nouvel exercice |

Le choix de nature de cible, de cible mobile ou de couvert démarre un nouvel exercice pour ne pas déplacer une collision sous un projectile déjà émis. Le bouton de collisions ne change aucune règle. Les grenades ne se régénèrent pas pendant l’exercice ; la réserve de Needler est finie.

## Mécaniques livrées

Les projectiles utilisent un identifiant unique, une source et une équipe immuables. Le module expose le changement d’émetteur pour un futur raccord avec le mode équipe : une grenade déjà émise conserve son propriétaire après relais ou KO. Cette interface n’est pas une intégration complète au moteur V8 ou aux règles d’équipe V10.

- **M9 :** trajectoire balistique, rebond, amortissement, repos et détonation temporisée. L’explosion évalue une fois chaque cible admissible.
- **Plasma :** adhérence aux combattants et véhicules d’exercice ; position attachée à la cible, rebond contre une structure ou le décor. Une cible disparue ou KO dépose la grenade à la dernière position connue sans remettre sa fusée à zéro.
- **Jovokada :** fusée démarrée au contact ou au repos, jamais en plein vol. Une grenade jamais posée est retirée à son expiration sans explosion. La détonation produit douze entités d’éclats ; leurs dégâts et le petit souffle initial partagent un plafond par cible. Une surface oriente les éclats vers l’extérieur.
- **Needler :** acquisition dans un cône et une portée bornés, virage limité, perte de poursuite quand la cible n’est plus admissible. Les cristaux sont comptés par cible **et** source, avec une date d’expiration propre à chaque cristal. Le seuil consomme une seule fois la pile et déclenche un supercombine. Les véhicules, structures, alliés et cibles KO ne cumulent aucun cristal.
- **Dynamo :** activation au premier contact, délai d’armement, puis impulsions de proximité espacées. La grenade peut encore rebondir pendant l’activité du champ. Sa durée totale est bornée ; aucune impulsion n’est produite après sa disparition. Le couvert et l’exclusion du tir ami s’appliquent à chaque impulsion.

Les collisions utilisent le segment parcouru pendant l’image, élargi par le rayon mécanique. Les impacts sont résolus dans l’ordre spatial : le premier couvert bloque un projectile rapide. Une explosion vérifie la distance à la boîte de la cible et l’obstacle éventuel. Le champ électrique emploie la même obstruction. Les boîtes sont indépendantes des pixels transparents.

La pause et les scènes gelées arrêtent positions, fusées, recharge, récupération, aiguilles et dégâts. La fin de round vide projectiles, piles de cristaux, effets et budgets d’éclats. Un nouveau round renouvelle stocks et identifiants. La simulation avance à 60 images par seconde, sans horloge système ni hasard dans ses règles ; son état est sérialisable en JSON. Le rendu peut tourner à une autre fréquence.

## Valeurs de l’adaptation 2D

Les valeurs suivantes appartiennent au laboratoire Halo Combats. Elles ne sont pas extraites des tables du jeu original. La fusée de la Jovokada au repos reprend le comportement daté CU32 ; les autres durées et paramètres restent des choix du projet.

| Équipement | Stock / cadence | Durée | Interaction / dégâts |
|---|---|---|---|
| M9 | 2 grenades ; récupération 24 f | Fusée 90 f dès émission | Rayon 145 unités ; maximum 260 PV avec atténuation par distance |
| Plasma | 2 grenades ; récupération 24 f | Fusée 90 f dès émission | Rayon 110 ; maximum 360 PV, adhérence sans dégât d’impact ajouté |
| Jovokada | 2 grenades ; récupération 24 f | 72 f après contact ; 360 f max si jamais posée | Souffle 120 PV / rayon 46 ; 12 éclats de 44 PV, 30 f de vie et un ricochet maximum ; plafond total 300 PV par cible et explosion |
| Needler | Chargeur 20 ; réserve 60 ; cadence 6 f ; recharge 60 f | Vol 75 f ; cristal planté 120 f | 8 PV par cristal ; seuil 7 ; supercombine 350 PV / rayon 85 ; rotation au plus 0,045 rad/f |
| Dynamo | 2 grenades ; récupération 24 f | 180 f depuis émission ; armement 12 f après contact ; impulsion tous les 30 f | Rayon 170 ; maximum 38 PV par impulsion, atténuation et obstruction |

Le stock initial de chaque type est indépendant pour permettre les essais. L’interface ne prétend pas reproduire le nombre d’emplacements de grenade portés dans Infinite. Les cibles ont 1 400 PV de laboratoire, aucun bouclier et aucun véhicule pilotable.

## Sources et fidélité

- [Inventaire officiel Halo Infinite](https://support.halowaypoint.com/hc/en-us/articles/6882880281364-Halo-Infinite-Weapon-Equipment-and-Vehicle-Inventory) : identités des armes et grandes interactions, notamment cristaux guidés, accumulation et exclusion des structures/véhicules.
- [Halo Waypoint — Sandbox CU32](https://www.halowaypoint.com/news/banished-honor-sandbox) : modification du départ de fusée et temporisation de la grenade à pointes. Les notes d’une version précise priment sur une description générale divergente.
- [Spécifications et références visuelles V10](../../data/projectiles_v10.json) : contrats d’entités et provenance des quatre PNG historiques.

Quatre PNG candidats V10 sont réutilisés sans modifier leurs octets ; la Dynamo est le PNG V13 produit pour ce lot. Le Major utilise sa pose fixe V4. `assets.js` lie chaque chemin réel et ses dimensions. Le dessin affiche l’intégralité de chaque PNG : la boîte alpha sert uniquement à l’échelle et au point d’ancrage, sans découpe ni miroir automatique. L’orientation de vol applique une rotation rigide aux pointes et cristaux ; cela ne constitue pas un clip d’animation.

Le stand, les cibles holographiques et les anneaux de diagnostic sont des graphismes de simulation originaux. Les éclats et effets d’explosion n’ont pas encore de sprites de production dédiés dans ce module. Aucune fidélité graphique 1:1, animation de lancer ou reconstitution d’un stage officiel n’est certifiée.

## État vérifié et limites

**32 tests de règles réussis.** Ils couvrent les traversées rapides et le premier obstacle, le stock et la recharge, les frontières exactes des fusées, les adhérences et disparitions, les sources après relais/KO, le plafonnement des éclats, les compteurs Needler, l’expiration individuelle des cristaux, le champ Dynamo, les pauses, les rounds et la reprise déterministe d’un état JSON.

**13 contrôles d’interface sous DOM simulé, avec rasterisation Canvas native.** Ils exécutent `app.js`, les vrais gestionnaires de commandes et les mêmes règles. Les PNG locaux sont décodés et dessinés par le moteur Canvas du banc de réception. Ces contrôles valident les liaisons de commandes, le HUD, les images entières et le raccord Dynamo. Ils ne valident pas le CSS, le placement dans un navigateur ni un appareil tactile réel. Les deux images `projectiles_canvas.png` et `projectiles_dynamo_canvas.png` sont des rendus de ce banc, pas des captures Chromium.

**Réception Chromium bloquée, zéro contrôle navigateur annoncé.** Le lanceur `/usr/bin/chromium` ne possède pas son exécutable. Aucun binaire n’a été trouvé dans les emplacements du runtime inspectés ; l’installation standard Playwright a été refusée par le CDN avec HTTP 403. Le script navigateur est conservé pour exécuter les parcours bureau, mobile et ouverture locale dans un environnement équipé. Son reçu actuel porte `success: false`.

Ne sont pas livrés : moteur de duel complet, kits individuels, animation d’attaque du Major, équipement porté dans sa pose, boucliers, EMP de véhicule pilotable, cascade électrique entre véhicules, dégâts à soi-même, campagne, réseau/rollback, son, sauvegarde et contrôleur de jeu. L’absence de tir ami est le mode d’essai retenu ; elle ne décrit pas toutes les règles d’Infinite.

## Exécution des contrôles

Depuis la racine du dépôt :

```sh
node --test prototype/qa_v13/projectiles.test.cjs
node prototype/qa_v13/projectiles.dom.cjs
node prototype/qa_v13/projectiles.browser.cjs
```

Les règles n’ont besoin que de Node. Le banc DOM demande `@napi-rs/canvas` et `pngjs`. La réception navigateur demande `playwright` et Chromium ; `HALO_QA_CHROMIUM` permet de choisir un binaire existant et `HALO_QA_OUTPUT_DIR` un dossier de reçus. Ces dépendances ne sont pas nécessaires pour jouer dans un navigateur.

Preuves : [règles](../qa_v13/projectiles_node_results.tap), [contrat DOM](../qa_v13/projectiles_dom_results.json), [état navigateur](../qa_v13/projectiles_browser_results.json). Les empreintes des fichiers testés sont conservées dans les reçus. Le lien du catalogue V13 pointe vers l’intégration portée par le lot principal.
