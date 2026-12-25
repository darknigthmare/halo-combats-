# Halo Combats — Bible active V16

État du **14 décembre 2026**. Cette révision prolonge la [V15](HALO_COMBATS_BIBLE_V15.md) et les [trois guides de conception](HALO_COMBATS_GUIDE_INTEGRATION_V10.md). Elle documente dix PNG, leurs références précises, leur raccord au catalogue et les manquants ouverts.

## 1. Résultat et base de reprise

La V16 part du commit V15 **6eb117247fd254b188a6f290ee9aaa8602b23d6f**, sur la branche `content/halo-v13-reprise-assets-gameplay` de la [PR nº 9](https://github.com/darknigthmare/halo-combats-/pull/9). Ses **147 PNG**, leurs empreintes SHA-256 et leurs métadonnées historiques sont conservés. Le [README V15](../README_V15.md) reste disponible.

Le nouveau lot contient **10 PNG pour 9 fiches nouvellement illustrées** : quatre personnages ou moniteurs, quatre stages et un Condor classé parmi les boss/événements. La Citadelle possède deux versions ; V02 est préférée, V01 conserve son statut « À corriger ».

| Mesure | V15 | V16 |
|---|---:|---:|
| Fiches du catalogue | 256 | 256 |
| PNG distincts | 147 | 157 |
| Fiches possédant au moins un visuel | 114 | 123 |
| Fiches sans visuel | 142 | 133 |
| Nouveaux clips animés | — | 0 |
| Nouveaux calques de parallaxe indépendants | — | 0 |
| Nouveaux fichiers certifiés 1:1 | — | 0 |

Les dix nouveaux PNG représentent **20 903 374 octets**. La PR complète, comparée à sa base V10, ajoute désormais **46 PNG et 39 fiches nouvellement illustrées**. Une fiche illustrée mesure la présence d’une image ; elle ne signifie pas un personnage animé ou une arène jouable terminée.

## 2. Personnages et moniteurs

| Fiche | Incarnation verrouillée | Référence et contrôles |
|---|---|---|
| Fernando Esparza | Halo Infinite, rendu promotionnel du modèle source de 2021 | Combinaison bleu-gris, manches retroussées, harnais olive, barbe, bottes et casque tenu dans la main droite anatomique, à gauche de l’image. Le texte de publication distingue le modèle source de son apparence dans le jeu final. |
| Ellen Anders | Halo Wars 2009, modèle cinématique Blur et tenue de laboratoire | Blouse blanche à liserés rouges, haut brun/orange, pantalon et chaussures noirs, main gauche sur la hanche, badge et écusson côté gauche anatomique. La graduation, le socle et les sphères de calibration de la présentation artiste sont omis. |
| 2401 Penitent Tangent | Halo 2 classique | Coque grise dégradée, ouverture sommitale, œil rouge, cavité latérale et nervures basses comparés à deux captures. Cette coque reste distincte de celle de Spark H3. |
| 343 Guilty Spark | Halo 3 | Coque métallique sombre, iris cyan segmenté, arcs lumineux, panneaux radiaux et cavité latérale. Les fragments rectangulaires du fond de la référence sont omis. |

Les quatre PNG ont une transparence native et des silhouettes entières. Ils conservent leurs asymétries, sans miroir automatique. EAGLESTRIKE et YOROI n’ont pas produit de PNG ; aucune tenue nouvelle n’est comptée dans la V16.

### Transparence et réserves de contour

Le constructeur mesure les limites visibles au seuil **alpha > 16**, sans modifier les images. Les valeurs sont conservées dans le [manifeste](../data/asset_manifest_v16.json) et la [revue indépendante](../work/wave16/independent_review_v16.json).

- **Esparza :** marges de 29 / 30 / 42 / 27 px à gauche, en haut, à droite et en bas. Quatorze pixels d’alpha 1 atteignent le bord gauche ; la silhouette significative reste entière. Visage, coutures et petites attaches sont reconstruits.
- **Anders :** silhouette complète et alpha maximal 254. Le halo coloré apparent dans certains aperçus correspond à du RGB sous alpha nul aux points contrôlés ; aucun fond opaque n’a été constaté. Le visage et les petits insignes restent interprétés.
- **Spark et Tangent :** coques entières, avec quelques résidus de faible alpha périphériques. Les matériaux, patines et microtextures sont reconstruits.

Ces contrôles évitent de classer à tort une silhouette comme coupée ou opaque. Ils ne constituent pas une certification de contour parfait à toute opacité ni une validation d’animation.

### Attribution particulière de Tangent

La description actuelle de la référence principale attribue le rendu à Halo 2, tandis que le premier commentaire de téléversement mentionnait Halo Infinite. La morphologie est corroborée par la capture de 2013. Cette comparaison ne résout pas formellement la contradiction d’attribution ; elle est conservée dans les métadonnées. La source reste communautaire, sans assimilation à un kit presse officiel.

## 3. Stages

Les cinq fichiers correspondant aux quatre lieux sont des **masters RGB aplatis de 1672 × 941 px**. Ils reprennent les caméras documentées. Les arènes latérales, les calques, accessoires indépendants, collisions et zones de déplacement restent à produire.

| Stage | Lieu précis | Éléments contrôlés et adaptations |
|---|---|---|
| NMPD HQ | Extérieur de Halo 3: ODST | Immeubles blanc/bleu, badge NMPD, tour aux vitres ambrées, passerelle, conduites, balcons courbes et grues. Éclairage et contraste plus chauds ; petits panneaux reconstruits. |
| Meridian Station | Rue de la station coloniale, Halo 5 | Modules blanc/jaune, enseignes Supplies Station et Food, câbles suspendus, réservoir, véhicule blanc et falaises vitrifiées. La référence est bien celle de Meridian ; Pinnacle Station reste un lieu distinct. |
| Citadelle de l’Arche | Salle des anneaux dans The Covenant, Halo 3 | Piliers et murs bronze/gris, projecteurs cyan et anneaux holographiques en profondeur, dans la contre-plongée inclinée de la capture. Il s’agit du lieu de campagne ; la carte multijoueur Citadel n’est pas substituée à cette scène. |
| Silent Auditorium | Chambre centrale intacte, Halo Infinite | Oculus doré, plateau circulaire, supports bronze, monument axial et baies cyan. État intact de la capture retenue ; microglyphes et éclairage reconstruits. |

### Citadelle : correction et conservation des versions

La première sortie présente des anneaux lointains trop recouverts pour établir indépendamment un total exact de sept. Elle reste **`needs_correction`**. La revue ne prétend pas prouver la présence d’un huitième anneau : son défaut est l’ambiguïté du décompte.

Une correction ciblée par le générateur a produit V02. Les deux grands anneaux et les cinq suivants sont distinguables lors de deux revues, soit **sept au total**. La contre-plongée, l’inclinaison, les murs, la coursive et les projecteurs sont conservés. **V02 est `candidate` et préférée** ; sa première version reste sélectionnable avec son propre statut. Bloom, microformes et matériaux demeurent réinterprétés.

Les deux PNG sont conservés octet pour octet. Cette correction n’est ni une nouvelle fiche, ni un nouveau stage, ni un nouveau calque de parallaxe.

## 4. Condor de Halo Wars 2

Le PNG utilise exclusivement la grande vue avant trois-quarts de la planche artiste de **Kai Du**. La vue arrière de la même planche sert de contexte, sans produire un second appareil ou fusionner les silhouettes.

Le nez à deux vitrages, les nacelles, ailes courtes, marquages clairs, canons ventraux articulés et railgun bleu sont conservés. Le fichier est **RGBA de 1536 × 1024 px**, entier et isolé. Ses marges au seuil alpha > 16 sont de **151 / 39 / 176 / 26 px**. L’alpha maximal est 254 ; de faibles résidus périphériques et des micro-panneaux réinterprétés restent signalés.

La fiche `boss_condor_hw2` appartient à la catégorie historique boss/événement du catalogue. Ce visuel accompagne la rencontre proposée ; aucun boss jouable, déplacement du vaisseau, tir animé ou collision n’est livré dans cette vague.

## 5. Raccord au catalogue

L’[accueil](../index.html) ouvre le [catalogue V16](../prototype/halo_universe_v16.html). Le lien [nouveautés](../prototype/halo_universe_v16.html#nouveautes) filtre les neuf fiches contenant une image `generation_wave = 16`. Les compteurs et les tâches visuelles sont reconstruits depuis les records et le manifeste.

Le détail conserve l’image entière, le sélecteur de variantes, les sources et les réserves. Sa légende affiche l’incarnation du visuel sélectionné (`asset.source_version`) et son propre statut. Les identités historiques du catalogue et les métadonnées des anciens assets restent conservées.

Les données sont embarquées pour une ouverture locale sans serveur. Le stand de tir V13 et Dernier Signal possèdent un retour vers V16. Les versions antérieures du catalogue et leurs données restent présentes.

Le [stand de tir](../prototype/halo_projectiles_v13.html), le [duel V8](../prototype/halo_combats_lab_v8.html), les [équipes V10](../prototype/halo_extensions_v10.html) et l’[extension originale Dernier Signal](HALO_COMBATS_ORIGINAL_EXPANSION_V13.md) conservent leur état fonctionnel documenté. Les 290 PNG et quatre fichiers audio prévus pour Dernier Signal restent planifiés.

## 6. Références, revues et refus

L’[inventaire des sources](../work/wave16/reference_inventory_v16.json) et l’[audit lisible](../work/wave16/reference_audit_v16.md) précisent les URL, incarnations, auteurs ou contributeurs, dimensions et limites. La [revue indépendante](../work/wave16/independent_review_v16.md) et son [rapport détaillé](../work/wave16/independent_review_v16.json) couvrent les sorties produites. Les fichiers sources restent hors des assets du jeu.

Les principales références comprennent les modèles artistes du Condor et d’Anders, un rendu promotionnel du modèle source d’Esparza, les captures de kits presse réhébergées pour NMPD et Meridian, et des captures communautaires pour les moniteurs, la Citadelle et le Silent Auditorium. Les sources communautaires ne sont pas présentées comme des références officielles originales.

Les [prompts complets](../work/wave16/generation_prompts.json) utilisent le générateur d’images intégré, une requête par sujet ou correction. Le [journal](../work/wave16/generation_results.json) contient **14 appels : 10 sorties et 4 refus**.

| Tentative sans PNG | Réponse du service | État conservé |
|---|---|---|
| Kinsano Cyclops | Contrôle de sortie `moderation_blocked`, catégorie `other` | Fiche boss manquante |
| Johnson Green Machine | Contrôle de sortie `moderation_blocked`, catégorie `other` | Fiche boss manquante |
| EAGLESTRIKE | Contrôle de sortie `moderation_blocked`, catégorie `other` | Costume manquant |
| YOROI | Contrôle de sortie `moderation_blocked`, catégorie `other` | Costume manquant |

Ces réponses sont enregistrées sans attribution d’un PNG aux tentatives refusées. Elles ne constituent pas des jugements de fidélité. Aucun nouvel essai du Didact, du Major H4 ou de Cortana H4 n’a été effectué dans cette vague.

Les références insuffisantes restent écartées : Keyes CE en buste, Halsey Reach au scan insuffisamment attribué, Cutter HW2 coupé aux cuisses malgré le nom « Fullbody », et Ivanoff masqué ou trop ébloui. Leurs fiches ne passent pas artificiellement à l’état illustré.

## 7. Manquants actuels

| Catégorie | Fiches | Illustrées | Sans visuel |
|---|---:|---:|---:|
| Personnages | 128 | 67 | 61 |
| Costumes | 24 | 7 | 17 |
| Stages | 46 | 19 | 27 |
| Boss et événements | 34 | 24 | 10 |
| Projectiles | 19 | 6 | 13 |
| VFX | 5 | 0 | 5 |
| **Total** | **256** | **123** | **133** |

Le registre conserve **112 œuvres ou composants**, dont **50 ont des fiches détaillées**. Les 133 fiches sans visuel décrivent le catalogue courant ; elles ne forment pas un inventaire exhaustif de toutes les apparitions de Halo. Les statuts bibliographiques hérités ne constituent pas une nouvelle vérification des publications en V16.

La suite comprend les silhouettes encore sans image, les costumes disposant de références complètes, les profils adaptés au duel, les vues opposées redessinées lorsque les asymétries l’exigent, et les éléments indépendants des décors. Les candidats et corrections historiques restent visibles dans les filtres.

## 8. Réception reproductible

Le [constructeur V16](../scripts/build_wave16.py) lit les records, mesure les PNG, contrôle les identifiants et chemins historiques, refuse les PNG V16 non enregistrés et reconstruit catalogue, manifeste, tâches et données embarquées. Il ne modifie aucun pixel. Pour une silhouette candidate, il exige une transparence réelle et des marges positives sur les quatre côtés au seuil alpha > 16.

```sh
python3 scripts/build_wave16.py
node --test prototype/qa_v16/catalog.test.cjs
node prototype/qa_v16/catalog.dom.cjs
node prototype/qa_v16/catalog.browser.cjs
```

Le constructeur utilise Python 3 avec Pillow. Les contrôles Node et DOM emploient les modules standards de Node.js ; la réception navigateur utilise Playwright et Chromium. `HALO_CHROMIUM_PATH` permet de choisir le binaire, `HALO_V16_QA_OUTPUT` le dossier de sortie et `HALO_V16_QA_PHASE` une phase séparée (`http`, `mobile`, `offline`, `variants`). Le [guide de réception](../prototype/qa_v16/README.md) détaille les commandes.

Les résultats effectivement exécutés, empreintes et éventuelles limites sont consignés dans la [synthèse de réception](../work/wave16/qa_summary.json). Les réceptions V13, V14 et V15 demeurent des résultats historiques distincts ; elles ne remplacent pas la réception V16.

| Réception V16 | Résultat |
|---|---:|
| Tests Node | 7 / 7 |
| Contrôles DOM simulé | 11 / 11 |
| Chromium HTTP, bureau 1440 × 1000 | 36 / 36 |
| Chromium mobile simulé 390 × 844 | 11 / 11 |
| Chromium hors ligne, réseau désactivé | 26 / 26 |
| Chromium variantes historiques, HTTP et hors ligne | 9 / 9 |

Les quatre processus Chromium séparés produisent **82 résultats d’exécution, soit 79 contrôles distincts** après retrait des trois répétitions du contrôle initial du lot. Les dix PNG sont contrôlés en HTTP et en ouverture locale hors ligne. Les deux variantes Citadelle affichent les bons badges et l’incarnation Halo 3 / The Covenant ; V02 est préférée. Le parcours historique Ethan V02 → V01 → V02 conserve lui aussi ses statuts.

Les quatre phases passent dès le premier lancement, sans erreur JavaScript, requête échouée, erreur HTTP ou plantage observé. Les fichiers produit ont les mêmes empreintes entre les phases. Les captures bureau et mobile simulé ont été relues ; l’image Meridian apparaît dans la modale avec un cadrage entier et aucune largeur débordante.

L’exécution utilise Node 24.24.0, Playwright 1.62.1 et Chromium 158.0.8127.0. Le Chromium attendu localement était absent et son téléchargement Playwright a renvoyé 403 ; un binaire portable a été préparé hors dépôt, puis vérifié avant les contrôles. Cette préparation du runtime n’a modifié aucun fichier produit.

Le parcours vise l’accueil, les neuf fiches récentes, les dix nouveaux PNG, les compteurs, filtres, variantes, sources et retours de navigation, en HTTP et en ouverture locale hors ligne. Le contrôle mobile simule une fenêtre de téléphone ; il ne constitue pas un test sur appareil physique. Les essais ciblés ne certifient pas la fidélité artistique, la stabilité d’une session prolongée ou toute la mécanique du combat.

Les [données V16](../data/universe_catalog_v16.json), le [manifeste](../data/asset_manifest_v16.json), les [tâches](../data/production_tasks_v16.json), les [records](../work/wave16/asset_records.json) et la [réconciliation](../work/wave16/reconciliation.json) constituent l’état courant. **Neuf fichiers sont candidats et une version est à corriger ; aucune fidélité intégrale 1:1 n’est certifiée.**

Projet de fan non officiel. La fidélité 1:1 demeure l’objectif de production, évalué sur les références identifiées, sujet par sujet.

## 9. Inventaire de production et audit franchise

Voir [l’annexe d’inventaire V16](HALO_COMBATS_INVENTAIRE_AUDIT_V16.md) : les 256 fiches avec présence visuelle et statut, les 112 œuvres et les axes de recherche des éléments non catalogués. L’exhaustivité de la franchise reste à établir.

### Recensement nominatif des jeux — lot 01

[629 lignes de recensement](HALO_COMBATS_RECENSEMENT_JEUX_V16_LOT01.md) : missions, cartes, ennemis, cibles prioritaires, véhicules et armes. Dix correspondances textuelles exactes ; 619 lignes à rapprocher des alias et incarnations avant toute déclaration de manque. Aucun changement de statut des 256 fiches existantes.

### Recensement complémentaire — lot 02

[499 lignes supplémentaires](HALO_COMBATS_RECENSEMENT_V16_LOT02.md) : romans, comics, films, Silver Timeline, cartes H5/Infinite, armes Reach/H4/H5 et unités RTS. 44 correspondances même œuvre, 99 autres incarnations, 356 rapprochements manuels. Les deux lots totalisent 1 128 lignes de travail, non dédupliquées entre lots et non certifiées exhaustives. Les sources individuelles restent à contrôler.

### Recensement technique — lot 03

[450 lignes supplémentaires](HALO_COMBATS_RECENSEMENT_V16_LOT03.md) : armures, capacités, équipements, vaisseaux, classes navales, créatures, projectiles par jeu, accessoires et HUD. Cinq rapprochements textuels même œuvre, quatre autres œuvres, 441 à rapprocher. Total des trois lots : 1 578 lignes de travail avant déduplication et vérification canonique. Les critères de production séparent pièces, effets, collisions, animations et intégration.

### Variantes et œuvres secondaires — lot 04

[352 lignes supplémentaires](HALO_COMBATS_RECENSEMENT_V16_LOT04.md) : armures Halo 5, REQ, cartes, spin-offs, romans, comics et prototypes Digsite. Trois correspondances textuelles même œuvre, 45 autres œuvres, 304 à rapprocher. Total brut des quatre lots : 1 930 lignes, avant déduplication et vérification. Les prototypes restent séparés du canon ; les variantes REQ nécessitent contrôle de géométrie et comportement.

### Réconciliation inter-lots

[Contrôle nominatif initial](HALO_COMBATS_RECONCILIATION_LOTS_V16.md) : 1 930 lignes relues depuis GitHub, aucune répétition exacte œuvre/catégorie/libellé, dix collisions normalisées œuvre/libellé entre catégories. Aucun retrait automatique ; alias et références à contrôler.

### Registre de production et triage

[Registre JSON](../data/franchise_audit_register_v16.json) : 1 930 identifiants uniques, 69 œuvres avec lignes nouvelles, 70 candidats même œuvre, 178 autres œuvres et 1 682 non résolus. [Tableau de triage](HALO_COMBATS_TRIAGE_FRANCHISE_V16.md) : 112 œuvres, 27 sans fiche historique ni ligne nouvelle, et liste des 133 manquants visuels historiques. Les statuts canonique, visuel et fidélité des nouvelles lignes restent non vérifiés ; aucune promotion automatique au catalogue actif.

### Lot 05 — ouverture des œuvres non couvertes

[Annexe lot 05](HALO_COMBATS_RECENSEMENT_V16_LOT05.md) : 99 lignes sur les 27 œuvres auparavant sans fiche ni ligne, dont 14 tâches documentaires et 85 pistes non vérifiées. Le registre JSON version 2 atteint 2 029 lignes et 96 œuvres avec lignes d'audit ; les 16 autres disposent de fiches historiques. Les 112 œuvres ont ainsi un point de suivi, non une couverture exhaustive. Le tableau de triage précédent reste un instantané des quatre premiers lots. Les compilations et rééditions doivent être reliées aux sources sans duplication. Aucun nouveau manque visuel confirmé.

### File de production vérifiable

[File JSON de production](../data/franchise_production_queue_v16.json) : 133 tâches correspondant aux fiches historiques sans visuel, dont 124 avec URL de référence déclarée et neuf sans URL ; 70 rapprochements même œuvre à examiner, dont 26 pointent vers au moins une fiche illustrée. Les URL héritées ne sont pas déclarées vérifiées. Chaque tâche conserve son identifiant historique, ses livrables par catégorie et ses états indépendants. Aucun rapprochement promu automatiquement.

### Lot 06 — références des stages

[Neuf dossiers de références](HALO_COMBATS_REFERENCES_STAGES_V16_LOT06.md) : deux pages de contexte consultées (Pillar of Autumn CE et Zeta Halo), sept pistes à vérifier. La file de production V2 distingue les URL héritées des nouvelles pistes. Recovery est la mission principale associée au lieu The Tower ; ne pas compter les deux comme missions indépendantes. Les neuf dossiers nécessitent encore une caméra et une référence visuelle précises. Aucun nouveau PNG.

### Lot 07 — réconciliation des 70 candidats

[Rapport de décisions](HALO_COMBATS_RECONCILIATION_LOT07.md) et file de production V3 : 57 liens d'identité documentaire, six liens d'incarnation, deux couvertures partielles de lieu, une couverture partielle de sujet et quatre faux rapprochements. La mission Cortana ne correspond pas au costume de Cortana ; les trois vaisseaux nommés ne correspondent pas à leurs seuls intérieurs. Revue du catalogue uniquement, sans certification canonique externe ni visuelle. Les 133 manquants historiques restent inchangés.

### Lot 08 — rapprochements inter-œuvres

[Rapport](HALO_COMBATS_RECONCILIATION_LOT08.md) et [décisions JSON](../data/franchise_cross_work_review_v16.json) : triage par règles des 178 candidats inter-œuvres, dont 125 identités potentielles à comparer par incarnation, 23 variantes à comparer, 23 continuités distinctes et sept incompatibilités de catégorie. Aucun transfert automatique d'asset. Ce triage ne valide pas les références externes ni la fidélité.

### Lot 09 — classification des lignes non rapprochées

[Tableau nominatif](HALO_COMBATS_TRIAGE_LOT09.md) et [registre JSON](../data/franchise_unresolved_triage_v16.json) : 1 781 lignes classées en 25 familles de production, dont 14 tâches documentaires. Les catégories mixtes, prototypes et lieux de campagne restent à vérifier. Aucun manque nouveau confirmé, aucune génération autorisée par le seul tri. Les 133 manquants historiques restent distincts.

### Lot 10 — cibles prioritaires Infinite vérifiées

[Rapport](HALO_COMBATS_VERIFICATION_LOT10.md) et [registre HVT](../data/franchise_verified_hvt_v16.json) : les 15 mini-boss optionnels sont corroborés par Halopedia, aucun ne possède de fiche nominative retrouvée dans les 256 entrées V16. Ils constituent 15 lacunes documentaires identifiées parmi les lignes existantes du lot 01, pas 15 nouvelles lignes ni 15 absences binaires certifiées. Références visuelles individuelles et promotion au catalogue restent à effectuer.

### Lot 11 — variantes légendaires Infinite

[Rapport](HALO_COMBATS_VERIFICATION_LOT11.md) et [registre](../data/franchise_infinite_weapon_variants_v16.json) : 26 variantes recensées à partir de Halopedia (15 HVT, sept Valor, deux campagne, deux multijoueur), aucune correspondance nominative dans les 256 fiches ou les 2 029 lignes du registre général. Les associations individuelles HVT restent à vérifier. Les 26 entrées sont dans un registre complémentaire distinct ; ne pas confondre lacune nominative et absence binaire. Aucun PNG produit.

### Lot 12 — ennemis Halo CE classique

[Rapport](HALO_COMBATS_VERIFICATION_LOT12.md) et [registre](../data/franchise_ce_enemy_review_v16.json) : 16 sujets du lot 01 confrontés à la liste des espèces et entités de Halopedia et aux 13 fiches CE historiques. Quinze lacunes nominatives et une rencontre Hunter existante à comparer à l'ennemi individuel. Field Master à distinguer du Zealot avant ajout. Les subdivisions par hôte et références visuelles restent à contrôler. Aucun nouveau PNG ni promotion au catalogue.

### Lot 13 — ennemis multi-jeux

[Rapport nominatif](HALO_COMBATS_ENEMY_REVIEW_LOT13.md) et [registre JSON](../data/franchise_enemy_review_lot13_v16.json) : 142 lignes ennemies de H2, H3, Reach, H4, H5 et Infinite, huit raccords candidats et 134 sans raccord nominatif. Alias explicites appliqués ; sources externes non consultées dans ce passage. Les 134 sont des lacunes potentielles, non des absences certifiées, et appartiennent au registre existant. Aucun nouveau PNG.

### Lot 14 — véhicules et flotte

[Rapport](HALO_COMBATS_VEHICLE_REVIEW_LOT14.md) et [registre JSON](../data/franchise_vehicle_review_lot14_v16.json) : 220 lignes existantes comparées aux fiches boss/événement, neuf raccords candidats et 211 non résolus. Les catégories véhicules, REQ, vaisseaux nommés et classes navales restent distinctes. Aucun nouveau manque certifié ; sources externes, alias et PNG non vérifiés dans ce passage.

### Lot 15 — stages et environnements

[Rapport nominatif](HALO_COMBATS_STAGE_REVIEW_LOT15.md) et [registre JSON](../data/franchise_stage_review_lot15_v16.json) : 415 lignes comparées, six raccords candidats dont deux missions à couverture partielle, 409 non résolues. Les missions ne sont pas des arènes automatiquement ; les accessoires nécessitent une vérification indépendante. Sources externes et PNG non inspectés ; aucun nouveau manque certifié.

### Lot 16 — roster et armures

[Rapport nominatif](HALO_COMBATS_ROSTER_REVIEW_LOT16.md) et [registre JSON](../data/franchise_roster_review_lot16_v16.json) : 611 lignes comparées, 44 raccords candidats et 567 non résolues. Les identités, incarnations, armures et noyaux restent distincts. Comparaison nominative uniquement ; aucune vérification externe ou binaire, aucun nouveau manque certifié ni PNG produit.

### Lot 17 — armements, systèmes et familles restantes

[Rapport](HALO_COMBATS_SYSTEM_REVIEW_LOT17.md) et [registre JSON](../data/franchise_system_review_lot17_v16.json) : 610 lignes, deux raccords nominaux, 594 sujets sans raccord et 14 tâches de recherche distinctes. Comparaison exacte normalisée, sans contrôle externe ou binaire ; aucun manque visuel nouveau certifié. Les lots 10–17 doivent être consolidés par ID avant tout cumul de couverture.

### Lot 18 — consolidation maître

[Registre maître](../data/franchise_master_review_v16.json) : les 2 029 identifiants du registre général sont tous reliés à au moins un rapport des lots 10–17 (zéro non relié). 1 945 sans raccord nominatif dans ces rapports, 70 raccords candidats et 14 recherches. Les 178 candidats inter-œuvres historiques restent conservés dans original_candidate_ids et original_match_status ; ils ne sont pas annulés par la comparaison locale. Les 256 fiches historiques et 26 variantes additionnelles restent dans des sections séparées. Aucun statut ne certifie un manque binaire ni la fidélité visuelle. Prochaine étape : inspection des fichiers et vérification des sources.

### Lot 19 — intégrité graphique déclarée

[Audit graphique](../data/franchise_asset_integrity_review_v16.json) : 158 références d'assets pour 157 chemins uniques ; 13 références nécessitent une correction déclarée, 25 ont une marge inférieure à 16 px au seuil alpha documenté, 145 sont candidates, 158 sont non animées, zéro certifiée 1:1. La PR 9 liste 69 chemins PNG modifiés dont 46 références du catalogue (les autres chemins sont inventoriés dans le JSON). Une absence du diff ne prouve pas une absence du dépôt. Métadonnées uniquement : aucun hash recalculé ni PNG décodé dans ce lot.

### Lot 20 — file de correction graphique

[Rapport](HALO_COMBATS_ASSET_CORRECTIONS_LOT20.md) et [file JSON](../data/franchise_asset_correction_queue_v16.json) : 36 chemins uniques signalés, dont 13 corrections déclarées et un chemin Warden Eternal référencé deux fois avec le même ID et hash déclaré. 23 PNG du diff hors catalogue à classifier. Aucun fichier supprimé, aucun contrôle binaire ni correction graphique exécuté.

### Lot 21 — contrôle des en-têtes PNG

[Résultats binaires partiels](../data/franchise_png_header_review_lot21.json) : huit fichiers récupérés depuis GitHub, signatures PNG et dimensions conformes aux déclarations, aucun pointeur LFS. 149 chemins restent à contrôler. Les 23 PNG hors catalogue du diff sont, selon leurs chemins, deux captures QA de projectiles et 21 captures navigateur ; classification par chemin uniquement. Aucun décodage complet, recalcul SHA-256, correction ou génération effectué.

### Lot 22 — contrôle PNG complémentaire

[Résultats](../data/franchise_png_header_review_lot22.json) : 16 chemins supplémentaires, signatures, IHDR et dimensions conformes, 14 RGBA et deux RGB, profondeur 8 bits, aucun pointeur LFS. Cumul 24/157 chemins, 133 restants. Contrôle d'en-tête uniquement ; pas de décodage complet ni de SHA-256 recalculé.

### Lot 23 — contrôle PNG complémentaire

[Résultats](../data/franchise_png_header_review_lot23.json) : 12 chemins supplémentaires tentés, 11 signatures/IHDR/dimensions conformes (six RGBA, cinq RGB), un échec de récupération Lasky H4 à retenter, non assimilable à une absence. Cumul 35 conformes sur 157, 122 non validés dont un échec. Aucun décodage complet ni SHA-256 recalculé.

### Lot 24 — contrôle PNG boss et véhicules

[Résultats](../data/franchise_png_header_review_lot24.json) : 13 nouveaux chemins et reprise Lasky H4 réussie. Les 14 signatures, IHDR et dimensions sont conformes, RGBA 8 bits, aucun pointeur LFS. Cumul 49/157 chemins conformes, 108 restants. Contrôle d'en-tête uniquement ; aucun SHA-256 recalculé ni sprite modifié.

### Lot 25 — contrôle PNG complémentaire

[Résultats](../data/franchise_png_header_review_lot25.json) : 16 nouveaux chemins, signatures, IHDR et dimensions conformes, RGBA 8 bits, aucun pointeur LFS. Cumul 65/157 chemins conformes, 92 restants. Contrôle d'en-tête uniquement ; aucun SHA-256 recalculé ni sprite modifié.

### Lot 26 — contrôle PNG personnages

[Résultats](../data/franchise_png_header_review_lot26.json) : 16 nouveaux chemins, signatures, IHDR et dimensions conformes, RGBA 8 bits, aucun pointeur LFS. Cumul 81/157 chemins conformes, 76 restants. Plusieurs poses ont des dimensions de canevas différentes ; prévoir un ancrage commun sans déformation. Contrôle d'en-tête uniquement ; aucun SHA-256 recalculé ni sprite modifié.

### Lot 27 — contrôle PNG personnages et ennemis

[Résultats](../data/franchise_png_header_review_lot27.json) : 16 nouveaux chemins, signatures, IHDR et dimensions conformes, RGBA 8 bits, aucun pointeur LFS. Cumul 97/157 chemins conformes, 60 restants. Emile et Escharum présentent des canevas différents entre neutre et garde ; ancrage commun à vérifier. Contrôle d'en-tête uniquement ; aucun SHA-256 recalculé ni sprite modifié.

### Lot 28 — contrôle PNG Spartans et ODST

[Résultats](../data/franchise_png_header_review_lot28.json) : 16 nouveaux chemins, signatures, IHDR et dimensions conformes, RGBA 8 bits, aucun pointeur LFS. Cumul 113/157 chemins conformes, 44 restants. Jega, Jerome et Jorge ont des canevas neutre/garde différents ; ancrage commun à vérifier. Contrôle d'en-tête uniquement ; aucun SHA-256 recalculé ni sprite modifié.

### Lot 29 — contrôle PNG ODST et commandants

[Résultats](../data/franchise_png_header_review_lot29.json) : 16 nouveaux chemins, signatures, IHDR et dimensions conformes, RGBA 8 bits, aucun pointeur LFS. Cumul 129/157 chemins conformes, 28 restants. Rookie et Rtas présentent des canevas neutre/garde différents. Contrôle d'en-tête uniquement ; aucun SHA-256 recalculé ni sprite modifié.

### Lot 30 — contrôle PNG combattants et stages

[Résultats](../data/franchise_png_header_review_lot30.json) : 16 nouveaux chemins, signatures, IHDR et dimensions conformes, neuf RGBA et sept RGB 8 bits, aucun pointeur LFS. Cumul 145/157 chemins conformes, 12 restants. Tartarus et Arbiter présentent des canevas neutre/garde différents. Contrôle d'en-tête uniquement ; aucun SHA-256 recalculé ni sprite modifié.

### Lot 31 — clôture des contrôles d'en-têtes

[Derniers douze contrôles](../data/franchise_png_header_review_lot31.json) et [registre consolidé](../data/franchise_png_header_master_v16.json) : 157/157 chemins uniques récupérés, signature et dimensions conformes, aucun pointeur LFS ni échec non résolu. IHDR explicitement vérifié pour 149 ; 129 RGBA, 20 RGB, huit formats non enregistrés lors du premier lot. Aucun décodage complet, recalcul SHA-256 ni certification visuelle. Les 133 fiches historiques sans visuel restent à produire.

### Lot 32 — reprise de l’audit des manquants

[Inventaire par catégorie et livrable](HALO_COMBATS_MISSING_AUDIT_LOT32.md) et [registre machine](../data/franchise_missing_audit_lot32_v16.json). 133 fiches historiques sans visuel ; 2029 lignes complémentaires réparties en 1945 sans correspondance nominale, 70 rapprochements et 14 recherches. 26 variantes supplémentaires à revoir séparément. Les candidats ne constituent pas des absences uniques confirmées ; les références héritées restent à valider.

### Lot 33 — réapparitions et collisions nominales

[Table des 300 groupes](HALO_COMBATS_IDENTITY_REVIEW_LOT33.md) et [registre](../data/franchise_identity_clusters_lot33_v16.json) : 952 occurrences, 298 groupes multi-œuvres, 70 multi-catégories, 24 avec nom historique exact. Aucun regroupement automatique ni réduction du nombre de manquants confirmés ; vérifier les incarnations, homonymes et catégories avant décision.

### Lot 34 — collisions de catégories

[Registre des collisions](../data/franchise_category_collision_lot34_v16.json) : 70 groupes, 264 occurrences, 145 partitions par catégorie d’origine. Aucune fusion autorisée par ce contrôle structurel ; validation sémantique et visuelle encore requise.

### Lot 35 — incarnations de même catégorie

[Registre](../data/franchise_incarnation_review_lot35_v16.json) : 230 groupes, 688 occurrences, 15 groupes avec nom historique exact. Complément des 70 collisions du lot 34. Aucun rapprochement visuel ni fusion validés.

### Lot 36 — rapprochements historiques et continuités

[Table](HALO_COMBATS_HISTORICAL_LINKS_LOT36.md) et [registre](../data/franchise_historical_links_lot36_v16.json) : 24 groupes, 96 occurrences. Adaptations Silver isolées, apparitions et incarnations à vérifier. Aucun asset réutilisé ni manquant supprimé.

### Lot 37 — personnages historiques manquants

[61 fiches et verrous visuels](HALO_COMBATS_CHARACTER_MISSING_LOT37.md), [registre](../data/franchise_character_missing_lot37_v16.json). Classification par support et preuve nécessaire, liens hérités non vérifiés ; aucune génération ni certification.

### Lot 38 — manquants historiques hors personnages

[Inventaire détaillé](HALO_COMBATS_NON_CHARACTER_MISSING_LOT38.md) et [registre](../data/franchise_non_character_missing_lot38_v16.json) : 72 fiches (17 costumes, 27 stages, 10 boss, 13 projectiles, 5 VFX). Avec le lot 37, les 133 manquants historiques disposent de contraintes de référence. Liens hérités non vérifiés ; aucune génération ni certification.

### Lot 39 — extension des grades Reach et Infinite

[Registre sourcé](../data/franchise_enemy_expansion_lot39_v16.json) : 23 appellations supplémentaires comparées au registre et catalogue, quatre corrections nominales à vérifier. Sources secondaires Halopedia HR/HI consultées ; variantes graphiques et alias à confirmer, aucun sprite généré. Registre complémentaire séparé du maître pour éviter les doubles comptes.

### Lot 40 — extension Halo 3

[Registre](../data/franchise_h3_expansion_lot40_v16.json) : 30 sujets ou rôles attestés par l’index Halopedia H3 (révision 1652343), 29 sans correspondance nominale exacte dans les deux registres comparés. Alias et variantes à vérifier ; aucune génération. Index H5 inaccessible lors de cette consultation.
