# Halo Combats — Bible active V13

État du **14 décembre 2026**. Cette révision complète la [bible V10](HALO_COMBATS_BIBLE_V10.md), les trois guides complets et leurs [68 sections / 311 exigences](HALO_COMBATS_GUIDE_INTEGRATION_V10.md). Leurs règles et décisions restent applicables. La V13 décrit précisément les nouveaux fichiers et comportements, puis le travail encore nécessaire.

## 1. Point de reprise et conservation

La base vérifiée est le commit **1e4c3c2548fd1ef4488df5eaa8bed5731fa81bf9**, après fusion des PR 7 et 8. Son catalogue contient 256 fiches et 111 PNG. Les lots V11/V12 évoqués dans le contexte n’ont pas été récupérés ; aucun fichier ni compteur provenant de cette mémoire n’est intégré implicitement.

Les 111 images historiques conservent leurs SHA-256. Les nouvelles variantes s’ajoutent aux fiches existantes ; les anciennes restent accessibles dans le sélecteur d’images. La V13 ne remplace ni les guides d’origine, ni les archives, ni les laboratoires précédents.

| Mesure | Base V10 | V13 |
|---|---:|---:|
| Fiches du catalogue | 256 | 256 |
| PNG distincts | 111 | 123 |
| Fiches avec au moins une image | 84 | 93 |
| Fiches sans image | 172 | 163 |
| Nouveaux clips animés du lot | — | 0 |
| Nouveaux calques de parallaxe indépendants | — | 0 |
| Nouveaux fichiers certifiés 1:1 | — | 0 |

Les chiffres d’illustration comptent aussi une fiche possédant un candidat à corriger. Ils mesurent la présence d’un fichier, pas l’achèvement artistique.

## 2. Contrat de fidélité

Chaque incarnation reste attachée à son œuvre, sa période, son modèle et ses équipements. Un costume ne devient pas un nouveau personnage par simple changement de couleur. Une asymétrie anatomique n’est pas reproduite par miroir automatique.

La production V13 utilise une image source inspectée pour chaque sujet livré. Le [dossier de références](../work/wave13/reference_audit.md) distingue les press kits officiels archivés, rendus d’artiste, captures de contributeurs, préversions et vues tronquées. Les références téléchargées servent au contrôle ; elles ne sont pas publiées dans le dossier assets ni comptées comme créations.

Les PNG de personnages et d’objets sont indépendants, avec alpha natif. Aucun outil de découpe ou de recoloration automatique n’a altéré les sorties. Les mesures de marges, pixels transparents et empreintes sont enregistrées dans le manifeste. Une couleur RGB présente sous alpha zéro n’est pas assimilée à un fond visible.

La comparaison porte sur les volumes, la pose, l’équipement, la latéralité et les zones visibles. Les détails fins, parties masquées, dos et animations restent à documenter. Une référence unique ne suffit pas à certifier toutes les vues.

## 3. Lot visuel livré

| Sujet | Incarnation | Fichiers V13 | État et décision |
|---|---|---:|---|
| Laurette Agryna | Halo Infinite, Academy | 1 | Candidat ; bras croisés, caméra et palette comparés. Marges verticales courtes. |
| Let ’Volir | Halo Wars 2, modèle Blur | 1 | Candidat ; crête bifide, col et membres conservés. Microdétails à contrôler. |
| Grunt Heavy | Halo: Reach | 1 | Candidat ; masque lourd, armure olive et canon à combustible du render source. |
| Chevalier Prométhéen standard | Halo 4 | 2 | À corriger. V02 rétablit le sens de lame de la pose Standard ; longueur et implantation restent insuffisantes. |
| Hieu Dinh | Halo Infinite | 1 | Correction des grosses poches à gauche anatomique, sous la radio. L’ancien PNG reste disponible. |
| Mammoth | Halo 4 | 1 | Nouvelle version rapprochée du render : cadrage, roues, canon et passerelles. |
| Mantis | Halo 4 | 1 | Candidat ; cinq tubes et mitrailleuse sur leurs côtés respectifs. |
| Grenade Dynamo | Halo Infinite | 1 | Candidat entier ; raccordée au catalogue, à la carte d’équipement et au rendu du stand. |
| Pointe d’Empaleur | Halo Infinite | 1 | Candidat entier sans décor ni traînée incorporés ; catalogue uniquement. |
| Guardian | Halo 3 | 1 | Master de décor aplati, caméra en plongée. |
| Hangar de Truth and Reconciliation | Halo CE classique | 1 | Master de décor aplati sans figurants ; Spirit, boucliers et caisses restent intégrés à l’image. |

