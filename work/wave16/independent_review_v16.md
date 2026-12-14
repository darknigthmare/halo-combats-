# Halo Combats V16 — revue indépendante consolidée

Revue du 14 décembre 2026 : **10 PNG examinés sur 9 entrées, 9 candidats statiques et 1 sortie historique `needs_correction`**. Les dix copies présentes dans le dépôt correspondent exactement aux octets des sorties examinées. Aucune certification 1:1, animation ou intégration de gameplay ne résulte de cette revue.

## Décisions

| Entrée et variante | Statut | Version préférée recommandée |
|---|---|---|
| `boss_condor_hw2` — Condor HW2 | `candidate` | Oui |
| `penitent_tangent_h2` — 2401 Penitent Tangent H2 | `candidate` | Oui |
| `spark_h3` — 343 Guilty Spark H3 | `candidate` | Oui |
| `esparza_infinite` — Fernando Esparza | `candidate` | Oui |
| `anders_hw` — Ellen Anders HW2009 | `candidate` | Oui |
| `st_nmpd_odst` — NMPD ODST | `candidate` | Oui |
| `st_meridian_h5` — Meridian Station H5 | `candidate` | Oui |
| `st_citadel_h3` — Citadelle H3 V01 | `needs_correction` | Non — conservée |
| `st_citadel_h3` — Citadelle H3 V02 | `candidate` | Oui |
| `st_silent_auditorium` — Silent Auditorium | `candidate` | Oui |

## Correction Citadel V02

V02 montre **sept anneaux distincts** : deux grands au premier plan et cinq cercles décroissants à l’arrière. Leurs bords gauches se situent approximativement à x = 1116, 1178, 1233, 1262 et 1278 dans l’image de largeur 1672 pixels. Ces positions sont des repères visuels, pas une segmentation mesurée. Les derniers cercles restent proches mais leurs contours se séparent suffisamment pour les compter. Aucun anneau supplémentaire n’a été observé.

La contre-plongée inclinée, les murs bronze/gris, la coursive à droite, la progression des tailles et les projecteurs cyan sont conservés. Deux revues visuelles concordent. **V02 devient candidate et est recommandée comme version préférée.** V01 reste `needs_correction` pour son groupe d’anneaux ambigu ; son fichier et son empreinte demeurent inchangés. Cette correction résout le point ciblé sans certifier les glyphes masqués, les microdétails ou une fidélité générale 1:1.

## Autres contrôles et réserves

Condor conserve sa silhouette armée complète ; Spark et Tangent leurs coques et yeux propres à leur incarnation. Esparza garde son casque dans la main droite anatomique ; Anders conserve le costume cinématique de laboratoire HW2009 et sa main gauche sur la hanche. NMPD, Meridian Station et Silent Auditorium reprennent les lieux et états documentés. Les visages, usures, petits panneaux et microglyphes restent interprétés.

Les sources sont distinctes : références promotionnelles officielles réhébergées pour NMPD/Meridian/Esparza ; planches d’artistes attribués pour Condor/Anders ; captures communautaires pour les moniteurs, Citadel et Silent Auditorium. Les versions, URL, dimensions et SHA256 des neuf références originales figurent dans `reference_inventory_v16.json`, avec la relation de correction V01 vers V02.

Le Pilot d’Infinite est un rendu promotionnel du modèle source, capturé via des outils de développement en 2021 ; le texte officiel ne garantit pas une apparence identique dans le jeu final. Tangent conserve la réserve sur l’attribution historique contradictoire à Infinite : la comparaison à une capture Halo 2 de 2013 est une corroboration morphologique, pas une résolution documentaire définitive.

## Transparence et cadrage

Les cinq silhouettes ont un canal alpha réel. Condor et Anders plafonnent à 254, et plusieurs sorties possèdent des valeurs intérieures proches de 252–253. De très faibles valeurs alpha peuvent atteindre les bords sans que la coque ou le corps visible soit coupé. Les mesures distinguent le contour non nul et le contour au seuil alpha > 16. Les points du halo apparent d’Anders contrôlés ont un alpha égal à zéro : leurs valeurs RGB ne constituent pas un fond opaque.

Les cinq PNG de décors, dont les deux versions de Citadel, sont des images RGB aplaties de 1672 × 941. Aucun plan de parallaxe, objet indépendant ou collision n’est créé par cette production.

## Refus et exclusions

Quatre tentatives n’ont produit aucun asset : Kinsano Cyclops, Johnson Green Machine, EAGLESTRIKE et YOROI, refusées par le service avec catégorie `other`. Les refus historiques Didact, Major H4 et Cortana H4 n’ont pas été repris. Keyes CE reste un buste ; Halsey Reach a une provenance de scan insuffisante ; Cutter HW2 est coupé aux cuisses malgré le nom « Fullbody » ; Ivanoff a des masques ou un bloom importants.

## Mesures et traçabilité

| Asset | Dimensions | Mode | SHA256 de la sortie |
|---|---|---|---|
| `condor_hw2_reference_v01` | 1536 × 1024 | RGBA | `9186e11d7ad71e34121a7b12675ba7209559c6a3e16630ac4682a7cbde192ea6` |
| `penitent_tangent_h2_reference_v01` | 1282 × 1227 | RGBA | `07c6cd6c80e224e9eb2b496c49dbadde3e097b43569bcb24ebd2046943ad2a9d` |
| `spark_h3_reference_v01` | 1297 × 1212 | RGBA | `f7b6022e536439747ddea985feba11268ec04988d6db9a932793f87e2ab0f723` |
| `esparza_infinite_reference_v01` | 887 × 1774 | RGBA | `ab2673029f16f9f0207cd3450704241edf36302a765ce7ddf078347f70b2d3cc` |
| `anders_hw_lab_reference_v01` | 1024 × 1536 | RGBA | `e8fbfc7241097030bd55dab8ed242b2681a434a25e7c9569b8b9546bfd9c0ecc` |
| `nmpd_odst_reference_v01` | 1672 × 941 | RGB | `cd1d761ea88ae2366d56d1583d0e508a117bd438eb6b5768a19ee821ef626173` |
| `meridian_station_h5_reference_v01` | 1672 × 941 | RGB | `38c6245fedd92b0190d3c8cd2a4d7046a37e96863958dd1ad83be80df92b3e58` |
| `citadel_h3_rings_reference_v01` | 1672 × 941 | RGB | `6e7eacb6ac105d3dc19348cecc34a733cfe7e613a6876c4bd223b7d3ae9cc7e9` |
| `citadel_h3_rings_reference_v02` | 1672 × 941 | RGB | `9ad43fc26e1fb09f2d262b9a9d1bff721e71ae345eb765649aa33938e6b9a6f9` |
| `silent_auditorium_intact_reference_v01` | 1672 × 941 | RGB | `582a7cc3e92dc93d5ace3529f7cc249f435acfc23576d4c162360c603c131ecc` |

Les contrôles complets, distributions alpha, réserves et noms de reviewers figurent dans `independent_review_v16.json`. La vérification V02 détaillée se trouve aussi dans `citadel_v02_independent_qa.json`. Les fichiers source et sorties ont été lus sans changer aucun pixel.
