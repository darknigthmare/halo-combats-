# Halo Combats — références candidates pour V16

Inspection du 14 décembre 2026. Base du catalogue : V15, commit `6eb117247fd254b188a6f290ee9aaa8602b23d6f`, branche `content/halo-v13-reprise-assets-gameplay`, PR nº 9. Cette note décrit des références effectivement téléchargées et inspectées. Les décisions sur les sorties produites sont consignées séparément dans `independent_review_v16.json` et `independent_review_v16.md` ; cet audit de sources ne vaut pas validation de fidélité.

## État de reprise

- 256 fiches, 147 PNG distincts, 114 fiches illustrées, 142 sans visuel.
- Personnages : 63 illustrés / 65 sans visuel. Costumes : 7 / 17. Stages : 15 / 31. Boss/événements : 23 / 11. Projectiles : 6 / 13. VFX : 0 / 5.
- Conserver les identifiants, les PNG, leurs empreintes et les métadonnées historiques. Une image candidate n'est ni une animation, ni une certification 1:1, ni une rencontre intégrée.
- Refus V15 exclus de ce lot de recherche : Didact, Major H4, Cortana H4. Aucun contournement de refus.

## 1. `boss_condor_hw2` — Condor Gunship

- Fiche : https://www.halopedia.org/File:HW2_-_Condor_models.jpg
- Image : https://www.halopedia.org/images/a/ac/HW2_-_Condor_models.jpg
- Source attribuée : artiste officiel Kai Du, https://www.artstation.com/artwork/l45bO ; fichier `kai-du-condor.jpg`.
- Référence locale : `/workspace/scratch/2198b6f1f47c/halo_reference_audit/HW2_-_Condor_models.jpg`, 1920 × 1080.
- Provenance : render officiel réhébergé. La page du portfolio n'était pas récupérable par le lecteur web durant cette inspection ; la planche porte le nom de Kai Du, Halo Wars 2 et les crédits Microsoft/343.
- Inspection : deux vues entières sur une planche. Choisir la grande vue avant gauche comme pose, nez dirigé vers le bas-gauche ; la vue arrière droite peut contrôler la structure, mais les deux silhouettes ne doivent pas être fusionnées.
- Verrous : double vitrage du cockpit en nez, fuselage olive long, ailes courtes, quatre nacelles/moteurs, marquages blancs, petits empennages supérieurs, canons ventraux articulés avec anneaux rouges, railgun ventral bleu allongé.
- QA : aucun nez, canon ou moteur coupé. Conserver le modèle armé G81 de Halo Wars 2, distinct du D81 de transport. Les panneaux masqués ne sont pas documentés par une vue unique.

## 2. `boss_kinsano_cyclops` — Flame Cyclops de Kinsano

- Fiche : https://www.halopedia.org/File:HW2_Kinsanos_standerd_Mech_model.png
- Image : https://www.halopedia.org/images/2/26/HW2_Kinsanos_standerd_Mech_model.png
- Source officielle d'identité : https://news.xbox.com/en-us/2017/03/20/kinsano-brings-heat-halo-wars-2-xbox-one-windows-10-today/
- Référence locale : `/workspace/scratch/2198b6f1f47c/halo_reference_audit/HW2_Kinsanos_standerd_Mech_model.png`, 1920 × 1080.
- Provenance : capture de jeu par le contributeur Targa, téléversée le 1er mai 2021. Ce n'est pas un kit presse ni un render de studio.
- Inspection : machine entière en vue isométrique avant, pieds et lance-flammes visibles ; pilote casquée au centre.
- Verrous : exosquelette rouge/noir, deux grands réservoirs dorsaux cylindriques noirs à bords rouges, visière or de la pilote, lance-flammes volumineux aux deux bras, conduites noires, jambes courtes massives et pieds bifides.
- QA : les effets de flamme, le sol et le cercle rouge de sélection appartiennent à la capture, pas à la silhouette. Ne pas transformer la vue isométrique en profil supposé exact. La couleur rouge de joueur visible doit être décrite comme configuration retenue.