Le lot fournit **12 fichiers pour 11 sujets distincts**, dont **9 fiches nouvellement illustrées** et **2 corrections de fiches déjà illustrées**. La revue retient **10 candidats et 2 fichiers du Chevalier à corriger**.

Le [journal](../work/wave13/generation_results.json) contient 26 appels : 12 sorties et 14 refus du service. Kelly, Romeo, le Didacte et les incarnations CE, Halo 2 et Halo 5 du Major tentées n’ont pas de nouveau fichier. Les refus ne deviennent ni images fictives ni tâches terminées. Une erreur de transmission de référence lors d’un essai Halo 2, également refusé, est explicitement consignée.

## 4. Catalogue et accès aux fichiers

L’[accueil](../index.html) relie le catalogue, le stand de tir, le dossier original et les prototypes historiques. Le [catalogue V13](../prototype/halo_universe_v13.html) reprend la recherche par œuvre, continuité, catégorie et état.

Le filtre **Nouveautés et corrections V13** affiche les onze fiches concernées. L’ancre nouveautés l’active à l’ouverture. Les images conservent leurs proportions et leur orientation ; le détail propose les versions historiques et la variante préférée. Le Chevalier préfère la V02 tout en conservant son statut à corriger.

Le catalogue dispose de données embarquées pour une ouverture locale sans serveur. Les paramètres de simulation des projectiles renvoient au module V13 lorsqu’un sous-ensemble existe ; les propositions V10 restent des documents de conception.

## 5. Stand de tir : comportements réellement exécutés

Le [stand V13](../prototype/halo_projectiles_v13.html) utilise des pas fixes à 60 Hz. Il offre cinq équipements, des cibles statiques ou mobiles, des couverts, une visée au pointeur ou au curseur, des stocks finis, une recharge et une remise à zéro.

| Équipement | Comportement livré |
|---|---|
| M9 | Trajectoire balistique, rebond amorti, repos et explosion temporisée avec obstruction. |
| Plasma | Adhérence à une cible admissible ; point attaché ; dépôt à la dernière position si la cible disparaît, sans réinitialiser la fusée. |
| Grenade à pointes | Départ de fusée au contact/repos ; douze éclats avec plafond de dégâts partagé par cible ; expiration sans explosion si elle n’a jamais été posée. |
| Needler | Guidage limité ; cristaux comptés par cible et source ; expiration individuelle ; supercombine consommé une seule fois. |
| Dynamo | Armement après contact, impulsions périodiques et durée totale bornée ; le couvert bloque le champ. |

La collision balaie le segment parcouru pour éviter qu’un projectile rapide traverse un obstacle entre deux pas. Le premier contact valide l’impact. Les dégâts de zone vérifient la distance et l’obstruction. Les volumes mécaniques ne dépendent pas de pixels transparents.

Chaque projectile conserve son propriétaire et son équipe après changement d’émetteur ou KO. Les pauses gèlent les positions, fusées, recharge et accumulation de cristaux. La fin de round nettoie projectiles, piles et effets. L’état sérialisable peut être repris de manière déterministe.

Le [guide du stand](../prototype/projectiles_v13/README.md) fixe les paramètres 2D et leurs limites. Le profil documentaire Infinite reste CU32, pas un équilibrage présenté comme actuel. Le [complément des guides](../data/guide_delta_v13.json) relie six exigences à cette tranche de travail.

Cette tranche ne livre pas le raccord complet au duel V8, les movesets des combattants, les clips de lancer, les boucliers, les véhicules pilotables, l’EMP, les sons ou le réseau. Les cibles et marqueurs du stand sont des graphismes de simulation ; les explosions et éclats n’ont pas encore leurs sprites définitifs.

## 6. Extension originale : Dernier Signal

La [bible détaillée de Dernier Signal](HALO_COMBATS_ORIGINAL_EXPANSION_V13.md) décrit une campagne originale située en mars 2559 sur Kérane-9, lune minière inventée. Une coalition provisoire doit rétablir les communications et permettre une évacuation sous un blocus paria local. Ses événements ne réécrivent pas ceux des personnages canoniques.

