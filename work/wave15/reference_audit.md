# V15 — audit indépendant des références

Date de l'inspection : 2026-12-14. Auteur de ces notes : agent `halo_reference_audit`.

Périmètre initial audité : branche `content/halo-v13-reprise-assets-gameplay`, base V14 `2fd697462ce5f8719c3e54e98dbf32e28b1276a2`, PR #9 du dépôt `darknigthmare/halo-combats-`. Cette note consigne des références réellement ouvertes et une première relecture visuelle. Elle ne constitue pas une certification 1:1, un état final des générations, ni une autorisation de publication.

## Méthode et provenance

- Les illustrations Encyclopedia de Gretchen et du Karve proviennent directement du domaine officiel Halo Waypoint.
- Les costumes H4 et captures H5 sont consultables dans une archive communautaire. La qualité de leur attribution d'origine est détaillée ci-dessous ; la disponibilité d'une archive ne transforme pas celle-ci en hébergement officiel.
- Boneyard est une capture du jeu par un contributeur, explicitement distinguée d'un kit presse officiel.
- Les fichiers locaux listés sont des références temporaires de travail, hors dépôt. Les URL et noms d'origine permettent de les retrouver après disparition de ces fichiers.
- La relecture des résultats porte sur les silhouettes, variantes, asymétries, matériaux, éléments distinctifs et géométries visibles. Des microdétails réinterprétés restent possibles.

## Personnage — `gretchen_spartan`

Référence : Gretchen Ketola, Spartan-IV, illustration d'Isaac Hannaford publiée dans Halo Encyclopedia et reprise par Halo Waypoint.

- Page officielle : https://www.halowaypoint.com/news/canon-fodder-encyclopedia-extravaganza
- Image officielle : https://wpassets.halowaypoint.com/wp-content/2022/06/ENC-Gretchen.jpg
- Fichier inspecté : `/workspace/scratch/09ff880d5fad/reference-inspection/ENC-Gretchen.jpg`
- Dimensions : 1498 × 2635. Silhouette entière, pieds et arme visibles.

Verrous : visière verte et casque fermé ; armure gris/olive ; épaule gauche anatomique verte et épaule droite claire ; prothèse de jambe gauche anatomique, donc à droite dans cette vue de face ; fusil tenu en diagonale vers le bas. Ne pas inverser l'image. Le texte officiel confirme la perte de la jambe gauche.

## Événement/vaisseau — `event_karve`

- Page officielle et artiste : https://www.halowaypoint.com/news/canon-fodder-encyclopedia-extravaganza — Martin Deschambault.
- Image officielle : https://wpassets.halowaypoint.com/wp-content/2022/06/ENC-Karve.jpg
- Fichier inspecté : `/tmp/halo-v15-references/ENC-Karve.jpg`
- Dimensions : 2402 × 1080. Deux vues complètes dans la planche.

Pour un asset de profil, utiliser uniquement la vue supérieure gauche de la planche consultée, proue vers la gauche. La vue inférieure droite montre l'arrière en trois quarts et sert à comprendre les moteurs. Conserver les deux grandes sections avant rouge sombre, le tronc mécanique gris, les canons dirigés vers l'avant et les structures/antennes supérieures. Ne pas fusionner les deux vues ni ajouter ailes, nez de Phantom ou moteurs inventés. Le Karve est un vaisseau traité comme événement, pas un boss humanoïde.

## Costume — `costume_cortana_h4`

État de génération final pour cette tentative : refus du service à la sortie, catégorie renvoyée `sexual`, aucun PNG. Vérifié dans `root_generation_results.json::cortana_h4_reference_v01`. La référence est conservée pour tracer la tentative ; aucune validation d'asset n'est possible.