## 3. `boss_johnson_green` — Green Machine

- Fiche : https://www.halopedia.org/File:HW2_-_Mark_I(J)_clear.png
- Image : https://www.halopedia.org/images/4/49/HW2_-_Mark_I%28J%29_clear.png
- Source d'origine attribuée : https://web.archive.org/web/20201112030504/https://www.halowaypoint.com/en-us/news/folks-need-heroes
- Nom d'origine : `codex_johnson-04861c08353b41b8a1b64dbfe53ab08e.png`.
- Référence locale : `/workspace/scratch/2198b6f1f47c/halo_reference_audit/HW2_-_Mark_I(J)_clear.png`, 1280 × 1800.
- Provenance : render officiel Waypoint réhébergé et recadré par un contributeur. Tout le corps et tous les armements sont visibles malgré ce recadrage.
- Source officielle d'identité : https://news.xbox.com/en-us/2017/05/24/sgt-johnson-fights-halo-wars-2-xbox-one-windows-10/
- Verrous : tête découverte de Johnson avec casquette et cigare ; exosquelette olive massif ; double tube dorsal au-dessus de son épaule droite anatomique, à gauche de l'image ; armement asymétrique avec canon long à droite anatomique/gauche image et minigun à gauche anatomique/droite image ; pieds mécaniques fendus.
- QA : conserver les asymétries, aucun miroir. L'asset est le leader multijoueur HW2 ; il ne signifie pas une résurrection canonique de Johnson.
- Référence complémentaire inspectée : `HW2_GreenMachine_HiPoly_Render.jpg`, 1600 × 1200, https://www.halopedia.org/images/3/34/HW2_GreenMachine_HiPoly_Render.jpg ; artiste officiel Nick Frath, https://www.artstation.com/artwork/4vO58 . Le fichier est un WIP avec une main droite sans le canon du render final : ne pas fusionner les configurations. Utiliser uniquement le render coloré comme verrou final.

## 4. `st_nmpd_odst` — toit du NMPD

- Fiche : https://www.halopedia.org/File:HTMCC-H3ODST-NMPD.jpg
- Image : https://www.halopedia.org/images/7/7d/HTMCC-H3ODST-NMPD.jpg
- Source officielle archivée : https://web.archive.org/web/20150818053132/https://www.halowaypoint.com/en-us/games/halo-the-master-chief-collection
- Nom d'origine : `Tmcc-odst-nmpd-establishing-tower-of-power-7bc6448d252044f495c5af9ac016a2a4.jpg`.
- Référence locale : `/workspace/scratch/2198b6f1f47c/halo_reference_audit/HTMCC-H3ODST-NMPD.jpg`, 1920 × 1080.
- Provenance : image du kit presse officiel MCC, Halo 3: ODST, réhébergée.
- Inspection : scène entière sans personnage ni HUD, fin de journée aux lumières chaudes ; extérieur du siège NMPD en hauteur.
- Verrous : murs blancs à bande bleue, logo NMPD sur grand panneau centre-gauche, passerelle supérieure horizontale, tour vigie centre-droit aux vitres trapézoïdales ambrées, balcons inférieurs arrondis, conduites noires sur façades, projecteurs ronds et grues en arrière-plan.
- QA : excellente référence de master, sans autoriser une affirmation de calques de parallaxe séparés ou de collisions produites. Garder ce lieu exact, ne pas remplacer par le toit de la séquence du Pelican abattu.

## Références supplémentaires inspectées mais non retenues en priorité