Le contenu de conception comprend :

- **10 combattants** : Mara Veyne, Dalia Rook, Ivo Calder, Ral ’Nerevam, Kesh Raal, Viblik, Drovak, Shaen ’Vared, Tessa Oru et Elias Senn.
- **20 arènes et 20 missions**, reliées en cinq actes.
- **10 rôles ennemis et 10 rencontres de boss** ; les boss ont trois phases annoncées et un chemin de victoire prévu sans projectile.
- **5 duos** avec techniques combinées et **5 activités bonus** facultatives.
- Silhouettes, équipements datés, ressources, 12 intentions de normaux par combattant, prises compatibles, quatre spéciaux, super, assist, taunt, finisher, rivalité et fin narrative.
- **290 tâches PNG et 4 commandes audio prévues**, avec propriétaires et chemins projetés.

La [page de consultation](../prototype/halo_originals_v13.html) rend les cinquante fiches principales consultables avec recherche et catégories. Il s’agit d’un dossier de conception : **zéro visuel, son, combattant ou mission jouable de cette extension n’est produit**.

Les sources officielles appuient les technologies et possibilités du cadre, pas les personnages inventés. Le 1:1 vise les équipements existants retenus comme références ; il ne décrit pas une apparition officielle de ces originaux.

## 7. Travail encore ouvert

| Catégorie | Fiches | Illustrées | Sans visuel |
|---|---:|---:|---:|
| Personnages | 128 | 55 | 73 |
| Costumes | 24 | 2 | 22 |
| Stages | 46 | 8 | 38 |
| Boss | 34 | 22 | 12 |
| Projectiles | 19 | 6 | 13 |
| VFX | 5 | 0 | 5 |
| **Total** | **256** | **93** | **163** |

Le registre compte 112 œuvres ou composants ; seulement 50 possèdent actuellement une fiche détaillée. Le catalogue ne constitue donc pas encore un inventaire exhaustif de toutes les apparitions de Halo.

Priorités suivantes : compléter les manquants dotés de références entières ; finir la lame du Chevalier et la géométrie du Cartographe silencieux CE ; produire les objets et calques de décor indépendants ; étendre le stand aux projectiles restants ; raccorder ses entités aux duels ; produire les sprites des originaux à partir de feuilles de modèle cohérentes. Les clips d’animation conservent leur phase dédiée.

## 8. Réception et preuves

Les règles, identifiants, ressources, collisions, reprises et propriétés sont vérifiés par tests Node. Des contrôles DOM simulés exécutent les véritables gestionnaires de l’arsenal, du catalogue et du dossier original. Le banc de l’arsenal décode les PNG et rasterise son Canvas ; ses rendus ne sont pas des captures de navigateur.

| Réception | Résultat |
|---|---:|
| Tests Node : régressions et modules V13 | 88 / 88 |
| DOM simulé : arsenal / catalogue / originaux | 13 / 10 / 16, tous réussis |
| Cohérence des données de l’extension originale | 31 / 31 |
| Navigateur réel V13 | 0 contrôle validé |

Le [reçu Node complet](../work/wave13/node_all_results.tap) conserve la dernière passe. Les contrôles DOM vérifient les commandes et données, sans extrapolation au rendu CSS.

**La réception Chromium V13 reste bloquée.** Le lanceur présent ne dispose pas de son binaire et le téléchargement standard a reçu HTTP 403. Aucun succès navigateur n’est extrapolé des contrôles DOM ; le CSS, le placement sur mobile, les gestes tactiles et le dialogue natif restent à réceptionner dans un navigateur équipé.

Les preuves sont dans [qa_v13](../prototype/qa_v13/), [la validation du dossier original](../work/wave13/original_design_validation.json), [son contrôle DOM](../work/wave13/original_dom_validation.json) et [la réconciliation des PNG](../work/wave13/reconciliation.json). Le [classeur V13](HALO_COMBATS_PRODUCTION_V13.xlsx) réunit les comptes et réserves, avec le contenu original séparé.

Les trois guides d’origine, leurs empreintes et leurs 311 exigences demeurent conservés. L’intégration documentaire complète des guides n’est pas assimilée à une implémentation complète du jeu.