- Fiche d'archive : https://www.halopedia.org/File:H4-Cortana-FullBody.png
- Image : https://halo.wiki.gallery/images/6/68/H4-Cortana-FullBody.png
- Alias observé : https://www.halopedia.org/images/6/68/H4-Cortana-FullBody.png?83fcf
- Ancienne source officielle attribuée par l'archive : http://halo.xbox.com/en-us/Universe/Detail/character-enemy-renders/421563ab-3b18-4e29-8487-3dd79b627a70
- Nom original indiqué : `2821593-gallery.png`.
- Portfolio de l'artiste H4, corroboration du travail sur Cortana : https://sortadone.artstation.com/projects/Z5lZ
- Fichier inspecté : `/tmp/halo-v15-references/H4-Cortana-FullBody.png`
- Dimensions : 480 × 1880. Plein pied, mains derrière le dos.

Verrous : carré noir propre à H4 ; corps holographique bleu ; stries horizontales et motifs de données ; jambes et pieds complets. Préserver la version H4, sans combinaison H5 ni mélange de visage/coupe CE ou H3. L'archive est un détourage ancien avec quelques résidus noirs hors silhouette : ne pas reproduire ces artefacts.

## Costume — `chief_h4_markvi`

État de génération final pour cette tentative : refus du service à la sortie, catégorie renvoyée `other`, aucun PNG. Vérifié dans `root_generation_results.json::chief_h4_reference_v01`. La référence est conservée pour tracer la tentative ; aucune validation d'asset n'est possible.

- Référence de face : https://www.halopedia.org/File:Halo_4_Master_Chief_front.png
- Image de face : https://halo.wiki.gallery/images/5/5d/Halo_4_Master_Chief_front.png
- Fichier inspecté : `/tmp/halo-v15-references/Halo_4_Master_Chief_front.png` — 942 × 2740.
- Planche complémentaire : https://www.halopedia.org/File:H4-MasterChief-Renders.jpg
- Fichier de la planche inspectée : `/tmp/halo-v15-references/H4-MasterChief-Renders.jpg` — 2080 × 1370.
- Corroboration par l'auteur officiel de l'armure H4 : https://dan_sarkar.artstation.com/projects/BvK1A

La référence principale présente une silhouette complète avec fusil d'assaut diagonal. La planche offre trois vues complètes de l'armure sans arme. Conserver le vert olive usé, la visière or/orange segmentée en V, la mentonnière massive, les deux larges pans obliques du torse, l'abdomen noir alvéolé et les genouillères/tibias H4. Ne pas mélanger avec H5 ou GEN3 Infinite.

Réserve de provenance : le render de face était publié avant la sortie de 2012. La planche comporte les marques Microsoft Studios/343, mais la fiche d'archive n'attribue pas complètement sa source originale. Il est donc possible de parler de référence promotionnelle H4 archivée, pas d'extraction certifiée du modèle final.

## Stage — `st_genesis_h5`

Vue choisie : passerelle du Gateway dans la mission **The Breaking**.

- Fiche d'archive : https://www.halopedia.org/File:H5G_-_Genesis_summit.jpg
- Image téléchargée : https://www.halopedia.org/images/4/4c/H5G_-_Genesis_summit.jpg?c6386
- Alias fourni par l'API : https://halo.wiki.gallery/images/4/4c/H5G_-_Genesis_summit.jpg
- Source originale attribuée : https://web.archive.org/web/20151213052842/https://www.halowaypoint.com/en-us/community/blog-posts/art-showcase
- Nom original : `h5-guardians-campaign-09-1920x1080-872d8782adea4271849202f81d8e9e6b.jpg`.
- Fichier inspecté : `/tmp/halo-v15-references/H5G_-_Genesis_summit.jpg` — 1920 × 1080.

Verrous : passerelle axiale sombre et rampes angulaires symétriques ; flancs/plateformes massifs gris-argent ; filets cyan avec grands arcs concentriques ouverts dans le ciel ; double flèche centrale sous un ciel bleu nuit orageux. Aucun personnage ni HUD ne masque les structures. Le rendu peut adapter le cadrage au jeu de combat mais doit garder ce lieu précis.