- `st_ivanoff_h4` : `Composer_at_Ivanoff.jpg` (1280 × 720, capture WTRiker), https://www.halopedia.org/images/e/e8/Composer_at_Ivanoff.jpg . Le lieu est exact, mais le grand Compositeur sort du cadre et la lumière est très forte. Convient seulement à reproduire cette vue spécifique ; pas de silhouette complète du dispositif.
- `st_ivanoff_h4` : `HTMCC-H4_Composer_5.png` (3840 × 2160, capture Hush), https://www.halopedia.org/images/6/64/HTMCC-H4_Composer_5.png . Vue depuis ascenseur avec deux grandes traverses qui masquent la salle : écartée pour un master de salle dégagée.
- Les références de Kurt, Glory, Abaddon et Helioskrill restaient tronquées en V15. Ne pas inventer le hors-champ pour faire passer ces fiches pour des modèles entiers.
- La station Pinnacle et Meridian Station sont des lieux différents. Les cartes Forge Infinite inspirées de Meridian ne remplacent pas une référence Halo 5 canonique du lieu.

## Contrôle de production recommandé

Une génération par sujet et variante. Conserver les sorties exactes du générateur. Vérifier visuellement les silhouettes contre leur référence puis mesurer alpha, marges et dimensions. Élargir le cadrage par édition générative si une extrémité touche un bord. La présence d'un alpha transparent dans les coins ne certifie pas l'absence de résidus périphériques. Les masters de scène restent des images aplaties tant que de vrais calques indépendants n'existent pas.

## Complément — références des sorties supplémentaires

### `esparza_infinite`

- Version : Halo Infinite 2021 official promotional Pilot source-model render.
- Fiche : https://www.halopedia.org/File:HINF_Pilot_Render.png
- Image : https://www.halopedia.org/images/c/c6/HINF_Pilot_Render.png
- Source primaire attribuée : https://www.halowaypoint.com/news/inside-infinite-october-2021
- Image officielle d’origine : https://content.halocdn.com/media/Default/BlogPost/InsideInfinite-Oct2021/haloinfinite_pilot-4k-fc16b9d25f8b489bb7b15f10fa5bba47.png
- Référence locale : `/workspace/scratch/2198b6f1f47c/halo_reference_audit/HINF_Pilot_Render.png`, 1920 × 3840.
- Type de provenance : `official_promotional_development_render_rehosted`.
- Ancre visuelle : Brown hair and beard, uncovered head
- Ancre visuelle : Blue-grey flight suit, worn olive flotation vest and harness
- Ancre visuelle : Hollow flight helmet held by anatomical right hand, image-left
- Ancre visuelle : Thigh straps, large knee pockets and grey boots
- Réserve : Official article states these high-resolution source-model captures use development tools and may not represent exact in-game appearance.
- Réserve : Describe this precise promotional source version, not certified final gameplay likeness.

### `anders_hw`

- Version : Halo Wars 2009 cinematic Professor Ellen Anders, laboratory clothing portfolio render.
- Fiche : https://www.halopedia.org/File:HW_EllenAnders_LabClothing_Render.jpg
- Image : https://www.halopedia.org/images/e/eb/HW_EllenAnders_LabClothing_Render.jpg
- Source primaire attribuée : https://www.artstation.com/artwork/L38PbP
- Référence locale : `/workspace/scratch/2198b6f1f47c/halo_reference_audit/HW_EllenAnders_LabClothing_Render.jpg`, 1250 × 1531.
- Type de provenance : `cinematic_character_artist_portfolio_render_rehosted`.
- Ancre visuelle : Tied brown hair, open white labcoat with red piping and three-quarter sleeves
- Ancre visuelle : Badge on anatomical left chest/image-right and patch on left upper arm
- Ancre visuelle : Brown-orange top, black zipped collar, black belt and loose black trousers
- Ancre visuelle : Left hand on hip, right arm down, both dark shoes visible
- Réserve : Sze Jones portfolio attribution for Blur cinematic character; not a Halo Wars 2 model.
- Réserve : Calibration spheres, height wall and small foot pedestal are studio presentation aids, not costume elements.

### `st_meridian_h5`

