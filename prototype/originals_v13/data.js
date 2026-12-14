window.HaloOriginalsV13Data = {
  "schema_version": 1,
  "version": "V13",
  "id": "halo_combats_original_dernier_signal",
  "project": "Halo Combats",
  "title": "Dernier Signal",
  "updated_on": "2026-12-14",
  "language": "fr",
  "content_status": "original_design_pack_not_playable",
  "canon_status": "Projet de fan original, compatible visé, non officiel et non attesté.",
  "scope": "10 combattants originaux, 20 arènes, 10 rôles ennemis, 10 rencontres de boss ; les équipements hérités gardent leur incarnation exacte.",
  "existing_content_audit": {
    "baseline": "main 1e4c3c2548fd1ef4488df5eaa8bed5731fa81bf9",
    "searched": [
      "docs/HALO_COMBATS_BIBLE_V10.md",
      "docs/HALO_COMBATS_CATALOGUE_V10.md",
      "data/universe_catalog_v10.json",
      "data/expansion_characters.json",
      "docs/guides_combat/"
    ],
    "finding": "Aucun pack de personnages originaux correspondant dans la V10. expansion_characters.json contient 34 identités/classes canoniques avec propositions de techniques, pas dix personnages inventés.",
    "replaces_existing_content": false
  },
  "counts": {
    "original_fighters": 10,
    "original_stages": 20,
    "original_enemy_roles": 10,
    "original_boss_encounters": 10,
    "story_acts": 5,
    "story_missions": 20,
    "team_synergies": 5,
    "optional_bonus_activities": 5,
    "planned_static_images": 290,
    "planned_audio_files": 4,
    "actual_images": 0,
    "actual_audio": 0,
    "implemented_fighters": 0,
    "implemented_missions": 0,
    "fidelity_certified_assets": 0
  },
  "creative_contract": {
    "premise": "En mars 2559, les habitants de Kérane-9, lune minière inventée, doivent rétablir un relais humain et évacuer sous le blocus d’une troupe paria locale. La coalition temporaire rassemble défenseurs UNSC, escorte sangheili, travailleurs captifs et contractuels.",
    "time_scope": "Environ une journée et une nuit locales ; les cinq actes sont une progression de conception, durée de jeu non mesurée.",
    "timeline": "Cadre après octobre 2558 ; aucune action du Major, de Cortana, d’Atriox ou d’un autre personnage canonique n’est réécrite.",
    "place": "Colonie inventée sans coordonnées rattachées à un système canonique. Relief, climat, société minière et lieux appartiennent au projet.",
    "antagonist": "Troupe des Péages de Kordrath : groupe local inventé, sans statut de sous-faction officielle.",
    "stakes": "Évacuer des personnes, maintenir l’alimentation et briser un blocus local ; aucune nouvelle superarme Forerunner ou prophétie.",
    "main_timeline_relation": "Campagne originale distincte des reconstitutions des jeux. Crossover de roster uniquement dans la simulation libre explicitement étiquetée.",
    "sources_boundaries": "Les références attestent des précédents et technologies, pas les événements ou noms de cette extension.",
    "visual_contract": "Personnages et lieux originaux : cohérence de forme et de matériau Halo. Équipements existants : cible 1:1 de leur incarnation, avec références avant production.",
    "no_silent_mix": [
      "Pas de technologie GEN3 ajoutée à une armure GEN2.",
      "Pas de casque, bouclier ou arme tiré d’un autre jeu sans changement de profil nommé.",
      "Pas de bouclier MJOLNIR pour ODST, pilote ou technicien.",
      "Pas d’anatomie humaine pour les espèces extraterrestres.",
      "Pas de capture de référence comptée comme sprite produit."
    ]
  },
  "design_rules": {
    "combat_scope": "Intentions de kit : 12 entrées de normaux par combattant (6 debout, 3 familles accroupies, 3 aériennes), 2 prises conditionnelles, 4 spéciaux, super, assist, taunt, finisher. Les variantes à six boutons complets et la frame data restent à dériver puis tester.",
    "combat_values": "Aucune valeur de dégâts, PV ou invulnérabilité n’est présentée comme canon. Budgets indiqués = hypothèses de prototype.",
    "fidelity_and_balance": "Conserver différences de gabarit, protection, équipement et portée ; équilibrer par accès et récupération plutôt que donner les mêmes capacités à toutes les espèces.",
    "boss_rules": "Chaque rencontre possède trois phases, une télégraphie, une réponse et un chemin sans projectile ; cela décrit des critères à implémenter, pas des tests de jouabilité déjà passés.",
    "rewards": "Deux combattants disponibles au départ ; huit récompenses permanentes sur missions atteignables. Les bonus sont facultatifs. Les manquants de production ne deviennent pas des secrets ni des restrictions commerciales.",
    "animation_phase": "Les poses et pièces statiques passent en premier ; clips, voix, SFX/VFX animés et cinématiques ont un jalon ultérieur."
  },
  "acts": [
    {
      "id": "or13_act_1",
      "name": "Le port muet",
      "stages": [
        "or13_s_01",
        "or13_s_02",
        "or13_s_03",
        "or13_s_04"
      ],
      "briefing": "Mara et Dalia atteignent le port, libèrent les techniciens et rétablissent le premier mât.",
      "revelation": "La panne n’est pas une attaque surnaturelle : les relais de proximité ont été capturés pour isoler les quais.",
      "outcome": "Ivo rejoint l’équipe, puis Ral accepte un accord limité."
    },
    {
      "id": "or13_act_2",
      "name": "Le prix des passages",
      "stages": [
        "or13_s_05",
        "or13_s_06",
        "or13_s_07",
        "or13_s_08"
      ],
      "briefing": "Le marché et la ligne de fret donnent accès aux pièces du relais.",
      "revelation": "Kordrath retient aussi les travailleurs de ses propres alliés pour garantir leurs contrats.",
      "outcome": "Kesh et Viblik rejoignent l’évacuation ; les clés de raffinerie ouvrent les mines."
    },
    {
      "id": "or13_act_3",
      "name": "Les machines captives",
      "stages": [
        "or13_s_09",
        "or13_s_10",
        "or13_s_11",
        "or13_s_12"
      ],
      "briefing": "L’équipe cherche une alimentation et une route de transport sûre.",
      "revelation": "Drovak dénonce la destruction programmée des voies de secours ; Voss tient les hangars avec un Mantis capturé.",
      "outcome": "Drovak obtient une trêve, le matériel de maintenance redevient accessible."
    },
    {
      "id": "or13_act_4",
      "name": "La baie ouverte",
      "stages": [
        "or13_s_13",
        "or13_s_14",
        "or13_s_15",
        "or13_s_16"
      ],
      "briefing": "Les défenseurs rassemblent les blessés et dégagent les accès maritimes et aériens.",
      "revelation": "La capacité des navettes impose plusieurs rotations ; un départ prématuré condamnerait les prisonniers.",
      "outcome": "Shaen et Tessa assurent la route d’évacuation, la couverture aérienne ennemie cesse."
    },
    {
      "id": "or13_act_5",
      "name": "Dernier Signal",
      "stages": [
        "or13_s_17",
        "or13_s_18",
        "or13_s_19",
        "or13_s_20"
      ],
      "briefing": "Libérer les captifs, arrêter les charges et tenir le portique de transmission.",
      "revelation": "Elias peut détruire le relais ou sauver son alimentation ; il choisit la seconde option avec l’équipe.",
      "outcome": "Le dernier transport part. La lune n’est pas déclarée conquise et la guerre galactique ne change pas d’issue."
    }
  ],
  "fighters": [
    {
      "id": "or13_f_mara",
      "name": "Mara Veyne",
      "content_type": "original_fighter",
      "lore_status": "original_compatible_proposal",
      "period": "Mars 2559 — scénario original",
      "species": "Humain — Spartan-IV",
      "affiliation": "Détachement UNSC isolé",
      "combat_role": "Polyvalente, pression de moyenne portée",
      "biography": "Ancienne opératrice de communications, Mara escorte une équipe de réparation quand le relais orbital de Kérane-9 cesse d’émettre. Son autorité vient de sa capacité à garder les équipes coordonnées malgré des canaux intermittents. Elle sait réparer une chaîne de commandement, pas une intelligence artificielle galactique.",
      "story_motivation": "Rétablir une fenêtre d’évacuation avant que les raiders déplacent les civils vers leurs transports.",
      "visual_design": {
        "canonical_anchor": "MJOLNIR GEN2 RECRUIT — silhouettes Halo 4, aucun élément GEN3 ajouté.",
        "weapons": [
          "MA5D — Halo 4",
          "M6H — Halo 4",
          "M9 à fragmentation"
        ],
        "palette": "Olive sombre, repères blancs cassés, visière ambre ; repère orange de sécurité uniquement sur la bretelle d’outil.",
        "asymmetry": "Antenne sur le côté gauche du paquet radio ; étui latéral droit. Vues gauche et droite redessinées.",
        "original_changes": "Nom, marquage de l’équipe, usure et répartition de couleur propres au projet ; géométrie des équipements hérités à respecter.",
        "reference_state": "concept_anchor_only_exact_multiview_capture_required",
        "fidelity_scope": "Le personnage est original. La cible 1:1 concerne seulement les équipements existants et l’anatomie sourcée, jamais une prétendue apparition officielle."
      },
      "resource_profile": {
        "shield": "Bouclier énergétique MJOLNIR ; recharge retardée après dégâts, réglage 2D à définir.",
        "individual_budget": "Chargeur MA5D, réserve totale et deux M9 de départ : hypothèses de mode, sans munitions infinies.",
        "tag_policy": "Munitions, énergie, bouclier, état de recharge et objets déjà émis persistent lors du tag ; aucune restauration gratuite.",
        "human_scale_rule": "Pas de projection à mains nues d’un Hunter ou d’un véhicule. Les prises sur cibles lourdes deviennent déséquilibre/repoussement spécifique."
      },
      "weakness_and_counterplay": "Efficace à distance moyenne ; longs engagements au tir vulnérables aux sauts et à la garde, aucune solution gratuite aux angles morts.",
      "moveset": {
        "status": "original_design_not_implemented_or_balanced",
        "normal_designs": [
          {
            "slot": "5LP",
            "name": "Coude de garde",
            "function": "Interruption proche, portée courte.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5MP",
            "name": "Crosse horizontale",
            "function": "Contrôle intermédiaire, recul exposé.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5HP",
            "name": "Crosse engagée",
            "function": "Engagement lent et punissable en garde.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5LK",
            "name": "Pointe basse",
            "function": "Vérification basse à portée réduite.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5MK",
            "name": "Genou frontal",
            "function": "Maintien de distance, pas de suivi automatique.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5HK",
            "name": "Poussée blindée",
            "function": "Repoussement lourd ; récupération visible.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2P",
            "name": "Crosse basse",
            "function": "Réponse accroupie ; ne touche pas une cible hors portée.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2K",
            "name": "Croche-pied",
            "function": "Balayage bas, punissable si anticipé.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2H",
            "name": "Relevé de garde",
            "function": "Anti-approche depuis accroupi, jamais invincible par défaut.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jP",
            "name": "Coude descendant",
            "function": "Contact aérien rapproché.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jK",
            "name": "Botte diagonale",
            "function": "Contrôle diagonal ; pas de changement de trajectoire gratuit.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jH",
            "name": "Crosse en chute",
            "function": "Descente engagée ; récupération à l’atterrissage.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          }
        ],
        "specials": [
          {
            "name": "Rafale de relais",
            "action": "Rafale MA5D courte et horizontale.",
            "resource_cost": "Munitions du chargeur.",
            "telegraph": "Épaulé et trait du canon visibles.",
            "counterplay": "Garder puis avancer à la récupération ou passer au-dessus.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Pas de couverture",
            "action": "Recul bref en gardant le fusil prêt ; sans tir simultané.",
            "resource_cost": "Aucune invulnérabilité, récupération de déplacement.",
            "telegraph": "Changement d’appui net.",
            "counterplay": "Poursuivre la fin du pas ; attraper avant son départ.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Lancer calculé",
            "action": "M9 en arc, rebond et mèche persistante.",
            "resource_cost": "Une grenade de l’inventaire.",
            "telegraph": "Main quittant le fusil, armé visible.",
            "counterplay": "Quitter la zone annoncée ; ne pas courir sous le rebond.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Recharge sous pression",
            "action": "Remplacer le chargeur ; annulation possible avant insertion, sans gain de balle.",
            "resource_cost": "Réserve disponible ; temps d’exposition.",
            "telegraph": "Chargeur physiquement retiré.",
            "counterplay": "Punir l’ouverture ; pas de tir à chargeur absent.",
            "status": "original_design_not_implemented"
          }
        ],
        "throws": [
          {
            "name": "Dégagement avant",
            "target_rule": "Humanoïde compatible : levier/repoussement adapté au gabarit ; lourd : simple déséquilibre, jamais une projection impossible."
          },
          {
            "name": "Reprise arrière",
            "target_rule": "Changement de côté sur humanoïde compatible ; absent contre véhicule, stationnaire et paire de Hunters."
          }
        ],
        "super": {
          "name": "Signal maintenu",
          "action": "Une frappe de crosse confirmée ouvre une rafale mesurée, puis un dégagement. La rafale est réduite si la réserve manque.",
          "trigger": "Ouverture confirmée sur cible compatible ; version courte en garde/raté.",
          "budget": "Ressource de super du mode choisi et munitions réellement nécessaires ; aucun projectile inventé après épuisement.",
          "limits": "Chorégraphie et valeurs non implémentées ; ne rend pas les attaques ou l’équipement canoniques."
        },
        "assist": {
          "action": "Couverture MA5D depuis l’entrée du partenaire.",
          "counterplay": "Approche au-dessus de la ligne de tir ou interruption de l’assist."
        },
        "taunt": {
          "description": "Tape une fois son oreillette et reprend la garde, sans révéler la position de l’adversaire.",
          "rule": "Vulnérable, sans gain de ressource ; interrompue par un impact."
        },
        "finisher": {
          "description": "Mara dévie l’arme de la cible avec sa crosse, confirme sa neutralisation par une courte rafale s’il reste des cartouches, puis la repousse hors de la voie. Version sans munitions : désarmement et frappe de crosse.",
          "target_adaptation": "Humanoïdes, grandes créatures et machines demandent des clips distincts. Aucune conclusion n’altère le résultat ou ne ressuscite un partenaire.",
          "trigger": "Victoire définitive déjà acquise, cible et ressources compatibles ; résultat inchangé même si la scène est abrégée."
        }
      },
      "narrative": {
        "intro": "Rétablir une fenêtre d’évacuation avant que les raiders déplacent les civils vers leurs transports.",
        "rival_id": "or13_f_viblik",
        "ending": "elle conserve l’antenne à l’épaule jusqu’au départ du dernier transport, puis transmet la liste des survivants.",
        "rival_context": "Duel d’entraînement ou désaccord résolu avant mission ; rivalité originale, aucun meurtre d’un allié exigé pour la campagne."
      },
      "unlock": {
        "type": "available_at_start",
        "stage_id": null,
        "condition": "Disponible au départ de la campagne et de son entraînement."
      },
      "source_ids": [
        "OR-S01",
        "OR-S03"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_f_mara_full_right",
        "or13_f_mara_full_left",
        "or13_f_mara_portrait_threequarter",
        "or13_f_mara_primary_weapon",
        "or13_f_mara_distinct_equipment"
      ]
    },
    {
      "id": "or13_f_dalia",
      "name": "Dalia Rook",
      "content_type": "original_fighter",
      "lore_status": "original_compatible_proposal",
      "period": "Mars 2559 — scénario original",
      "species": "Humain — ODST",
      "affiliation": "Garnison UNSC de Kérane-9",
      "combat_role": "Mobilité au sol et punition courte",
      "biography": "Dalia a conduit les premières équipes de défense dans les coursives de maintenance. Elle connaît les portes blindées et les itinéraires d’évacuation mieux que les chefs du détachement venu réparer le relais. Son humour sec sert à maintenir la cohésion, pas à banaliser les pertes.",
      "story_motivation": "Guider Mara à travers les passages de service et empêcher le sacrifice des techniciens restés sous le port.",
      "visual_design": {
        "canonical_anchor": "Armure ODST de Halo 3: ODST ; casque fermé et plaques balistiques, VISR conservé comme présentation.",
        "weapons": [
          "M7S",
          "M6C/SOCOM",
          "M9 à fragmentation"
        ],
        "palette": "Anthracite usé, petit bandeau ocre de section, visière bleu froid.",
        "asymmetry": "Poche médicale sur hanche gauche et holster droit ; le visage ne devient pas un portrait d’un personnage officiel.",
        "original_changes": "Nom, marquage de l’équipe, usure et répartition de couleur propres au projet ; géométrie des équipements hérités à respecter.",
        "reference_state": "concept_anchor_only_exact_multiview_capture_required",
        "fidelity_scope": "Le personnage est original. La cible 1:1 concerne seulement les équipements existants et l’anatomie sourcée, jamais une prétendue apparition officielle."
      },
      "resource_profile": {
        "shield": "Aucun bouclier énergétique ; endurance et santé ne sont pas étiquetées « bouclier ».",
        "individual_budget": "M7S et automag à chargeurs réels ; grenades limitées ; aucune double arme tirée simultanément.",
        "tag_policy": "Munitions, énergie, bouclier, état de recharge et objets déjà émis persistent lors du tag ; aucune restauration gratuite.",
        "human_scale_rule": "Pas de projection à mains nues d’un Hunter ou d’un véhicule. Les prises sur cibles lourdes deviennent déséquilibre/repoussement spécifique."
      },
      "weakness_and_counterplay": "Portée et résistance inférieures aux grandes armures ; l’esquive ne traverse ni projectile ni adversaire.",
      "moveset": {
        "status": "original_design_not_implemented_or_balanced",
        "normal_designs": [
          {
            "slot": "5LP",
            "name": "Coude compact",
            "function": "Interruption proche, portée courte.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5MP",
            "name": "Crosse de SMG",
            "function": "Contrôle intermédiaire, recul exposé.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5HP",
            "name": "Frappe de paume blindée",
            "function": "Engagement lent et punissable en garde.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5LK",
            "name": "Coup de pied bas",
            "function": "Vérification basse à portée réduite.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5MK",
            "name": "Genou d’arrêt",
            "function": "Maintien de distance, pas de suivi automatique.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5HK",
            "name": "Revers de jambe",
            "function": "Repoussement lourd ; récupération visible.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2P",
            "name": "Crosse accroupie",
            "function": "Réponse accroupie ; ne touche pas une cible hors portée.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2K",
            "name": "Balayage de talon",
            "function": "Balayage bas, punissable si anticipé.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2H",
            "name": "Remontée au coude",
            "function": "Anti-approche depuis accroupi, jamais invincible par défaut.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jP",
            "name": "Paume en saut",
            "function": "Contact aérien rapproché.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jK",
            "name": "Botte tendue",
            "function": "Contrôle diagonal ; pas de changement de trajectoire gratuit.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jH",
            "name": "Crosse plongeante",
            "function": "Descente engagée ; récupération à l’atterrissage.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          }
        ],
        "specials": [
          {
            "name": "Deux coups nets",
            "action": "Deux tirs d’automag séparés, sans visée parfaite automatique.",
            "resource_cost": "Deux cartouches au maximum.",
            "telegraph": "Transition arme de poing et ligne de visée.",
            "counterplay": "Forcer le tir sur garde puis approcher.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Croisement de coursive",
            "action": "Pas latéral bas traduit en déplacement 2D court.",
            "resource_cost": "Temps de récupération, pas d’invulnérabilité.",
            "telegraph": "Abaissement du centre de gravité.",
            "counterplay": "Attaque basse ou prise au point d’arrivée.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Fenêtre M7S",
            "action": "Courte rafale après un arrêt complet.",
            "resource_cost": "Munitions M7S.",
            "telegraph": "Crosse calée et arrêt de déplacement.",
            "counterplay": "Sauter tôt ou punir la récupération.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Grenade de sortie",
            "action": "Lancer M9 derrière sa position avec arc lisible.",
            "resource_cost": "Une M9.",
            "telegraph": "Bras tourné vers l’arrière ; aucune émission cachée.",
            "counterplay": "Retarder la poursuite ou prendre le côté opposé.",
            "status": "original_design_not_implemented"
          }
        ],
        "throws": [
          {
            "name": "Dégagement avant",
            "target_rule": "Humanoïde compatible : levier/repoussement adapté au gabarit ; lourd : simple déséquilibre, jamais une projection impossible."
          },
          {
            "name": "Reprise arrière",
            "target_rule": "Changement de côté sur humanoïde compatible ; absent contre véhicule, stationnaire et paire de Hunters."
          }
        ],
        "super": {
          "name": "Couloir dégagé",
          "action": "Un contrôle de bras confirmé suivi d’un tir à portée courte et d’un recul ; variante désarmante pour l’exercice.",
          "trigger": "Ouverture confirmée sur cible compatible ; version courte en garde/raté.",
          "budget": "Ressource de super du mode choisi et munitions réellement nécessaires ; aucun projectile inventé après épuisement.",
          "limits": "Chorégraphie et valeurs non implémentées ; ne rend pas les attaques ou l’équipement canoniques."
        },
        "assist": {
          "action": "Une rafale courte à mi-hauteur, puis retrait par la même entrée.",
          "counterplay": "Interrompre à l’arrivée ; rester hors du cône horizontal."
        },
        "taunt": {
          "description": "Vérifie son chargeur sans le remplir et referme la poche.",
          "rule": "Vulnérable, sans gain de ressource ; interrompue par un impact."
        },
        "finisher": {
          "description": "Dalia passe sous le bras de l’adversaire, le déséquilibre d’un croche-pied puis termine au M6C/SOCOM à portée courte. En exercice, désarmement suivi du signal de fin ; sans cartouche, immobilisation au sol.",
          "target_adaptation": "Humanoïdes, grandes créatures et machines demandent des clips distincts. Aucune conclusion n’altère le résultat ou ne ressuscite un partenaire.",
          "trigger": "Victoire définitive déjà acquise, cible et ressources compatibles ; résultat inchangé même si la scène est abrégée."
        }
      },
      "narrative": {
        "intro": "Guider Mara à travers les passages de service et empêcher le sacrifice des techniciens restés sous le port.",
        "rival_id": "or13_f_drovak",
        "ending": "elle récupère les plaques d’identification de son unité et s’assure que chaque technicien a une place à bord.",
        "rival_context": "Duel d’entraînement ou désaccord résolu avant mission ; rivalité originale, aucun meurtre d’un allié exigé pour la campagne."
      },
      "unlock": {
        "type": "available_at_start",
        "stage_id": null,
        "condition": "Disponible au départ de la campagne et de son entraînement."
      },
      "source_ids": [
        "OR-S01"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_f_dalia_full_right",
        "or13_f_dalia_full_left",
        "or13_f_dalia_portrait_threequarter",
        "or13_f_dalia_primary_weapon",
        "or13_f_dalia_distinct_equipment"
      ]
    },
    {
      "id": "or13_f_ivo",
      "name": "Ivo Calder",
      "content_type": "original_fighter",
      "lore_status": "original_compatible_proposal",
      "period": "Mars 2559 — scénario original",
      "species": "Humain — technicien du génie UNSC",
      "affiliation": "Équipe de remise en service du relais",
      "combat_role": "Contrôle d’espace par grenade commandée",
      "biography": "Ivo est un sapeur de carrière habitué à préserver les infrastructures pendant une retraite. Il transforme la connaissance des circuits et des distances en avantage tactique. Ses outils réparent les machines entre deux affrontements ; ils ne reconstituent pas un allié ni un blindage au milieu d’un combo.",
      "story_motivation": "Empêcher la destruction de l’atelier qui contient encore les pièces nécessaires au relais.",
      "visual_design": {
        "canonical_anchor": "Équipement du génie basé sur le fantassin UNSC Halo: Reach ; armure balistique et harnais utilitaire, sans châssis MJOLNIR.",
        "weapons": [
          "M319 IGL — modèle Halo: Reach",
          "M6G — modèle Halo: Reach",
          "Mallette d’outils industrielle originale"
        ],
        "palette": "Gris ardoise et vert militaire, gants brun sombre, bandes de sécurité jaunes localisées.",
        "asymmetry": "Trousse à gauche, grenades de 40 mm à droite ; outils fermés durant la garde.",
        "original_changes": "Nom, marquage de l’équipe, usure et répartition de couleur propres au projet ; géométrie des équipements hérités à respecter.",
        "reference_state": "concept_anchor_only_exact_multiview_capture_required",
        "fidelity_scope": "Le personnage est original. La cible 1:1 concerne seulement les équipements existants et l’anatomie sourcée, jamais une prétendue apparition officielle."
      },
      "resource_profile": {
        "shield": "Aucun bouclier énergétique.",
        "individual_budget": "M319 à un coup ; réserve de 40 mm bornée, un projectile commandé actif au maximum ; rechargement physique.",
        "tag_policy": "Munitions, énergie, bouclier, état de recharge et objets déjà émis persistent lors du tag ; aucune restauration gratuite.",
        "human_scale_rule": "Pas de projection à mains nues d’un Hunter ou d’un véhicule. Les prises sur cibles lourdes deviennent déséquilibre/repoussement spécifique."
      },
      "weakness_and_counterplay": "Très vulnérable pendant le basculement du canon ; tir direct moins efficace que l’anticipation du rebond.",
      "moveset": {
        "status": "original_design_not_implemented_or_balanced",
        "normal_designs": [
          {
            "slot": "5LP",
            "name": "Coude de sapeur",
            "function": "Interruption proche, portée courte.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5MP",
            "name": "Crosse du M319",
            "function": "Contrôle intermédiaire, recul exposé.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5HP",
            "name": "Poussée à deux mains",
            "function": "Engagement lent et punissable en garde.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5LK",
            "name": "Coup de botte",
            "function": "Vérification basse à portée réduite.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5MK",
            "name": "Genou de dégagement",
            "function": "Maintien de distance, pas de suivi automatique.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5HK",
            "name": "Talon de recul",
            "function": "Repoussement lourd ; récupération visible.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2P",
            "name": "Crosse près du sol",
            "function": "Réponse accroupie ; ne touche pas une cible hors portée.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2K",
            "name": "Balayage court",
            "function": "Balayage bas, punissable si anticipé.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2H",
            "name": "Remontée de crosse",
            "function": "Anti-approche depuis accroupi, jamais invincible par défaut.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jP",
            "name": "Coude compact aérien",
            "function": "Contact aérien rapproché.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jK",
            "name": "Botte de séparation",
            "function": "Contrôle diagonal ; pas de changement de trajectoire gratuit.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jH",
            "name": "Crosse lourde en chute",
            "function": "Descente engagée ; récupération à l’atterrissage.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          }
        ],
        "specials": [
          {
            "name": "Cloche de chantier",
            "action": "Grenade M319 à trajectoire courbe et un rebond lisible.",
            "resource_cost": "Une munition 40 mm.",
            "telegraph": "Canon incliné et départ lumineux bref.",
            "counterplay": "Fermer la distance avant le rebond ou sortir de l’arc.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Détonation contrôlée",
            "action": "Relâcher la commande du projectile déjà émis ; ne crée aucune seconde grenade.",
            "resource_cost": "Projectile possédé encore actif.",
            "telegraph": "Voyant et signal sonore propres au projectile.",
            "counterplay": "Sortir du rayon avant le relâchement ; aucun verrouillage de cible.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Tir de secours",
            "action": "Coup de M6G après rangement du M319.",
            "resource_cost": "Une cartouche, transition d’arme.",
            "telegraph": "Main au holster.",
            "counterplay": "Punir la transition ou garder.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Canon basculé",
            "action": "Recharge du M319 avec douille expulsée et chambre ouverte.",
            "resource_cost": "Réserve 40 mm ; temps vulnérable.",
            "telegraph": "Culasse cassée visible.",
            "counterplay": "Pression rapprochée pendant la recharge.",
            "status": "original_design_not_implemented"
          }
        ],
        "throws": [
          {
            "name": "Dégagement avant",
            "target_rule": "Humanoïde compatible : levier/repoussement adapté au gabarit ; lourd : simple déséquilibre, jamais une projection impossible."
          },
          {
            "name": "Reprise arrière",
            "target_rule": "Changement de côté sur humanoïde compatible ; absent contre véhicule, stationnaire et paire de Hunters."
          }
        ],
        "super": {
          "name": "Coupe-circuit",
          "action": "Un tir confirmé permet de placer une seule charge devant la cible, puis de reculer avant sa détonation ; aucun effet EMP universel sur les personnes.",
          "trigger": "Ouverture confirmée sur cible compatible ; version courte en garde/raté.",
          "budget": "Ressource de super du mode choisi et munitions réellement nécessaires ; aucun projectile inventé après épuisement.",
          "limits": "Chorégraphie et valeurs non implémentées ; ne rend pas les attaques ou l’équipement canoniques."
        },
        "assist": {
          "action": "Grenade commandée dans une zone désignée ; attribution à Ivo conservée après retrait.",
          "counterplay": "La zone et le projectile restent visibles jusqu’à résolution."
        },
        "taunt": {
          "description": "Referme sa mallette d’un coup de talon, sans gagner de ressource.",
          "rule": "Vulnérable, sans gain de ressource ; interrompue par un impact."
        },
        "finisher": {
          "description": "Ivo écarte l’arme ennemie avec le M319, place une charge commandée derrière la cible et se retire avant son explosion. Cette variante exige une charge restante ; sinon, désarmement et immobilisation adaptés au gabarit.",
          "target_adaptation": "Humanoïdes, grandes créatures et machines demandent des clips distincts. Aucune conclusion n’altère le résultat ou ne ressuscite un partenaire.",
          "trigger": "Victoire définitive déjà acquise, cible et ressources compatibles ; résultat inchangé même si la scène est abrégée."
        }
      },
      "narrative": {
        "intro": "Empêcher la destruction de l’atelier qui contient encore les pièces nécessaires au relais.",
        "rival_id": "or13_f_shaen",
        "ending": "il remet l’atelier en sécurité et emporte les schémas de maintenance avec les ouvriers évacués.",
        "rival_context": "Duel d’entraînement ou désaccord résolu avant mission ; rivalité originale, aucun meurtre d’un allié exigé pour la campagne."
      },
      "unlock": {
        "type": "permanent_story_reward",
        "stage_id": "or13_s_02",
        "condition": "Terminer le chapitre indiqué ; attribution idempotente et disponible en rejouant le checkpoint."
      },
      "source_ids": [
        "OR-S01",
        "OR-S09"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_f_ivo_full_right",
        "or13_f_ivo_full_left",
        "or13_f_ivo_portrait_threequarter",
        "or13_f_ivo_primary_weapon",
        "or13_f_ivo_distinct_equipment"
      ]
    },
    {
      "id": "or13_f_ral",
      "name": "Ral ’Nerevam",
      "content_type": "original_fighter",
      "lore_status": "original_compatible_proposal",
      "period": "Mars 2559 — scénario original",
      "species": "Sangheili",
      "affiliation": "Escorte locale liée aux Épées de Sanghelios, affectation originale",
      "combat_role": "Duel à l’épée et gestion de la portée",
      "biography": "Ral escorte un petit convoi d’échange dont les membres ont été pris dans le blocus. Il accepte une coopération pratique avec la garnison humaine sans prétendre parler au nom de tout son peuple. Il cherche d’abord ses disparus ; le conflit devient personnel lorsqu’il découvre que les péages servent à retenir les équipages.",
      "story_motivation": "Récupérer son équipage captif et tenir sa parole donnée aux défenseurs humains.",
      "visual_design": {
        "canonical_anchor": "Harnais de combat sangheili — base Halo 3 ; anatomie et géométrie d’armure verrouillées sur cette incarnation.",
        "weapons": [
          "Épée à énergie — modèle Halo 3",
          "Pistolet à plasma — modèle Halo 3"
        ],
        "palette": "Cobalt désaturé, marques de transport blanc cassé ; aucune dorure de grade inventé.",
        "asymmetry": "Émetteur d’épée à droite, pistolet au flanc gauche ; quatre mandibules et jambes digitigrades.",
        "original_changes": "Nom, marquage de l’équipe, usure et répartition de couleur propres au projet ; géométrie des équipements hérités à respecter.",
        "reference_state": "concept_anchor_only_exact_multiview_capture_required",
        "fidelity_scope": "Le personnage est original. La cible 1:1 concerne seulement les équipements existants et l’anatomie sourcée, jamais une prétendue apparition officielle."
      },
      "resource_profile": {
        "shield": "Bouclier de harnais sangheili ; rupture visuelle propre, sans bouclier de poignet.",
        "individual_budget": "Batterie de pistolet et énergie d’épée séparées ; recharge de bouclier suspendue par les dégâts.",
        "tag_policy": "Munitions, énergie, bouclier, état de recharge et objets déjà émis persistent lors du tag ; aucune restauration gratuite.",
        "human_scale_rule": "Pas de projection à mains nues d’un Hunter ou d’un véhicule. Les prises sur cibles lourdes deviennent déséquilibre/repoussement spécifique."
      },
      "weakness_and_counterplay": "Fort à portée d’épée, mais engagements lisibles ; les projectiles de couverture consomment une batterie finie.",
      "moveset": {
        "status": "original_design_not_implemented_or_balanced",
        "normal_designs": [
          {
            "slot": "5LP",
            "name": "Pommeau court",
            "function": "Interruption proche, portée courte.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5MP",
            "name": "Revers de lame",
            "function": "Contrôle intermédiaire, recul exposé.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5HP",
            "name": "Taille engagée",
            "function": "Engagement lent et punissable en garde.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5LK",
            "name": "Griffe de jambe basse",
            "function": "Vérification basse à portée réduite.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5MK",
            "name": "Genou sangheili",
            "function": "Maintien de distance, pas de suivi automatique.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5HK",
            "name": "Poussée digitigrade",
            "function": "Repoussement lourd ; récupération visible.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2P",
            "name": "Pommeau bas",
            "function": "Réponse accroupie ; ne touche pas une cible hors portée.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2K",
            "name": "Fauchage de pied",
            "function": "Balayage bas, punissable si anticipé.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2H",
            "name": "Remontée de garde",
            "function": "Anti-approche depuis accroupi, jamais invincible par défaut.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jP",
            "name": "Revers aérien",
            "function": "Contact aérien rapproché.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jK",
            "name": "Botte digitigrade",
            "function": "Contrôle diagonal ; pas de changement de trajectoire gratuit.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jH",
            "name": "Lame descendante",
            "function": "Descente engagée ; récupération à l’atterrissage.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          }
        ],
        "specials": [
          {
            "name": "Fente mesurée",
            "action": "Avancée courte à l’épée, sans téléportation ni poursuite hors écran.",
            "resource_cost": "Énergie de lame sur contact selon réglage futur.",
            "telegraph": "Lame tirée derrière l’épaule.",
            "counterplay": "Recul puis punition ; garde à la bonne distance.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Parade de convoi",
            "action": "Fenêtre de parade de mêlée frontale, suivie d’une réponse si contact.",
            "resource_cost": "Temps engagé ; ne couvre pas tirs lourds ni prises.",
            "telegraph": "Garde haute clairement maintenue.",
            "counterplay": "Prise, attaque retardée ou angle bas.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Trait de plasma",
            "action": "Tir simple au pistolet, pas de surchauffe instantanée.",
            "resource_cost": "Batterie et chaleur.",
            "telegraph": "Sortie de l’arme de poing.",
            "counterplay": "Passer la ligne de tir et fermer la distance.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Rupture d’élan",
            "action": "Arrêt d’une préparation de fente avant émission.",
            "resource_cost": "Récupération non nulle ; aucun remboursement après contact.",
            "telegraph": "Épée abaissée et appui arrière.",
            "counterplay": "Lire la feinte et prendre l’espace.",
            "status": "original_design_not_implemented"
          }
        ],
        "throws": [
          {
            "name": "Dégagement avant",
            "target_rule": "Humanoïde compatible : levier/repoussement adapté au gabarit ; lourd : simple déséquilibre, jamais une projection impossible."
          },
          {
            "name": "Reprise arrière",
            "target_rule": "Changement de côté sur humanoïde compatible ; absent contre véhicule, stationnaire et paire de Hunters."
          }
        ],
        "super": {
          "name": "Serment du passage",
          "action": "Une touche d’épée confirmée ouvre deux frappes orientées, puis une rupture de distance ; aucune lame à distance inventée.",
          "trigger": "Ouverture confirmée sur cible compatible ; version courte en garde/raté.",
          "budget": "Ressource de super du mode choisi et munitions réellement nécessaires ; aucun projectile inventé après épuisement.",
          "limits": "Chorégraphie et valeurs non implémentées ; ne rend pas les attaques ou l’équipement canoniques."
        },
        "assist": {
          "action": "Une seule interception à l’épée à courte portée.",
          "counterplay": "Appel inefficace contre une cible qui reste hors portée."
        },
        "taunt": {
          "description": "Incline brièvement la tête puis ouvre les mandibules ; mouvement vulnérable.",
          "rule": "Vulnérable, sans gain de ressource ; interrompue par un impact."
        },
        "finisher": {
          "description": "Ral écarte l’arme adverse avec le pommeau, réalise une coupe brève à l’épée et s’arrête immédiatement après la neutralisation. Si la lame est épuisée, la conclusion utilise le pommeau et une prise compatible.",
          "target_adaptation": "Humanoïdes, grandes créatures et machines demandent des clips distincts. Aucune conclusion n’altère le résultat ou ne ressuscite un partenaire.",
          "trigger": "Victoire définitive déjà acquise, cible et ressources compatibles ; résultat inchangé même si la scène est abrégée."
        }
      },
      "narrative": {
        "intro": "Récupérer son équipage captif et tenir sa parole donnée aux défenseurs humains.",
        "rival_id": "or13_f_tessa",
        "ending": "il libère les membres de son convoi et laisse le passage aux réfugiés humains avant de reprendre la mer.",
        "rival_context": "Duel d’entraînement ou désaccord résolu avant mission ; rivalité originale, aucun meurtre d’un allié exigé pour la campagne."
      },
      "unlock": {
        "type": "permanent_story_reward",
        "stage_id": "or13_s_04",
        "condition": "Terminer le chapitre indiqué ; attribution idempotente et disponible en rejouant le checkpoint."
      },
      "source_ids": [
        "OR-S02",
        "OR-S04"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_f_ral_full_right",
        "or13_f_ral_full_left",
        "or13_f_ral_portrait_threequarter",
        "or13_f_ral_primary_weapon",
        "or13_f_ral_distinct_equipment"
      ]
    },
    {
      "id": "or13_f_kesh",
      "name": "Kesh Raal",
      "content_type": "original_fighter",
      "lore_status": "original_compatible_proposal",
      "period": "Mars 2559 — scénario original",
      "species": "Kig-Yar",
      "affiliation": "Récupérateur indépendant sous contrat",
      "combat_role": "Défense directionnelle, punition au plasma",
      "biography": "Kesh négocie l’accès à une cale de pièces qu’il a réunies après plusieurs attaques. Il pourrait vendre les défenseurs, mais la disparition de son associé dans la prison du port change le prix du contrat. Il conserve son intérêt personnel et ne devient pas un allié inconditionnel par une seule réplique.",
      "story_motivation": "Obtenir une place d’évacuation pour son associé captif et récupérer ses registres de cargaison.",
      "visual_design": {
        "canonical_anchor": "Kig-Yar à bouclier, anatomie et équipement de Halo 3 ; aucun crâne de Skirmisher ni aile ajoutée.",
        "weapons": [
          "Pistolet à plasma — Halo 3",
          "Gantelet de bouclier — Halo 3"
        ],
        "palette": "Peau grise mate, harnais brun, énergie bleu clair ; petit ruban de cargaison cuivre original.",
        "asymmetry": "Bouclier au bras gauche, arme à droite ; l’ouverture de tir doit rester au bon côté dans les deux orientations.",
        "original_changes": "Nom, marquage de l’équipe, usure et répartition de couleur propres au projet ; géométrie des équipements hérités à respecter.",
        "reference_state": "concept_anchor_only_exact_multiview_capture_required",
        "fidelity_scope": "Le personnage est original. La cible 1:1 concerne seulement les équipements existants et l’anatomie sourcée, jamais une prétendue apparition officielle."
      },
      "resource_profile": {
        "shield": "Bouclier de poignet directionnel, distinct de la santé ; flanc et dos exposés.",
        "individual_budget": "Batterie et chaleur du pistolet ; intégrité du bouclier propre à l’équipement ; aucun champ sphérique.",
        "tag_policy": "Munitions, énergie, bouclier, état de recharge et objets déjà émis persistent lors du tag ; aucune restauration gratuite.",
        "human_scale_rule": "Pas de projection à mains nues d’un Hunter ou d’un véhicule. Les prises sur cibles lourdes deviennent déséquilibre/repoussement spécifique."
      },
      "weakness_and_counterplay": "Contourner le bouclier ou provoquer une surchauffe ; faible corps à corps contre une grande cible.",
      "moveset": {
        "status": "original_design_not_implemented_or_balanced",
        "normal_designs": [
          {
            "slot": "5LP",
            "name": "Bord de gantelet",
            "function": "Interruption proche, portée courte.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5MP",
            "name": "Poussée de bouclier",
            "function": "Contrôle intermédiaire, recul exposé.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5HP",
            "name": "Coup de bec feint",
            "function": "Engagement lent et punissable en garde.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5LK",
            "name": "Griffe basse",
            "function": "Vérification basse à portée réduite.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5MK",
            "name": "Coup de talon",
            "function": "Maintien de distance, pas de suivi automatique.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5HK",
            "name": "Repoussement de gantelet",
            "function": "Repoussement lourd ; récupération visible.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2P",
            "name": "Gantelet bas",
            "function": "Réponse accroupie ; ne touche pas une cible hors portée.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2K",
            "name": "Griffe de cheville",
            "function": "Balayage bas, punissable si anticipé.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2H",
            "name": "Bec de relevé",
            "function": "Anti-approche depuis accroupi, jamais invincible par défaut.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jP",
            "name": "Gantelet en saut",
            "function": "Contact aérien rapproché.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jK",
            "name": "Griffe diagonale",
            "function": "Contrôle diagonal ; pas de changement de trajectoire gratuit.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jH",
            "name": "Poussée plongeante",
            "function": "Descente engagée ; récupération à l’atterrissage.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          }
        ],
        "specials": [
          {
            "name": "Fenêtre de tir",
            "action": "Un tir par l’ouverture du bouclier ; protection momentanément réduite.",
            "resource_cost": "Batterie plasma.",
            "telegraph": "Bras droit qui s’écarte de la garde.",
            "counterplay": "Prendre l’ouverture ou changer de côté.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Surcharge tenue",
            "action": "Charge plasma visible suivie d’un tir ; comportement Halo 3 à vérifier séparément du profil Infinite.",
            "resource_cost": "Batterie, chaleur et temps de charge.",
            "telegraph": "Globe vert lumineux au canon.",
            "counterplay": "Interrompre la charge ou laisser passer le projectile.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Pivot de garde",
            "action": "Tourner la défense sur place ; courte fenêtre sans protection.",
            "resource_cost": "Temps de pivot, pas d’immunité.",
            "telegraph": "Gantelet ramené au torse.",
            "counterplay": "Attaquer pendant le pivot ou utiliser une prise compatible.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Recul de soute",
            "action": "Bond arrière bref, bouclier replié.",
            "resource_cost": "Atterrissage punissable.",
            "telegraph": "Accroupissement préparatoire.",
            "counterplay": "Poursuivre l’arrivée ; ne pas frapper le départ trop tard.",
            "status": "original_design_not_implemented"
          }
        ],
        "throws": [
          {
            "name": "Dégagement avant",
            "target_rule": "Humanoïde compatible : levier/repoussement adapté au gabarit ; lourd : simple déséquilibre, jamais une projection impossible."
          },
          {
            "name": "Reprise arrière",
            "target_rule": "Changement de côté sur humanoïde compatible ; absent contre véhicule, stationnaire et paire de Hunters."
          }
        ],
        "super": {
          "name": "Contrat respecté",
          "action": "Un coup de gantelet confirmé ouvre une surcharge à courte portée puis un retrait ; aucun bouclier ne réfléchit automatiquement tous les tirs.",
          "trigger": "Ouverture confirmée sur cible compatible ; version courte en garde/raté.",
          "budget": "Ressource de super du mode choisi et munitions réellement nécessaires ; aucun projectile inventé après épuisement.",
          "limits": "Chorégraphie et valeurs non implémentées ; ne rend pas les attaques ou l’équipement canoniques."
        },
        "assist": {
          "action": "Interposition frontale brève couvrant une seule direction.",
          "counterplay": "Contourner, saisir ou attendre le retrait ; le gantelet peut être brisé."
        },
        "taunt": {
          "description": "Vérifie un jeton de cargaison d’une main, laissant le flanc exposé.",
          "rule": "Vulnérable, sans gain de ressource ; interrompue par un impact."
        },
        "finisher": {
          "description": "Kesh bloque l’arme dans l’ouverture de son gantelet, pivote vers le flanc et place un tir de plasma bref. Le gantelet brisé ou la batterie vide sélectionnent une fuite après désarmement, sans bouclier réparé artificiellement.",
          "target_adaptation": "Humanoïdes, grandes créatures et machines demandent des clips distincts. Aucune conclusion n’altère le résultat ou ne ressuscite un partenaire.",
          "trigger": "Victoire définitive déjà acquise, cible et ressources compatibles ; résultat inchangé même si la scène est abrégée."
        }
      },
      "narrative": {
        "intro": "Obtenir une place d’évacuation pour son associé captif et récupérer ses registres de cargaison.",
        "rival_id": "or13_f_elias",
        "ending": "il récupère son associé, exige le paiement convenu et accepte de laisser embarquer un passager supplémentaire.",
        "rival_context": "Duel d’entraînement ou désaccord résolu avant mission ; rivalité originale, aucun meurtre d’un allié exigé pour la campagne."
      },
      "unlock": {
        "type": "permanent_story_reward",
        "stage_id": "or13_s_05",
        "condition": "Terminer le chapitre indiqué ; attribution idempotente et disponible en rejouant le checkpoint."
      },
      "source_ids": [
        "OR-S04",
        "OR-S06"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_f_kesh_full_right",
        "or13_f_kesh_full_left",
        "or13_f_kesh_portrait_threequarter",
        "or13_f_kesh_primary_weapon",
        "or13_f_kesh_distinct_equipment"
      ]
    },
    {
      "id": "or13_f_viblik",
      "name": "Viblik",
      "content_type": "original_fighter",
      "lore_status": "original_compatible_proposal",
      "period": "Mars 2559 — scénario original",
      "species": "Unggoy",
      "affiliation": "Ancien manutentionnaire captif, coalition du port",
      "combat_role": "Petite silhouette, Needler et fuite mesurée",
      "biography": "Viblik connaît l’emplacement des réserves de méthane et des chaînes de chargement parce qu’il y a travaillé sous contrainte. Il aide la coalition à contourner les équipes de péage. Sa peur est concrète, mais sa capacité à compter les stocks et à repérer les sorties lui donne un rôle décisif.",
      "story_motivation": "Faire embarquer les autres manutentionnaires plutôt que partir seul avec une bouteille de méthane.",
      "visual_design": {
        "canonical_anchor": "Unggoy de Halo 3 avec appareil respiratoire complet ; réservoir et masque conservent leurs volumes reconnaissables.",
        "weapons": [
          "Needler — modèle Halo 3",
          "Appareil respiratoire de Halo 3"
        ],
        "palette": "Harnais ocre terne, réservoir brun, petites marques de craie blanches originales.",
        "asymmetry": "Tuyau de respiration et attache dorsale à respecter ; mains courtes et large torse, pas de proportions humaines.",
        "original_changes": "Nom, marquage de l’équipe, usure et répartition de couleur propres au projet ; géométrie des équipements hérités à respecter.",
        "reference_state": "concept_anchor_only_exact_multiview_capture_required",
        "fidelity_scope": "Le personnage est original. La cible 1:1 concerne seulement les équipements existants et l’anatomie sourcée, jamais une prétendue apparition officielle."
      },
      "resource_profile": {
        "shield": "Aucun bouclier personnel ajouté.",
        "individual_budget": "Chargeur Needler et aiguilles finies ; accumulation liée à la cible, aux corps vivants compatibles et à la durée spécifiée.",
        "tag_policy": "Munitions, énergie, bouclier, état de recharge et objets déjà émis persistent lors du tag ; aucune restauration gratuite.",
        "human_scale_rule": "Pas de projection à mains nues d’un Hunter ou d’un véhicule. Les prises sur cibles lourdes deviennent déséquilibre/repoussement spécifique."
      },
      "weakness_and_counterplay": "Portée courte, recul vulnérable, aiguilles interceptables selon le profil ; pas de supercombine universel sur véhicules.",
      "moveset": {
        "status": "original_design_not_implemented_or_balanced",
        "normal_designs": [
          {
            "slot": "5LP",
            "name": "Heurt d’avant-bras",
            "function": "Interruption proche, portée courte.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5MP",
            "name": "Crosse de Needler",
            "function": "Contrôle intermédiaire, recul exposé.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5HP",
            "name": "Poussée de torse",
            "function": "Engagement lent et punissable en garde.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5LK",
            "name": "Pied court",
            "function": "Vérification basse à portée réduite.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5MK",
            "name": "Botte lourde",
            "function": "Maintien de distance, pas de suivi automatique.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5HK",
            "name": "Ruée de ventre",
            "function": "Repoussement lourd ; récupération visible.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2P",
            "name": "Crosse ras du sol",
            "function": "Réponse accroupie ; ne touche pas une cible hors portée.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2K",
            "name": "Coup de pied accroupi",
            "function": "Balayage bas, punissable si anticipé.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2H",
            "name": "Relevé de torse",
            "function": "Anti-approche depuis accroupi, jamais invincible par défaut.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jP",
            "name": "Heurt en petit saut",
            "function": "Contact aérien rapproché.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jK",
            "name": "Pied en diagonale",
            "function": "Contrôle diagonal ; pas de changement de trajectoire gratuit.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jH",
            "name": "Retombée de corps",
            "function": "Descente engagée ; récupération à l’atterrissage.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          }
        ],
        "specials": [
          {
            "name": "Grappe courte",
            "action": "Petite salve d’aiguilles à suivi limité.",
            "resource_cost": "Aiguilles du chargeur.",
            "telegraph": "Pointes du Needler et départ rose lisible.",
            "counterplay": "Distance, couverture et mouvement transversal adapté au plan 2D.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Dernière caisse",
            "action": "Tir plus lent et précis, sans créer de réserve.",
            "resource_cost": "Une aiguille.",
            "telegraph": "Arrêt complet, visée brève.",
            "counterplay": "Approcher pendant la préparation.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Détour de quai",
            "action": "Petite course basse sur courte distance ; ne traverse pas l’adversaire.",
            "resource_cost": "Temps d’engagement.",
            "telegraph": "Masque abaissé et jambes en mouvement.",
            "counterplay": "Bloquer le trajet, attaquer bas ou saisir.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Remplissage prudent",
            "action": "Recharge du Needler ; les aiguilles déjà en cible restent attribuées à Viblik.",
            "resource_cost": "Réserve d’aiguilles.",
            "telegraph": "Arme inclinée, pointes visibles.",
            "counterplay": "Punir la recharge sans supprimer artificiellement les projectiles actifs.",
            "status": "original_design_not_implemented"
          }
        ],
        "throws": [
          {
            "name": "Dégagement avant",
            "target_rule": "Humanoïde compatible : levier/repoussement adapté au gabarit ; lourd : simple déséquilibre, jamais une projection impossible."
          },
          {
            "name": "Reprise arrière",
            "target_rule": "Changement de côté sur humanoïde compatible ; absent contre véhicule, stationnaire et paire de Hunters."
          }
        ],
        "super": {
          "name": "Le compte est bon",
          "action": "Une salve confirmée complète seulement les accumulations réellement présentes ; si le seuil n’est pas atteint, pas d’explosion gratuite.",
          "trigger": "Ouverture confirmée sur cible compatible ; version courte en garde/raté.",
          "budget": "Ressource de super du mode choisi et munitions réellement nécessaires ; aucun projectile inventé après épuisement.",
          "limits": "Chorégraphie et valeurs non implémentées ; ne rend pas les attaques ou l’équipement canoniques."
        },
        "assist": {
          "action": "Salve courte de Needler, puis fuite vers l’entrée du soutien.",
          "counterplay": "Interrompre le soutien ou éviter les aiguilles ; le tag ne les efface pas."
        },
        "taunt": {
          "description": "Compte sur ses doigts puis se rend compte qu’il est encore au milieu du combat.",
          "rule": "Vulnérable, sans gain de ressource ; interrompue par un impact."
        },
        "finisher": {
          "description": "Viblik vise le centre de la cible immobile avec les aiguilles qui restent, puis se couvre avant la résolution réelle. Sans munition suffisante, il désarme la cible avec la crosse et réclame immédiatement le passage.",
          "target_adaptation": "Humanoïdes, grandes créatures et machines demandent des clips distincts. Aucune conclusion n’altère le résultat ou ne ressuscite un partenaire.",
          "trigger": "Victoire définitive déjà acquise, cible et ressources compatibles ; résultat inchangé même si la scène est abrégée."
        }
      },
      "narrative": {
        "intro": "Faire embarquer les autres manutentionnaires plutôt que partir seul avec une bouteille de méthane.",
        "rival_id": "or13_f_mara",
        "ending": "il compte les respirateurs à bord et ne ferme la porte qu’après avoir retrouvé tous les noms de sa liste.",
        "rival_context": "Duel d’entraînement ou désaccord résolu avant mission ; rivalité originale, aucun meurtre d’un allié exigé pour la campagne."
      },
      "unlock": {
        "type": "permanent_story_reward",
        "stage_id": "or13_s_07",
        "condition": "Terminer le chapitre indiqué ; attribution idempotente et disponible en rejouant le checkpoint."
      },
      "source_ids": [
        "OR-S04",
        "OR-S06"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_f_viblik_full_right",
        "or13_f_viblik_full_left",
        "or13_f_viblik_portrait_threequarter",
        "or13_f_viblik_primary_weapon",
        "or13_f_viblik_distinct_equipment"
      ]
    },
    {
      "id": "or13_f_drovak",
      "name": "Drovak",
      "content_type": "original_fighter",
      "lore_status": "original_compatible_proposal",
      "period": "Mars 2559 — scénario original",
      "species": "Jiralhanae",
      "affiliation": "Déserteur de la troupe de péage paria",
      "combat_role": "Poids lourd, portée de marteau, engagements risqués",
      "biography": "Drovak a quitté son chef lorsque les rançons ont commencé à inclure les propres familles des manutentionnaires parias. Sa défection n’efface pas ses actes antérieurs. La coalition l’accepte pour ouvrir le passage de la carrière, sous la surveillance de ceux qui ont déjà affronté son unité.",
      "story_motivation": "Rompre le contrôle de Kordrath sur les équipes de chargement et repartir sans lui devoir une dette.",
      "visual_design": {
        "canonical_anchor": "Jiralhanae paria inspiré des plaques utilitaires Halo Wars 2 ; gabarit massif, torse large et tête basse.",
        "weapons": [
          "Marteau à gravité — géométrie de référence Halo 3",
          "Spiker — modèle Halo 3"
        ],
        "palette": "Acier sombre, plaques rouges désaturées, fourrure brun gris ; insigne de péage rayé, sans nouvelle caste officielle.",
        "asymmetry": "Plaque d’épaule gauche plus large ; marteau porté à deux mains, arme de secours au côté droit.",
        "original_changes": "Nom, marquage de l’équipe, usure et répartition de couleur propres au projet ; géométrie des équipements hérités à respecter.",
        "reference_state": "concept_anchor_only_exact_multiview_capture_required",
        "fidelity_scope": "Le personnage est original. La cible 1:1 concerne seulement les équipements existants et l’anatomie sourcée, jamais une prétendue apparition officielle."
      },
      "resource_profile": {
        "shield": "Aucun bouclier énergétique ajouté au concept ; blindage et résistance sont des paramètres séparés.",
        "individual_budget": "Énergie du marteau et munitions de Spiker ; les lourdes attaques ont un engagement et une récupération réels.",
        "tag_policy": "Munitions, énergie, bouclier, état de recharge et objets déjà émis persistent lors du tag ; aucune restauration gratuite.",
        "human_scale_rule": "Pas de projection à mains nues d’un Hunter ou d’un véhicule. Les prises sur cibles lourdes deviennent déséquilibre/repoussement spécifique."
      },
      "weakness_and_counterplay": "Grande hurtbox, départs lents, difficulté à suivre une cible mobile ; aucune armure universelle pendant toutes les attaques.",
      "moveset": {
        "status": "original_design_not_implemented_or_balanced",
        "normal_designs": [
          {
            "slot": "5LP",
            "name": "Pommeau massif",
            "function": "Interruption proche, portée courte.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5MP",
            "name": "Heurt d’épaule",
            "function": "Contrôle intermédiaire, recul exposé.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5HP",
            "name": "Marteau horizontal",
            "function": "Engagement lent et punissable en garde.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5LK",
            "name": "Coup de pied bas",
            "function": "Vérification basse à portée réduite.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5MK",
            "name": "Genou lourd",
            "function": "Maintien de distance, pas de suivi automatique.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5HK",
            "name": "Poussée brutale",
            "function": "Repoussement lourd ; récupération visible.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2P",
            "name": "Pommeau au sol",
            "function": "Réponse accroupie ; ne touche pas une cible hors portée.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2K",
            "name": "Balayage de jambe",
            "function": "Balayage bas, punissable si anticipé.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2H",
            "name": "Remontée de manche",
            "function": "Anti-approche depuis accroupi, jamais invincible par défaut.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jP",
            "name": "Coude aérien",
            "function": "Contact aérien rapproché.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jK",
            "name": "Botte massive",
            "function": "Contrôle diagonal ; pas de changement de trajectoire gratuit.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jH",
            "name": "Marteau descendant",
            "function": "Descente engagée ; récupération à l’atterrissage.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          }
        ],
        "specials": [
          {
            "name": "Dette de fer",
            "action": "Frappe de marteau au sol, onde locale bornée.",
            "resource_cost": "Énergie du marteau sur émission.",
            "telegraph": "Marteau levé et posture verrouillée.",
            "counterplay": "Sortir du rayon ; punir l’impact manqué.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Percée courte",
            "action": "Charge au sol à distance limitée ; arrêt sur une cible ou un obstacle.",
            "resource_cost": "Engagement, pas de course infinie.",
            "telegraph": "Abaissement de tête et grondement.",
            "counterplay": "Saut anticipé ou blocage puis punition.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Pointes de couverture",
            "action": "Rafale de Spiker à courte portée.",
            "resource_cost": "Munitions physiques.",
            "telegraph": "Rangement partiel du marteau.",
            "counterplay": "Profiter de la transition ou rester au-delà de la salve.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Garde de manche",
            "action": "Bloquer une mêlée frontale puis repousser ; cède aux prises et tirs lourds.",
            "resource_cost": "Fenêtre de garde et récupération.",
            "telegraph": "Marteau tenu horizontalement.",
            "counterplay": "Feinter, saisir ou tirer hors de portée.",
            "status": "original_design_not_implemented"
          }
        ],
        "throws": [
          {
            "name": "Dégagement avant",
            "target_rule": "Humanoïde compatible : levier/repoussement adapté au gabarit ; lourd : simple déséquilibre, jamais une projection impossible."
          },
          {
            "name": "Reprise arrière",
            "target_rule": "Changement de côté sur humanoïde compatible ; absent contre véhicule, stationnaire et paire de Hunters."
          }
        ],
        "super": {
          "name": "Ardoise brisée",
          "action": "Un coup de manche confirmé immobilise brièvement une cible compatible, puis une frappe de marteau projette à portée définie ; adaptation distincte sur machines.",
          "trigger": "Ouverture confirmée sur cible compatible ; version courte en garde/raté.",
          "budget": "Ressource de super du mode choisi et munitions réellement nécessaires ; aucun projectile inventé après épuisement.",
          "limits": "Chorégraphie et valeurs non implémentées ; ne rend pas les attaques ou l’équipement canoniques."
        },
        "assist": {
          "action": "Poussée de zone devant l’actif, sans poursuite hors champ.",
          "counterplay": "Le grand soutien est exposé à l’arrivée et au retrait."
        },
        "taunt": {
          "description": "Arrache un jeton de péage de son baudrier et le laisse tomber.",
          "rule": "Vulnérable, sans gain de ressource ; interrompue par un impact."
        },
        "finisher": {
          "description": "Drovak arrête l’arme adverse avec le manche, la brise d’une frappe de marteau puis termine par un impact au sol près de la cible neutralisée. Aucune projection de Hunter ou de véhicule ; ceux-ci ont un composant final séparé.",
          "target_adaptation": "Humanoïdes, grandes créatures et machines demandent des clips distincts. Aucune conclusion n’altère le résultat ou ne ressuscite un partenaire.",
          "trigger": "Victoire définitive déjà acquise, cible et ressources compatibles ; résultat inchangé même si la scène est abrégée."
        }
      },
      "narrative": {
        "intro": "Rompre le contrôle de Kordrath sur les équipes de chargement et repartir sans lui devoir une dette.",
        "rival_id": "or13_f_dalia",
        "ending": "il détruit le registre des rançons, rend les prisonniers à leurs groupes et quitte le port sans réclamer leur loyauté.",
        "rival_context": "Duel d’entraînement ou désaccord résolu avant mission ; rivalité originale, aucun meurtre d’un allié exigé pour la campagne."
      },
      "unlock": {
        "type": "permanent_story_reward",
        "stage_id": "or13_s_10",
        "condition": "Terminer le chapitre indiqué ; attribution idempotente et disponible en rejouant le checkpoint."
      },
      "source_ids": [
        "OR-S01",
        "OR-S07"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_f_drovak_full_right",
        "or13_f_drovak_full_left",
        "or13_f_drovak_portrait_threequarter",
        "or13_f_drovak_primary_weapon",
        "or13_f_drovak_distinct_equipment"
      ]
    },
    {
      "id": "or13_f_shaen",
      "name": "Shaen ’Vared",
      "content_type": "original_fighter",
      "lore_status": "original_compatible_proposal",
      "period": "Mars 2559 — scénario original",
      "species": "Sangheili",
      "affiliation": "Ranger mercenaire indépendant",
      "combat_role": "Angles aériens et gestion du propulseur",
      "biography": "Shaen a été engagé pour protéger un transport médical puis retenu par les péages de Kordrath. Son équipement est entretenu avec soin, contrairement à ses contrats. Il accepte de couvrir la voie aérienne à condition que l’équipe récupère d’abord les blessés restés dans le marais salin.",
      "story_motivation": "Extraire les passagers du transport qu’il n’a pas réussi à escorter jusqu’au port.",
      "visual_design": {
        "canonical_anchor": "Harnais Ranger fermé de Halo: Reach ; casque, verrière et propulseur dorsal de cette incarnation uniquement.",
        "weapons": [
          "Fusil à aiguilles — Halo: Reach",
          "Propulseur covenant Ranger — Halo: Reach"
        ],
        "palette": "Bleu gris froid, petites marques de contrat ivoire ; verrière teintée conservée.",
        "asymmetry": "Connectiques du propulseur et tenue du fusil vérifiées séparément sur les deux profils.",
        "original_changes": "Nom, marquage de l’équipe, usure et répartition de couleur propres au projet ; géométrie des équipements hérités à respecter.",
        "reference_state": "concept_anchor_only_exact_multiview_capture_required",
        "fidelity_scope": "Le personnage est original. La cible 1:1 concerne seulement les équipements existants et l’anatomie sourcée, jamais une prétendue apparition officielle."
      },
      "resource_profile": {
        "shield": "Bouclier du harnais Ranger, distinct de la réserve du propulseur.",
        "individual_budget": "Munitions du fusil et jauge thermique du propulseur ; aucun vol perpétuel ni recharge en cinématique.",
        "tag_policy": "Munitions, énergie, bouclier, état de recharge et objets déjà émis persistent lors du tag ; aucune restauration gratuite.",
        "human_scale_rule": "Pas de projection à mains nues d’un Hunter ou d’un véhicule. Les prises sur cibles lourdes deviennent déséquilibre/repoussement spécifique."
      },
      "weakness_and_counterplay": "Vulnérable à l’atterrissage et aux plafonds bas ; tirs aérien et vol consomment des ressources différentes.",
      "moveset": {
        "status": "original_design_not_implemented_or_balanced",
        "normal_designs": [
          {
            "slot": "5LP",
            "name": "Coude de Ranger",
            "function": "Interruption proche, portée courte.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5MP",
            "name": "Crosse en revers",
            "function": "Contrôle intermédiaire, recul exposé.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5HP",
            "name": "Crosse longue",
            "function": "Engagement lent et punissable en garde.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5LK",
            "name": "Talon bas",
            "function": "Vérification basse à portée réduite.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5MK",
            "name": "Genou scellé",
            "function": "Maintien de distance, pas de suivi automatique.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5HK",
            "name": "Botte d’écartement",
            "function": "Repoussement lourd ; récupération visible.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2P",
            "name": "Crosse accroupie",
            "function": "Réponse accroupie ; ne touche pas une cible hors portée.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2K",
            "name": "Griffe de semelle",
            "function": "Balayage bas, punissable si anticipé.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2H",
            "name": "Relevé de fusil",
            "function": "Anti-approche depuis accroupi, jamais invincible par défaut.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jP",
            "name": "Crosse en suspension",
            "function": "Contact aérien rapproché.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jK",
            "name": "Botte en diagonale",
            "function": "Contrôle diagonal ; pas de changement de trajectoire gratuit.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jH",
            "name": "Frappe d’atterrissage",
            "function": "Descente engagée ; récupération à l’atterrissage.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          }
        ],
        "specials": [
          {
            "name": "Saut de service",
            "action": "Impulsion verticale courte, plafond et chaleur respectés.",
            "resource_cost": "Réserve/thermique du propulseur.",
            "telegraph": "Allumage visible des buses.",
            "counterplay": "Contrer la montée ou attendre le point d’atterrissage.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Angle de traverse",
            "action": "Tir diagonal après stabilisation aérienne.",
            "resource_cost": "Une munition, maintien de vol.",
            "telegraph": "Arrêt de la dérive avant le tir.",
            "counterplay": "Passer sous l’angle mort ou couper le vol.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Aiguille de garde",
            "action": "Tir au sol à cadence contrôlée.",
            "resource_cost": "Munition du fusil.",
            "telegraph": "Épaulement net.",
            "counterplay": "Approcher pendant la récupération ou garder.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Descente coupée",
            "action": "Désactiver le propulseur pour tomber plus tôt ; pas d’attaque automatique.",
            "resource_cost": "Atterrissage toujours vulnérable.",
            "telegraph": "Extinction des buses.",
            "counterplay": "Lire la chute ; ne pas viser seulement la hauteur précédente.",
            "status": "original_design_not_implemented"
          }
        ],
        "throws": [
          {
            "name": "Dégagement avant",
            "target_rule": "Humanoïde compatible : levier/repoussement adapté au gabarit ; lourd : simple déséquilibre, jamais une projection impossible."
          },
          {
            "name": "Reprise arrière",
            "target_rule": "Changement de côté sur humanoïde compatible ; absent contre véhicule, stationnaire et paire de Hunters."
          }
        ],
        "super": {
          "name": "Plafond ouvert",
          "action": "Une interception confirmée permet un bref changement d’angle et une rafale diagonale ; la scène se replie au sol si la réserve de vol manque.",
          "trigger": "Ouverture confirmée sur cible compatible ; version courte en garde/raté.",
          "budget": "Ressource de super du mode choisi et munitions réellement nécessaires ; aucun projectile inventé après épuisement.",
          "limits": "Chorégraphie et valeurs non implémentées ; ne rend pas les attaques ou l’équipement canoniques."
        },
        "assist": {
          "action": "Un passage diagonal au-dessus de l’actif, limité au plafond de l’arène.",
          "counterplay": "Préparer une interception verticale ou garder la direction du tir."
        },
        "taunt": {
          "description": "Vérifie une buse et secoue la tête devant la poussière de minerai.",
          "rule": "Vulnérable, sans gain de ressource ; interrompue par un impact."
        },
        "finisher": {
          "description": "Shaen contourne brièvement la cible par une impulsion, place un tir à angle court puis atterrit. Sans réserve de vol, la version au sol emploie la crosse ; sans munition, aucun tir ne surgit pendant la scène.",
          "target_adaptation": "Humanoïdes, grandes créatures et machines demandent des clips distincts. Aucune conclusion n’altère le résultat ou ne ressuscite un partenaire.",
          "trigger": "Victoire définitive déjà acquise, cible et ressources compatibles ; résultat inchangé même si la scène est abrégée."
        }
      },
      "narrative": {
        "intro": "Extraire les passagers du transport qu’il n’a pas réussi à escorter jusqu’au port.",
        "rival_id": "or13_f_ivo",
        "ending": "il rejoint le dernier convoi aérien et accepte de rester en couverture jusqu’à son départ.",
        "rival_context": "Duel d’entraînement ou désaccord résolu avant mission ; rivalité originale, aucun meurtre d’un allié exigé pour la campagne."
      },
      "unlock": {
        "type": "permanent_story_reward",
        "stage_id": "or13_s_13",
        "condition": "Terminer le chapitre indiqué ; attribution idempotente et disponible en rejouant le checkpoint."
      },
      "source_ids": [
        "OR-S04",
        "OR-S05"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_f_shaen_full_right",
        "or13_f_shaen_full_left",
        "or13_f_shaen_portrait_threequarter",
        "or13_f_shaen_primary_weapon",
        "or13_f_shaen_distinct_equipment"
      ]
    },
    {
      "id": "or13_f_tessa",
      "name": "Tessa Oru",
      "content_type": "original_fighter",
      "lore_status": "original_compatible_proposal",
      "period": "Mars 2559 — scénario original",
      "species": "Humain — pilote UNSC",
      "affiliation": "Équipage de transport de la garnison",
      "combat_role": "Punition mobile et économies de munitions",
      "biography": "Tessa a perdu son appareil au sol et combat pour récupérer les pièces nécessaires à un transport de secours. Elle connaît les routines de chargement, les zones d’aspiration et les alarmes du port. Elle ne convoque pas un bombardement d’alliés absents ; ses capacités au sol restent celles d’une pilote entraînée.",
      "story_motivation": "Remettre un appareil en état et réserver son carburant aux personnes enfermées au port.",
      "visual_design": {
        "canonical_anchor": "Combinaison et casque de pilote UNSC — base Halo: Reach, avec gilet balistique simple.",
        "weapons": [
          "M6G — Halo: Reach",
          "M7 SMG — Halo 3, arme d’appoint stockée dans le transport"
        ],
        "palette": "Combinaison gris vert, casque crème usé, visière sombre ; marquage de bord turquoise original.",
        "asymmetry": "Carnet de vol sur poche gauche ; holster droit ; aucun réacteur dans le sac de survie.",
        "original_changes": "Nom, marquage de l’équipe, usure et répartition de couleur propres au projet ; géométrie des équipements hérités à respecter.",
        "reference_state": "concept_anchor_only_exact_multiview_capture_required",
        "fidelity_scope": "Le personnage est original. La cible 1:1 concerne seulement les équipements existants et l’anatomie sourcée, jamais une prétendue apparition officielle."
      },
      "resource_profile": {
        "shield": "Aucun bouclier énergétique et aucune force augmentée.",
        "individual_budget": "Chargeurs limités ; changement d’arme visible ; déplacements sans invulnérabilité gratuite.",
        "tag_policy": "Munitions, énergie, bouclier, état de recharge et objets déjà émis persistent lors du tag ; aucune restauration gratuite.",
        "human_scale_rule": "Pas de projection à mains nues d’un Hunter ou d’un véhicule. Les prises sur cibles lourdes deviennent déséquilibre/repoussement spécifique."
      },
      "weakness_and_counterplay": "Très faible portée au contact ; dépend de ses lectures, de ses arrêts et de ses cartouches restantes.",
      "moveset": {
        "status": "original_design_not_implemented_or_balanced",
        "normal_designs": [
          {
            "slot": "5LP",
            "name": "Paume de garde",
            "function": "Interruption proche, portée courte.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5MP",
            "name": "Crosse d’automag",
            "function": "Contrôle intermédiaire, recul exposé.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5HP",
            "name": "Heurt de deux mains",
            "function": "Engagement lent et punissable en garde.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5LK",
            "name": "Pied bas",
            "function": "Vérification basse à portée réduite.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5MK",
            "name": "Genou d’arrêt",
            "function": "Maintien de distance, pas de suivi automatique.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5HK",
            "name": "Botte de recul",
            "function": "Repoussement lourd ; récupération visible.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2P",
            "name": "Crosse accroupie",
            "function": "Réponse accroupie ; ne touche pas une cible hors portée.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2K",
            "name": "Balayage rapide",
            "function": "Balayage bas, punissable si anticipé.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2H",
            "name": "Coude de relevé",
            "function": "Anti-approche depuis accroupi, jamais invincible par défaut.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jP",
            "name": "Paume aérienne",
            "function": "Contact aérien rapproché.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jK",
            "name": "Botte en saut",
            "function": "Contrôle diagonal ; pas de changement de trajectoire gratuit.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jH",
            "name": "Frappe de crosse en chute",
            "function": "Descente engagée ; récupération à l’atterrissage.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          }
        ],
        "specials": [
          {
            "name": "Tir de cabine",
            "action": "Tir de pistolet après un pas court.",
            "resource_cost": "Une cartouche.",
            "telegraph": "Pistolet aligné, pas terminé avant départ.",
            "counterplay": "Punir le pas ou garder le tir.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Roulade de pont",
            "action": "Roulade au sol courte ; collisions conservées.",
            "resource_cost": "Temps et récupération d’atterrissage.",
            "telegraph": "Accroupissement et épaule engagée.",
            "counterplay": "Attaque basse, saisie ou contrôle de l’arrivée.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Rafale d’évacuation",
            "action": "Rafale M7 brève à recul marqué.",
            "resource_cost": "Munitions du chargeur M7.",
            "telegraph": "Transition avec arme de poing rangée.",
            "counterplay": "Reculer, garder ou punir le rangement.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Chargeur d’urgence",
            "action": "Recharge de l’arme courante sans modifier celle rangée.",
            "resource_cost": "Réserve propre à cette arme.",
            "telegraph": "Chargeur retiré et compte HUD visible.",
            "counterplay": "Pression pendant la recharge.",
            "status": "original_design_not_implemented"
          }
        ],
        "throws": [
          {
            "name": "Dégagement avant",
            "target_rule": "Humanoïde compatible : levier/repoussement adapté au gabarit ; lourd : simple déséquilibre, jamais une projection impossible."
          },
          {
            "name": "Reprise arrière",
            "target_rule": "Changement de côté sur humanoïde compatible ; absent contre véhicule, stationnaire et paire de Hunters."
          }
        ],
        "super": {
          "name": "Sortie de secours",
          "action": "Une crosse confirmée ouvre un tir de précision puis un dégagement ; contre machine, variante visant un composant exposé déjà atteint.",
          "trigger": "Ouverture confirmée sur cible compatible ; version courte en garde/raté.",
          "budget": "Ressource de super du mode choisi et munitions réellement nécessaires ; aucun projectile inventé après épuisement.",
          "limits": "Chorégraphie et valeurs non implémentées ; ne rend pas les attaques ou l’équipement canoniques."
        },
        "assist": {
          "action": "Un tir d’arrêt puis retrait rapide, jamais un aéronef hors scène.",
          "counterplay": "Faible couverture de zone ; le soutien peut être interrompu."
        },
        "taunt": {
          "description": "Relit une ligne de son carnet de vol puis le range avec agacement.",
          "rule": "Vulnérable, sans gain de ressource ; interrompue par un impact."
        },
        "finisher": {
          "description": "Tessa frappe la main armée avec la crosse, récupère sa distance et achève la confrontation par un tir unique s’il reste une cartouche. La variante sans munition immobilise la cible après désarmement.",
          "target_adaptation": "Humanoïdes, grandes créatures et machines demandent des clips distincts. Aucune conclusion n’altère le résultat ou ne ressuscite un partenaire.",
          "trigger": "Victoire définitive déjà acquise, cible et ressources compatibles ; résultat inchangé même si la scène est abrégée."
        }
      },
      "narrative": {
        "intro": "Remettre un appareil en état et réserver son carburant aux personnes enfermées au port.",
        "rival_id": "or13_f_ral",
        "ending": "elle décolle seulement après confirmation visuelle que le quai est vide, même si cela réduit sa marge de carburant.",
        "rival_context": "Duel d’entraînement ou désaccord résolu avant mission ; rivalité originale, aucun meurtre d’un allié exigé pour la campagne."
      },
      "unlock": {
        "type": "permanent_story_reward",
        "stage_id": "or13_s_15",
        "condition": "Terminer le chapitre indiqué ; attribution idempotente et disponible en rejouant le checkpoint."
      },
      "source_ids": [
        "OR-S01"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_f_tessa_full_right",
        "or13_f_tessa_full_left",
        "or13_f_tessa_portrait_threequarter",
        "or13_f_tessa_primary_weapon",
        "or13_f_tessa_distinct_equipment"
      ]
    },
    {
      "id": "or13_f_elias",
      "name": "Elias Senn",
      "content_type": "original_fighter",
      "lore_status": "original_compatible_proposal",
      "period": "Mars 2559 — scénario original",
      "species": "Humain — Spartan-IV",
      "affiliation": "Équipe de neutralisation UNSC",
      "combat_role": "Gestion de rares explosifs et verrouillage proche",
      "biography": "Elias vient sécuriser le cœur d’alimentation du relais, que le commandement local croit condamné. Il découvre que ses charges pourraient aussi détruire la seule route d’évacuation. Le dernier acte le place devant un choix pratique : retarder la destruction assez longtemps pour sauver ceux qu’il devait laisser derrière.",
      "story_motivation": "Neutraliser les accumulateurs piégés sans couper le courant du port avant le départ des navettes.",
      "visual_design": {
        "canonical_anchor": "MJOLNIR GEN2 EOD — base Halo 4 ; casque et plaques d’une seule famille, sans mélange silencieux avec EOD Reach.",
        "weapons": [
          "M45D — Halo 4",
          "M41 SPNKr — référence Halo 3",
          "Charges de neutralisation originales pour les scènes de maintenance seulement"
        ],
        "palette": "Vert foncé et épaules blanc cassé, avertissements noirs discrets ; visière ambre.",
        "asymmetry": "Lance-roquettes arrimé au dos selon gabarit dédié ; poche de détonateur à gauche.",
        "original_changes": "Nom, marquage de l’équipe, usure et répartition de couleur propres au projet ; géométrie des équipements hérités à respecter.",
        "reference_state": "concept_anchor_only_exact_multiview_capture_required",
        "fidelity_scope": "Le personnage est original. La cible 1:1 concerne seulement les équipements existants et l’anatomie sourcée, jamais une prétendue apparition officielle."
      },
      "resource_profile": {
        "shield": "Bouclier MJOLNIR ; l’armure EOD ne donne pas une immunité fictive aux explosions.",
        "individual_budget": "Cartouches de fusil et roquettes séparées ; deux roquettes initiales proposées pour le prototype, quantité à équilibrer.",
        "tag_policy": "Munitions, énergie, bouclier, état de recharge et objets déjà émis persistent lors du tag ; aucune restauration gratuite.",
        "human_scale_rule": "Pas de projection à mains nues d’un Hunter ou d’un véhicule. Les prises sur cibles lourdes deviennent déséquilibre/repoussement spécifique."
      },
      "weakness_and_counterplay": "Lourd et très exposé quand il épaule le SPNKr ; l’adversaire peut épuiser ses roquettes par esquive.",
      "moveset": {
        "status": "original_design_not_implemented_or_balanced",
        "normal_designs": [
          {
            "slot": "5LP",
            "name": "Coude blindé",
            "function": "Interruption proche, portée courte.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5MP",
            "name": "Crosse de fusil",
            "function": "Contrôle intermédiaire, recul exposé.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5HP",
            "name": "Crosse à deux mains",
            "function": "Engagement lent et punissable en garde.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5LK",
            "name": "Botte basse",
            "function": "Vérification basse à portée réduite.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5MK",
            "name": "Genou blindé",
            "function": "Maintien de distance, pas de suivi automatique.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "5HK",
            "name": "Poussée EOD",
            "function": "Repoussement lourd ; récupération visible.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2P",
            "name": "Crosse au tibia",
            "function": "Réponse accroupie ; ne touche pas une cible hors portée.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2K",
            "name": "Balayage de semelle",
            "function": "Balayage bas, punissable si anticipé.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "2H",
            "name": "Relevé de crosse",
            "function": "Anti-approche depuis accroupi, jamais invincible par défaut.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jP",
            "name": "Coude en saut",
            "function": "Contact aérien rapproché.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jK",
            "name": "Botte descendante",
            "function": "Contrôle diagonal ; pas de changement de trajectoire gratuit.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          },
          {
            "slot": "jH",
            "name": "Crosse lourde en chute",
            "function": "Descente engagée ; récupération à l’atterrissage.",
            "timing_status": "Aucune frame data canonique ; paramètres à prototyper."
          }
        ],
        "specials": [
          {
            "name": "Porte fermée",
            "action": "Tir M45D court, dispersion adaptée au plan 2D.",
            "resource_cost": "Une cartouche de fusil.",
            "telegraph": "Épaulement court et net.",
            "counterplay": "Rester hors portée ou punir après le tir.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Roquette d’intervalle",
            "action": "Roquette droite sans verrouillage magique de l’infanterie.",
            "resource_cost": "Une roquette de la réserve propre au SPNKr.",
            "telegraph": "Long épaulé du tube.",
            "counterplay": "Saut anticipé ou interruption ; explosion dangereuse à proximité.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Réarmement séparé",
            "action": "Recharge de l’arme tenue ; celle rangée reste dans son état.",
            "resource_cost": "Réserve et exposition.",
            "telegraph": "Ouverture/chargement physique visible.",
            "counterplay": "Punir le rechargement le plus long.",
            "status": "original_design_not_implemented"
          },
          {
            "name": "Recul contrôlé",
            "action": "Pas arrière lourd avant rangement du lanceur.",
            "resource_cost": "Temps d’engagement.",
            "telegraph": "Pied arrière ancré.",
            "counterplay": "Suivre l’arrivée ; pas de traversée d’adversaire.",
            "status": "original_design_not_implemented"
          }
        ],
        "throws": [
          {
            "name": "Dégagement avant",
            "target_rule": "Humanoïde compatible : levier/repoussement adapté au gabarit ; lourd : simple déséquilibre, jamais une projection impossible."
          },
          {
            "name": "Reprise arrière",
            "target_rule": "Changement de côté sur humanoïde compatible ; absent contre véhicule, stationnaire et paire de Hunters."
          }
        ],
        "super": {
          "name": "Dernière munition",
          "action": "Contact au fusil confirmé suivi d’une roquette seulement si elle reste en réserve ; variante au fusil annoncée sinon, sans inventer de projectile.",
          "trigger": "Ouverture confirmée sur cible compatible ; version courte en garde/raté.",
          "budget": "Ressource de super du mode choisi et munitions réellement nécessaires ; aucun projectile inventé après épuisement.",
          "limits": "Chorégraphie et valeurs non implémentées ; ne rend pas les attaques ou l’équipement canoniques."
        },
        "assist": {
          "action": "Un tir M45D de proximité ; aucun cadeau de roquette hors budget.",
          "counterplay": "Rester hors de la zone proche ou interrompre le soutien."
        },
        "taunt": {
          "description": "Contrôle son détonateur, verrouille son capot, puis reprend la garde.",
          "rule": "Vulnérable, sans gain de ressource ; interrompue par un impact."
        },
        "finisher": {
          "description": "Elias écarte la garde avec le fusil, met un genou à terre et termine par un tir proche. Une machine exige un composant exposé ; aucune roquette supplémentaire ni immunité aux explosions n’est créée.",
          "target_adaptation": "Humanoïdes, grandes créatures et machines demandent des clips distincts. Aucune conclusion n’altère le résultat ou ne ressuscite un partenaire.",
          "trigger": "Victoire définitive déjà acquise, cible et ressources compatibles ; résultat inchangé même si la scène est abrégée."
        }
      },
      "narrative": {
        "intro": "Neutraliser les accumulateurs piégés sans couper le courant du port avant le départ des navettes.",
        "rival_id": "or13_f_kesh",
        "ending": "il désamorce la destruction générale et ne déclenche que les charges qui ferment la poursuite des raiders.",
        "rival_context": "Duel d’entraînement ou désaccord résolu avant mission ; rivalité originale, aucun meurtre d’un allié exigé pour la campagne."
      },
      "unlock": {
        "type": "permanent_story_reward",
        "stage_id": "or13_s_17",
        "condition": "Terminer le chapitre indiqué ; attribution idempotente et disponible en rejouant le checkpoint."
      },
      "source_ids": [
        "OR-S01",
        "OR-S03"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_f_elias_full_right",
        "or13_f_elias_full_left",
        "or13_f_elias_portrait_threequarter",
        "or13_f_elias_primary_weapon",
        "or13_f_elias_distinct_equipment"
      ]
    }
  ],
  "stages": [
    {
      "id": "or13_s_01",
      "name": "Jetée d’approche",
      "content_type": "original_stage",
      "lore_status": "original_compatible_proposal",
      "act": 1,
      "setting": "Kérane-9, colonie minière fictive, mars 2559",
      "biome": "Littoral basaltique",
      "lighting": "Aube grise et embruns",
      "visual_identity": "Plages noires, blocs de basalte, passerelle UNSC basse",
      "story_objective": "Parcourir les quais et rétablir les signaux locaux.",
      "play_space": "Deux colonnes de caisses protègent des tirs, sans cloisonner le duel.",
      "hazard_policy": {
        "story": "Grue mobile en fond ; aucune charge mortelle non annoncée.",
        "versus": "Dangers et transitions à dégâts désactivés dans le profil compétitif ; même collision au sol pour tous.",
        "accessibility": "Effets lumineux et mouvement de décor réglables ; aucun état communiqué uniquement par couleur."
      },
      "layers": [
        {
          "id": "or13_s_01_sky",
          "role": "Ciel/ambiance lointaine",
          "parallax_factor_proposed": 0.05
        },
        {
          "id": "or13_s_01_far",
          "role": "Horizon ou fond architectural",
          "parallax_factor_proposed": 0.18
        },
        {
          "id": "or13_s_01_mid",
          "role": "Architecture intermédiaire",
          "parallax_factor_proposed": 0.45
        },
        {
          "id": "or13_s_01_ground",
          "role": "Sol de jeu et repères d’ancrage",
          "parallax_factor_proposed": 1.0
        },
        {
          "id": "or13_s_01_foreground",
          "role": "Éléments d’avant-plan sans cacher les combattants",
          "parallax_factor_proposed": 1.1
        }
      ],
      "independent_props": [
        "Grue de fret",
        "Balise de quai"
      ],
      "reference_policy": "Géographie et architecture originale ; consoles/armes/véhicules repris de Halo demandent un modèle source identifié. Aucun master n’est une carte officielle reconstituée.",
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_s_01_master",
        "or13_s_01_sky",
        "or13_s_01_far",
        "or13_s_01_mid",
        "or13_s_01_ground",
        "or13_s_01_foreground",
        "or13_s_01_prop_01",
        "or13_s_01_prop_02"
      ]
    },
    {
      "id": "or13_s_02",
      "name": "Poste des rançons",
      "content_type": "original_stage",
      "lore_status": "original_compatible_proposal",
      "act": 1,
      "setting": "Kérane-9, colonie minière fictive, mars 2559",
      "biome": "Port industriel occupé",
      "lighting": "Aube, lampes rouges",
      "visual_identity": "Barrière paria boulonnée sur un portique humain, guérite, pesée",
      "story_objective": "Abattre le poste qui retient les techniciens.",
      "play_space": "Large ligne au sol avec obstacle central destructible en histoire.",
      "hazard_policy": {
        "story": "Portes se ferment après alarme sonore ; zone de sécurité conservée.",
        "versus": "Dangers et transitions à dégâts désactivés dans le profil compétitif ; même collision au sol pour tous.",
        "accessibility": "Effets lumineux et mouvement de décor réglables ; aucun état communiqué uniquement par couleur."
      },
      "layers": [
        {
          "id": "or13_s_02_sky",
          "role": "Ciel/ambiance lointaine",
          "parallax_factor_proposed": 0.05
        },
        {
          "id": "or13_s_02_far",
          "role": "Horizon ou fond architectural",
          "parallax_factor_proposed": 0.18
        },
        {
          "id": "or13_s_02_mid",
          "role": "Architecture intermédiaire",
          "parallax_factor_proposed": 0.45
        },
        {
          "id": "or13_s_02_ground",
          "role": "Sol de jeu et repères d’ancrage",
          "parallax_factor_proposed": 1.0
        },
        {
          "id": "or13_s_02_foreground",
          "role": "Éléments d’avant-plan sans cacher les combattants",
          "parallax_factor_proposed": 1.1
        }
      ],
      "independent_props": [
        "Barrière de péage",
        "Cabine de pesée"
      ],
      "reference_policy": "Géographie et architecture originale ; consoles/armes/véhicules repris de Halo demandent un modèle source identifié. Aucun master n’est une carte officielle reconstituée.",
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_s_02_master",
        "or13_s_02_sky",
        "or13_s_02_far",
        "or13_s_02_mid",
        "or13_s_02_ground",
        "or13_s_02_foreground",
        "or13_s_02_prop_01",
        "or13_s_02_prop_02"
      ]
    },
    {
      "id": "or13_s_03",
      "name": "Serres de dessalement",
      "content_type": "original_stage",
      "lore_status": "original_compatible_proposal",
      "act": 1,
      "setting": "Kérane-9, colonie minière fictive, mars 2559",
      "biome": "Serres côtières",
      "lighting": "Lumière verte douce",
      "visual_identity": "Bassins, vitres quadrillées, cultures basses, conduites d’eau",
      "story_objective": "Faire sortir les ouvriers par les portes latérales.",
      "play_space": "Sol stable ; vitres arrière distinctes du plan de collision.",
      "hazard_policy": {
        "story": "Vapeur en fond à opacité limitée ; aucun camouflage des attaques.",
        "versus": "Dangers et transitions à dégâts désactivés dans le profil compétitif ; même collision au sol pour tous.",
        "accessibility": "Effets lumineux et mouvement de décor réglables ; aucun état communiqué uniquement par couleur."
      },
      "layers": [
        {
          "id": "or13_s_03_sky",
          "role": "Ciel/ambiance lointaine",
          "parallax_factor_proposed": 0.05
        },
        {
          "id": "or13_s_03_far",
          "role": "Horizon ou fond architectural",
          "parallax_factor_proposed": 0.18
        },
        {
          "id": "or13_s_03_mid",
          "role": "Architecture intermédiaire",
          "parallax_factor_proposed": 0.45
        },
        {
          "id": "or13_s_03_ground",
          "role": "Sol de jeu et repères d’ancrage",
          "parallax_factor_proposed": 1.0
        },
        {
          "id": "or13_s_03_foreground",
          "role": "Éléments d’avant-plan sans cacher les combattants",
          "parallax_factor_proposed": 1.1
        }
      ],
      "independent_props": [
        "Pompe de saumure",
        "Bac hydroponique"
      ],
      "reference_policy": "Géographie et architecture originale ; consoles/armes/véhicules repris de Halo demandent un modèle source identifié. Aucun master n’est une carte officielle reconstituée.",
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_s_03_master",
        "or13_s_03_sky",
        "or13_s_03_far",
        "or13_s_03_mid",
        "or13_s_03_ground",
        "or13_s_03_foreground",
        "or13_s_03_prop_01",
        "or13_s_03_prop_02"
      ]
    },
    {
      "id": "or13_s_04",
      "name": "Tour de transmission",
      "content_type": "original_stage",
      "lore_status": "original_compatible_proposal",
      "act": 1,
      "setting": "Kérane-9, colonie minière fictive, mars 2559",
      "biome": "Plate-forme verticale habitée",
      "lighting": "Matin venteux",
      "visual_identity": "Mât humain haubané, antennes paraboliques, locaux techniques",
      "story_objective": "Faire taire les tireurs du relais de proximité.",
      "play_space": "Duel plat ; deux nids séparés pour la version boss uniquement.",
      "hazard_policy": {
        "story": "Balise de visée et son avant chaque ligne de tir.",
        "versus": "Dangers et transitions à dégâts désactivés dans le profil compétitif ; même collision au sol pour tous.",
        "accessibility": "Effets lumineux et mouvement de décor réglables ; aucun état communiqué uniquement par couleur."
      },
      "layers": [
        {
          "id": "or13_s_04_sky",
          "role": "Ciel/ambiance lointaine",
          "parallax_factor_proposed": 0.05
        },
        {
          "id": "or13_s_04_far",
          "role": "Horizon ou fond architectural",
          "parallax_factor_proposed": 0.18
        },
        {
          "id": "or13_s_04_mid",
          "role": "Architecture intermédiaire",
          "parallax_factor_proposed": 0.45
        },
        {
          "id": "or13_s_04_ground",
          "role": "Sol de jeu et repères d’ancrage",
          "parallax_factor_proposed": 1.0
        },
        {
          "id": "or13_s_04_foreground",
          "role": "Éléments d’avant-plan sans cacher les combattants",
          "parallax_factor_proposed": 1.1
        }
      ],
      "independent_props": [
        "Antenne parabolique",
        "Boîtier de commutation"
      ],
      "reference_policy": "Géographie et architecture originale ; consoles/armes/véhicules repris de Halo demandent un modèle source identifié. Aucun master n’est une carte officielle reconstituée.",
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_s_04_master",
        "or13_s_04_sky",
        "or13_s_04_far",
        "or13_s_04_mid",
        "or13_s_04_ground",
        "or13_s_04_foreground",
        "or13_s_04_prop_01",
        "or13_s_04_prop_02"
      ]
    },
    {
      "id": "or13_s_05",
      "name": "Marché des carlingues",
      "content_type": "original_stage",
      "lore_status": "original_compatible_proposal",
      "act": 2,
      "setting": "Kérane-9, colonie minière fictive, mars 2559",
      "biome": "Dépôt de récupération",
      "lighting": "Midi couvert",
      "visual_identity": "Coques de navettes démontées, étals métalliques, bâches basses",
      "story_objective": "Négocier le passage puis repousser une reprise du marché.",
      "play_space": "Allée lisible au centre ; PNJ derrière barrières au second plan.",
      "hazard_policy": {
        "story": "Les personnages du marché se replient avant le combat.",
        "versus": "Dangers et transitions à dégâts désactivés dans le profil compétitif ; même collision au sol pour tous.",
        "accessibility": "Effets lumineux et mouvement de décor réglables ; aucun état communiqué uniquement par couleur."
      },
      "layers": [
        {
          "id": "or13_s_05_sky",
          "role": "Ciel/ambiance lointaine",
          "parallax_factor_proposed": 0.05
        },
        {
          "id": "or13_s_05_far",
          "role": "Horizon ou fond architectural",
          "parallax_factor_proposed": 0.18
        },
        {
          "id": "or13_s_05_mid",
          "role": "Architecture intermédiaire",
          "parallax_factor_proposed": 0.45
        },
        {
          "id": "or13_s_05_ground",
          "role": "Sol de jeu et repères d’ancrage",
          "parallax_factor_proposed": 1.0
        },
        {
          "id": "or13_s_05_foreground",
          "role": "Éléments d’avant-plan sans cacher les combattants",
          "parallax_factor_proposed": 1.1
        }
      ],
      "independent_props": [
        "Étal de pièces",
        "Cabine de navette déposée"
      ],
      "reference_policy": "Géographie et architecture originale ; consoles/armes/véhicules repris de Halo demandent un modèle source identifié. Aucun master n’est une carte officielle reconstituée.",
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_s_05_master",
        "or13_s_05_sky",
        "or13_s_05_far",
        "or13_s_05_mid",
        "or13_s_05_ground",
        "or13_s_05_foreground",
        "or13_s_05_prop_01",
        "or13_s_05_prop_02"
      ]
    },
    {
      "id": "or13_s_06",
      "name": "Lit des convoyeurs",
      "content_type": "original_stage",
      "lore_status": "original_compatible_proposal",
      "act": 2,
      "setting": "Kérane-9, colonie minière fictive, mars 2559",
      "biome": "Canal de minerai asséché",
      "lighting": "Poussière ocre",
      "visual_identity": "Convoyeurs en panne, piliers, rails de maintenance",
      "story_objective": "Intercepter le Ghost qui coupe la route du fret.",
      "play_space": "Deux pentes courtes bordent une longue piste centrale.",
      "hazard_policy": {
        "story": "Déplacement du tapis annoncé ; version versus fixe.",
        "versus": "Dangers et transitions à dégâts désactivés dans le profil compétitif ; même collision au sol pour tous.",
        "accessibility": "Effets lumineux et mouvement de décor réglables ; aucun état communiqué uniquement par couleur."
      },
      "layers": [
        {
          "id": "or13_s_06_sky",
          "role": "Ciel/ambiance lointaine",
          "parallax_factor_proposed": 0.05
        },
        {
          "id": "or13_s_06_far",
          "role": "Horizon ou fond architectural",
          "parallax_factor_proposed": 0.18
        },
        {
          "id": "or13_s_06_mid",
          "role": "Architecture intermédiaire",
          "parallax_factor_proposed": 0.45
        },
        {
          "id": "or13_s_06_ground",
          "role": "Sol de jeu et repères d’ancrage",
          "parallax_factor_proposed": 1.0
        },
        {
          "id": "or13_s_06_foreground",
          "role": "Éléments d’avant-plan sans cacher les combattants",
          "parallax_factor_proposed": 1.1
        }
      ],
      "independent_props": [
        "Rouleau de convoyeur",
        "Pylône de maintenance"
      ],
      "reference_policy": "Géographie et architecture originale ; consoles/armes/véhicules repris de Halo demandent un modèle source identifié. Aucun master n’est une carte officielle reconstituée.",
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_s_06_master",
        "or13_s_06_sky",
        "or13_s_06_far",
        "or13_s_06_mid",
        "or13_s_06_ground",
        "or13_s_06_foreground",
        "or13_s_06_prop_01",
        "or13_s_06_prop_02"
      ]
    },
    {
      "id": "or13_s_07",
      "name": "Train de minerai",
      "content_type": "original_stage",
      "lore_status": "original_compatible_proposal",
      "act": 2,
      "setting": "Kérane-9, colonie minière fictive, mars 2559",
      "biome": "Wagons ouverts",
      "lighting": "Ciel laiteux, mouvement régulier",
      "visual_identity": "Wagons, berges rocheuses et paysage éloigné",
      "story_objective": "Libérer les manutentionnaires avant l’entrée en tunnel.",
      "play_space": "Toit d’un wagon stable, bords bloqués en versus.",
      "hazard_policy": {
        "story": "Défilement du fond désactivable ; aucune variation cachée des hitboxes.",
        "versus": "Dangers et transitions à dégâts désactivés dans le profil compétitif ; même collision au sol pour tous.",
        "accessibility": "Effets lumineux et mouvement de décor réglables ; aucun état communiqué uniquement par couleur."
      },
      "layers": [
        {
          "id": "or13_s_07_sky",
          "role": "Ciel/ambiance lointaine",
          "parallax_factor_proposed": 0.05
        },
        {
          "id": "or13_s_07_far",
          "role": "Horizon ou fond architectural",
          "parallax_factor_proposed": 0.18
        },
        {
          "id": "or13_s_07_mid",
          "role": "Architecture intermédiaire",
          "parallax_factor_proposed": 0.45
        },
        {
          "id": "or13_s_07_ground",
          "role": "Sol de jeu et repères d’ancrage",
          "parallax_factor_proposed": 1.0
        },
        {
          "id": "or13_s_07_foreground",
          "role": "Éléments d’avant-plan sans cacher les combattants",
          "parallax_factor_proposed": 1.1
        }
      ],
      "independent_props": [
        "Attelage de wagon",
        "Benne de minerai"
      ],
      "reference_policy": "Géographie et architecture originale ; consoles/armes/véhicules repris de Halo demandent un modèle source identifié. Aucun master n’est une carte officielle reconstituée.",
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_s_07_master",
        "or13_s_07_sky",
        "or13_s_07_far",
        "or13_s_07_mid",
        "or13_s_07_ground",
        "or13_s_07_foreground",
        "or13_s_07_prop_01",
        "or13_s_07_prop_02"
      ]
    },
    {
      "id": "or13_s_08",
      "name": "Raffinerie des deux niveaux",
      "content_type": "original_stage",
      "lore_status": "original_compatible_proposal",
      "act": 2,
      "setting": "Kérane-9, colonie minière fictive, mars 2559",
      "biome": "Usine côtière",
      "lighting": "Cuivre chaud et bleu froid",
      "visual_identity": "Réservoirs, passerelle et escalier de maintenance",
      "story_objective": "Prendre les clés d’accès du commandant mercenaire.",
      "play_space": "Le niveau haut sert de fond en versus, de route en histoire.",
      "hazard_policy": {
        "story": "Purge sonore puis jet borné ; voie basse toujours franchissable.",
        "versus": "Dangers et transitions à dégâts désactivés dans le profil compétitif ; même collision au sol pour tous.",
        "accessibility": "Effets lumineux et mouvement de décor réglables ; aucun état communiqué uniquement par couleur."
      },
      "layers": [
        {
          "id": "or13_s_08_sky",
          "role": "Ciel/ambiance lointaine",
          "parallax_factor_proposed": 0.05
        },
        {
          "id": "or13_s_08_far",
          "role": "Horizon ou fond architectural",
          "parallax_factor_proposed": 0.18
        },
        {
          "id": "or13_s_08_mid",
          "role": "Architecture intermédiaire",
          "parallax_factor_proposed": 0.45
        },
        {
          "id": "or13_s_08_ground",
          "role": "Sol de jeu et repères d’ancrage",
          "parallax_factor_proposed": 1.0
        },
        {
          "id": "or13_s_08_foreground",
          "role": "Éléments d’avant-plan sans cacher les combattants",
          "parallax_factor_proposed": 1.1
        }
      ],
      "independent_props": [
        "Vanne de purge",
        "Passerelle démontable"
      ],
      "reference_policy": "Géographie et architecture originale ; consoles/armes/véhicules repris de Halo demandent un modèle source identifié. Aucun master n’est une carte officielle reconstituée.",
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_s_08_master",
        "or13_s_08_sky",
        "or13_s_08_far",
        "or13_s_08_mid",
        "or13_s_08_ground",
        "or13_s_08_foreground",
        "or13_s_08_prop_01",
        "or13_s_08_prop_02"
      ]
    },
    {
      "id": "or13_s_09",
      "name": "Échangeur géothermique",
      "content_type": "original_stage",
      "lore_status": "original_compatible_proposal",
      "act": 3,
      "setting": "Kérane-9, colonie minière fictive, mars 2559",
      "biome": "Salle thermique",
      "lighting": "Orange sombre, bandes de sécurité",
      "visual_identity": "Échangeurs massifs, gaines isolées et refroidisseurs",
      "story_objective": "Récupérer une unité de puissance encore réparable.",
      "play_space": "Large plate-forme avec deux couvertures basses en histoire.",
      "hazard_policy": {
        "story": "Surcharge montrée sur jauge ; arrêt possible au panneau.",
        "versus": "Dangers et transitions à dégâts désactivés dans le profil compétitif ; même collision au sol pour tous.",
        "accessibility": "Effets lumineux et mouvement de décor réglables ; aucun état communiqué uniquement par couleur."
      },
      "layers": [
        {
          "id": "or13_s_09_sky",
          "role": "Ciel/ambiance lointaine",
          "parallax_factor_proposed": 0.05
        },
        {
          "id": "or13_s_09_far",
          "role": "Horizon ou fond architectural",
          "parallax_factor_proposed": 0.18
        },
        {
          "id": "or13_s_09_mid",
          "role": "Architecture intermédiaire",
          "parallax_factor_proposed": 0.45
        },
        {
          "id": "or13_s_09_ground",
          "role": "Sol de jeu et repères d’ancrage",
          "parallax_factor_proposed": 1.0
        },
        {
          "id": "or13_s_09_foreground",
          "role": "Éléments d’avant-plan sans cacher les combattants",
          "parallax_factor_proposed": 1.1
        }
      ],
      "independent_props": [
        "Échangeur tubulaire",
        "Panneau d’isolement"
      ],
      "reference_policy": "Géographie et architecture originale ; consoles/armes/véhicules repris de Halo demandent un modèle source identifié. Aucun master n’est une carte officielle reconstituée.",
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_s_09_master",
        "or13_s_09_sky",
        "or13_s_09_far",
        "or13_s_09_mid",
        "or13_s_09_ground",
        "or13_s_09_foreground",
        "or13_s_09_prop_01",
        "or13_s_09_prop_02"
      ]
    },
    {
      "id": "or13_s_10",
      "name": "Carrière de cendre",
      "content_type": "original_stage",
      "lore_status": "original_compatible_proposal",
      "act": 3,
      "setting": "Kérane-9, colonie minière fictive, mars 2559",
      "biome": "Mine ouverte",
      "lighting": "Midi blanc, poussière légère",
      "visual_identity": "Gradins miniers, gros blocs gris, voie du Wraith",
      "story_objective": "Ouvrir le passage aux convois et désarmer le Wraith.",
      "play_space": "Rampe latérale accessible au plus petit saut du roster.",
      "hazard_policy": {
        "story": "Marqueurs de mortier visibles ; poussière ne couvre pas la zone dangereuse.",
        "versus": "Dangers et transitions à dégâts désactivés dans le profil compétitif ; même collision au sol pour tous.",
        "accessibility": "Effets lumineux et mouvement de décor réglables ; aucun état communiqué uniquement par couleur."
      },
      "layers": [
        {
          "id": "or13_s_10_sky",
          "role": "Ciel/ambiance lointaine",
          "parallax_factor_proposed": 0.05
        },
        {
          "id": "or13_s_10_far",
          "role": "Horizon ou fond architectural",
          "parallax_factor_proposed": 0.18
        },
        {
          "id": "or13_s_10_mid",
          "role": "Architecture intermédiaire",
          "parallax_factor_proposed": 0.45
        },
        {
          "id": "or13_s_10_ground",
          "role": "Sol de jeu et repères d’ancrage",
          "parallax_factor_proposed": 1.0
        },
        {
          "id": "or13_s_10_foreground",
          "role": "Éléments d’avant-plan sans cacher les combattants",
          "parallax_factor_proposed": 1.1
        }
      ],
      "independent_props": [
        "Bloc de carrière",
        "Rampe de service"
      ],
      "reference_policy": "Géographie et architecture originale ; consoles/armes/véhicules repris de Halo demandent un modèle source identifié. Aucun master n’est une carte officielle reconstituée.",
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_s_10_master",
        "or13_s_10_sky",
        "or13_s_10_far",
        "or13_s_10_mid",
        "or13_s_10_ground",
        "or13_s_10_foreground",
        "or13_s_10_prop_01",
        "or13_s_10_prop_02"
      ]
    },
    {
      "id": "or13_s_11",
      "name": "Tunnel de ventilation",
      "content_type": "original_stage",
      "lore_status": "original_compatible_proposal",
      "act": 3,
      "setting": "Kérane-9, colonie minière fictive, mars 2559",
      "biome": "Galerie de mine",
      "lighting": "Bleu de service et zones sombres",
      "visual_identity": "Ventilateurs derrière grilles, conduites et néons espacés",
      "story_objective": "Contourner les barrages sans arrêter la ventilation des abris.",
      "play_space": "Couloir bas, propulseur limité par le plafond.",
      "hazard_policy": {
        "story": "Arrêt des ventilateurs décoratifs en mouvement réduit.",
        "versus": "Dangers et transitions à dégâts désactivés dans le profil compétitif ; même collision au sol pour tous.",
        "accessibility": "Effets lumineux et mouvement de décor réglables ; aucun état communiqué uniquement par couleur."
      },
      "layers": [
        {
          "id": "or13_s_11_sky",
          "role": "Ciel/ambiance lointaine",
          "parallax_factor_proposed": 0.05
        },
        {
          "id": "or13_s_11_far",
          "role": "Horizon ou fond architectural",
          "parallax_factor_proposed": 0.18
        },
        {
          "id": "or13_s_11_mid",
          "role": "Architecture intermédiaire",
          "parallax_factor_proposed": 0.45
        },
        {
          "id": "or13_s_11_ground",
          "role": "Sol de jeu et repères d’ancrage",
          "parallax_factor_proposed": 1.0
        },
        {
          "id": "or13_s_11_foreground",
          "role": "Éléments d’avant-plan sans cacher les combattants",
          "parallax_factor_proposed": 1.1
        }
      ],
      "independent_props": [
        "Grille de ventilateur",
        "Lampadaire minier"
      ],
      "reference_policy": "Géographie et architecture originale ; consoles/armes/véhicules repris de Halo demandent un modèle source identifié. Aucun master n’est une carte officielle reconstituée.",
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_s_11_master",
        "or13_s_11_sky",
        "or13_s_11_far",
        "or13_s_11_mid",
        "or13_s_11_ground",
        "or13_s_11_foreground",
        "or13_s_11_prop_01",
        "or13_s_11_prop_02"
      ]
    },
    {
      "id": "or13_s_12",
      "name": "Atelier des Titans",
      "content_type": "original_stage",
      "lore_status": "original_compatible_proposal",
      "act": 3,
      "setting": "Kérane-9, colonie minière fictive, mars 2559",
      "biome": "Hangar de maintenance",
      "lighting": "Jaune d’atelier",
      "visual_identity": "Palans, fosse d’entretien, Mantis stocké et pièces lourdes",
      "story_objective": "Empêcher le déplacement du châssis pris aux défenseurs.",
      "play_space": "Sol large ; palettes de service ouvrent l’accès au cockpit.",
      "hazard_policy": {
        "story": "Charges du palan toujours télégraphiées, neutralisées en versus.",
        "versus": "Dangers et transitions à dégâts désactivés dans le profil compétitif ; même collision au sol pour tous.",
        "accessibility": "Effets lumineux et mouvement de décor réglables ; aucun état communiqué uniquement par couleur."
      },
      "layers": [
        {
          "id": "or13_s_12_sky",
          "role": "Ciel/ambiance lointaine",
          "parallax_factor_proposed": 0.05
        },
        {
          "id": "or13_s_12_far",
          "role": "Horizon ou fond architectural",
          "parallax_factor_proposed": 0.18
        },
        {
          "id": "or13_s_12_mid",
          "role": "Architecture intermédiaire",
          "parallax_factor_proposed": 0.45
        },
        {
          "id": "or13_s_12_ground",
          "role": "Sol de jeu et repères d’ancrage",
          "parallax_factor_proposed": 1.0
        },
        {
          "id": "or13_s_12_foreground",
          "role": "Éléments d’avant-plan sans cacher les combattants",
          "parallax_factor_proposed": 1.1
        }
      ],
      "independent_props": [
        "Palan industriel",
        "Support de jambe de Mantis"
      ],
      "reference_policy": "Géographie et architecture originale ; consoles/armes/véhicules repris de Halo demandent un modèle source identifié. Aucun master n’est une carte officielle reconstituée.",
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_s_12_master",
        "or13_s_12_sky",
        "or13_s_12_far",
        "or13_s_12_mid",
        "or13_s_12_ground",
        "or13_s_12_foreground",
        "or13_s_12_prop_01",
        "or13_s_12_prop_02"
      ]
    },
    {
      "id": "or13_s_13",
      "name": "Marais salins",
      "content_type": "original_stage",
      "lore_status": "original_compatible_proposal",
      "act": 4,
      "setting": "Kérane-9, colonie minière fictive, mars 2559",
      "biome": "Plaine littorale",
      "lighting": "Fin d’après-midi argentée",
      "visual_identity": "Canaux peu profonds, herbes salées et pylônes affaissés",
      "story_objective": "Récupérer les blessés du transport médical.",
      "play_space": "Eau peu profonde sans ralentissement caché ; berges franchissables.",
      "hazard_policy": {
        "story": "Reflets atténués ; pas de nappe opaque devant les pieds.",
        "versus": "Dangers et transitions à dégâts désactivés dans le profil compétitif ; même collision au sol pour tous.",
        "accessibility": "Effets lumineux et mouvement de décor réglables ; aucun état communiqué uniquement par couleur."
      },
      "layers": [
        {
          "id": "or13_s_13_sky",
          "role": "Ciel/ambiance lointaine",
          "parallax_factor_proposed": 0.05
        },
        {
          "id": "or13_s_13_far",
          "role": "Horizon ou fond architectural",
          "parallax_factor_proposed": 0.18
        },
        {
          "id": "or13_s_13_mid",
          "role": "Architecture intermédiaire",
          "parallax_factor_proposed": 0.45
        },
        {
          "id": "or13_s_13_ground",
          "role": "Sol de jeu et repères d’ancrage",
          "parallax_factor_proposed": 1.0
        },
        {
          "id": "or13_s_13_foreground",
          "role": "Éléments d’avant-plan sans cacher les combattants",
          "parallax_factor_proposed": 1.1
        }
      ],
      "independent_props": [
        "Passerelle de secours",
        "Balise médicale"
      ],
      "reference_policy": "Géographie et architecture originale ; consoles/armes/véhicules repris de Halo demandent un modèle source identifié. Aucun master n’est une carte officielle reconstituée.",
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_s_13_master",
        "or13_s_13_sky",
        "or13_s_13_far",
        "or13_s_13_mid",
        "or13_s_13_ground",
        "or13_s_13_foreground",
        "or13_s_13_prop_01",
        "or13_s_13_prop_02"
      ]
    },
    {
      "id": "or13_s_14",
      "name": "Col des aiguilles",
      "content_type": "original_stage",
      "lore_status": "original_compatible_proposal",
      "act": 4,
      "setting": "Kérane-9, colonie minière fictive, mars 2559",
      "biome": "Gorge basaltique",
      "lighting": "Vent froid, ciel rose",
      "visual_identity": "Arêtes de roche, vieux pont de fret et ravin en fond",
      "story_objective": "Franchir la ligne tenue par les deux Hunters.",
      "play_space": "Deux retraits latéraux sûrs ; pont sans chute arbitraire en versus.",
      "hazard_policy": {
        "story": "Éboulis annoncés en histoire, jamais pendant une prise non annulable.",
        "versus": "Dangers et transitions à dégâts désactivés dans le profil compétitif ; même collision au sol pour tous.",
        "accessibility": "Effets lumineux et mouvement de décor réglables ; aucun état communiqué uniquement par couleur."
      },
      "layers": [
        {
          "id": "or13_s_14_sky",
          "role": "Ciel/ambiance lointaine",
          "parallax_factor_proposed": 0.05
        },
        {
          "id": "or13_s_14_far",
          "role": "Horizon ou fond architectural",
          "parallax_factor_proposed": 0.18
        },
        {
          "id": "or13_s_14_mid",
          "role": "Architecture intermédiaire",
          "parallax_factor_proposed": 0.45
        },
        {
          "id": "or13_s_14_ground",
          "role": "Sol de jeu et repères d’ancrage",
          "parallax_factor_proposed": 1.0
        },
        {
          "id": "or13_s_14_foreground",
          "role": "Éléments d’avant-plan sans cacher les combattants",
          "parallax_factor_proposed": 1.1
        }
      ],
      "independent_props": [
        "Pilier de pont",
        "Plaque de fret arrachée"
      ],
      "reference_policy": "Géographie et architecture originale ; consoles/armes/véhicules repris de Halo demandent un modèle source identifié. Aucun master n’est une carte officielle reconstituée.",
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_s_14_master",
        "or13_s_14_sky",
        "or13_s_14_far",
        "or13_s_14_mid",
        "or13_s_14_ground",
        "or13_s_14_foreground",
        "or13_s_14_prop_01",
        "or13_s_14_prop_02"
      ]
    },
    {
      "id": "or13_s_15",
      "name": "Dock des pactes",
      "content_type": "original_stage",
      "lore_status": "original_compatible_proposal",
      "act": 4,
      "setting": "Kérane-9, colonie minière fictive, mars 2559",
      "biome": "Darse abritée",
      "lighting": "Crépuscule calme",
      "visual_identity": "Transport civil, passerelles, poste de contrôle mixte",
      "story_objective": "Rassembler les équipages et préparer les appareils.",
      "play_space": "Arène de dialogue/entraînement au centre d’un dock distinct.",
      "hazard_policy": {
        "story": "Passagers au fond, aucune cible civile dans le plan des coups.",
        "versus": "Dangers et transitions à dégâts désactivés dans le profil compétitif ; même collision au sol pour tous.",
        "accessibility": "Effets lumineux et mouvement de décor réglables ; aucun état communiqué uniquement par couleur."
      },
      "layers": [
        {
          "id": "or13_s_15_sky",
          "role": "Ciel/ambiance lointaine",
          "parallax_factor_proposed": 0.05
        },
        {
          "id": "or13_s_15_far",
          "role": "Horizon ou fond architectural",
          "parallax_factor_proposed": 0.18
        },
        {
          "id": "or13_s_15_mid",
          "role": "Architecture intermédiaire",
          "parallax_factor_proposed": 0.45
        },
        {
          "id": "or13_s_15_ground",
          "role": "Sol de jeu et repères d’ancrage",
          "parallax_factor_proposed": 1.0
        },
        {
          "id": "or13_s_15_foreground",
          "role": "Éléments d’avant-plan sans cacher les combattants",
          "parallax_factor_proposed": 1.1
        }
      ],
      "independent_props": [
        "Passerelle de navette",
        "Console d’embarquement"
      ],
      "reference_policy": "Géographie et architecture originale ; consoles/armes/véhicules repris de Halo demandent un modèle source identifié. Aucun master n’est une carte officielle reconstituée.",
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_s_15_master",
        "or13_s_15_sky",
        "or13_s_15_far",
        "or13_s_15_mid",
        "or13_s_15_ground",
        "or13_s_15_foreground",
        "or13_s_15_prop_01",
        "or13_s_15_prop_02"
      ]
    },
    {
      "id": "or13_s_16",
      "name": "Aérodrome sous l’orage",
      "content_type": "original_stage",
      "lore_status": "original_compatible_proposal",
      "act": 4,
      "setting": "Kérane-9, colonie minière fictive, mars 2559",
      "biome": "Piste de maintenance",
      "lighting": "Nuit humide, éclairs lointains",
      "visual_identity": "Feux de piste, hangars bas, tour d’entretien du Banshee",
      "story_objective": "Neutraliser la couverture aérienne du blocus.",
      "play_space": "Passerelle supérieure réservée au boss ; arène versus au sol.",
      "hazard_policy": {
        "story": "Éclairs optionnels ; trajectoires du boss annoncées indépendamment.",
        "versus": "Dangers et transitions à dégâts désactivés dans le profil compétitif ; même collision au sol pour tous.",
        "accessibility": "Effets lumineux et mouvement de décor réglables ; aucun état communiqué uniquement par couleur."
      },
      "layers": [
        {
          "id": "or13_s_16_sky",
          "role": "Ciel/ambiance lointaine",
          "parallax_factor_proposed": 0.05
        },
        {
          "id": "or13_s_16_far",
          "role": "Horizon ou fond architectural",
          "parallax_factor_proposed": 0.18
        },
        {
          "id": "or13_s_16_mid",
          "role": "Architecture intermédiaire",
          "parallax_factor_proposed": 0.45
        },
        {
          "id": "or13_s_16_ground",
          "role": "Sol de jeu et repères d’ancrage",
          "parallax_factor_proposed": 1.0
        },
        {
          "id": "or13_s_16_foreground",
          "role": "Éléments d’avant-plan sans cacher les combattants",
          "parallax_factor_proposed": 1.1
        }
      ],
      "independent_props": [
        "Balise de piste",
        "Berceau de Banshee"
      ],
      "reference_policy": "Géographie et architecture originale ; consoles/armes/véhicules repris de Halo demandent un modèle source identifié. Aucun master n’est une carte officielle reconstituée.",
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_s_16_master",
        "or13_s_16_sky",
        "or13_s_16_far",
        "or13_s_16_mid",
        "or13_s_16_ground",
        "or13_s_16_foreground",
        "or13_s_16_prop_01",
        "or13_s_16_prop_02"
      ]
    },
    {
      "id": "or13_s_17",
      "name": "Prison de conteneurs",
      "content_type": "original_stage",
      "lore_status": "original_compatible_proposal",
      "act": 5,
      "setting": "Kérane-9, colonie minière fictive, mars 2559",
      "biome": "Camp de transit",
      "lighting": "Nuit rouge sombre",
      "visual_identity": "Conteneurs verrouillés, portiques et clôtures de fret",
      "story_objective": "Libérer les personnes et retrouver l’équipe de neutralisation.",
      "play_space": "Allée sans prisonniers exposés pendant les affrontements.",
      "hazard_policy": {
        "story": "Alarme modifie les renforts, pas la visibilité des attaques.",
        "versus": "Dangers et transitions à dégâts désactivés dans le profil compétitif ; même collision au sol pour tous.",
        "accessibility": "Effets lumineux et mouvement de décor réglables ; aucun état communiqué uniquement par couleur."
      },
      "layers": [
        {
          "id": "or13_s_17_sky",
          "role": "Ciel/ambiance lointaine",
          "parallax_factor_proposed": 0.05
        },
        {
          "id": "or13_s_17_far",
          "role": "Horizon ou fond architectural",
          "parallax_factor_proposed": 0.18
        },
        {
          "id": "or13_s_17_mid",
          "role": "Architecture intermédiaire",
          "parallax_factor_proposed": 0.45
        },
        {
          "id": "or13_s_17_ground",
          "role": "Sol de jeu et repères d’ancrage",
          "parallax_factor_proposed": 1.0
        },
        {
          "id": "or13_s_17_foreground",
          "role": "Éléments d’avant-plan sans cacher les combattants",
          "parallax_factor_proposed": 1.1
        }
      ],
      "independent_props": [
        "Porte de conteneur",
        "Serrure mécanique"
      ],
      "reference_policy": "Géographie et architecture originale ; consoles/armes/véhicules repris de Halo demandent un modèle source identifié. Aucun master n’est une carte officielle reconstituée.",
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_s_17_master",
        "or13_s_17_sky",
        "or13_s_17_far",
        "or13_s_17_mid",
        "or13_s_17_ground",
        "or13_s_17_foreground",
        "or13_s_17_prop_01",
        "or13_s_17_prop_02"
      ]
    },
    {
      "id": "or13_s_18",
      "name": "Rampe de levage",
      "content_type": "original_stage",
      "lore_status": "original_compatible_proposal",
      "act": 5,
      "setting": "Kérane-9, colonie minière fictive, mars 2559",
      "biome": "Ascenseur de fret extérieur",
      "lighting": "Nuit, ciel ouvert",
      "visual_identity": "Plate-forme lourde, câbles épais, tours de guidage",
      "story_objective": "Empêcher le chef de capture de reprendre les prisonniers.",
      "play_space": "Sol large, poteaux latéraux pour anticiper les sauts du boss.",
      "hazard_policy": {
        "story": "Montée limitée au décor en versus ; collisions stables.",
        "versus": "Dangers et transitions à dégâts désactivés dans le profil compétitif ; même collision au sol pour tous.",
        "accessibility": "Effets lumineux et mouvement de décor réglables ; aucun état communiqué uniquement par couleur."
      },
      "layers": [
        {
          "id": "or13_s_18_sky",
          "role": "Ciel/ambiance lointaine",
          "parallax_factor_proposed": 0.05
        },
        {
          "id": "or13_s_18_far",
          "role": "Horizon ou fond architectural",
          "parallax_factor_proposed": 0.18
        },
        {
          "id": "or13_s_18_mid",
          "role": "Architecture intermédiaire",
          "parallax_factor_proposed": 0.45
        },
        {
          "id": "or13_s_18_ground",
          "role": "Sol de jeu et repères d’ancrage",
          "parallax_factor_proposed": 1.0
        },
        {
          "id": "or13_s_18_foreground",
          "role": "Éléments d’avant-plan sans cacher les combattants",
          "parallax_factor_proposed": 1.1
        }
      ],
      "independent_props": [
        "Câble de levage",
        "Treuil principal"
      ],
      "reference_policy": "Géographie et architecture originale ; consoles/armes/véhicules repris de Halo demandent un modèle source identifié. Aucun master n’est une carte officielle reconstituée.",
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_s_18_master",
        "or13_s_18_sky",
        "or13_s_18_far",
        "or13_s_18_mid",
        "or13_s_18_ground",
        "or13_s_18_foreground",
        "or13_s_18_prop_01",
        "or13_s_18_prop_02"
      ]
    },
    {
      "id": "or13_s_19",
      "name": "Galerie des accumulateurs",
      "content_type": "original_stage",
      "lore_status": "original_compatible_proposal",
      "act": 5,
      "setting": "Kérane-9, colonie minière fictive, mars 2559",
      "biome": "Sous-sol du relais",
      "lighting": "Cyan électrique et métal noir",
      "visual_identity": "Accumulateurs industriels humains, conduits isolés, panneaux analogiques",
      "story_objective": "Désamorcer la destruction du port et ouvrir le dernier accès.",
      "play_space": "Chemin central avec niches de sécurité ; pas de sol électrifié permanent.",
      "hazard_policy": {
        "story": "Zone sous tension clignote avec symbole et son avant activation.",
        "versus": "Dangers et transitions à dégâts désactivés dans le profil compétitif ; même collision au sol pour tous.",
        "accessibility": "Effets lumineux et mouvement de décor réglables ; aucun état communiqué uniquement par couleur."
      },
      "layers": [
        {
          "id": "or13_s_19_sky",
          "role": "Ciel/ambiance lointaine",
          "parallax_factor_proposed": 0.05
        },
        {
          "id": "or13_s_19_far",
          "role": "Horizon ou fond architectural",
          "parallax_factor_proposed": 0.18
        },
        {
          "id": "or13_s_19_mid",
          "role": "Architecture intermédiaire",
          "parallax_factor_proposed": 0.45
        },
        {
          "id": "or13_s_19_ground",
          "role": "Sol de jeu et repères d’ancrage",
          "parallax_factor_proposed": 1.0
        },
        {
          "id": "or13_s_19_foreground",
          "role": "Éléments d’avant-plan sans cacher les combattants",
          "parallax_factor_proposed": 1.1
        }
      ],
      "independent_props": [
        "Accumulateur fermé",
        "Sectionneur manuel"
      ],
      "reference_policy": "Géographie et architecture originale ; consoles/armes/véhicules repris de Halo demandent un modèle source identifié. Aucun master n’est une carte officielle reconstituée.",
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_s_19_master",
        "or13_s_19_sky",
        "or13_s_19_far",
        "or13_s_19_mid",
        "or13_s_19_ground",
        "or13_s_19_foreground",
        "or13_s_19_prop_01",
        "or13_s_19_prop_02"
      ]
    },
    {
      "id": "or13_s_20",
      "name": "Portique du Dernier Signal",
      "content_type": "original_stage",
      "lore_status": "original_compatible_proposal",
      "act": 5,
      "setting": "Kérane-9, colonie minière fictive, mars 2559",
      "biome": "Sommet du port de transmission",
      "lighting": "Aube suivante",
      "visual_identity": "Grande antenne humaine, vue sur navettes, mer et carrières",
      "story_objective": "Tenir le signal jusqu’au départ du dernier transport.",
      "play_space": "Plate-forme finale large, ancrages latéraux accessibles à tous.",
      "hazard_policy": {
        "story": "Le chef commande les portes via console ; chaque cycle laisse une sortie.",
        "versus": "Dangers et transitions à dégâts désactivés dans le profil compétitif ; même collision au sol pour tous.",
        "accessibility": "Effets lumineux et mouvement de décor réglables ; aucun état communiqué uniquement par couleur."
      },
      "layers": [
        {
          "id": "or13_s_20_sky",
          "role": "Ciel/ambiance lointaine",
          "parallax_factor_proposed": 0.05
        },
        {
          "id": "or13_s_20_far",
          "role": "Horizon ou fond architectural",
          "parallax_factor_proposed": 0.18
        },
        {
          "id": "or13_s_20_mid",
          "role": "Architecture intermédiaire",
          "parallax_factor_proposed": 0.45
        },
        {
          "id": "or13_s_20_ground",
          "role": "Sol de jeu et repères d’ancrage",
          "parallax_factor_proposed": 1.0
        },
        {
          "id": "or13_s_20_foreground",
          "role": "Éléments d’avant-plan sans cacher les combattants",
          "parallax_factor_proposed": 1.1
        }
      ],
      "independent_props": [
        "Relais principal",
        "Console des péages"
      ],
      "reference_policy": "Géographie et architecture originale ; consoles/armes/véhicules repris de Halo demandent un modèle source identifié. Aucun master n’est une carte officielle reconstituée.",
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_s_20_master",
        "or13_s_20_sky",
        "or13_s_20_far",
        "or13_s_20_mid",
        "or13_s_20_ground",
        "or13_s_20_foreground",
        "or13_s_20_prop_01",
        "or13_s_20_prop_02"
      ]
    }
  ],
  "enemy_roles": [
    {
      "id": "or13_e_picket",
      "name": "Guetteur de quai",
      "content_type": "original_enemy_role",
      "lore_status": "original_role_existing_species_and_equipment",
      "species": "Unggoy",
      "equipment_anchor": "Pistolet à plasma ; harnais Halo 3",
      "behavior": "Courtes salves depuis une couverture, recul si isolé.",
      "state_rule": "Paniques lisibles quand son chef tombe ; repli réel, pas une disparition.",
      "counterplay": "Approcher entre deux salves, contourner sa caisse.",
      "visual_lock": "Silhouette basse, réservoir complet ; brassard de péage original.",
      "spawn_contract": "Entrée hors zone sûre annoncée ; budget de groupe explicite, aucun renfort infini hors règle de mission.",
      "source_ids": [
        "OR-S04",
        "OR-S06"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_e_picket_full_right",
        "or13_e_picket_full_left",
        "or13_e_picket_weapon_or_affut"
      ]
    },
    {
      "id": "or13_e_heavy",
      "name": "Servant des stocks",
      "content_type": "original_enemy_role",
      "lore_status": "original_role_existing_species_and_equipment",
      "species": "Unggoy",
      "equipment_anchor": "Canon à combustible ; tenue Heavy Halo: Reach",
      "behavior": "Tir lourd parabolique préparé ; positionnement lent.",
      "state_rule": "Arrête le tir pendant une recharge ou une approche trop proche.",
      "counterplay": "Lire le canon levé et se rapprocher après le tir.",
      "visual_lock": "Arme lourde et réservoir Heavy Reach ; anatomie jamais fusionnée avec Halo 4.",
      "spawn_contract": "Entrée hors zone sûre annoncée ; budget de groupe explicite, aucun renfort infini hors règle de mission.",
      "source_ids": [
        "OR-S04"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_e_heavy_full_right",
        "or13_e_heavy_full_left",
        "or13_e_heavy_weapon_or_affut"
      ]
    },
    {
      "id": "or13_e_shield",
      "name": "Contrôleur de passage",
      "content_type": "original_enemy_role",
      "lore_status": "original_role_existing_species_and_equipment",
      "species": "Kig-Yar",
      "equipment_anchor": "Pistolet à plasma et bouclier de poignet Halo 3",
      "behavior": "Ferme un axe, laisse un flanc accessible.",
      "state_rule": "Tourne après un délai ; protège le collègue derrière lui.",
      "counterplay": "Changement de côté, prise compatible ou épuisement du gantelet.",
      "visual_lock": "Gantelet à gauche, ouverture au bon côté ; aucun miroir automatique.",
      "spawn_contract": "Entrée hors zone sûre annoncée ; budget de groupe explicite, aucun renfort infini hors règle de mission.",
      "source_ids": [
        "OR-S04",
        "OR-S06"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_e_shield_full_right",
        "or13_e_shield_full_left",
        "or13_e_shield_weapon_or_affut"
      ]
    },
    {
      "id": "or13_e_marksman",
      "name": "Tireur des mâts",
      "content_type": "original_enemy_role",
      "lore_status": "original_role_existing_species_and_equipment",
      "species": "Kig-Yar",
      "equipment_anchor": "Fusil de précision covenant — profil Halo 2",
      "behavior": "Annonce une visée puis tire depuis un nid identifiable.",
      "state_rule": "Repositionnement lent après deux engagements.",
      "counterplay": "Casser la ligne de vue, atteindre l’échelle de service.",
      "visual_lock": "Long fusil, harnais léger, pas de gantelet tenu en même temps.",
      "spawn_contract": "Entrée hors zone sûre annoncée ; budget de groupe explicite, aucun renfort infini hors règle de mission.",
      "source_ids": [
        "OR-S04"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_e_marksman_full_right",
        "or13_e_marksman_full_left",
        "or13_e_marksman_weapon_or_affut"
      ]
    },
    {
      "id": "or13_e_carbine",
      "name": "Mercenaire de raffinerie",
      "content_type": "original_enemy_role",
      "lore_status": "original_role_existing_species_and_equipment",
      "species": "Sangheili",
      "equipment_anchor": "Carabine et harnais Halo 3",
      "behavior": "Alterne tirs contrôlés et changement de couverture.",
      "state_rule": "Recharge de bouclier après une période sans pression.",
      "counterplay": "Maintenir la pression ou punir sa sortie de couverture.",
      "visual_lock": "Harnais entier Halo 3, couleur locale cuivre ; marque non présentée comme grade canonique.",
      "spawn_contract": "Entrée hors zone sûre annoncée ; budget de groupe explicite, aucun renfort infini hors règle de mission.",
      "source_ids": [
        "OR-S04"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_e_carbine_full_right",
        "or13_e_carbine_full_left",
        "or13_e_carbine_weapon_or_affut"
      ]
    },
    {
      "id": "or13_e_blade",
      "name": "Intercepteur de galerie",
      "content_type": "original_enemy_role",
      "lore_status": "original_role_existing_species_and_equipment",
      "species": "Sangheili",
      "equipment_anchor": "Épée à énergie ; harnais Spec Ops Halo: Reach",
      "behavior": "Prépare une approche camouflée puis une fente courte.",
      "state_rule": "Le camouflage laisse une distorsion, cesse pendant l’attaque et n’altère pas les collisions.",
      "counterplay": "Repérer la distorsion et garder l’accès étroit ; pas d’attaque invisible instantanée.",
      "visual_lock": "Silhouette Spec Ops Reach distincte de Ral ; équipement cohérent avec cette base.",
      "spawn_contract": "Entrée hors zone sûre annoncée ; budget de groupe explicite, aucun renfort infini hors règle de mission.",
      "source_ids": [
        "OR-S04",
        "OR-S05"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_e_blade_full_right",
        "or13_e_blade_full_left",
        "or13_e_blade_weapon_or_affut"
      ]
    },
    {
      "id": "or13_e_raider",
      "name": "Percepteur d’assaut",
      "content_type": "original_enemy_role",
      "lore_status": "original_role_existing_species_and_equipment",
      "species": "Jiralhanae",
      "equipment_anchor": "Spiker et plaques utilitaires parias",
      "behavior": "Avance par salves puis charge au contact.",
      "state_rule": "Change de phase après rupture de sa pièce d’armure prévue.",
      "counterplay": "Garder une distance puis punir la charge manquée.",
      "visual_lock": "Carrure brute, lourdes épaules, équipement identifiable sans multiplier les pointes décoratives.",
      "spawn_contract": "Entrée hors zone sûre annoncée ; budget de groupe explicite, aucun renfort infini hors règle de mission.",
      "source_ids": [
        "OR-S01",
        "OR-S07"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_e_raider_full_right",
        "or13_e_raider_full_left",
        "or13_e_raider_weapon_or_affut"
      ]
    },
    {
      "id": "or13_e_jumper",
      "name": "Récupérateur de toits",
      "content_type": "original_enemy_role",
      "lore_status": "original_role_existing_species_and_equipment",
      "species": "Jiralhanae",
      "equipment_anchor": "Propulseur de saut et Spiker — base Halo 3",
      "behavior": "Utilise des bonds pour changer d’accès, avec annonce et atterrissage.",
      "state_rule": "Thermique de prototype empêche des sauts ininterrompus.",
      "counterplay": "Attendre la réception ou le toucher avant l’allumage.",
      "visual_lock": "Gros propulseur dorsal lisible ; saut propulsé, pas vol stationnaire.",
      "spawn_contract": "Entrée hors zone sûre annoncée ; budget de groupe explicite, aucun renfort infini hors règle de mission.",
      "source_ids": [
        "OR-S07"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_e_jumper_full_right",
        "or13_e_jumper_full_left",
        "or13_e_jumper_weapon_or_affut"
      ]
    },
    {
      "id": "or13_e_contractor",
      "name": "Garde de contrat",
      "content_type": "original_enemy_role",
      "lore_status": "original_role_existing_species_and_equipment",
      "species": "Humain",
      "equipment_anchor": "Armure balistique locale basée sur UNSC Reach, M392 DMR",
      "behavior": "Tirs espacés, couverture et repli sous pression.",
      "state_rule": "Aucune augmentation secrète ni bouclier inventé.",
      "counterplay": "Fenêtres entre tirs ; corps à corps compatible avec son gabarit.",
      "visual_lock": "Tenue de sécurité réemployée, brassard de société original ; pas un Spartan recoloré.",
      "spawn_contract": "Entrée hors zone sûre annoncée ; budget de groupe explicite, aucun renfort infini hors règle de mission.",
      "source_ids": [
        "OR-S01"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_e_contractor_full_right",
        "or13_e_contractor_full_left",
        "or13_e_contractor_weapon_or_affut"
      ]
    },
    {
      "id": "or13_e_turret",
      "name": "Poste de défense capturé",
      "content_type": "original_enemy_role",
      "lore_status": "original_role_existing_species_and_equipment",
      "species": "Machine servie par un tireur humain",
      "equipment_anchor": "M247H — Halo: Reach, affût fixe et câble industriel local",
      "behavior": "Balaye un secteur annoncé puis refroidit.",
      "state_rule": "Le tireur est un acteur distinct, lié à l’arme ; la tourelle n’agit pas une fois abandonnée.",
      "counterplay": "Contourner le secteur ou neutraliser le servant ; pas de respawn dans le dos.",
      "visual_lock": "Tripode, arme et servant en sprites distincts ; géométrie M247H à vérifier avant production.",
      "spawn_contract": "Entrée hors zone sûre annoncée ; budget de groupe explicite, aucun renfort infini hors règle de mission.",
      "source_ids": [
        "OR-S01"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_e_turret_full_right",
        "or13_e_turret_full_left",
        "or13_e_turret_weapon_or_affut"
      ]
    }
  ],
  "bosses": [
    {
      "id": "or13_b_dorgann",
      "name": "Dorgann, percepteur du quai",
      "content_type": "original_boss_encounter",
      "lore_status": "original_encounter_existing_species_and_equipment",
      "species_or_frame": "Jiralhanae",
      "stage_id": "or13_s_02",
      "equipment_anchor": "Marteau Halo 3 ; armure utilitaire paria originale",
      "narrative": "Chef du premier barrage, il défend les prisonniers comme une réserve de rançons.",
      "visual_lock": "Épaule droite blanche, baudrier de jetons, marteau standard ; aucune taille gigantesque arbitraire.",
      "phases": [
        {
          "index": 1,
          "name": "Péage fermé",
          "behavior": "Bloque le passage par deux frappes lentes ; attaque unique active à la fois.",
          "telegraph": "Marteau levé et cri bref.",
          "counterplay": "Éviter la frappe puis toucher le flanc."
        },
        {
          "index": 2,
          "name": "Barrière rompue",
          "behavior": "Utilise une charge courte après destruction du portillon.",
          "telegraph": "Poids abaissé et tracé au sol.",
          "counterplay": "Laisser passer puis punir le dos."
        },
        {
          "index": 3,
          "name": "Retrait refusé",
          "behavior": "Alterne frappe et recul ; ne répare pas sa santé.",
          "telegraph": "Changement d’appui et marteau au côté.",
          "counterplay": "Attendre sa récupération, sans obligation de projectile."
        }
      ],
      "melee_only_route": "Le vaincre et actionner la barrière manuelle ; aucune commande de véhicule nécessaire.",
      "phase_contract": "Transitions après condition visible ; santé et munitions persistantes, pas de dégâts rejoués si la présentation est passée.",
      "independent_sprite_components": "Portillon et deux plaques d’épaule détachées",
      "specific_constraints": "Hache/arme supplémentaire exclue ; les phases ne lui inventent pas de pouvoirs.",
      "source_ids": [
        "OR-S01",
        "OR-S07"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_b_dorgann_full_right",
        "or13_b_dorgann_full_left",
        "or13_b_dorgann_vulnerable_component",
        "or13_b_dorgann_weapon_component"
      ]
    },
    {
      "id": "or13_b_zheeka",
      "name": "Zheeka, l’œil des câbles",
      "content_type": "original_boss_encounter",
      "lore_status": "original_encounter_existing_species_and_equipment",
      "species_or_frame": "Kig-Yar",
      "stage_id": "or13_s_04",
      "equipment_anchor": "Fusil de précision covenant Halo 2, harnais de tireur",
      "narrative": "Elle vend le contrôle du mât à la troupe locale et protège ses voies de sortie.",
      "visual_lock": "Long cou, dos étroit, capteur au casque et fusil exact ; pas de bouclier de poignet.",
      "phases": [
        {
          "index": 1,
          "name": "Ligne tendue",
          "behavior": "Tir précédé d’une ligne de visée depuis le nid gauche.",
          "telegraph": "Reflet de lunette et son de charge.",
          "counterplay": "Abri ou course vers l’accès au pied du nid."
        },
        {
          "index": 2,
          "name": "Câble coupé",
          "behavior": "Passe au nid droit, déplacement visible sur passerelle.",
          "telegraph": "Trajet montré sans tir pendant le déplacement.",
          "counterplay": "Couper la retraite et atteindre la plate-forme."
        },
        {
          "index": 3,
          "name": "Dernier palier",
          "behavior": "Descend au niveau de jeu avec arme secondaire de la même incarnation.",
          "telegraph": "Fusil rangé, aucun tir instantané.",
          "counterplay": "Duel de courte portée après l’approche."
        }
      ],
      "melee_only_route": "Les échelles et passerelles sont accessibles à tout gabarit ; un personnage sans tir peut l’atteindre.",
      "phase_contract": "Transitions après condition visible ; santé et munitions persistantes, pas de dégâts rejoués si la présentation est passée.",
      "independent_sprite_components": "Deux nids, câble et capteur de visée",
      "specific_constraints": "Son arme secondaire devra être verrouillée visuellement avant dessin, sans mélanger Halo 5.",
      "source_ids": [
        "OR-S04"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_b_zheeka_full_right",
        "or13_b_zheeka_full_left",
        "or13_b_zheeka_vulnerable_component",
        "or13_b_zheeka_weapon_component"
      ]
    },
    {
      "id": "or13_b_ghost",
      "name": "« Faille Rouge », Ghost de poursuite",
      "content_type": "original_boss_encounter",
      "lore_status": "original_encounter_existing_species_and_equipment",
      "species_or_frame": "Véhicule piloté",
      "stage_id": "or13_s_06",
      "equipment_anchor": "Ghost — silhouette Halo 3 ; marquage de péage original",
      "narrative": "Véhicule léger utilisé pour arrêter les convois terrestres.",
      "visual_lock": "Deux carénages latéraux, poste de pilotage et canons cohérents avec Halo 3, pas une fusion avec le Ghost Infinite.",
      "phases": [
        {
          "index": 1,
          "name": "Patrouille",
          "behavior": "Passages horizontaux avec salves limitées.",
          "telegraph": "Lumières de canons et moteur montant.",
          "counterplay": "Se placer derrière les piliers ou sauter le passage."
        },
        {
          "index": 2,
          "name": "Moteur exposé",
          "behavior": "Après collision avec un butoir montré, vitesse réduite et accès au côté.",
          "telegraph": "Carénage fissuré et arrêt net.",
          "counterplay": "Frapper le moteur exposé ou accéder au pilote."
        },
        {
          "index": 3,
          "name": "Évacuation du pilote",
          "behavior": "Le conducteur abandonne le véhicule endommagé ; son arme reste celle du rôle de base.",
          "telegraph": "Désengagement du siège.",
          "counterplay": "Terminer sur un adversaire individuel, pas sur une explosion obligatoire."
        }
      ],
      "melee_only_route": "La charge peut être amenée sur les butoirs ; fenêtres de mêlée au niveau du sol.",
      "phase_contract": "Transitions après condition visible ; santé et munitions persistantes, pas de dégâts rejoués si la présentation est passée.",
      "independent_sprite_components": "Carénages gauche/droit, canons, moteur et pilote",
      "specific_constraints": "Les dégâts mécaniques sont une chorégraphie originale ; pas de physique officielle revendiquée.",
      "source_ids": [
        "OR-S06"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_b_ghost_full_right",
        "or13_b_ghost_full_left",
        "or13_b_ghost_vulnerable_component",
        "or13_b_ghost_weapon_component"
      ]
    },
    {
      "id": "or13_b_shol",
      "name": "Shol ’Marev, gardien de la raffinerie",
      "content_type": "original_boss_encounter",
      "lore_status": "original_encounter_existing_species_and_equipment",
      "species_or_frame": "Sangheili",
      "stage_id": "or13_s_08",
      "equipment_anchor": "Harnais Spec Ops et épée Halo: Reach",
      "narrative": "Mercenaire qui a prolongé son contrat au prix de l’abandon des ouvriers.",
      "visual_lock": "Casque Spec Ops Reach, une seule épée, camouflage à distorsion lisible.",
      "phases": [
        {
          "index": 1,
          "name": "Contrat visible",
          "behavior": "Duel à l’épée avec parades frontales courtes.",
          "telegraph": "Garde haute distincte de sa fente.",
          "counterplay": "Prise compatible ou attaque retardée."
        },
        {
          "index": 2,
          "name": "Écrans coupés",
          "behavior": "Camouflage limité, sans téléportation ; distorsion et bruits de pas persistent.",
          "telegraph": "Extinction graduelle, ruissellement visible.",
          "counterplay": "Suivre les indices ou utiliser le couloir étroit."
        },
        {
          "index": 3,
          "name": "Clause finale",
          "behavior": "Bouclier rompu, attaques plus engagées mais aucune invulnérabilité permanente.",
          "telegraph": "Craquement de bouclier et reprise d’appui.",
          "counterplay": "Punir les longues récupérations."
        }
      ],
      "melee_only_route": "Combat entièrement réalisable en mêlée ; camouflage perceptible en modes d’accessibilité.",
      "phase_contract": "Transitions après condition visible ; santé et munitions persistantes, pas de dégâts rejoués si la présentation est passée.",
      "independent_sprite_components": "Émetteur d’épée, casque et générateur de camouflage",
      "specific_constraints": "Camouflage ne supprime pas les interactions physiques et ne réinitialise pas les PV.",
      "source_ids": [
        "OR-S04",
        "OR-S05"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_b_shol_full_right",
        "or13_b_shol_full_left",
        "or13_b_shol_vulnerable_component",
        "or13_b_shol_weapon_component"
      ]
    },
    {
      "id": "or13_b_wraith",
      "name": "« Torsion », Wraith du péage minier",
      "content_type": "original_boss_encounter",
      "lore_status": "original_encounter_existing_species_and_equipment",
      "species_or_frame": "Véhicule piloté",
      "stage_id": "or13_s_10",
      "equipment_anchor": "Wraith — incarnation Halo 3 ; tenue paria locale",
      "narrative": "Artillerie retenue dans la carrière pour immobiliser les transports de minerai.",
      "visual_lock": "Coque et mortier Halo 3 ; ajout de marquage peint, pas de canon inventé.",
      "phases": [
        {
          "index": 1,
          "name": "Cadrage",
          "behavior": "Mortiers annoncés sur le sol, une salve à la fois.",
          "telegraph": "Arc initial et zone d’impact.",
          "counterplay": "Utiliser les gradins sûrs et avancer entre les salves."
        },
        {
          "index": 2,
          "name": "Rotation courte",
          "behavior": "Tourelle secondaire et virage exposent l’arrière.",
          "telegraph": "Son de pivot, opérateur visible.",
          "counterplay": "Contourner pendant l’arc incomplet."
        },
        {
          "index": 3,
          "name": "Moteur condamné",
          "behavior": "Le refroidissement endommagé oblige des arrêts ; accès arrière à pied.",
          "telegraph": "Fumée localisée et arrêt annoncé.",
          "counterplay": "Frapper le composant arrière durant les arrêts."
        }
      ],
      "melee_only_route": "Rampe latérale et pauses imposées rendent le moteur accessible sans arme à distance.",
      "phase_contract": "Transitions après condition visible ; santé et munitions persistantes, pas de dégâts rejoués si la présentation est passée.",
      "independent_sprite_components": "Mortier, coque, moteur, tourelle secondaire et pilote",
      "specific_constraints": "L’itinéraire du boss appartient à cette arène ; aucun Wraith humanoïde avec une barre de vie arbitraire.",
      "source_ids": [
        "OR-S06"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_b_wraith_full_right",
        "or13_b_wraith_full_left",
        "or13_b_wraith_vulnerable_component",
        "or13_b_wraith_weapon_component"
      ]
    },
    {
      "id": "or13_b_mantis",
      "name": "Neris Voss et le Mantis réquisitionné",
      "content_type": "original_boss_encounter",
      "lore_status": "original_encounter_existing_species_and_equipment",
      "species_or_frame": "Humain dans véhicule",
      "stage_id": "or13_s_12",
      "equipment_anchor": "Mantis — incarnation Halo 4",
      "narrative": "Contremaître devenu chef de milice, Voss utilise un matériel capturé pour empêcher la réouverture des hangars.",
      "visual_lock": "Mantis complet Halo 4 ; peinture de chantier extérieure, aucun nouveau canon sur chaque épaule.",
      "phases": [
        {
          "index": 1,
          "name": "Atelier verrouillé",
          "behavior": "Balayage de mitrailleuse sur un secteur fixe.",
          "telegraph": "Canon tournant avant tir.",
          "counterplay": "Passer par les piliers et viser l’articulation quand elle est exposée."
        },
        {
          "index": 2,
          "name": "Stock compté",
          "behavior": "Salve de missiles finie ; recharge avec capot ouvert.",
          "telegraph": "Voyants de tubes et bips progressifs.",
          "counterplay": "Changer de niche puis atteindre la plate-forme de service."
        },
        {
          "index": 3,
          "name": "Mise en sécurité",
          "behavior": "Une jambe bloquée immobilise le châssis ; cockpit accessible par palan de service.",
          "telegraph": "Verrou mécanique visible et arme abaissée.",
          "counterplay": "Actionner l’arrêt manuel ou vaincre le pilote au sol selon la scène."
        }
      ],
      "melee_only_route": "Accès au palan et interrupteur utilisables par tous ; l’arrêt manuel valide la victoire autant que les dégâts.",
      "phase_contract": "Transitions après condition visible ; santé et munitions persistantes, pas de dégâts rejoués si la présentation est passée.",
      "independent_sprite_components": "Deux jambes, bras-armements, cabine, palan et pilote",
      "specific_constraints": "Aucun piratage instantané d’IA ni force de Spartan accordée à un humain ordinaire.",
      "source_ids": [
        "OR-S08"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_b_mantis_full_right",
        "or13_b_mantis_full_left",
        "or13_b_mantis_vulnerable_component",
        "or13_b_mantis_weapon_component"
      ]
    },
    {
      "id": "or13_b_hunters",
      "name": "Kol Thun Var et Dal Thun Var",
      "content_type": "original_boss_encounter",
      "lore_status": "original_encounter_existing_species_and_equipment",
      "species_or_frame": "Paire de Mgalekgolo",
      "stage_id": "or13_s_14",
      "equipment_anchor": "Deux Hunters — incarnation Halo 3",
      "narrative": "Paire assignée au col qui bloque les sorties du convoi ; la rencontre compte un boss et deux corps.",
      "visual_lock": "Deux silhouettes Hunter complètes, boucliers et canons dédiés ; liens corporels jamais transformés en monstre à deux têtes.",
      "phases": [
        {
          "index": 1,
          "name": "Passage tenu",
          "behavior": "L’un couvre au canon tandis que l’autre barre la route.",
          "telegraph": "Charge verte de canon distincte de préparation de mêlée.",
          "counterplay": "Attirer la mêlée puis passer sur le côté."
        },
        {
          "index": 2,
          "name": "Échelons séparés",
          "behavior": "Les piliers permettent de séparer brièvement leurs angles de couverture.",
          "telegraph": "Déplacement de la paire entièrement visible.",
          "counterplay": "Atteindre le dos exposé pendant une frappe manquée."
        },
        {
          "index": 3,
          "name": "Frère exposé",
          "behavior": "Le survivant augmente sa fréquence d’engagement ; sa santé restante reste réelle.",
          "telegraph": "Changement de posture après la chute de son partenaire.",
          "counterplay": "Attendre la charge engagée puis contourner."
        }
      ],
      "melee_only_route": "Zones latérales assez larges pour contourner les deux corps ; aucune exigence de tir de précision.",
      "phase_contract": "Transitions après condition visible ; santé et munitions persistantes, pas de dégâts rejoués si la présentation est passée.",
      "independent_sprite_components": "Deux corps, deux boucliers, deux canons, plaques dorsales spécifiques",
      "specific_constraints": "Deux ennemis biologiquement distincts ; pas de supercombine Needler universel ni de prise humanoïde.",
      "source_ids": [
        "OR-S04"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_b_hunters_full_right",
        "or13_b_hunters_full_left",
        "or13_b_hunters_vulnerable_component",
        "or13_b_hunters_weapon_component",
        "or13_b_hunters_dal_full_right",
        "or13_b_hunters_dal_full_left"
      ]
    },
    {
      "id": "or13_b_banshee",
      "name": "« Aile-Cendre », couverture du port",
      "content_type": "original_boss_encounter",
      "lore_status": "original_encounter_existing_species_and_equipment",
      "species_or_frame": "Véhicule piloté",
      "stage_id": "or13_s_16",
      "equipment_anchor": "Banshee atmosphérique — incarnation Halo 3",
      "narrative": "Un chasseur léger défend la baie et revient à son berceau de maintenance déjà endommagé.",
      "visual_lock": "Ailes, siège, canons et sous-face du Banshee Halo 3 ; pas de variante spatiale silencieusement substituée.",
      "phases": [
        {
          "index": 1,
          "name": "Passes basses",
          "behavior": "Survols annoncés à hauteur constante avec tir limité.",
          "telegraph": "Trajectoire sonore puis ombre de passage.",
          "counterplay": "Couverture sous hangar ; ne pas poursuivre l’appareil hors zone."
        },
        {
          "index": 2,
          "name": "Service contraint",
          "behavior": "Un défaut de refroidissement établi en intro force un arrêt au berceau.",
          "telegraph": "Retour visible et ouverture de la maintenance.",
          "counterplay": "Atteindre le berceau par l’escalier universel."
        },
        {
          "index": 3,
          "name": "Immobilisation",
          "behavior": "Le deuxième verrou de maintenance bloque l’appareil ; composant moteur accessible.",
          "telegraph": "Voyants des deux verrous.",
          "counterplay": "Détruire le composant ou forcer l’évacuation du pilote."
        }
      ],
      "melee_only_route": "Deux séquences de maintenance garanties donnent une route de victoire à toutes les armes, y compris uniquement en mêlée.",
      "phase_contract": "Transitions après condition visible ; santé et munitions persistantes, pas de dégâts rejoués si la présentation est passée.",
      "independent_sprite_components": "Coque, deux ailes, canons, moteur, berceau et pilote",
      "specific_constraints": "Le défaut est propre à ce véhicule dans le récit ; aucun cycle de panne universel attribué aux Banshees.",
      "source_ids": [
        "OR-S06"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_b_banshee_full_right",
        "or13_b_banshee_full_left",
        "or13_b_banshee_vulnerable_component",
        "or13_b_banshee_weapon_component"
      ]
    },
    {
      "id": "or13_b_vorgann",
      "name": "Vorgann, chef des captures",
      "content_type": "original_boss_encounter",
      "lore_status": "original_encounter_existing_species_and_equipment",
      "species_or_frame": "Jiralhanae",
      "stage_id": "or13_s_18",
      "equipment_anchor": "Propulseur de saut Halo 3, Spiker et plaques parias locales",
      "narrative": "Il dirige les équipes qui récupèrent les prisonniers évadés et refuse de laisser le monte-charge partir.",
      "visual_lock": "Grand propulseur dorsal, armure lourde et crochet de chargement rangé ; le crochet n’est pas une arme magique.",
      "phases": [
        {
          "index": 1,
          "name": "Rappel au sol",
          "behavior": "Sauts vers deux points annoncés, suivis d’une courte salve.",
          "telegraph": "Buses allumées et ombre de réception.",
          "counterplay": "Quitter la réception puis punir le tir."
        },
        {
          "index": 2,
          "name": "Treuils coupés",
          "behavior": "Réduit son trajet quand les deux ancrages sont neutralisés.",
          "telegraph": "Câbles relâchés, position de départ changée.",
          "counterplay": "Se placer derrière le poteau de guidage."
        },
        {
          "index": 3,
          "name": "Réserve vide",
          "behavior": "Après plusieurs bonds, récupération longue du propulseur.",
          "telegraph": "Buses éteintes et grondement étouffé.",
          "counterplay": "Punir l’arrêt au sol ; aucune phase de vol infini."
        }
      ],
      "melee_only_route": "Deux ancrages au niveau du sol et réceptions longues ; chaque gabarit peut achever la rencontre.",
      "phase_contract": "Transitions après condition visible ; santé et munitions persistantes, pas de dégâts rejoués si la présentation est passée.",
      "independent_sprite_components": "Propulseur, deux buses, baudrier de capture, ancrages et arme",
      "specific_constraints": "Thermique et phases sont des adaptations du projet, fondées sur le saut propulsé plutôt que le vol.",
      "source_ids": [
        "OR-S07"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_b_vorgann_full_right",
        "or13_b_vorgann_full_left",
        "or13_b_vorgann_vulnerable_component",
        "or13_b_vorgann_weapon_component"
      ]
    },
    {
      "id": "or13_b_kordrath",
      "name": "Kordrath, maître des péages",
      "content_type": "original_boss_encounter",
      "lore_status": "original_encounter_existing_species_and_equipment",
      "species_or_frame": "Jiralhanae",
      "stage_id": "or13_s_20",
      "equipment_anchor": "Armure de chef paria inspirée de Halo Wars 2 ; marteau de géométrie Halo 3",
      "narrative": "Commandant local qui a transformé le blocus en monopole des passages. Il préfère détruire les voies d’évacuation plutôt que perdre ses prises.",
      "visual_lock": "Épaulières larges, marque de péage découpée dans une plaque existante, visage distinct d’Atriox ou d’Escharum.",
      "phases": [
        {
          "index": 1,
          "name": "Droit de passage",
          "behavior": "Duel lourd avec commandement de deux portes ; aucune porte ne ferme les deux sorties.",
          "telegraph": "Console clignotante et annonce vocale avant fermeture.",
          "counterplay": "Choisir la sortie sûre puis punir la récupération du marteau."
        },
        {
          "index": 2,
          "name": "Registre brûlé",
          "behavior": "Perte de la console, attaque plus mobile ; un seul groupe de renforts borné.",
          "telegraph": "Destruction visible du boîtier et signal de renfort.",
          "counterplay": "Écarter le groupe, exploiter ses charges au milieu du plateau."
        },
        {
          "index": 3,
          "name": "Dernier signal",
          "behavior": "Reste seul au pied de l’antenne ; ultimes frappes engagées, sans seconde barre cachée.",
          "telegraph": "Arme levée et fissure déjà visible de la plaque de torse.",
          "counterplay": "Esquiver la série, toucher le flanc puis activer l’antenne."
        }
      ],
      "melee_only_route": "La console et l’antenne possèdent une interaction au sol ; toutes les routes de dégâts et de capture aboutissent au même état d’évacuation.",
      "phase_contract": "Transitions après condition visible ; santé et munitions persistantes, pas de dégâts rejoués si la présentation est passée.",
      "independent_sprite_components": "Corps, marteau, plaques, console des portes et relais",
      "specific_constraints": "Personnage original de portée locale ; aucune parenté, succession ou rivalité canonique inventée avec Atriox.",
      "source_ids": [
        "OR-S01",
        "OR-S07"
      ],
      "assets": [],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      },
      "planned_asset_ids": [
        "or13_b_kordrath_full_right",
        "or13_b_kordrath_full_left",
        "or13_b_kordrath_vulnerable_component",
        "or13_b_kordrath_weapon_component"
      ]
    }
  ],
  "missions": [
    {
      "id": "or13_m_01",
      "stage_id": "or13_s_01",
      "act_id": "or13_act_1",
      "objective": "Parcourir les quais et rétablir les signaux locaux.",
      "enemy_ids": [
        "or13_e_picket",
        "or13_e_shield"
      ],
      "boss_id": null,
      "reinforcement_budget_proposed": {
        "groups_max": 3,
        "concurrent_regular_enemies_max": 3,
        "status": "original_tuning_unimplemented"
      },
      "next_ids": [
        "or13_m_02"
      ],
      "unlocks": [],
      "checkpoint": "Avant engagement puis après objectif validé ; rejouer ne double pas les récompenses.",
      "failure_policy": "Reprise au checkpoint ; choix de difficulté et entraînement accessibles, aucune dépense réelle."
    },
    {
      "id": "or13_m_02",
      "stage_id": "or13_s_02",
      "act_id": "or13_act_1",
      "objective": "Abattre le poste qui retient les techniciens.",
      "enemy_ids": [
        "or13_e_raider",
        "or13_e_picket"
      ],
      "boss_id": "or13_b_dorgann",
      "reinforcement_budget_proposed": {
        "groups_max": 1,
        "concurrent_regular_enemies_max": 2,
        "status": "original_tuning_unimplemented"
      },
      "next_ids": [
        "or13_m_03"
      ],
      "unlocks": [
        "or13_f_ivo"
      ],
      "checkpoint": "Avant engagement puis après objectif validé ; rejouer ne double pas les récompenses.",
      "failure_policy": "Reprise au checkpoint ; choix de difficulté et entraînement accessibles, aucune dépense réelle."
    },
    {
      "id": "or13_m_03",
      "stage_id": "or13_s_03",
      "act_id": "or13_act_1",
      "objective": "Faire sortir les ouvriers par les portes latérales.",
      "enemy_ids": [
        "or13_e_contractor",
        "or13_e_picket"
      ],
      "boss_id": null,
      "reinforcement_budget_proposed": {
        "groups_max": 3,
        "concurrent_regular_enemies_max": 3,
        "status": "original_tuning_unimplemented"
      },
      "next_ids": [
        "or13_m_04"
      ],
      "unlocks": [],
      "checkpoint": "Avant engagement puis après objectif validé ; rejouer ne double pas les récompenses.",
      "failure_policy": "Reprise au checkpoint ; choix de difficulté et entraînement accessibles, aucune dépense réelle."
    },
    {
      "id": "or13_m_04",
      "stage_id": "or13_s_04",
      "act_id": "or13_act_1",
      "objective": "Faire taire les tireurs du relais de proximité.",
      "enemy_ids": [
        "or13_e_marksman",
        "or13_e_shield"
      ],
      "boss_id": "or13_b_zheeka",
      "reinforcement_budget_proposed": {
        "groups_max": 1,
        "concurrent_regular_enemies_max": 2,
        "status": "original_tuning_unimplemented"
      },
      "next_ids": [
        "or13_m_05"
      ],
      "unlocks": [
        "or13_f_ral"
      ],
      "checkpoint": "Avant engagement puis après objectif validé ; rejouer ne double pas les récompenses.",
      "failure_policy": "Reprise au checkpoint ; choix de difficulté et entraînement accessibles, aucune dépense réelle."
    },
    {
      "id": "or13_m_05",
      "stage_id": "or13_s_05",
      "act_id": "or13_act_2",
      "objective": "Négocier le passage puis repousser une reprise du marché.",
      "enemy_ids": [
        "or13_e_contractor",
        "or13_e_shield"
      ],
      "boss_id": null,
      "reinforcement_budget_proposed": {
        "groups_max": 3,
        "concurrent_regular_enemies_max": 3,
        "status": "original_tuning_unimplemented"
      },
      "next_ids": [
        "or13_m_06"
      ],
      "unlocks": [
        "or13_f_kesh"
      ],
      "checkpoint": "Avant engagement puis après objectif validé ; rejouer ne double pas les récompenses.",
      "failure_policy": "Reprise au checkpoint ; choix de difficulté et entraînement accessibles, aucune dépense réelle."
    },
    {
      "id": "or13_m_06",
      "stage_id": "or13_s_06",
      "act_id": "or13_act_2",
      "objective": "Intercepter le Ghost qui coupe la route du fret.",
      "enemy_ids": [
        "or13_e_picket",
        "or13_e_jumper"
      ],
      "boss_id": "or13_b_ghost",
      "reinforcement_budget_proposed": {
        "groups_max": 1,
        "concurrent_regular_enemies_max": 2,
        "status": "original_tuning_unimplemented"
      },
      "next_ids": [
        "or13_m_07"
      ],
      "unlocks": [],
      "checkpoint": "Avant engagement puis après objectif validé ; rejouer ne double pas les récompenses.",
      "failure_policy": "Reprise au checkpoint ; choix de difficulté et entraînement accessibles, aucune dépense réelle."
    },
    {
      "id": "or13_m_07",
      "stage_id": "or13_s_07",
      "act_id": "or13_act_2",
      "objective": "Libérer les manutentionnaires avant l’entrée en tunnel.",
      "enemy_ids": [
        "or13_e_raider",
        "or13_e_picket"
      ],
      "boss_id": null,
      "reinforcement_budget_proposed": {
        "groups_max": 3,
        "concurrent_regular_enemies_max": 3,
        "status": "original_tuning_unimplemented"
      },
      "next_ids": [
        "or13_m_08"
      ],
      "unlocks": [
        "or13_f_viblik"
      ],
      "checkpoint": "Avant engagement puis après objectif validé ; rejouer ne double pas les récompenses.",
      "failure_policy": "Reprise au checkpoint ; choix de difficulté et entraînement accessibles, aucune dépense réelle."
    },
    {
      "id": "or13_m_08",
      "stage_id": "or13_s_08",
      "act_id": "or13_act_2",
      "objective": "Prendre les clés d’accès du commandant mercenaire.",
      "enemy_ids": [
        "or13_e_blade",
        "or13_e_carbine"
      ],
      "boss_id": "or13_b_shol",
      "reinforcement_budget_proposed": {
        "groups_max": 1,
        "concurrent_regular_enemies_max": 2,
        "status": "original_tuning_unimplemented"
      },
      "next_ids": [
        "or13_m_09"
      ],
      "unlocks": [],
      "checkpoint": "Avant engagement puis après objectif validé ; rejouer ne double pas les récompenses.",
      "failure_policy": "Reprise au checkpoint ; choix de difficulté et entraînement accessibles, aucune dépense réelle."
    },
    {
      "id": "or13_m_09",
      "stage_id": "or13_s_09",
      "act_id": "or13_act_3",
      "objective": "Récupérer une unité de puissance encore réparable.",
      "enemy_ids": [
        "or13_e_heavy",
        "or13_e_shield"
      ],
      "boss_id": null,
      "reinforcement_budget_proposed": {
        "groups_max": 3,
        "concurrent_regular_enemies_max": 3,
        "status": "original_tuning_unimplemented"
      },
      "next_ids": [
        "or13_m_10"
      ],
      "unlocks": [],
      "checkpoint": "Avant engagement puis après objectif validé ; rejouer ne double pas les récompenses.",
      "failure_policy": "Reprise au checkpoint ; choix de difficulté et entraînement accessibles, aucune dépense réelle."
    },
    {
      "id": "or13_m_10",
      "stage_id": "or13_s_10",
      "act_id": "or13_act_3",
      "objective": "Ouvrir le passage aux convois et désarmer le Wraith.",
      "enemy_ids": [
        "or13_e_raider",
        "or13_e_heavy"
      ],
      "boss_id": "or13_b_wraith",
      "reinforcement_budget_proposed": {
        "groups_max": 1,
        "concurrent_regular_enemies_max": 2,
        "status": "original_tuning_unimplemented"
      },
      "next_ids": [
        "or13_m_11"
      ],
      "unlocks": [
        "or13_f_drovak"
      ],
      "checkpoint": "Avant engagement puis après objectif validé ; rejouer ne double pas les récompenses.",
      "failure_policy": "Reprise au checkpoint ; choix de difficulté et entraînement accessibles, aucune dépense réelle."
    },
    {
      "id": "or13_m_11",
      "stage_id": "or13_s_11",
      "act_id": "or13_act_3",
      "objective": "Contourner les barrages sans arrêter la ventilation des abris.",
      "enemy_ids": [
        "or13_e_blade",
        "or13_e_contractor"
      ],
      "boss_id": null,
      "reinforcement_budget_proposed": {
        "groups_max": 3,
        "concurrent_regular_enemies_max": 3,
        "status": "original_tuning_unimplemented"
      },
      "next_ids": [
        "or13_m_12"
      ],
      "unlocks": [],
      "checkpoint": "Avant engagement puis après objectif validé ; rejouer ne double pas les récompenses.",
      "failure_policy": "Reprise au checkpoint ; choix de difficulté et entraînement accessibles, aucune dépense réelle."
    },
    {
      "id": "or13_m_12",
      "stage_id": "or13_s_12",
      "act_id": "or13_act_3",
      "objective": "Empêcher le déplacement du châssis pris aux défenseurs.",
      "enemy_ids": [
        "or13_e_turret",
        "or13_e_contractor"
      ],
      "boss_id": "or13_b_mantis",
      "reinforcement_budget_proposed": {
        "groups_max": 1,
        "concurrent_regular_enemies_max": 2,
        "status": "original_tuning_unimplemented"
      },
      "next_ids": [
        "or13_m_13"
      ],
      "unlocks": [],
      "checkpoint": "Avant engagement puis après objectif validé ; rejouer ne double pas les récompenses.",
      "failure_policy": "Reprise au checkpoint ; choix de difficulté et entraînement accessibles, aucune dépense réelle."
    },
    {
      "id": "or13_m_13",
      "stage_id": "or13_s_13",
      "act_id": "or13_act_4",
      "objective": "Récupérer les blessés du transport médical.",
      "enemy_ids": [
        "or13_e_picket",
        "or13_e_marksman"
      ],
      "boss_id": null,
      "reinforcement_budget_proposed": {
        "groups_max": 3,
        "concurrent_regular_enemies_max": 3,
        "status": "original_tuning_unimplemented"
      },
      "next_ids": [
        "or13_m_14"
      ],
      "unlocks": [
        "or13_f_shaen"
      ],
      "checkpoint": "Avant engagement puis après objectif validé ; rejouer ne double pas les récompenses.",
      "failure_policy": "Reprise au checkpoint ; choix de difficulté et entraînement accessibles, aucune dépense réelle."
    },
    {
      "id": "or13_m_14",
      "stage_id": "or13_s_14",
      "act_id": "or13_act_4",
      "objective": "Franchir la ligne tenue par les deux Hunters.",
      "enemy_ids": [
        "or13_e_carbine",
        "or13_e_heavy"
      ],
      "boss_id": "or13_b_hunters",
      "reinforcement_budget_proposed": {
        "groups_max": 1,
        "concurrent_regular_enemies_max": 2,
        "status": "original_tuning_unimplemented"
      },
      "next_ids": [
        "or13_m_15"
      ],
      "unlocks": [],
      "checkpoint": "Avant engagement puis après objectif validé ; rejouer ne double pas les récompenses.",
      "failure_policy": "Reprise au checkpoint ; choix de difficulté et entraînement accessibles, aucune dépense réelle."
    },
    {
      "id": "or13_m_15",
      "stage_id": "or13_s_15",
      "act_id": "or13_act_4",
      "objective": "Rassembler les équipages et préparer les appareils.",
      "enemy_ids": [
        "or13_e_shield",
        "or13_e_contractor"
      ],
      "boss_id": null,
      "reinforcement_budget_proposed": {
        "groups_max": 3,
        "concurrent_regular_enemies_max": 3,
        "status": "original_tuning_unimplemented"
      },
      "next_ids": [
        "or13_m_16"
      ],
      "unlocks": [
        "or13_f_tessa"
      ],
      "checkpoint": "Avant engagement puis après objectif validé ; rejouer ne double pas les récompenses.",
      "failure_policy": "Reprise au checkpoint ; choix de difficulté et entraînement accessibles, aucune dépense réelle."
    },
    {
      "id": "or13_m_16",
      "stage_id": "or13_s_16",
      "act_id": "or13_act_4",
      "objective": "Neutraliser la couverture aérienne du blocus.",
      "enemy_ids": [
        "or13_e_jumper",
        "or13_e_marksman"
      ],
      "boss_id": "or13_b_banshee",
      "reinforcement_budget_proposed": {
        "groups_max": 1,
        "concurrent_regular_enemies_max": 2,
        "status": "original_tuning_unimplemented"
      },
      "next_ids": [
        "or13_m_17"
      ],
      "unlocks": [],
      "checkpoint": "Avant engagement puis après objectif validé ; rejouer ne double pas les récompenses.",
      "failure_policy": "Reprise au checkpoint ; choix de difficulté et entraînement accessibles, aucune dépense réelle."
    },
    {
      "id": "or13_m_17",
      "stage_id": "or13_s_17",
      "act_id": "or13_act_5",
      "objective": "Libérer les personnes et retrouver l’équipe de neutralisation.",
      "enemy_ids": [
        "or13_e_raider",
        "or13_e_turret"
      ],
      "boss_id": null,
      "reinforcement_budget_proposed": {
        "groups_max": 3,
        "concurrent_regular_enemies_max": 3,
        "status": "original_tuning_unimplemented"
      },
      "next_ids": [
        "or13_m_18"
      ],
      "unlocks": [
        "or13_f_elias"
      ],
      "checkpoint": "Avant engagement puis après objectif validé ; rejouer ne double pas les récompenses.",
      "failure_policy": "Reprise au checkpoint ; choix de difficulté et entraînement accessibles, aucune dépense réelle."
    },
    {
      "id": "or13_m_18",
      "stage_id": "or13_s_18",
      "act_id": "or13_act_5",
      "objective": "Empêcher le chef de capture de reprendre les prisonniers.",
      "enemy_ids": [
        "or13_e_jumper",
        "or13_e_raider"
      ],
      "boss_id": "or13_b_vorgann",
      "reinforcement_budget_proposed": {
        "groups_max": 1,
        "concurrent_regular_enemies_max": 2,
        "status": "original_tuning_unimplemented"
      },
      "next_ids": [
        "or13_m_19"
      ],
      "unlocks": [],
      "checkpoint": "Avant engagement puis après objectif validé ; rejouer ne double pas les récompenses.",
      "failure_policy": "Reprise au checkpoint ; choix de difficulté et entraînement accessibles, aucune dépense réelle."
    },
    {
      "id": "or13_m_19",
      "stage_id": "or13_s_19",
      "act_id": "or13_act_5",
      "objective": "Désamorcer la destruction du port et ouvrir le dernier accès.",
      "enemy_ids": [
        "or13_e_blade",
        "or13_e_heavy"
      ],
      "boss_id": null,
      "reinforcement_budget_proposed": {
        "groups_max": 3,
        "concurrent_regular_enemies_max": 3,
        "status": "original_tuning_unimplemented"
      },
      "next_ids": [
        "or13_m_20"
      ],
      "unlocks": [],
      "checkpoint": "Avant engagement puis après objectif validé ; rejouer ne double pas les récompenses.",
      "failure_policy": "Reprise au checkpoint ; choix de difficulté et entraînement accessibles, aucune dépense réelle."
    },
    {
      "id": "or13_m_20",
      "stage_id": "or13_s_20",
      "act_id": "or13_act_5",
      "objective": "Tenir le signal jusqu’au départ du dernier transport.",
      "enemy_ids": [
        "or13_e_raider",
        "or13_e_carbine"
      ],
      "boss_id": "or13_b_kordrath",
      "reinforcement_budget_proposed": {
        "groups_max": 1,
        "concurrent_regular_enemies_max": 2,
        "status": "original_tuning_unimplemented"
      },
      "next_ids": [],
      "unlocks": [],
      "checkpoint": "Avant engagement puis après objectif validé ; rejouer ne double pas les récompenses.",
      "failure_policy": "Reprise au checkpoint ; choix de difficulté et entraînement accessibles, aucune dépense réelle."
    }
  ],
  "team_synergies": [
    {
      "id": "or13_team_01",
      "fighters": [
        "or13_f_mara",
        "or13_f_dalia"
      ],
      "name": "Canal et coursive",
      "relationship": "Alliance de circonstance construite dans la campagne originale.",
      "super_design": "Mara verrouille l’axe par une rafale brève tandis que Dalia passe au contact ; aucune attaque si la partenaire est KO.",
      "finisher_design": "Après victoire et deux membres vivants, les deux combattants dégagent ensemble la voie d’évacuation ; variante adaptée aux machines.",
      "rules": "Réserver partenaire et ressource avant ouverture ; garde/raté courts, résultat conservé en scène abrégée, pas de résurrection.",
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      }
    },
    {
      "id": "or13_team_02",
      "fighters": [
        "or13_f_ivo",
        "or13_f_tessa"
      ],
      "name": "Fenêtre de départ",
      "relationship": "Alliance de circonstance construite dans la campagne originale.",
      "super_design": "Ivo force un déplacement avec une charge visible ; Tessa punit la sortie avec ses cartouches restantes.",
      "finisher_design": "Après victoire et deux membres vivants, les deux combattants dégagent ensemble la voie d’évacuation ; variante adaptée aux machines.",
      "rules": "Réserver partenaire et ressource avant ouverture ; garde/raté courts, résultat conservé en scène abrégée, pas de résurrection.",
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      }
    },
    {
      "id": "or13_team_03",
      "fighters": [
        "or13_f_ral",
        "or13_f_shaen"
      ],
      "name": "Deux hauteurs",
      "relationship": "Alliance de circonstance construite dans la campagne originale.",
      "super_design": "Ral confirme la première touche ; Shaen prend un angle haut seulement si le plafond et le propulseur le permettent.",
      "finisher_design": "Après victoire et deux membres vivants, les deux combattants dégagent ensemble la voie d’évacuation ; variante adaptée aux machines.",
      "rules": "Réserver partenaire et ressource avant ouverture ; garde/raté courts, résultat conservé en scène abrégée, pas de résurrection.",
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      }
    },
    {
      "id": "or13_team_04",
      "fighters": [
        "or13_f_kesh",
        "or13_f_viblik"
      ],
      "name": "Derrière le gantelet",
      "relationship": "Alliance de circonstance construite dans la campagne originale.",
      "super_design": "Kesh ouvre brièvement son bouclier pour laisser passer une salve de Viblik ; un flanc reste vulnérable.",
      "finisher_design": "Après victoire et deux membres vivants, les deux combattants dégagent ensemble la voie d’évacuation ; variante adaptée aux machines.",
      "rules": "Réserver partenaire et ressource avant ouverture ; garde/raté courts, résultat conservé en scène abrégée, pas de résurrection.",
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      }
    },
    {
      "id": "or13_team_05",
      "fighters": [
        "or13_f_drovak",
        "or13_f_elias"
      ],
      "name": "Passage forcé",
      "relationship": "Alliance de circonstance construite dans la campagne originale.",
      "super_design": "Une frappe de manche de Drovak ouvre une fenêtre de tir proche pour Elias ; aucun projectile lourd sans munition.",
      "finisher_design": "Après victoire et deux membres vivants, les deux combattants dégagent ensemble la voie d’évacuation ; variante adaptée aux machines.",
      "rules": "Réserver partenaire et ressource avant ouverture ; garde/raté courts, résultat conservé en scène abrégée, pas de résurrection.",
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      }
    }
  ],
  "bonus_activities": [
    {
      "id": "or13_bonus_manifest",
      "stage_id": "or13_s_05",
      "name": "Manifeste de cargaison",
      "objective": "Identifier les caisses utiles sous contrainte de temps lisible.",
      "teaches": "Lecture des icônes et planification ; pas un test de lore encyclopédique.",
      "reward": "Dossier de Kesh et coloris de contrat cosmétique.",
      "required_for_main_story": false,
      "failure_policy": "L’histoire continue ; activité rejouable directement.",
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      }
    },
    {
      "id": "or13_bonus_wagon",
      "stage_id": "or13_s_07",
      "name": "Décrochage de wagon",
      "objective": "Actionner les deux verrous dans l’ordre sans manquer la fenêtre sonore.",
      "teaches": "Positionnement et interactions, version sans QTE rapide disponible.",
      "reward": "Accessoire de sélection cosmétique pour Viblik.",
      "required_for_main_story": false,
      "failure_policy": "L’histoire continue ; activité rejouable directement.",
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      }
    },
    {
      "id": "or13_bonus_power",
      "stage_id": "or13_s_09",
      "name": "Ligne de secours",
      "objective": "Raccorder trois sections de circuit dans un ordre explicite.",
      "teaches": "Entités d’environnement, alternance de sécurité et d’exposition.",
      "reward": "Fiche d’atelier et palette d’Ivo.",
      "required_for_main_story": false,
      "failure_policy": "L’histoire continue ; activité rejouable directement.",
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      }
    },
    {
      "id": "or13_bonus_rescue",
      "stage_id": "or13_s_13",
      "name": "Dernier brancard",
      "objective": "Escorter les blessés sur un trajet borné sans tir sur eux.",
      "teaches": "Protection d’un objectif et relais ; pas de santé infinie à protéger.",
      "reward": "Insigne de transport médical original.",
      "required_for_main_story": false,
      "failure_policy": "L’histoire continue ; activité rejouable directement.",
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      }
    },
    {
      "id": "or13_bonus_dock",
      "stage_id": "or13_s_15",
      "name": "Coordination de quai",
      "objective": "Réussir assist, relais puis super confirmé sur mannequins.",
      "teaches": "Actions d’équipe sans dégâts de scénario.",
      "reward": "Dossier des cinq duos et thème de menu prévu.",
      "required_for_main_story": false,
      "failure_policy": "L’histoire continue ; activité rejouable directement.",
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      }
    }
  ],
  "production_assets": [
    {
      "id": "or13_f_mara_full_right",
      "owner_id": "or13_f_mara",
      "kind": "fighter_static",
      "brief": "Corps entier, garde statique orientée droite, PNG transparent ; mains, pieds, arme inclus.",
      "planned_path": "assets/original/dernier_signal/or13_f_mara/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_mara_full_left",
      "owner_id": "or13_f_mara",
      "kind": "fighter_static",
      "brief": "Vue gauche indépendante, sans miroir ; asymétries conservées.",
      "planned_path": "assets/original/dernier_signal/or13_f_mara/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_mara_portrait_threequarter",
      "owner_id": "or13_f_mara",
      "kind": "selection_portrait",
      "brief": "Portrait de sélection trois-quarts, fond transparent, même identité et palette.",
      "planned_path": "assets/original/dernier_signal/or13_f_mara/portrait_threequarter.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_mara_primary_weapon",
      "owner_id": "or13_f_mara",
      "kind": "equipment_cutout",
      "brief": "Arme principale isolée, état et incarnation identiques à la pose.",
      "planned_path": "assets/original/dernier_signal/or13_f_mara/primary_weapon.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_mara_distinct_equipment",
      "owner_id": "or13_f_mara",
      "kind": "equipment_cutout",
      "brief": "Équipement distinctif isolé avec pivot et orientation documentés.",
      "planned_path": "assets/original/dernier_signal/or13_f_mara/distinct_equipment.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_dalia_full_right",
      "owner_id": "or13_f_dalia",
      "kind": "fighter_static",
      "brief": "Corps entier, garde statique orientée droite, PNG transparent ; mains, pieds, arme inclus.",
      "planned_path": "assets/original/dernier_signal/or13_f_dalia/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_dalia_full_left",
      "owner_id": "or13_f_dalia",
      "kind": "fighter_static",
      "brief": "Vue gauche indépendante, sans miroir ; asymétries conservées.",
      "planned_path": "assets/original/dernier_signal/or13_f_dalia/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_dalia_portrait_threequarter",
      "owner_id": "or13_f_dalia",
      "kind": "selection_portrait",
      "brief": "Portrait de sélection trois-quarts, fond transparent, même identité et palette.",
      "planned_path": "assets/original/dernier_signal/or13_f_dalia/portrait_threequarter.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_dalia_primary_weapon",
      "owner_id": "or13_f_dalia",
      "kind": "equipment_cutout",
      "brief": "Arme principale isolée, état et incarnation identiques à la pose.",
      "planned_path": "assets/original/dernier_signal/or13_f_dalia/primary_weapon.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_dalia_distinct_equipment",
      "owner_id": "or13_f_dalia",
      "kind": "equipment_cutout",
      "brief": "Équipement distinctif isolé avec pivot et orientation documentés.",
      "planned_path": "assets/original/dernier_signal/or13_f_dalia/distinct_equipment.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_ivo_full_right",
      "owner_id": "or13_f_ivo",
      "kind": "fighter_static",
      "brief": "Corps entier, garde statique orientée droite, PNG transparent ; mains, pieds, arme inclus.",
      "planned_path": "assets/original/dernier_signal/or13_f_ivo/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_ivo_full_left",
      "owner_id": "or13_f_ivo",
      "kind": "fighter_static",
      "brief": "Vue gauche indépendante, sans miroir ; asymétries conservées.",
      "planned_path": "assets/original/dernier_signal/or13_f_ivo/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_ivo_portrait_threequarter",
      "owner_id": "or13_f_ivo",
      "kind": "selection_portrait",
      "brief": "Portrait de sélection trois-quarts, fond transparent, même identité et palette.",
      "planned_path": "assets/original/dernier_signal/or13_f_ivo/portrait_threequarter.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_ivo_primary_weapon",
      "owner_id": "or13_f_ivo",
      "kind": "equipment_cutout",
      "brief": "Arme principale isolée, état et incarnation identiques à la pose.",
      "planned_path": "assets/original/dernier_signal/or13_f_ivo/primary_weapon.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_ivo_distinct_equipment",
      "owner_id": "or13_f_ivo",
      "kind": "equipment_cutout",
      "brief": "Équipement distinctif isolé avec pivot et orientation documentés.",
      "planned_path": "assets/original/dernier_signal/or13_f_ivo/distinct_equipment.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_ral_full_right",
      "owner_id": "or13_f_ral",
      "kind": "fighter_static",
      "brief": "Corps entier, garde statique orientée droite, PNG transparent ; mains, pieds, arme inclus.",
      "planned_path": "assets/original/dernier_signal/or13_f_ral/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_ral_full_left",
      "owner_id": "or13_f_ral",
      "kind": "fighter_static",
      "brief": "Vue gauche indépendante, sans miroir ; asymétries conservées.",
      "planned_path": "assets/original/dernier_signal/or13_f_ral/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_ral_portrait_threequarter",
      "owner_id": "or13_f_ral",
      "kind": "selection_portrait",
      "brief": "Portrait de sélection trois-quarts, fond transparent, même identité et palette.",
      "planned_path": "assets/original/dernier_signal/or13_f_ral/portrait_threequarter.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_ral_primary_weapon",
      "owner_id": "or13_f_ral",
      "kind": "equipment_cutout",
      "brief": "Arme principale isolée, état et incarnation identiques à la pose.",
      "planned_path": "assets/original/dernier_signal/or13_f_ral/primary_weapon.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_ral_distinct_equipment",
      "owner_id": "or13_f_ral",
      "kind": "equipment_cutout",
      "brief": "Équipement distinctif isolé avec pivot et orientation documentés.",
      "planned_path": "assets/original/dernier_signal/or13_f_ral/distinct_equipment.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_kesh_full_right",
      "owner_id": "or13_f_kesh",
      "kind": "fighter_static",
      "brief": "Corps entier, garde statique orientée droite, PNG transparent ; mains, pieds, arme inclus.",
      "planned_path": "assets/original/dernier_signal/or13_f_kesh/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_kesh_full_left",
      "owner_id": "or13_f_kesh",
      "kind": "fighter_static",
      "brief": "Vue gauche indépendante, sans miroir ; asymétries conservées.",
      "planned_path": "assets/original/dernier_signal/or13_f_kesh/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_kesh_portrait_threequarter",
      "owner_id": "or13_f_kesh",
      "kind": "selection_portrait",
      "brief": "Portrait de sélection trois-quarts, fond transparent, même identité et palette.",
      "planned_path": "assets/original/dernier_signal/or13_f_kesh/portrait_threequarter.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_kesh_primary_weapon",
      "owner_id": "or13_f_kesh",
      "kind": "equipment_cutout",
      "brief": "Arme principale isolée, état et incarnation identiques à la pose.",
      "planned_path": "assets/original/dernier_signal/or13_f_kesh/primary_weapon.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_kesh_distinct_equipment",
      "owner_id": "or13_f_kesh",
      "kind": "equipment_cutout",
      "brief": "Équipement distinctif isolé avec pivot et orientation documentés.",
      "planned_path": "assets/original/dernier_signal/or13_f_kesh/distinct_equipment.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_viblik_full_right",
      "owner_id": "or13_f_viblik",
      "kind": "fighter_static",
      "brief": "Corps entier, garde statique orientée droite, PNG transparent ; mains, pieds, arme inclus.",
      "planned_path": "assets/original/dernier_signal/or13_f_viblik/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_viblik_full_left",
      "owner_id": "or13_f_viblik",
      "kind": "fighter_static",
      "brief": "Vue gauche indépendante, sans miroir ; asymétries conservées.",
      "planned_path": "assets/original/dernier_signal/or13_f_viblik/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_viblik_portrait_threequarter",
      "owner_id": "or13_f_viblik",
      "kind": "selection_portrait",
      "brief": "Portrait de sélection trois-quarts, fond transparent, même identité et palette.",
      "planned_path": "assets/original/dernier_signal/or13_f_viblik/portrait_threequarter.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_viblik_primary_weapon",
      "owner_id": "or13_f_viblik",
      "kind": "equipment_cutout",
      "brief": "Arme principale isolée, état et incarnation identiques à la pose.",
      "planned_path": "assets/original/dernier_signal/or13_f_viblik/primary_weapon.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_viblik_distinct_equipment",
      "owner_id": "or13_f_viblik",
      "kind": "equipment_cutout",
      "brief": "Équipement distinctif isolé avec pivot et orientation documentés.",
      "planned_path": "assets/original/dernier_signal/or13_f_viblik/distinct_equipment.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_drovak_full_right",
      "owner_id": "or13_f_drovak",
      "kind": "fighter_static",
      "brief": "Corps entier, garde statique orientée droite, PNG transparent ; mains, pieds, arme inclus.",
      "planned_path": "assets/original/dernier_signal/or13_f_drovak/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_drovak_full_left",
      "owner_id": "or13_f_drovak",
      "kind": "fighter_static",
      "brief": "Vue gauche indépendante, sans miroir ; asymétries conservées.",
      "planned_path": "assets/original/dernier_signal/or13_f_drovak/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_drovak_portrait_threequarter",
      "owner_id": "or13_f_drovak",
      "kind": "selection_portrait",
      "brief": "Portrait de sélection trois-quarts, fond transparent, même identité et palette.",
      "planned_path": "assets/original/dernier_signal/or13_f_drovak/portrait_threequarter.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_drovak_primary_weapon",
      "owner_id": "or13_f_drovak",
      "kind": "equipment_cutout",
      "brief": "Arme principale isolée, état et incarnation identiques à la pose.",
      "planned_path": "assets/original/dernier_signal/or13_f_drovak/primary_weapon.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_drovak_distinct_equipment",
      "owner_id": "or13_f_drovak",
      "kind": "equipment_cutout",
      "brief": "Équipement distinctif isolé avec pivot et orientation documentés.",
      "planned_path": "assets/original/dernier_signal/or13_f_drovak/distinct_equipment.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_shaen_full_right",
      "owner_id": "or13_f_shaen",
      "kind": "fighter_static",
      "brief": "Corps entier, garde statique orientée droite, PNG transparent ; mains, pieds, arme inclus.",
      "planned_path": "assets/original/dernier_signal/or13_f_shaen/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_shaen_full_left",
      "owner_id": "or13_f_shaen",
      "kind": "fighter_static",
      "brief": "Vue gauche indépendante, sans miroir ; asymétries conservées.",
      "planned_path": "assets/original/dernier_signal/or13_f_shaen/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_shaen_portrait_threequarter",
      "owner_id": "or13_f_shaen",
      "kind": "selection_portrait",
      "brief": "Portrait de sélection trois-quarts, fond transparent, même identité et palette.",
      "planned_path": "assets/original/dernier_signal/or13_f_shaen/portrait_threequarter.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_shaen_primary_weapon",
      "owner_id": "or13_f_shaen",
      "kind": "equipment_cutout",
      "brief": "Arme principale isolée, état et incarnation identiques à la pose.",
      "planned_path": "assets/original/dernier_signal/or13_f_shaen/primary_weapon.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_shaen_distinct_equipment",
      "owner_id": "or13_f_shaen",
      "kind": "equipment_cutout",
      "brief": "Équipement distinctif isolé avec pivot et orientation documentés.",
      "planned_path": "assets/original/dernier_signal/or13_f_shaen/distinct_equipment.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_tessa_full_right",
      "owner_id": "or13_f_tessa",
      "kind": "fighter_static",
      "brief": "Corps entier, garde statique orientée droite, PNG transparent ; mains, pieds, arme inclus.",
      "planned_path": "assets/original/dernier_signal/or13_f_tessa/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_tessa_full_left",
      "owner_id": "or13_f_tessa",
      "kind": "fighter_static",
      "brief": "Vue gauche indépendante, sans miroir ; asymétries conservées.",
      "planned_path": "assets/original/dernier_signal/or13_f_tessa/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_tessa_portrait_threequarter",
      "owner_id": "or13_f_tessa",
      "kind": "selection_portrait",
      "brief": "Portrait de sélection trois-quarts, fond transparent, même identité et palette.",
      "planned_path": "assets/original/dernier_signal/or13_f_tessa/portrait_threequarter.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_tessa_primary_weapon",
      "owner_id": "or13_f_tessa",
      "kind": "equipment_cutout",
      "brief": "Arme principale isolée, état et incarnation identiques à la pose.",
      "planned_path": "assets/original/dernier_signal/or13_f_tessa/primary_weapon.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_tessa_distinct_equipment",
      "owner_id": "or13_f_tessa",
      "kind": "equipment_cutout",
      "brief": "Équipement distinctif isolé avec pivot et orientation documentés.",
      "planned_path": "assets/original/dernier_signal/or13_f_tessa/distinct_equipment.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_elias_full_right",
      "owner_id": "or13_f_elias",
      "kind": "fighter_static",
      "brief": "Corps entier, garde statique orientée droite, PNG transparent ; mains, pieds, arme inclus.",
      "planned_path": "assets/original/dernier_signal/or13_f_elias/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_elias_full_left",
      "owner_id": "or13_f_elias",
      "kind": "fighter_static",
      "brief": "Vue gauche indépendante, sans miroir ; asymétries conservées.",
      "planned_path": "assets/original/dernier_signal/or13_f_elias/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_elias_portrait_threequarter",
      "owner_id": "or13_f_elias",
      "kind": "selection_portrait",
      "brief": "Portrait de sélection trois-quarts, fond transparent, même identité et palette.",
      "planned_path": "assets/original/dernier_signal/or13_f_elias/portrait_threequarter.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_elias_primary_weapon",
      "owner_id": "or13_f_elias",
      "kind": "equipment_cutout",
      "brief": "Arme principale isolée, état et incarnation identiques à la pose.",
      "planned_path": "assets/original/dernier_signal/or13_f_elias/primary_weapon.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_f_elias_distinct_equipment",
      "owner_id": "or13_f_elias",
      "kind": "equipment_cutout",
      "brief": "Équipement distinctif isolé avec pivot et orientation documentés.",
      "planned_path": "assets/original/dernier_signal/or13_f_elias/distinct_equipment.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_picket_full_right",
      "owner_id": "or13_e_picket",
      "kind": "enemy_static",
      "brief": "Classe entière orientée droite, armes et appareil respiratoire inclus.",
      "planned_path": "assets/original/dernier_signal/or13_e_picket/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_picket_full_left",
      "owner_id": "or13_e_picket",
      "kind": "enemy_static",
      "brief": "Vue gauche indépendante ; aucune inversion des gantelets ni poches.",
      "planned_path": "assets/original/dernier_signal/or13_e_picket/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_picket_weapon_or_affut",
      "owner_id": "or13_e_picket",
      "kind": "equipment_cutout",
      "brief": "Arme ou affût isolé, sans ajouter artificiellement une nouvelle classe.",
      "planned_path": "assets/original/dernier_signal/or13_e_picket/weapon_or_affut.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_heavy_full_right",
      "owner_id": "or13_e_heavy",
      "kind": "enemy_static",
      "brief": "Classe entière orientée droite, armes et appareil respiratoire inclus.",
      "planned_path": "assets/original/dernier_signal/or13_e_heavy/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_heavy_full_left",
      "owner_id": "or13_e_heavy",
      "kind": "enemy_static",
      "brief": "Vue gauche indépendante ; aucune inversion des gantelets ni poches.",
      "planned_path": "assets/original/dernier_signal/or13_e_heavy/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_heavy_weapon_or_affut",
      "owner_id": "or13_e_heavy",
      "kind": "equipment_cutout",
      "brief": "Arme ou affût isolé, sans ajouter artificiellement une nouvelle classe.",
      "planned_path": "assets/original/dernier_signal/or13_e_heavy/weapon_or_affut.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_shield_full_right",
      "owner_id": "or13_e_shield",
      "kind": "enemy_static",
      "brief": "Classe entière orientée droite, armes et appareil respiratoire inclus.",
      "planned_path": "assets/original/dernier_signal/or13_e_shield/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_shield_full_left",
      "owner_id": "or13_e_shield",
      "kind": "enemy_static",
      "brief": "Vue gauche indépendante ; aucune inversion des gantelets ni poches.",
      "planned_path": "assets/original/dernier_signal/or13_e_shield/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_shield_weapon_or_affut",
      "owner_id": "or13_e_shield",
      "kind": "equipment_cutout",
      "brief": "Arme ou affût isolé, sans ajouter artificiellement une nouvelle classe.",
      "planned_path": "assets/original/dernier_signal/or13_e_shield/weapon_or_affut.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_marksman_full_right",
      "owner_id": "or13_e_marksman",
      "kind": "enemy_static",
      "brief": "Classe entière orientée droite, armes et appareil respiratoire inclus.",
      "planned_path": "assets/original/dernier_signal/or13_e_marksman/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_marksman_full_left",
      "owner_id": "or13_e_marksman",
      "kind": "enemy_static",
      "brief": "Vue gauche indépendante ; aucune inversion des gantelets ni poches.",
      "planned_path": "assets/original/dernier_signal/or13_e_marksman/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_marksman_weapon_or_affut",
      "owner_id": "or13_e_marksman",
      "kind": "equipment_cutout",
      "brief": "Arme ou affût isolé, sans ajouter artificiellement une nouvelle classe.",
      "planned_path": "assets/original/dernier_signal/or13_e_marksman/weapon_or_affut.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_carbine_full_right",
      "owner_id": "or13_e_carbine",
      "kind": "enemy_static",
      "brief": "Classe entière orientée droite, armes et appareil respiratoire inclus.",
      "planned_path": "assets/original/dernier_signal/or13_e_carbine/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_carbine_full_left",
      "owner_id": "or13_e_carbine",
      "kind": "enemy_static",
      "brief": "Vue gauche indépendante ; aucune inversion des gantelets ni poches.",
      "planned_path": "assets/original/dernier_signal/or13_e_carbine/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_carbine_weapon_or_affut",
      "owner_id": "or13_e_carbine",
      "kind": "equipment_cutout",
      "brief": "Arme ou affût isolé, sans ajouter artificiellement une nouvelle classe.",
      "planned_path": "assets/original/dernier_signal/or13_e_carbine/weapon_or_affut.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_blade_full_right",
      "owner_id": "or13_e_blade",
      "kind": "enemy_static",
      "brief": "Classe entière orientée droite, armes et appareil respiratoire inclus.",
      "planned_path": "assets/original/dernier_signal/or13_e_blade/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_blade_full_left",
      "owner_id": "or13_e_blade",
      "kind": "enemy_static",
      "brief": "Vue gauche indépendante ; aucune inversion des gantelets ni poches.",
      "planned_path": "assets/original/dernier_signal/or13_e_blade/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_blade_weapon_or_affut",
      "owner_id": "or13_e_blade",
      "kind": "equipment_cutout",
      "brief": "Arme ou affût isolé, sans ajouter artificiellement une nouvelle classe.",
      "planned_path": "assets/original/dernier_signal/or13_e_blade/weapon_or_affut.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_raider_full_right",
      "owner_id": "or13_e_raider",
      "kind": "enemy_static",
      "brief": "Classe entière orientée droite, armes et appareil respiratoire inclus.",
      "planned_path": "assets/original/dernier_signal/or13_e_raider/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_raider_full_left",
      "owner_id": "or13_e_raider",
      "kind": "enemy_static",
      "brief": "Vue gauche indépendante ; aucune inversion des gantelets ni poches.",
      "planned_path": "assets/original/dernier_signal/or13_e_raider/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_raider_weapon_or_affut",
      "owner_id": "or13_e_raider",
      "kind": "equipment_cutout",
      "brief": "Arme ou affût isolé, sans ajouter artificiellement une nouvelle classe.",
      "planned_path": "assets/original/dernier_signal/or13_e_raider/weapon_or_affut.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_jumper_full_right",
      "owner_id": "or13_e_jumper",
      "kind": "enemy_static",
      "brief": "Classe entière orientée droite, armes et appareil respiratoire inclus.",
      "planned_path": "assets/original/dernier_signal/or13_e_jumper/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_jumper_full_left",
      "owner_id": "or13_e_jumper",
      "kind": "enemy_static",
      "brief": "Vue gauche indépendante ; aucune inversion des gantelets ni poches.",
      "planned_path": "assets/original/dernier_signal/or13_e_jumper/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_jumper_weapon_or_affut",
      "owner_id": "or13_e_jumper",
      "kind": "equipment_cutout",
      "brief": "Arme ou affût isolé, sans ajouter artificiellement une nouvelle classe.",
      "planned_path": "assets/original/dernier_signal/or13_e_jumper/weapon_or_affut.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_contractor_full_right",
      "owner_id": "or13_e_contractor",
      "kind": "enemy_static",
      "brief": "Classe entière orientée droite, armes et appareil respiratoire inclus.",
      "planned_path": "assets/original/dernier_signal/or13_e_contractor/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_contractor_full_left",
      "owner_id": "or13_e_contractor",
      "kind": "enemy_static",
      "brief": "Vue gauche indépendante ; aucune inversion des gantelets ni poches.",
      "planned_path": "assets/original/dernier_signal/or13_e_contractor/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_contractor_weapon_or_affut",
      "owner_id": "or13_e_contractor",
      "kind": "equipment_cutout",
      "brief": "Arme ou affût isolé, sans ajouter artificiellement une nouvelle classe.",
      "planned_path": "assets/original/dernier_signal/or13_e_contractor/weapon_or_affut.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_turret_full_right",
      "owner_id": "or13_e_turret",
      "kind": "enemy_static",
      "brief": "Classe entière orientée droite, armes et appareil respiratoire inclus.",
      "planned_path": "assets/original/dernier_signal/or13_e_turret/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_turret_full_left",
      "owner_id": "or13_e_turret",
      "kind": "enemy_static",
      "brief": "Vue gauche indépendante ; aucune inversion des gantelets ni poches.",
      "planned_path": "assets/original/dernier_signal/or13_e_turret/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_e_turret_weapon_or_affut",
      "owner_id": "or13_e_turret",
      "kind": "equipment_cutout",
      "brief": "Arme ou affût isolé, sans ajouter artificiellement une nouvelle classe.",
      "planned_path": "assets/original/dernier_signal/or13_e_turret/weapon_or_affut.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_dorgann_full_right",
      "owner_id": "or13_b_dorgann",
      "kind": "boss_static",
      "brief": "Vue entière côté droit, gabarit et modèle source verrouillés.",
      "planned_path": "assets/original/dernier_signal/or13_b_dorgann/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_dorgann_full_left",
      "owner_id": "or13_b_dorgann",
      "kind": "boss_static",
      "brief": "Vue gauche indépendante ; pour la paire, les deux corps ont leurs fichiers propres.",
      "planned_path": "assets/original/dernier_signal/or13_b_dorgann/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_dorgann_vulnerable_component",
      "owner_id": "or13_b_dorgann",
      "kind": "boss_component",
      "brief": "Premier composant vulnérable isolé ; dommage et intact dans des fichiers distincts à la phase suivante.",
      "planned_path": "assets/original/dernier_signal/or13_b_dorgann/vulnerable_component.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_dorgann_weapon_component",
      "owner_id": "or13_b_dorgann",
      "kind": "boss_component",
      "brief": "Arme principale isolée, pivot et espace de rotation documentés.",
      "planned_path": "assets/original/dernier_signal/or13_b_dorgann/weapon_component.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_zheeka_full_right",
      "owner_id": "or13_b_zheeka",
      "kind": "boss_static",
      "brief": "Vue entière côté droit, gabarit et modèle source verrouillés.",
      "planned_path": "assets/original/dernier_signal/or13_b_zheeka/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_zheeka_full_left",
      "owner_id": "or13_b_zheeka",
      "kind": "boss_static",
      "brief": "Vue gauche indépendante ; pour la paire, les deux corps ont leurs fichiers propres.",
      "planned_path": "assets/original/dernier_signal/or13_b_zheeka/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_zheeka_vulnerable_component",
      "owner_id": "or13_b_zheeka",
      "kind": "boss_component",
      "brief": "Premier composant vulnérable isolé ; dommage et intact dans des fichiers distincts à la phase suivante.",
      "planned_path": "assets/original/dernier_signal/or13_b_zheeka/vulnerable_component.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_zheeka_weapon_component",
      "owner_id": "or13_b_zheeka",
      "kind": "boss_component",
      "brief": "Arme principale isolée, pivot et espace de rotation documentés.",
      "planned_path": "assets/original/dernier_signal/or13_b_zheeka/weapon_component.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_ghost_full_right",
      "owner_id": "or13_b_ghost",
      "kind": "boss_static",
      "brief": "Vue entière côté droit, gabarit et modèle source verrouillés.",
      "planned_path": "assets/original/dernier_signal/or13_b_ghost/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_ghost_full_left",
      "owner_id": "or13_b_ghost",
      "kind": "boss_static",
      "brief": "Vue gauche indépendante ; pour la paire, les deux corps ont leurs fichiers propres.",
      "planned_path": "assets/original/dernier_signal/or13_b_ghost/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_ghost_vulnerable_component",
      "owner_id": "or13_b_ghost",
      "kind": "boss_component",
      "brief": "Premier composant vulnérable isolé ; dommage et intact dans des fichiers distincts à la phase suivante.",
      "planned_path": "assets/original/dernier_signal/or13_b_ghost/vulnerable_component.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_ghost_weapon_component",
      "owner_id": "or13_b_ghost",
      "kind": "boss_component",
      "brief": "Arme principale isolée, pivot et espace de rotation documentés.",
      "planned_path": "assets/original/dernier_signal/or13_b_ghost/weapon_component.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_shol_full_right",
      "owner_id": "or13_b_shol",
      "kind": "boss_static",
      "brief": "Vue entière côté droit, gabarit et modèle source verrouillés.",
      "planned_path": "assets/original/dernier_signal/or13_b_shol/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_shol_full_left",
      "owner_id": "or13_b_shol",
      "kind": "boss_static",
      "brief": "Vue gauche indépendante ; pour la paire, les deux corps ont leurs fichiers propres.",
      "planned_path": "assets/original/dernier_signal/or13_b_shol/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_shol_vulnerable_component",
      "owner_id": "or13_b_shol",
      "kind": "boss_component",
      "brief": "Premier composant vulnérable isolé ; dommage et intact dans des fichiers distincts à la phase suivante.",
      "planned_path": "assets/original/dernier_signal/or13_b_shol/vulnerable_component.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_shol_weapon_component",
      "owner_id": "or13_b_shol",
      "kind": "boss_component",
      "brief": "Arme principale isolée, pivot et espace de rotation documentés.",
      "planned_path": "assets/original/dernier_signal/or13_b_shol/weapon_component.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_wraith_full_right",
      "owner_id": "or13_b_wraith",
      "kind": "boss_static",
      "brief": "Vue entière côté droit, gabarit et modèle source verrouillés.",
      "planned_path": "assets/original/dernier_signal/or13_b_wraith/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_wraith_full_left",
      "owner_id": "or13_b_wraith",
      "kind": "boss_static",
      "brief": "Vue gauche indépendante ; pour la paire, les deux corps ont leurs fichiers propres.",
      "planned_path": "assets/original/dernier_signal/or13_b_wraith/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_wraith_vulnerable_component",
      "owner_id": "or13_b_wraith",
      "kind": "boss_component",
      "brief": "Premier composant vulnérable isolé ; dommage et intact dans des fichiers distincts à la phase suivante.",
      "planned_path": "assets/original/dernier_signal/or13_b_wraith/vulnerable_component.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_wraith_weapon_component",
      "owner_id": "or13_b_wraith",
      "kind": "boss_component",
      "brief": "Arme principale isolée, pivot et espace de rotation documentés.",
      "planned_path": "assets/original/dernier_signal/or13_b_wraith/weapon_component.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_mantis_full_right",
      "owner_id": "or13_b_mantis",
      "kind": "boss_static",
      "brief": "Vue entière côté droit, gabarit et modèle source verrouillés.",
      "planned_path": "assets/original/dernier_signal/or13_b_mantis/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_mantis_full_left",
      "owner_id": "or13_b_mantis",
      "kind": "boss_static",
      "brief": "Vue gauche indépendante ; pour la paire, les deux corps ont leurs fichiers propres.",
      "planned_path": "assets/original/dernier_signal/or13_b_mantis/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_mantis_vulnerable_component",
      "owner_id": "or13_b_mantis",
      "kind": "boss_component",
      "brief": "Premier composant vulnérable isolé ; dommage et intact dans des fichiers distincts à la phase suivante.",
      "planned_path": "assets/original/dernier_signal/or13_b_mantis/vulnerable_component.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_mantis_weapon_component",
      "owner_id": "or13_b_mantis",
      "kind": "boss_component",
      "brief": "Arme principale isolée, pivot et espace de rotation documentés.",
      "planned_path": "assets/original/dernier_signal/or13_b_mantis/weapon_component.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_hunters_full_right",
      "owner_id": "or13_b_hunters",
      "kind": "boss_static",
      "brief": "Kol Thun Var seul, corps entier côté droit, PNG transparent ; Dal reçoit ses fichiers propres.",
      "planned_path": "assets/original/dernier_signal/or13_b_hunters/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_hunters_full_left",
      "owner_id": "or13_b_hunters",
      "kind": "boss_static",
      "brief": "Kol Thun Var seul, côté gauche redessiné sans miroir, PNG transparent.",
      "planned_path": "assets/original/dernier_signal/or13_b_hunters/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_hunters_vulnerable_component",
      "owner_id": "or13_b_hunters",
      "kind": "boss_component",
      "brief": "Premier composant vulnérable isolé ; dommage et intact dans des fichiers distincts à la phase suivante.",
      "planned_path": "assets/original/dernier_signal/or13_b_hunters/vulnerable_component.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_hunters_weapon_component",
      "owner_id": "or13_b_hunters",
      "kind": "boss_component",
      "brief": "Arme principale isolée, pivot et espace de rotation documentés.",
      "planned_path": "assets/original/dernier_signal/or13_b_hunters/weapon_component.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_banshee_full_right",
      "owner_id": "or13_b_banshee",
      "kind": "boss_static",
      "brief": "Vue entière côté droit, gabarit et modèle source verrouillés.",
      "planned_path": "assets/original/dernier_signal/or13_b_banshee/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_banshee_full_left",
      "owner_id": "or13_b_banshee",
      "kind": "boss_static",
      "brief": "Vue gauche indépendante ; pour la paire, les deux corps ont leurs fichiers propres.",
      "planned_path": "assets/original/dernier_signal/or13_b_banshee/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_banshee_vulnerable_component",
      "owner_id": "or13_b_banshee",
      "kind": "boss_component",
      "brief": "Premier composant vulnérable isolé ; dommage et intact dans des fichiers distincts à la phase suivante.",
      "planned_path": "assets/original/dernier_signal/or13_b_banshee/vulnerable_component.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_banshee_weapon_component",
      "owner_id": "or13_b_banshee",
      "kind": "boss_component",
      "brief": "Arme principale isolée, pivot et espace de rotation documentés.",
      "planned_path": "assets/original/dernier_signal/or13_b_banshee/weapon_component.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_vorgann_full_right",
      "owner_id": "or13_b_vorgann",
      "kind": "boss_static",
      "brief": "Vue entière côté droit, gabarit et modèle source verrouillés.",
      "planned_path": "assets/original/dernier_signal/or13_b_vorgann/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_vorgann_full_left",
      "owner_id": "or13_b_vorgann",
      "kind": "boss_static",
      "brief": "Vue gauche indépendante ; pour la paire, les deux corps ont leurs fichiers propres.",
      "planned_path": "assets/original/dernier_signal/or13_b_vorgann/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_vorgann_vulnerable_component",
      "owner_id": "or13_b_vorgann",
      "kind": "boss_component",
      "brief": "Premier composant vulnérable isolé ; dommage et intact dans des fichiers distincts à la phase suivante.",
      "planned_path": "assets/original/dernier_signal/or13_b_vorgann/vulnerable_component.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_vorgann_weapon_component",
      "owner_id": "or13_b_vorgann",
      "kind": "boss_component",
      "brief": "Arme principale isolée, pivot et espace de rotation documentés.",
      "planned_path": "assets/original/dernier_signal/or13_b_vorgann/weapon_component.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_kordrath_full_right",
      "owner_id": "or13_b_kordrath",
      "kind": "boss_static",
      "brief": "Vue entière côté droit, gabarit et modèle source verrouillés.",
      "planned_path": "assets/original/dernier_signal/or13_b_kordrath/full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_kordrath_full_left",
      "owner_id": "or13_b_kordrath",
      "kind": "boss_static",
      "brief": "Vue gauche indépendante ; pour la paire, les deux corps ont leurs fichiers propres.",
      "planned_path": "assets/original/dernier_signal/or13_b_kordrath/full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_kordrath_vulnerable_component",
      "owner_id": "or13_b_kordrath",
      "kind": "boss_component",
      "brief": "Premier composant vulnérable isolé ; dommage et intact dans des fichiers distincts à la phase suivante.",
      "planned_path": "assets/original/dernier_signal/or13_b_kordrath/vulnerable_component.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_kordrath_weapon_component",
      "owner_id": "or13_b_kordrath",
      "kind": "boss_component",
      "brief": "Arme principale isolée, pivot et espace de rotation documentés.",
      "planned_path": "assets/original/dernier_signal/or13_b_kordrath/weapon_component.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_hunters_dal_full_right",
      "owner_id": "or13_b_hunters",
      "kind": "boss_static",
      "brief": "Dal Thun Var seul, corps entier côté droit, PNG transparent ; aucun second personnage dans le fichier.",
      "planned_path": "assets/original/dernier_signal/or13_b_hunters/dal_full_right.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_b_hunters_dal_full_left",
      "owner_id": "or13_b_hunters",
      "kind": "boss_static",
      "brief": "Dal Thun Var seul, vue gauche redessinée, PNG transparent.",
      "planned_path": "assets/original/dernier_signal/or13_b_hunters/dal_full_left.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_01_master",
      "owner_id": "or13_s_01",
      "kind": "stage_master",
      "brief": "Master de conception 16:9, cible 3840 × 2160 ; aucune certification de calques implicite.",
      "planned_path": "assets/original/dernier_signal/or13_s_01/master.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_01_sky",
      "owner_id": "or13_s_01",
      "kind": "parallax_layer",
      "brief": "Ciel/ambiance lointaine ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_01/sky.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_01_far",
      "owner_id": "or13_s_01",
      "kind": "parallax_layer",
      "brief": "Horizon ou fond architectural ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_01/far.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_01_mid",
      "owner_id": "or13_s_01",
      "kind": "parallax_layer",
      "brief": "Architecture intermédiaire ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_01/mid.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_01_ground",
      "owner_id": "or13_s_01",
      "kind": "parallax_layer",
      "brief": "Sol de jeu et repères d’ancrage ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_01/ground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_01_foreground",
      "owner_id": "or13_s_01",
      "kind": "parallax_layer",
      "brief": "Éléments d’avant-plan sans cacher les combattants ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_01/foreground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_01_prop_01",
      "owner_id": "or13_s_01",
      "kind": "prop_cutout",
      "brief": "Grue de fret isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_01/prop_01.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_01_prop_02",
      "owner_id": "or13_s_01",
      "kind": "prop_cutout",
      "brief": "Balise de quai isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_01/prop_02.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_02_master",
      "owner_id": "or13_s_02",
      "kind": "stage_master",
      "brief": "Master de conception 16:9, cible 3840 × 2160 ; aucune certification de calques implicite.",
      "planned_path": "assets/original/dernier_signal/or13_s_02/master.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_02_sky",
      "owner_id": "or13_s_02",
      "kind": "parallax_layer",
      "brief": "Ciel/ambiance lointaine ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_02/sky.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_02_far",
      "owner_id": "or13_s_02",
      "kind": "parallax_layer",
      "brief": "Horizon ou fond architectural ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_02/far.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_02_mid",
      "owner_id": "or13_s_02",
      "kind": "parallax_layer",
      "brief": "Architecture intermédiaire ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_02/mid.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_02_ground",
      "owner_id": "or13_s_02",
      "kind": "parallax_layer",
      "brief": "Sol de jeu et repères d’ancrage ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_02/ground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_02_foreground",
      "owner_id": "or13_s_02",
      "kind": "parallax_layer",
      "brief": "Éléments d’avant-plan sans cacher les combattants ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_02/foreground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_02_prop_01",
      "owner_id": "or13_s_02",
      "kind": "prop_cutout",
      "brief": "Barrière de péage isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_02/prop_01.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_02_prop_02",
      "owner_id": "or13_s_02",
      "kind": "prop_cutout",
      "brief": "Cabine de pesée isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_02/prop_02.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_03_master",
      "owner_id": "or13_s_03",
      "kind": "stage_master",
      "brief": "Master de conception 16:9, cible 3840 × 2160 ; aucune certification de calques implicite.",
      "planned_path": "assets/original/dernier_signal/or13_s_03/master.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_03_sky",
      "owner_id": "or13_s_03",
      "kind": "parallax_layer",
      "brief": "Ciel/ambiance lointaine ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_03/sky.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_03_far",
      "owner_id": "or13_s_03",
      "kind": "parallax_layer",
      "brief": "Horizon ou fond architectural ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_03/far.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_03_mid",
      "owner_id": "or13_s_03",
      "kind": "parallax_layer",
      "brief": "Architecture intermédiaire ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_03/mid.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_03_ground",
      "owner_id": "or13_s_03",
      "kind": "parallax_layer",
      "brief": "Sol de jeu et repères d’ancrage ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_03/ground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_03_foreground",
      "owner_id": "or13_s_03",
      "kind": "parallax_layer",
      "brief": "Éléments d’avant-plan sans cacher les combattants ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_03/foreground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_03_prop_01",
      "owner_id": "or13_s_03",
      "kind": "prop_cutout",
      "brief": "Pompe de saumure isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_03/prop_01.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_03_prop_02",
      "owner_id": "or13_s_03",
      "kind": "prop_cutout",
      "brief": "Bac hydroponique isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_03/prop_02.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_04_master",
      "owner_id": "or13_s_04",
      "kind": "stage_master",
      "brief": "Master de conception 16:9, cible 3840 × 2160 ; aucune certification de calques implicite.",
      "planned_path": "assets/original/dernier_signal/or13_s_04/master.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_04_sky",
      "owner_id": "or13_s_04",
      "kind": "parallax_layer",
      "brief": "Ciel/ambiance lointaine ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_04/sky.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_04_far",
      "owner_id": "or13_s_04",
      "kind": "parallax_layer",
      "brief": "Horizon ou fond architectural ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_04/far.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_04_mid",
      "owner_id": "or13_s_04",
      "kind": "parallax_layer",
      "brief": "Architecture intermédiaire ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_04/mid.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_04_ground",
      "owner_id": "or13_s_04",
      "kind": "parallax_layer",
      "brief": "Sol de jeu et repères d’ancrage ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_04/ground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_04_foreground",
      "owner_id": "or13_s_04",
      "kind": "parallax_layer",
      "brief": "Éléments d’avant-plan sans cacher les combattants ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_04/foreground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_04_prop_01",
      "owner_id": "or13_s_04",
      "kind": "prop_cutout",
      "brief": "Antenne parabolique isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_04/prop_01.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_04_prop_02",
      "owner_id": "or13_s_04",
      "kind": "prop_cutout",
      "brief": "Boîtier de commutation isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_04/prop_02.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_05_master",
      "owner_id": "or13_s_05",
      "kind": "stage_master",
      "brief": "Master de conception 16:9, cible 3840 × 2160 ; aucune certification de calques implicite.",
      "planned_path": "assets/original/dernier_signal/or13_s_05/master.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_05_sky",
      "owner_id": "or13_s_05",
      "kind": "parallax_layer",
      "brief": "Ciel/ambiance lointaine ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_05/sky.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_05_far",
      "owner_id": "or13_s_05",
      "kind": "parallax_layer",
      "brief": "Horizon ou fond architectural ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_05/far.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_05_mid",
      "owner_id": "or13_s_05",
      "kind": "parallax_layer",
      "brief": "Architecture intermédiaire ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_05/mid.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_05_ground",
      "owner_id": "or13_s_05",
      "kind": "parallax_layer",
      "brief": "Sol de jeu et repères d’ancrage ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_05/ground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_05_foreground",
      "owner_id": "or13_s_05",
      "kind": "parallax_layer",
      "brief": "Éléments d’avant-plan sans cacher les combattants ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_05/foreground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_05_prop_01",
      "owner_id": "or13_s_05",
      "kind": "prop_cutout",
      "brief": "Étal de pièces isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_05/prop_01.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_05_prop_02",
      "owner_id": "or13_s_05",
      "kind": "prop_cutout",
      "brief": "Cabine de navette déposée isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_05/prop_02.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_06_master",
      "owner_id": "or13_s_06",
      "kind": "stage_master",
      "brief": "Master de conception 16:9, cible 3840 × 2160 ; aucune certification de calques implicite.",
      "planned_path": "assets/original/dernier_signal/or13_s_06/master.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_06_sky",
      "owner_id": "or13_s_06",
      "kind": "parallax_layer",
      "brief": "Ciel/ambiance lointaine ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_06/sky.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_06_far",
      "owner_id": "or13_s_06",
      "kind": "parallax_layer",
      "brief": "Horizon ou fond architectural ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_06/far.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_06_mid",
      "owner_id": "or13_s_06",
      "kind": "parallax_layer",
      "brief": "Architecture intermédiaire ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_06/mid.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_06_ground",
      "owner_id": "or13_s_06",
      "kind": "parallax_layer",
      "brief": "Sol de jeu et repères d’ancrage ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_06/ground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_06_foreground",
      "owner_id": "or13_s_06",
      "kind": "parallax_layer",
      "brief": "Éléments d’avant-plan sans cacher les combattants ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_06/foreground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_06_prop_01",
      "owner_id": "or13_s_06",
      "kind": "prop_cutout",
      "brief": "Rouleau de convoyeur isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_06/prop_01.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_06_prop_02",
      "owner_id": "or13_s_06",
      "kind": "prop_cutout",
      "brief": "Pylône de maintenance isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_06/prop_02.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_07_master",
      "owner_id": "or13_s_07",
      "kind": "stage_master",
      "brief": "Master de conception 16:9, cible 3840 × 2160 ; aucune certification de calques implicite.",
      "planned_path": "assets/original/dernier_signal/or13_s_07/master.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_07_sky",
      "owner_id": "or13_s_07",
      "kind": "parallax_layer",
      "brief": "Ciel/ambiance lointaine ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_07/sky.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_07_far",
      "owner_id": "or13_s_07",
      "kind": "parallax_layer",
      "brief": "Horizon ou fond architectural ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_07/far.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_07_mid",
      "owner_id": "or13_s_07",
      "kind": "parallax_layer",
      "brief": "Architecture intermédiaire ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_07/mid.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_07_ground",
      "owner_id": "or13_s_07",
      "kind": "parallax_layer",
      "brief": "Sol de jeu et repères d’ancrage ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_07/ground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_07_foreground",
      "owner_id": "or13_s_07",
      "kind": "parallax_layer",
      "brief": "Éléments d’avant-plan sans cacher les combattants ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_07/foreground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_07_prop_01",
      "owner_id": "or13_s_07",
      "kind": "prop_cutout",
      "brief": "Attelage de wagon isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_07/prop_01.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_07_prop_02",
      "owner_id": "or13_s_07",
      "kind": "prop_cutout",
      "brief": "Benne de minerai isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_07/prop_02.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_08_master",
      "owner_id": "or13_s_08",
      "kind": "stage_master",
      "brief": "Master de conception 16:9, cible 3840 × 2160 ; aucune certification de calques implicite.",
      "planned_path": "assets/original/dernier_signal/or13_s_08/master.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_08_sky",
      "owner_id": "or13_s_08",
      "kind": "parallax_layer",
      "brief": "Ciel/ambiance lointaine ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_08/sky.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_08_far",
      "owner_id": "or13_s_08",
      "kind": "parallax_layer",
      "brief": "Horizon ou fond architectural ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_08/far.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_08_mid",
      "owner_id": "or13_s_08",
      "kind": "parallax_layer",
      "brief": "Architecture intermédiaire ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_08/mid.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_08_ground",
      "owner_id": "or13_s_08",
      "kind": "parallax_layer",
      "brief": "Sol de jeu et repères d’ancrage ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_08/ground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_08_foreground",
      "owner_id": "or13_s_08",
      "kind": "parallax_layer",
      "brief": "Éléments d’avant-plan sans cacher les combattants ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_08/foreground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_08_prop_01",
      "owner_id": "or13_s_08",
      "kind": "prop_cutout",
      "brief": "Vanne de purge isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_08/prop_01.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_08_prop_02",
      "owner_id": "or13_s_08",
      "kind": "prop_cutout",
      "brief": "Passerelle démontable isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_08/prop_02.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_09_master",
      "owner_id": "or13_s_09",
      "kind": "stage_master",
      "brief": "Master de conception 16:9, cible 3840 × 2160 ; aucune certification de calques implicite.",
      "planned_path": "assets/original/dernier_signal/or13_s_09/master.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_09_sky",
      "owner_id": "or13_s_09",
      "kind": "parallax_layer",
      "brief": "Ciel/ambiance lointaine ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_09/sky.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_09_far",
      "owner_id": "or13_s_09",
      "kind": "parallax_layer",
      "brief": "Horizon ou fond architectural ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_09/far.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_09_mid",
      "owner_id": "or13_s_09",
      "kind": "parallax_layer",
      "brief": "Architecture intermédiaire ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_09/mid.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_09_ground",
      "owner_id": "or13_s_09",
      "kind": "parallax_layer",
      "brief": "Sol de jeu et repères d’ancrage ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_09/ground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_09_foreground",
      "owner_id": "or13_s_09",
      "kind": "parallax_layer",
      "brief": "Éléments d’avant-plan sans cacher les combattants ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_09/foreground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_09_prop_01",
      "owner_id": "or13_s_09",
      "kind": "prop_cutout",
      "brief": "Échangeur tubulaire isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_09/prop_01.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_09_prop_02",
      "owner_id": "or13_s_09",
      "kind": "prop_cutout",
      "brief": "Panneau d’isolement isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_09/prop_02.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_10_master",
      "owner_id": "or13_s_10",
      "kind": "stage_master",
      "brief": "Master de conception 16:9, cible 3840 × 2160 ; aucune certification de calques implicite.",
      "planned_path": "assets/original/dernier_signal/or13_s_10/master.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_10_sky",
      "owner_id": "or13_s_10",
      "kind": "parallax_layer",
      "brief": "Ciel/ambiance lointaine ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_10/sky.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_10_far",
      "owner_id": "or13_s_10",
      "kind": "parallax_layer",
      "brief": "Horizon ou fond architectural ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_10/far.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_10_mid",
      "owner_id": "or13_s_10",
      "kind": "parallax_layer",
      "brief": "Architecture intermédiaire ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_10/mid.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_10_ground",
      "owner_id": "or13_s_10",
      "kind": "parallax_layer",
      "brief": "Sol de jeu et repères d’ancrage ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_10/ground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_10_foreground",
      "owner_id": "or13_s_10",
      "kind": "parallax_layer",
      "brief": "Éléments d’avant-plan sans cacher les combattants ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_10/foreground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_10_prop_01",
      "owner_id": "or13_s_10",
      "kind": "prop_cutout",
      "brief": "Bloc de carrière isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_10/prop_01.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_10_prop_02",
      "owner_id": "or13_s_10",
      "kind": "prop_cutout",
      "brief": "Rampe de service isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_10/prop_02.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_11_master",
      "owner_id": "or13_s_11",
      "kind": "stage_master",
      "brief": "Master de conception 16:9, cible 3840 × 2160 ; aucune certification de calques implicite.",
      "planned_path": "assets/original/dernier_signal/or13_s_11/master.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_11_sky",
      "owner_id": "or13_s_11",
      "kind": "parallax_layer",
      "brief": "Ciel/ambiance lointaine ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_11/sky.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_11_far",
      "owner_id": "or13_s_11",
      "kind": "parallax_layer",
      "brief": "Horizon ou fond architectural ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_11/far.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_11_mid",
      "owner_id": "or13_s_11",
      "kind": "parallax_layer",
      "brief": "Architecture intermédiaire ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_11/mid.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_11_ground",
      "owner_id": "or13_s_11",
      "kind": "parallax_layer",
      "brief": "Sol de jeu et repères d’ancrage ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_11/ground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_11_foreground",
      "owner_id": "or13_s_11",
      "kind": "parallax_layer",
      "brief": "Éléments d’avant-plan sans cacher les combattants ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_11/foreground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_11_prop_01",
      "owner_id": "or13_s_11",
      "kind": "prop_cutout",
      "brief": "Grille de ventilateur isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_11/prop_01.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_11_prop_02",
      "owner_id": "or13_s_11",
      "kind": "prop_cutout",
      "brief": "Lampadaire minier isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_11/prop_02.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_12_master",
      "owner_id": "or13_s_12",
      "kind": "stage_master",
      "brief": "Master de conception 16:9, cible 3840 × 2160 ; aucune certification de calques implicite.",
      "planned_path": "assets/original/dernier_signal/or13_s_12/master.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_12_sky",
      "owner_id": "or13_s_12",
      "kind": "parallax_layer",
      "brief": "Ciel/ambiance lointaine ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_12/sky.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_12_far",
      "owner_id": "or13_s_12",
      "kind": "parallax_layer",
      "brief": "Horizon ou fond architectural ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_12/far.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_12_mid",
      "owner_id": "or13_s_12",
      "kind": "parallax_layer",
      "brief": "Architecture intermédiaire ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_12/mid.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_12_ground",
      "owner_id": "or13_s_12",
      "kind": "parallax_layer",
      "brief": "Sol de jeu et repères d’ancrage ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_12/ground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_12_foreground",
      "owner_id": "or13_s_12",
      "kind": "parallax_layer",
      "brief": "Éléments d’avant-plan sans cacher les combattants ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_12/foreground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_12_prop_01",
      "owner_id": "or13_s_12",
      "kind": "prop_cutout",
      "brief": "Palan industriel isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_12/prop_01.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_12_prop_02",
      "owner_id": "or13_s_12",
      "kind": "prop_cutout",
      "brief": "Support de jambe de Mantis isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_12/prop_02.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_13_master",
      "owner_id": "or13_s_13",
      "kind": "stage_master",
      "brief": "Master de conception 16:9, cible 3840 × 2160 ; aucune certification de calques implicite.",
      "planned_path": "assets/original/dernier_signal/or13_s_13/master.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_13_sky",
      "owner_id": "or13_s_13",
      "kind": "parallax_layer",
      "brief": "Ciel/ambiance lointaine ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_13/sky.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_13_far",
      "owner_id": "or13_s_13",
      "kind": "parallax_layer",
      "brief": "Horizon ou fond architectural ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_13/far.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_13_mid",
      "owner_id": "or13_s_13",
      "kind": "parallax_layer",
      "brief": "Architecture intermédiaire ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_13/mid.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_13_ground",
      "owner_id": "or13_s_13",
      "kind": "parallax_layer",
      "brief": "Sol de jeu et repères d’ancrage ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_13/ground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_13_foreground",
      "owner_id": "or13_s_13",
      "kind": "parallax_layer",
      "brief": "Éléments d’avant-plan sans cacher les combattants ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_13/foreground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_13_prop_01",
      "owner_id": "or13_s_13",
      "kind": "prop_cutout",
      "brief": "Passerelle de secours isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_13/prop_01.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_13_prop_02",
      "owner_id": "or13_s_13",
      "kind": "prop_cutout",
      "brief": "Balise médicale isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_13/prop_02.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_14_master",
      "owner_id": "or13_s_14",
      "kind": "stage_master",
      "brief": "Master de conception 16:9, cible 3840 × 2160 ; aucune certification de calques implicite.",
      "planned_path": "assets/original/dernier_signal/or13_s_14/master.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_14_sky",
      "owner_id": "or13_s_14",
      "kind": "parallax_layer",
      "brief": "Ciel/ambiance lointaine ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_14/sky.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_14_far",
      "owner_id": "or13_s_14",
      "kind": "parallax_layer",
      "brief": "Horizon ou fond architectural ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_14/far.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_14_mid",
      "owner_id": "or13_s_14",
      "kind": "parallax_layer",
      "brief": "Architecture intermédiaire ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_14/mid.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_14_ground",
      "owner_id": "or13_s_14",
      "kind": "parallax_layer",
      "brief": "Sol de jeu et repères d’ancrage ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_14/ground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_14_foreground",
      "owner_id": "or13_s_14",
      "kind": "parallax_layer",
      "brief": "Éléments d’avant-plan sans cacher les combattants ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_14/foreground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_14_prop_01",
      "owner_id": "or13_s_14",
      "kind": "prop_cutout",
      "brief": "Pilier de pont isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_14/prop_01.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_14_prop_02",
      "owner_id": "or13_s_14",
      "kind": "prop_cutout",
      "brief": "Plaque de fret arrachée isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_14/prop_02.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_15_master",
      "owner_id": "or13_s_15",
      "kind": "stage_master",
      "brief": "Master de conception 16:9, cible 3840 × 2160 ; aucune certification de calques implicite.",
      "planned_path": "assets/original/dernier_signal/or13_s_15/master.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_15_sky",
      "owner_id": "or13_s_15",
      "kind": "parallax_layer",
      "brief": "Ciel/ambiance lointaine ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_15/sky.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_15_far",
      "owner_id": "or13_s_15",
      "kind": "parallax_layer",
      "brief": "Horizon ou fond architectural ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_15/far.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_15_mid",
      "owner_id": "or13_s_15",
      "kind": "parallax_layer",
      "brief": "Architecture intermédiaire ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_15/mid.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_15_ground",
      "owner_id": "or13_s_15",
      "kind": "parallax_layer",
      "brief": "Sol de jeu et repères d’ancrage ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_15/ground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_15_foreground",
      "owner_id": "or13_s_15",
      "kind": "parallax_layer",
      "brief": "Éléments d’avant-plan sans cacher les combattants ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_15/foreground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_15_prop_01",
      "owner_id": "or13_s_15",
      "kind": "prop_cutout",
      "brief": "Passerelle de navette isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_15/prop_01.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_15_prop_02",
      "owner_id": "or13_s_15",
      "kind": "prop_cutout",
      "brief": "Console d’embarquement isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_15/prop_02.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_16_master",
      "owner_id": "or13_s_16",
      "kind": "stage_master",
      "brief": "Master de conception 16:9, cible 3840 × 2160 ; aucune certification de calques implicite.",
      "planned_path": "assets/original/dernier_signal/or13_s_16/master.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_16_sky",
      "owner_id": "or13_s_16",
      "kind": "parallax_layer",
      "brief": "Ciel/ambiance lointaine ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_16/sky.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_16_far",
      "owner_id": "or13_s_16",
      "kind": "parallax_layer",
      "brief": "Horizon ou fond architectural ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_16/far.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_16_mid",
      "owner_id": "or13_s_16",
      "kind": "parallax_layer",
      "brief": "Architecture intermédiaire ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_16/mid.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_16_ground",
      "owner_id": "or13_s_16",
      "kind": "parallax_layer",
      "brief": "Sol de jeu et repères d’ancrage ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_16/ground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_16_foreground",
      "owner_id": "or13_s_16",
      "kind": "parallax_layer",
      "brief": "Éléments d’avant-plan sans cacher les combattants ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_16/foreground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_16_prop_01",
      "owner_id": "or13_s_16",
      "kind": "prop_cutout",
      "brief": "Balise de piste isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_16/prop_01.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_16_prop_02",
      "owner_id": "or13_s_16",
      "kind": "prop_cutout",
      "brief": "Berceau de Banshee isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_16/prop_02.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_17_master",
      "owner_id": "or13_s_17",
      "kind": "stage_master",
      "brief": "Master de conception 16:9, cible 3840 × 2160 ; aucune certification de calques implicite.",
      "planned_path": "assets/original/dernier_signal/or13_s_17/master.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_17_sky",
      "owner_id": "or13_s_17",
      "kind": "parallax_layer",
      "brief": "Ciel/ambiance lointaine ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_17/sky.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_17_far",
      "owner_id": "or13_s_17",
      "kind": "parallax_layer",
      "brief": "Horizon ou fond architectural ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_17/far.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_17_mid",
      "owner_id": "or13_s_17",
      "kind": "parallax_layer",
      "brief": "Architecture intermédiaire ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_17/mid.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_17_ground",
      "owner_id": "or13_s_17",
      "kind": "parallax_layer",
      "brief": "Sol de jeu et repères d’ancrage ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_17/ground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_17_foreground",
      "owner_id": "or13_s_17",
      "kind": "parallax_layer",
      "brief": "Éléments d’avant-plan sans cacher les combattants ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_17/foreground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_17_prop_01",
      "owner_id": "or13_s_17",
      "kind": "prop_cutout",
      "brief": "Porte de conteneur isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_17/prop_01.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_17_prop_02",
      "owner_id": "or13_s_17",
      "kind": "prop_cutout",
      "brief": "Serrure mécanique isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_17/prop_02.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_18_master",
      "owner_id": "or13_s_18",
      "kind": "stage_master",
      "brief": "Master de conception 16:9, cible 3840 × 2160 ; aucune certification de calques implicite.",
      "planned_path": "assets/original/dernier_signal/or13_s_18/master.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_18_sky",
      "owner_id": "or13_s_18",
      "kind": "parallax_layer",
      "brief": "Ciel/ambiance lointaine ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_18/sky.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_18_far",
      "owner_id": "or13_s_18",
      "kind": "parallax_layer",
      "brief": "Horizon ou fond architectural ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_18/far.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_18_mid",
      "owner_id": "or13_s_18",
      "kind": "parallax_layer",
      "brief": "Architecture intermédiaire ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_18/mid.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_18_ground",
      "owner_id": "or13_s_18",
      "kind": "parallax_layer",
      "brief": "Sol de jeu et repères d’ancrage ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_18/ground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_18_foreground",
      "owner_id": "or13_s_18",
      "kind": "parallax_layer",
      "brief": "Éléments d’avant-plan sans cacher les combattants ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_18/foreground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_18_prop_01",
      "owner_id": "or13_s_18",
      "kind": "prop_cutout",
      "brief": "Câble de levage isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_18/prop_01.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_18_prop_02",
      "owner_id": "or13_s_18",
      "kind": "prop_cutout",
      "brief": "Treuil principal isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_18/prop_02.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_19_master",
      "owner_id": "or13_s_19",
      "kind": "stage_master",
      "brief": "Master de conception 16:9, cible 3840 × 2160 ; aucune certification de calques implicite.",
      "planned_path": "assets/original/dernier_signal/or13_s_19/master.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_19_sky",
      "owner_id": "or13_s_19",
      "kind": "parallax_layer",
      "brief": "Ciel/ambiance lointaine ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_19/sky.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_19_far",
      "owner_id": "or13_s_19",
      "kind": "parallax_layer",
      "brief": "Horizon ou fond architectural ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_19/far.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_19_mid",
      "owner_id": "or13_s_19",
      "kind": "parallax_layer",
      "brief": "Architecture intermédiaire ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_19/mid.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_19_ground",
      "owner_id": "or13_s_19",
      "kind": "parallax_layer",
      "brief": "Sol de jeu et repères d’ancrage ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_19/ground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_19_foreground",
      "owner_id": "or13_s_19",
      "kind": "parallax_layer",
      "brief": "Éléments d’avant-plan sans cacher les combattants ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_19/foreground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_19_prop_01",
      "owner_id": "or13_s_19",
      "kind": "prop_cutout",
      "brief": "Accumulateur fermé isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_19/prop_01.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_19_prop_02",
      "owner_id": "or13_s_19",
      "kind": "prop_cutout",
      "brief": "Sectionneur manuel isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_19/prop_02.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_20_master",
      "owner_id": "or13_s_20",
      "kind": "stage_master",
      "brief": "Master de conception 16:9, cible 3840 × 2160 ; aucune certification de calques implicite.",
      "planned_path": "assets/original/dernier_signal/or13_s_20/master.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_20_sky",
      "owner_id": "or13_s_20",
      "kind": "parallax_layer",
      "brief": "Ciel/ambiance lointaine ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_20/sky.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_20_far",
      "owner_id": "or13_s_20",
      "kind": "parallax_layer",
      "brief": "Horizon ou fond architectural ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_20/far.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_20_mid",
      "owner_id": "or13_s_20",
      "kind": "parallax_layer",
      "brief": "Architecture intermédiaire ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_20/mid.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_20_ground",
      "owner_id": "or13_s_20",
      "kind": "parallax_layer",
      "brief": "Sol de jeu et repères d’ancrage ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_20/ground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_20_foreground",
      "owner_id": "or13_s_20",
      "kind": "parallax_layer",
      "brief": "Éléments d’avant-plan sans cacher les combattants ; PNG indépendant, même projection et ancrage.",
      "planned_path": "assets/original/dernier_signal/or13_s_20/foreground.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_20_prop_01",
      "owner_id": "or13_s_20",
      "kind": "prop_cutout",
      "brief": "Relais principal isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_20/prop_01.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_s_20_prop_02",
      "owner_id": "or13_s_20",
      "kind": "prop_cutout",
      "brief": "Console des péages isolé, ombre de contact séparée.",
      "planned_path": "assets/original/dernier_signal/or13_s_20/prop_02.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_ui_portraitframe_static",
      "owner_id": "or13_ui_portraitframe",
      "kind": "Interface",
      "brief": "Cadre de portrait original UNSC/port, PNG transparent ; nom et état en texte HTML séparé.",
      "planned_path": "assets/original/dernier_signal/or13_ui_portraitframe/static.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_ui_contractbadge_static",
      "owner_id": "or13_ui_contractbadge",
      "kind": "Interface",
      "brief": "Insigne de contrat original en trois états ; couleur doublée d’un symbole.",
      "planned_path": "assets/original/dernier_signal/or13_ui_contractbadge/static.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_ui_checkpoint_static",
      "owner_id": "or13_ui_checkpoint",
      "kind": "Interface",
      "brief": "Balise de checkpoint lisible, aucun logo officiel supplémentaire.",
      "planned_path": "assets/original/dernier_signal/or13_ui_checkpoint/static.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_prop_manifest_static",
      "owner_id": "or13_prop_manifest",
      "kind": "Accessoire",
      "brief": "Manifeste de cargaison original, aucun texte essentiel incrusté illisible.",
      "planned_path": "assets/original/dernier_signal/or13_prop_manifest/static.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_prop_methane_static",
      "owner_id": "or13_prop_methane",
      "kind": "Accessoire",
      "brief": "Bouteille de service pour Unggoy : forme à verrouiller sur référence exacte avant création.",
      "planned_path": "assets/original/dernier_signal/or13_prop_methane/static.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_prop_radio_static",
      "owner_id": "or13_prop_radio",
      "kind": "Accessoire",
      "brief": "Relais portatif humain original construit avec langage industriel UNSC.",
      "planned_path": "assets/original/dernier_signal/or13_prop_radio/static.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_fx_signal_static",
      "owner_id": "or13_fx_signal",
      "kind": "VFX",
      "brief": "Pulsation du relais et perte de signal, couches indépendantes ; à produire après les poses fixes.",
      "planned_path": "assets/original/dernier_signal/or13_fx_signal/static.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_fx_spray_static",
      "owner_id": "or13_fx_spray",
      "kind": "VFX",
      "brief": "Embruns de quai devant le fond uniquement, sans masquer les combattants.",
      "planned_path": "assets/original/dernier_signal/or13_fx_spray/static.png",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "static_first"
    },
    {
      "id": "or13_sfx_gate_audio",
      "owner_id": "or13_sfx_gate",
      "kind": "audio",
      "brief": "Servomoteur de barrière, fermeture et verrouillage séparés ; création originale.",
      "planned_path": "assets/original/dernier_signal/or13_sfx_gate/audio.wav",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "later_audio_phase"
    },
    {
      "id": "or13_sfx_signal_audio",
      "owner_id": "or13_sfx_signal",
      "kind": "audio",
      "brief": "Trois états du relais — recherche, verrouillage, départ — sans imiter une musique officielle.",
      "planned_path": "assets/original/dernier_signal/or13_sfx_signal/audio.wav",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "later_audio_phase"
    },
    {
      "id": "or13_sfx_quay_audio",
      "owner_id": "or13_sfx_quay",
      "kind": "audio",
      "brief": "Boucle vent/mer du port, voix et alarmes sur pistes séparées.",
      "planned_path": "assets/original/dernier_signal/or13_sfx_quay/audio.wav",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "later_audio_phase"
    },
    {
      "id": "or13_music_escape_audio",
      "owner_id": "or13_music_escape",
      "kind": "audio",
      "brief": "Composition originale de tension et d’évacuation ; aucune piste de Halo recopiée.",
      "planned_path": "assets/original/dernier_signal/or13_music_escape/audio.wav",
      "actual_asset_path": null,
      "status": "planned",
      "reference_gate": "Captures exactes de l’équipement et feuille de modèle originale validées avant génération finale.",
      "production_phase": "later_audio_phase"
    }
  ],
  "sources": [
    {
      "id": "OR-S01",
      "title": "Canon Fodder: In-Zane in the Membrane",
      "url": "https://www.halowaypoint.com/news/canon-fodder-in-zane-in-the-membrane",
      "kind": "primary_official",
      "checked_on": "2026-12-14",
      "supports": "Contexte des Créés après octobre 2558 et recrutement paria ouvert à plusieurs espèces.",
      "does_not_support": "Kérane-9, ses personnages ou la présence de cette troupe : inventions du projet."
    },
    {
      "id": "OR-S02",
      "title": "Halo: Anvil Accord",
      "url": "https://www.halowaypoint.com/news/halo-anvil-accord",
      "kind": "primary_official",
      "checked_on": "2026-12-14",
      "supports": "Une coopération humaine et sangheili existe dans le canon ; la lettre de juillet 2553 fournit un précédent.",
      "does_not_support": "Aucune affiliation à Anvil ni ordre de Hood ou de l’Arbiter n’est attribué à cette opération originale."
    },
    {
      "id": "OR-S03",
      "title": "Canon Fodder: Food For Thought",
      "url": "https://www.halowaypoint.com/news/canon-fodder-food-for-thought",
      "kind": "primary_official",
      "checked_on": "2026-12-14",
      "supports": "Programme SPARTAN-IV et armures MJOLNIR GEN2 dans l’après-guerre.",
      "does_not_support": "Les carrières, armures personnalisées et capacités de Mara/Elias sont des choix de conception à référencer visuellement."
    },
    {
      "id": "OR-S04",
      "title": "Canon Fodder: Encyclopedic Enlightenment",
      "url": "https://www.halowaypoint.com/news/canon-fodder-encyclopedic-enlightenment",
      "kind": "primary_official",
      "checked_on": "2026-12-14",
      "supports": "Précédent de bandes de mercenaires sangheili, kig-yar et unggoy après la fragmentation covenante.",
      "does_not_support": "La coalition du Dernier Signal n’est ni la lance Shields of Requiem ni un événement décrit par cet article."
    },
    {
      "id": "OR-S05",
      "title": "Canon Fodder – Fighting Words",
      "url": "https://www.halowaypoint.com/news/canon-fodder-fighting-words",
      "kind": "primary_official",
      "checked_on": "2026-12-14",
      "supports": "Rôles de Rangers sangheili et factions issues de l’ancien Covenant ; différenciation des harnais.",
      "does_not_support": "Le kit aérien 2D et les noms de ses techniques ne sont pas attestés."
    },
    {
      "id": "OR-S06",
      "title": "Halo Infinite Weapon, Equipment, and Vehicle Inventory",
      "url": "https://support.halowaypoint.com/hc/en-us/articles/6882880281364-Halo-Infinite-Weapon-Equipment-and-Vehicle-Inventory",
      "kind": "primary_official",
      "checked_on": "2026-12-14",
      "supports": "Fonctions générales du Ghost, du Wraith, du Banshee, de l’épée, du pistolet plasma et du Needler.",
      "does_not_support": "Ne certifie pas les modèles antérieurs, leur géométrie, les dates d’affectation locales ni des valeurs de combat 2D."
    },
    {
      "id": "OR-S07",
      "title": "Halo 3 AI Brute Variations",
      "url": "https://learn.microsoft.com/en-us/halo-master-chief-collection/h3/ai/brutevariations",
      "kind": "primary_official_developer_documentation",
      "checked_on": "2026-12-14",
      "supports": "Comportements d’assaut, d’évitement et de saut propulsé des Brutes dans Halo 3.",
      "does_not_support": "Aucune validation des nouveaux chefs ou de leurs phases de boss."
    },
    {
      "id": "OR-S08",
      "title": "Anniversary Angle: Epic Vehicles",
      "url": "https://www.halowaypoint.com/news/anniversary-angle-epic-vehicles",
      "kind": "primary_official",
      "checked_on": "2026-12-14",
      "supports": "Mantis bipède armé ; références de véhicules à rechercher ensuite dans leur incarnation exacte.",
      "does_not_support": "L’illustration communautaire de la page ne sert pas de référence 1:1 pour le Mantis Halo 4."
    },
    {
      "id": "OR-S09",
      "title": "Halo Waypoint — Grenade Launcher, texte officiel archivé",
      "url": "https://www.halopedia.org/Archive:Halo_Waypoint/2009_to_2014/Universe/Weapons",
      "kind": "archived_primary_transcript",
      "checked_on": "2026-12-14",
      "supports": "Texte original Waypoint sur le M319 à un coup et sa détonation commandée.",
      "does_not_support": "Le réhébergement n’est pas une capture multi-vue ; modèle et animation exacts restent à vérifier dans Halo: Reach."
    }
  ],
  "production_gates": [
    {
      "id": "OR-G01",
      "name": "Références et bible visuelle",
      "acceptance": "Captures face/profil/dos des équipements retenus ; palette et asymétries propres à chaque original.",
      "state": "pending"
    },
    {
      "id": "OR-G02",
      "name": "Lot statique prioritaire",
      "acceptance": "Deux combattants de départ, classes du quai, Dorgann et les quatre premières arènes ; fichiers individuels, transparence contrôlée.",
      "state": "pending"
    },
    {
      "id": "OR-G03",
      "name": "Première tranche jouable",
      "acceptance": "Missions 1–4, ressources réelles, tags, collisions, sauvegarde et route de boss sans projectile.",
      "state": "pending"
    },
    {
      "id": "OR-G04",
      "name": "Production des actes 2–5",
      "acceptance": "Rosters, environnements et composants de boss ; mêmes règles de validation et conservation.",
      "state": "pending"
    },
    {
      "id": "OR-G05",
      "name": "Animation, audio et réception",
      "acceptance": "Clips par kit/gabarit, transitions, sous-titres, manette et navigation ; tests sur appareils et modes définis.",
      "state": "pending"
    }
  ],
  "limitations": [
    "Aucun PNG, WAV ou clip créé dans ce pack de conception.",
    "Aucun combattant ou niveau de cette extension raccordé au runtime par ces données.",
    "Les ancrages d’équipement ne remplacent pas des références visuelles comparatives complètes.",
    "La compatibilité de lore est une proposition vérifiable, pas une validation officielle.",
    "Les 10 boss comprennent des rencontres utilisant des véhicules ou espèces existants : dix nouvelles espèces/machines officielles ne sont pas revendiquées.",
    "Les 10 rôles ennemis réutilisent des espèces et équipements attestés, avec doctrines et affectations originales."
  ],
  "support_content": [
    {
      "id": "or13_ui_portraitframe",
      "name": "or13_ui_portraitframe",
      "content_type": "Interface",
      "description": "Cadre de portrait original UNSC/port, PNG transparent ; nom et état en texte HTML séparé.",
      "assets": [],
      "planned_asset_ids": [
        "or13_ui_portraitframe_static"
      ],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      }
    },
    {
      "id": "or13_ui_contractbadge",
      "name": "or13_ui_contractbadge",
      "content_type": "Interface",
      "description": "Insigne de contrat original en trois états ; couleur doublée d’un symbole.",
      "assets": [],
      "planned_asset_ids": [
        "or13_ui_contractbadge_static"
      ],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      }
    },
    {
      "id": "or13_ui_checkpoint",
      "name": "or13_ui_checkpoint",
      "content_type": "Interface",
      "description": "Balise de checkpoint lisible, aucun logo officiel supplémentaire.",
      "assets": [],
      "planned_asset_ids": [
        "or13_ui_checkpoint_static"
      ],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      }
    },
    {
      "id": "or13_prop_manifest",
      "name": "or13_prop_manifest",
      "content_type": "Accessoire",
      "description": "Manifeste de cargaison original, aucun texte essentiel incrusté illisible.",
      "assets": [],
      "planned_asset_ids": [
        "or13_prop_manifest_static"
      ],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      }
    },
    {
      "id": "or13_prop_methane",
      "name": "or13_prop_methane",
      "content_type": "Accessoire",
      "description": "Bouteille de service pour Unggoy : forme à verrouiller sur référence exacte avant création.",
      "assets": [],
      "planned_asset_ids": [
        "or13_prop_methane_static"
      ],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      }
    },
    {
      "id": "or13_prop_radio",
      "name": "or13_prop_radio",
      "content_type": "Accessoire",
      "description": "Relais portatif humain original construit avec langage industriel UNSC.",
      "assets": [],
      "planned_asset_ids": [
        "or13_prop_radio_static"
      ],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      }
    },
    {
      "id": "or13_fx_signal",
      "name": "or13_fx_signal",
      "content_type": "VFX",
      "description": "Pulsation du relais et perte de signal, couches indépendantes ; à produire après les poses fixes.",
      "assets": [],
      "planned_asset_ids": [
        "or13_fx_signal_static"
      ],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      }
    },
    {
      "id": "or13_fx_spray",
      "name": "or13_fx_spray",
      "content_type": "VFX",
      "description": "Embruns de quai devant le fond uniquement, sans masquer les combattants.",
      "assets": [],
      "planned_asset_ids": [
        "or13_fx_spray_static"
      ],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      }
    },
    {
      "id": "or13_sfx_gate",
      "name": "or13_sfx_gate",
      "content_type": "audio",
      "description": "Servomoteur de barrière, fermeture et verrouillage séparés ; création originale.",
      "assets": [],
      "planned_asset_ids": [
        "or13_sfx_gate_audio"
      ],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      }
    },
    {
      "id": "or13_sfx_signal",
      "name": "or13_sfx_signal",
      "content_type": "audio",
      "description": "Trois états du relais — recherche, verrouillage, départ — sans imiter une musique officielle.",
      "assets": [],
      "planned_asset_ids": [
        "or13_sfx_signal_audio"
      ],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      }
    },
    {
      "id": "or13_sfx_quay",
      "name": "or13_sfx_quay",
      "content_type": "audio",
      "description": "Boucle vent/mer du port, voix et alarmes sur pistes séparées.",
      "assets": [],
      "planned_asset_ids": [
        "or13_sfx_quay_audio"
      ],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      }
    },
    {
      "id": "or13_music_escape",
      "name": "or13_music_escape",
      "content_type": "audio",
      "description": "Composition originale de tension et d’évacuation ; aucune piste de Halo recopiée.",
      "assets": [],
      "planned_asset_ids": [
        "or13_music_escape_audio"
      ],
      "production": {
        "design": "specified",
        "visual": "missing",
        "implementation": "not_implemented",
        "validation": "design_consistency_only",
        "fidelity_1_to_1_certified": false
      }
    }
  ]
};