Piège évité : `H5G_-_Genesis_Trail.jpg` est un sentier naturel de Reunion. Cette image a été inspectée et écartée pour la fiche « plateforme forerunner ». `H5G_-_Gateway_activation_building.jpg` comporte un grand Chief au premier plan et ne fournit pas une vue claire de plateforme ; elle n'est pas la référence choisie.

## Stage — `st_sunaion_h5`

Vue choisie : passerelles extérieures et générateurs suspendus dans **Battle of Sunaion**, état encore intact du décor.

- Fiche d'archive : https://www.halopedia.org/File:H5G_PK_BattleOfSunaionPower_Screenshot.jpg
- Image téléchargée : https://www.halopedia.org/images/5/56/H5G_PK_BattleOfSunaionPower_Screenshot.jpg?890bd
- Source originale attribuée : https://web.archive.org/web/20151213052842/https://www.halowaypoint.com/en-us/community/blog-posts/art-showcase
- Nom original : `h5-guardians-campaign-10-1920x1080-f344e45d8940438cbb6cb76370398f6d.jpg`.
- Fichier inspecté : `/tmp/halo-v15-references/H5G_PK_BattleOfSunaionPower_Screenshot.jpg` — 1920 × 1080.

Verrous : passerelles obliques reliant les plateformes circulaires sur la mer visible ; grandes piles cylindriques suspendues ; arcs électriques cyan entre disques/générateurs ; métal violet/gris à ornements dorés et balises orange. De minuscules ennemis apparaissent au loin, sans grand personnage ni HUD. Ne pas combiner cette vue avec les ruines après ascension du Gardien.

## Stage — `st_boneyard_reach`

- Fiche de provenance : https://www.halopedia.org/File:HR_Boneyard_Junkyard.png
- Image téléchargée avec succès : https://www.halopedia.org/images/c/cd/HR_Boneyard_Junkyard.png
- URL exacte fournie par l'API MediaWiki : https://halo.wiki.gallery/images/c/cd/HR_Boneyard_Junkyard.png — cet hôte répondait 403 pendant la session, l'alias Halopedia fonctionnait.
- Fichier inspecté : `/tmp/halo-v15-references/HR_Boneyard_Junkyard.png` — 1920 × 1080.
- Provenance indiquée par la fiche : capture du multijoueur Halo: Reach dans The Master Chief Collection, réalisée par le contributeur JackVibe, téléversée le 2024-11-13. **Ce n'est pas une image de kit presse officiel.**

Verrous : immense coque/ossature de frégate démontée au centre-gauche ; deux grues jaunes dont la grande à droite ; cour sableuse industrielle avec bâtiments ocre/gris et conduites ; montagnes sous ciel bleu sombre. HUD absent, petit Scorpion visible dans la cour. Ne pas remplacer le chantier identifiable par un hangar générique ou un décor de Forge.

## Références écartées ou laissées manquantes

- `st_meridian_h5` : la capture trouvée représente la base de Pinnacle Station (mission Glassed), un lieu distinct de Meridian Station. Fichier inspecté : `/tmp/halo-v15-references/H5G_PK_GlassedPinnacle_Screenshot.jpg`. Ne pas remplir la fiche « station coloniale » avec cette image sans décision explicite sur le lieu.
- Kurt : https://wpassets.halowaypoint.com/wp-content/2022/06/ENC-Kurt.jpg — référence officielle mais silhouette coupée aux cuisses, pieds absents.
- Glory : https://wpassets.halowaypoint.com/wp-content/2022/06/ENC-Glory.jpg — référence officielle mais bas des jambes/pieds hors cadre.
- `boss_abaddon` : https://wpassets.halowaypoint.com/wp-content/2022/06/ENC-Abaddon.jpg — bras latéraux coupés par les bords.
- `boss_helioskrill` : https://wpassets.halowaypoint.com/wp-content/2022/06/ENC-Helioskrill.jpg — queue hors cadre et membres partiellement masqués.
- Ne pas inventer les parties absentes pour obtenir artificiellement un plein pied.
- Les entrées V14 déjà illustrées (Palmer H4, Fireteam Raven, Chief/Arbiter H2A Blur, Lasky H4 et les quatre stages V14) ne font pas partie des cibles de cet audit.
- Kelly H5, Romeo ODST et Didact H4 ont été confiés à l'autre travail de génération/relecture. Leurs états et éventuels refus sont conservés dans les records de génération, pas inventés dans cette note.