- Version : Halo 5 Guardians Meridian Station main street, official promotional screenshot.
- Fiche : https://www.halopedia.org/File:H5G_PK_MeridianStation_Screenshot.jpg
- Image : https://www.halopedia.org/images/0/0e/H5G_PK_MeridianStation_Screenshot.jpg
- Source primaire attribuée : https://web.archive.org/web/20151213052842/https://www.halowaypoint.com/en-us/community/blog-posts/art-showcase
- Référence locale : `/workspace/scratch/2198b6f1f47c/halo_stage_refs/H5G_PK_MeridianStation_Screenshot.jpg`, 1920 × 1080.
- Type de provenance : `official_press_kit_rehosted`.
- Ancre visuelle : White rounded modular buildings with yellow trim
- Ancre visuelle : Teal SUPPLIES STATION sign left foreground and red FOOD sign below center-left
- Ancre visuelle : Yellow metal stairs around mid-frame
- Ancre visuelle : White elevated tank left
- Ancre visuelle : Suspended overhead cables
- Ancre visuelle : White truck on road mid-right
- Ancre visuelle : Glassed dark cliffs behind; cold blue industrial light
- Réserve : Two promotional corner logos are not environmental features
- Réserve : Flattened scenic master only; no gameplay collision or parallax certification

### `st_silent_auditorium`

- Version : Halo Infinite Silent Auditorium central chamber, intact state.
- Fiche : https://www.halopedia.org/File:HINF_SA_Central_Chamber.png
- Image : https://www.halopedia.org/images/a/aa/HINF_SA_Central_Chamber.png
- Référence locale : `/workspace/scratch/2198b6f1f47c/halo_stage_refs/HINF_SA_Central_Chamber.png`, 2560 × 1440.
- Type de provenance : `attributed_game_screenshot`.
- Ancre visuelle : Dark bronze round chamber
- Ancre visuelle : Golden circular ceiling aperture on center axis
- Ancre visuelle : Round engraved central floor platform
- Ancre visuelle : Angular pillars surrounding floor circle
- Ancre visuelle : Long vertical monument on far wall
- Ancre visuelle : Slanted side windows with rows of luminous cyan cylix glyphs
- Ancre visuelle : Large upper side monuments partly out of frame
- Réserve : This is the intact chamber, not collapsed Harbinger boss arena state
- Réserve : Flattened scenic master only; no hidden-side geometry or gameplay validation

### `st_citadel_h3`

- Version : Halo 3 campaign The Covenant Citadel, seven holographic rings interior.
- Fiche : https://www.halopedia.org/File:H3_ArkCitadel_HaloRings.jpg
- Image : https://www.halopedia.org/images/b/b0/H3_ArkCitadel_HaloRings.jpg
- Référence locale : `/workspace/scratch/2198b6f1f47c/halo_stage_refs/H3_ArkCitadel_HaloRings.jpg`, 1920 × 1080.
- Type de provenance : `attributed_game_screenshot`.
- Ancre visuelle : Large white/cyan luminous ring at front left
- Ancre visuelle : Smaller ring holograms receding rightwards in depth
- Ancre visuelle : Blue projection beams at pedestals
- Ancre visuelle : Bronze-grey Forerunner pillars and angled panels
- Ancre visuelle : Low-angle tilted perspective along walkway
- Réserve : Large foreground ring is strongly blown out, obscuring exact surface detail
- Réserve : Tiny clutter or bodies at far lower right may need removal for clean stage
- Réserve : Only this photographed view is documented; no orthographic or playable geometry certification

### `spark_h3`

- Version : Halo 3, neutral blue 343 Guilty Spark, contributor screenshot crop.
- Fiche : https://www.halopedia.org/File:H3-343GuiltySpark.png
- Image : https://www.halopedia.org/images/3/33/H3-343GuiltySpark.png?cfe06
- Référence locale : `/workspace/scratch/2198b6f1f47c/halo_reference_inspection/H3-343GuiltySpark.png`, 1220 × 1140.
- Type de provenance : `community_gameplay_screenshot_crop`.
- Ancre visuelle : Object silhouette is complete. Dark silver rounded cuboid/spherical shell, forward cyan eye with white center and dark divisions, cyan segmented grooves around the eye, radial angular struts, large dark-blue recess on the image-right side, lower central metal spine. Eye points toward image-left in three-quarter view.
- Réserve : Halopedia screenshot category Halo 3. Current image recropped by Shazamikaze 2013-10-10 20:15; no original presskit attribution. Source metadata marked incomplete.
- Réserve : Community screenshot, not official render or approved model extraction. Rough rectangular background remains around silhouette. No claim about unseen back; do not copy background fragments or replace blue state with red rampancy.

### `penitent_tangent_h2`

- Version : Halo 2 classic 2401 Penitent Tangent, according to current archive description.
- Fiche : https://www.halopedia.org/File:H2-2401PentitentTangent_Render.png
- Image : https://www.halopedia.org/images/1/12/H2-2401PentitentTangent_Render.png?89bfa
- Référence locale : `/workspace/scratch/2198b6f1f47c/halo_reference_root/H2-2401PentitentTangent_Render.png`, 1128 × 1080.
- Type de provenance : `community_gameplay_screenshot_crop`.
- Ancre visuelle : Whole unoccluded monitor visible, no Gravemind tentacle. Weathered pale grey shell, red circular eye, large open top aperture and image-right cavity, angular front prongs, red illumination. Shape differs from the H3 Spark shell.
- Réserve : Contributor screenshot created by Guardian117, uploaded 2025-03-14 20:34. Current description/category says Halo 2. Initial file-history comment has an apparent Halo Infinite template attribution mismatch, unresolved.
- Réserve : Provenance mismatch needs confirmation before calling this exact Halo 2 reference. Do not simply recolor Spark. Earlier 2401_Penitent_Tangent_Render.png is obscured by tentacles and rejected for clean isolated-object production.
- Réserve : Parent and independent auditor compared the 2025 image with a 2013 Halo 2 screenshot and found the same shell morphology. This does not erase the contradictory historical Infinite tag or establish primary-source provenance.
- Vérification visuelle complémentaire : `/workspace/scratch/2198b6f1f47c/halo_reference_root/H2-2401PenitentTangent.png`. La morphologie concorde avec le rendu retenu ; le conflit de métadonnées reste déclaré.

## Décisions complémentaires de recherche et de génération

- Cutter HW2 : le fichier `HW2-CaptainJamesCutter-Render-Fullbody.png` est malgré son nom coupé aux cuisses. Écarté comme référence de corps entier.
- Esparza : la version promotionnelle 2021 est documentée ; le texte officiel prévient que les modèles source capturés dans les outils de développement ne représentent pas nécessairement exactement leur apparence dans le jeu final.
- Anders : costume de laboratoire du personnage cinématique de Halo Wars 2009, pas variante Halo Wars 2. La planche du portfolio contient des objets de calibration à exclure de la silhouette.
- Keyes CE : buste seulement. Halsey Reach : origine du scan insuffisamment attribuée et pied arrière masqué. Aucun plein pied exact ne doit être promis à partir de ces fichiers.
- Kinsano Cyclops, Johnson Green Machine, EAGLESTRIKE et YOROI : refus du service de génération, catégorie `other`, aucun PNG produit et aucune relance. Les deux costumes ont pourtant des références entières ; le refus ne prouve pas une insuffisance de référence.
- Citadel : la capture source est la salle des anneaux de la campagne The Covenant, distincte de la carte multijoueur. V01 reste `needs_correction`, avec anneaux lointains non dénombrables sans ambiguïté. La correction V02 a été revue : exactement sept anneaux distincts (deux grands et cinq décroissants), caméra et architecture conservées. V02 est `candidate` et recommandée comme version préférée ; V01 et son empreinte restent conservées.
- Toutes les références utilisées et leurs empreintes sont réunies dans `reference_inventory_v16.json`. Les notes des anciens refus V15 et des références tronquées restent valides.