## Première relecture des résultats disponibles

Les empreintes exactes, mesures de lecture et conclusions sont consignées dans `independent_initial_review.json`.

### Gretchen v01

Candidate visuellement cohérente : prothèse gauche anatomique correctement à droite dans l'image, épaules asymétriques conformes, visière verte, posture et fusil préservés. Aucun élément essentiel n'est coupé. Les microgravures, la texture et certains petits volumes restent réinterprétés. Pas de certification 1:1.

### Karve v01

Candidate visuellement cohérente : profil proue gauche, deux grandes sections avant, batteries/canons et arrière segmenté conservés. De petites effilochures rouges entre coque basse et canons sont visibles et méritent une vérification sur fond clair. La patine et les microdétails sont réinterprétés ; aucune correction structurelle n'est nécessaire d'après cette première inspection. Pas de certification 1:1.

### Limite technique commune

Les deux fichiers sont RGBA avec un canal alpha allant de 0 à 255. La boîte englobant tout pixel d'alpha non nul touche certains bords du canevas malgré des silhouettes principales visuellement complètes. Les mesures complémentaires confirment qu'au seuil alpha > 16, les deux silhouettes disposent de marges sur les quatre côtés : Gretchen `[187, 105, 783, 1589]` dans 945 × 1664 ; Karve `[82, 136, 1859, 713]` dans 1920 × 819. Il s'agit donc de résidus périphériques très peu opaques, sans indice de découpe du contour principal. La revue finale doit contrôler leur visibilité sur fonds clair/sombre.

### Genesis Gateway v01

Candidate de stage cohérente : axe de la passerelle, plateformes symétriques, arcs cyan et double flèche conservés. Le résultat rehausse la lumière, le contraste et le cyan ; les nuages, la patine et les petites divisions des panneaux sont réinterprétés. Pas de correction structurelle nécessaire d'après l'inspection. Fichier RGB 1672 × 941, image maîtresse unique : ni couches de parallaxe ni géométrie jouable séparée validées ici.

### Sunaion Power Walkways v01

Candidate de stage cohérente : générateurs suspendus, ponts obliques, plateformes circulaires sur mer et matériaux violet/or conservés. Le résultat accentue lumière et ornements ; les petits glyphes, les nuages et la patine sont réinterprétés. Les ennemis et logos sont absents. Pas de correction structurelle nécessaire d'après l'inspection. Fichier RGB 1672 × 941, image maîtresse unique : ni couches de parallaxe ni géométrie jouable séparée validées ici.

### Boneyard Junkyard v01

Candidate de stage cohérente : coque démontée et ouvertures caractéristiques, deux grues jaunes, cour sableuse, bâtiment ocre et conduite du premier plan, montagnes et ciel sombre conservés. Le petit Scorpion de la référence a été retiré. Le résultat accentue lisibilité, contraste et jaunes ; microstructures, sol, panneaux et nuages restent réinterprétés. Pas de correction structurelle nécessaire d'après l'inspection. Fichier RGB 1672 × 941, image maîtresse unique : ni couches de parallaxe ni géométrie jouable séparée validées ici.

### Clôture de cette relecture

Les cinq PNG disponibles dans le périmètre confié à cet agent ont été inspectés contre leurs références : Gretchen, Karve, Genesis, Sunaion et Boneyard. Les deux costumes H4 ont été refusés par le service sans fichier de sortie et ne sont donc pas validés. Kelly/Romeo et les nouveaux sujets éventuels sont suivis par l'autre revue de personnages. Les décisions de cette note restent des acceptations de candidates statiques cohérentes, sans certification 1:1.
