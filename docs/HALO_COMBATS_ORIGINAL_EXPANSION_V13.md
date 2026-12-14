# Halo Combats — Dernier Signal

**Extension originale — conception V13, 14 décembre 2026.**

« Dernier Signal » développe une campagne locale de Halo Combats : 10 combattants originaux, 20 arènes, 10 rôles ennemis et 10 rencontres de boss. Les noms, lieux, événements et chorégraphies sont inventés pour ce projet. Les espèces, familles d’armes et armures empruntées à Halo conservent leur incarnation de référence. **Ce document livre la conception ; aucun sprite, niveau jouable, son ou animation de cette extension n’est produit ici.**

Source structurée : [original_expansion_v13.json](../data/original_expansion_v13.json). Raccord documentaire : [bible V10](HALO_COMBATS_BIBLE_V10.md) et [intégration des guides](HALO_COMBATS_GUIDE_INTEGRATION_V10.md).

## 1. Point de départ et cadre

Aucun pack de personnages originaux correspondant dans la V10. expansion_characters.json contient 34 identités/classes canoniques avec propositions de techniques, pas dix personnages inventés.

En mars 2559, les habitants de Kérane-9, lune minière inventée, doivent rétablir un relais humain et évacuer sous le blocus d’une troupe paria locale. La coalition temporaire rassemble défenseurs UNSC, escorte sangheili, travailleurs captifs et contractuels.

La crise dure environ une journée et une nuit locales ; la durée de jeu reste à mesurer après implémentation. Kérane-9, ses habitants et la troupe des Péages sont originaux. Les Créés expliquent le contexte d’isolement de l’époque ; ils ne deviennent pas un boss local, et l’équipe ne pirate ni le Domaine ni un Guardian. La victoire consiste à faire partir les transports, sans déclarer la guerre galactique résolue.

Le récit assume une alliance pratique fragile. Un Sangheili ne représente pas tout son peuple, un déserteur n’efface pas son passé et un contractuel peut aider sans adopter les convictions de l’UNSC. Le groupe gagne la confiance par des actions liées aux routes, aux blessés, au matériel et aux prisonniers.

### Ce qui vient des sources, ce qui est conçu

| Ancrage vérifié | Décision originale | Référence |
|---|---|---|
| L’après-octobre 2558 laisse un contexte de contraintes et de factions dispersées ; les Parias recrutent plusieurs espèces. | Placer une crise de péages en mars 2559 et une troupe locale sous Kordrath. | [OR-S01](https://www.halowaypoint.com/news/canon-fodder-in-zane-in-the-membrane) |
| Une coopération humaine et sangheili possède des précédents. | Une escorte et une garnison partagent une route d’évacuation sans ordre inventé d’un héros officiel. | [OR-S02](https://www.halowaypoint.com/news/halo-anvil-accord) |
| Les Spartan-IV et GEN2 appartiennent à cette période générale. | Mara et Elias, leurs carrières et leurs équipements personnels. | [OR-S03](https://www.halowaypoint.com/news/canon-fodder-food-for-thought) |
| Des mercenaires de plusieurs anciennes espèces covenantes existent. | Les contrats de Kesh, Shaen et la rupture de Viblik avec les équipes de péage. | [OR-S04](https://www.halowaypoint.com/news/canon-fodder-encyclopedic-enlightenment) |

Ces sources établissent des possibilités générales. Elles n’attestent aucun événement de « Dernier Signal ». Les modèles exacts et leurs détails cachés devront être étudiés dans leurs jeux avant génération finale.

## 2. Contrat de production et de fidélité

La cible 1:1 concerne l’anatomie et les pièces de Halo réemployées : casque, arme, réservoir, gantelet, harnais, véhicule. Une nouvelle personne ne peut pas être la copie 1:1 d’un personnage qui n’existe pas dans les œuvres. Sa feuille de modèle devient la référence interne, avec vues cohérentes, palette, gabarit, asymétries et points d’ancrage.

- Une personne entière par PNG transparent ; les pieds, mains et armes restent dans le cadre. Les vues gauche et droite sont redessinées, jamais obtenues par miroir pour les pièces asymétriques.
- Une pièce indépendante par sprite quand le gameplay l’articule, la détache, l’endommage ou la remplace. Un master aplati n’est pas compté comme cinq couches de parallaxe.
- Les personnages ordinaires gardent leurs limites physiques : les humains sans MJOLNIR ne projettent pas un Hunter et ne gagnent pas un bouclier énergétique.
- Les coloris et insignes locaux sont des choix originaux. Une couleur ne crée pas une nouvelle caste canonique.
- Les événements de progression gardent quatre états séparés : découverte, droit gagné, fichier disponible, compatibilité du mode. Une image absente reste un manque de production.
- Les paramètres de duel, d’assist, de super et de boss sont des adaptations à vérifier. Les kits ci-dessous sont conçus, sans frame data ni équilibrage validés.

## 3. Campagne — cinq actes, vingt missions

| Acte | Étapes | Enjeu et résultat |
|---|---|---|
| Le port muet | 01, 02, 03, 04 | Mara et Dalia atteignent le port, libèrent les techniciens et rétablissent le premier mât. Ivo rejoint l’équipe, puis Ral accepte un accord limité. |
| Le prix des passages | 05, 06, 07, 08 | Le marché et la ligne de fret donnent accès aux pièces du relais. Kesh et Viblik rejoignent l’évacuation ; les clés de raffinerie ouvrent les mines. |
| Les machines captives | 09, 10, 11, 12 | L’équipe cherche une alimentation et une route de transport sûre. Drovak obtient une trêve, le matériel de maintenance redevient accessible. |
| La baie ouverte | 13, 14, 15, 16 | Les défenseurs rassemblent les blessés et dégagent les accès maritimes et aériens. Shaen et Tessa assurent la route d’évacuation, la couverture aérienne ennemie cesse. |
| Dernier Signal | 17, 18, 19, 20 | Libérer les captifs, arrêter les charges et tenir le portique de transmission. Le dernier transport part. La lune n’est pas déclarée conquise et la guerre galactique ne change pas d’issue. |

La voie principale est ordonnée et rejouable par checkpoints. Chaque mission ouvre la suivante ; les boss n’exigent pas l’un des personnages qu’ils récompensent. Les deux combattants de départ permettent de traverser le parcours. Les bonus n’empêchent pas de poursuivre après échec.

## 4. Les dix combattants originaux

Notation : `5` debout, `2` accroupi, `j` aérien. Les six normaux debout sont décrits individuellement ; les trois familles accroupies et aériennes doivent ensuite être déclinées dans la disposition complète à six boutons. Une arme tenue ne transforme pas toute frappe normale en tir gratuit. La consommation d’énergie d’une lame demeure liée à son équipement.

### Mara Veyne — Polyvalente, pression de moyenne portée

**Humain — Spartan-IV · Détachement UNSC isolé.** Ancienne opératrice de communications, Mara escorte une équipe de réparation quand le relais orbital de Kérane-9 cesse d’émettre. Son autorité vient de sa capacité à garder les équipes coordonnées malgré des canaux intermittents. Elle sait réparer une chaîne de commandement, pas une intelligence artificielle galactique.

**But de l’histoire :** Rétablir une fenêtre d’évacuation avant que les raiders déplacent les civils vers leurs transports.

**Silhouette :** MJOLNIR GEN2 RECRUIT — silhouettes Halo 4, aucun élément GEN3 ajouté. Palette : Olive sombre, repères blancs cassés, visière ambre ; repère orange de sécurité uniquement sur la bretelle d’outil. Asymétrie : Antenne sur le côté gauche du paquet radio ; étui latéral droit. Vues gauche et droite redessinées.

**Équipement :** MA5D — Halo 4 ; M6H — Halo 4 ; M9 à fragmentation. Bouclier énergétique MJOLNIR ; recharge retardée après dégâts, réglage 2D à définir. Chargeur MA5D, réserve totale et deux M9 de départ : hypothèses de mode, sans munitions infinies.

**Faiblesse exploitable :** Efficace à distance moyenne ; longs engagements au tir vulnérables aux sauts et à la garde, aucune solution gratuite aux angles morts.

**Normaux prévus :** 5LP Coude de garde, 5MP Crosse horizontale, 5HP Crosse engagée, 5LK Pointe basse, 5MK Genou frontal, 5HK Poussée blindée, 2P Crosse basse, 2K Croche-pied, 2H Relevé de garde, jP Coude descendant, jK Botte diagonale, jH Crosse en chute.

| Spécial original | Fonction et coût | Réponse de l’adversaire |
|---|---|---|
| Rafale de relais | Rafale MA5D courte et horizontale. Munitions du chargeur. | Garder puis avancer à la récupération ou passer au-dessus. |
| Pas de couverture | Recul bref en gardant le fusil prêt ; sans tir simultané. Aucune invulnérabilité, récupération de déplacement. | Poursuivre la fin du pas ; attraper avant son départ. |
| Lancer calculé | M9 en arc, rebond et mèche persistante. Une grenade de l’inventaire. | Quitter la zone annoncée ; ne pas courir sous le rebond. |
| Recharge sous pression | Remplacer le chargeur ; annulation possible avant insertion, sans gain de balle. Réserve disponible ; temps d’exposition. | Punir l’ouverture ; pas de tir à chargeur absent. |

**Super — Signal maintenu :** Une frappe de crosse confirmée ouvre une rafale mesurée, puis un dégagement. La rafale est réduite si la réserve manque. Ouverture confirmée ; présentation courte sur garde ou raté.

**Assist :** Couverture MA5D depuis l’entrée du partenaire. Approche au-dessus de la ligne de tir ou interruption de l’assist. **Taunt :** Tape une fois son oreillette et reprend la garde, sans révéler la position de l’adversaire.

**Prises :** dégagement avant et reprise arrière, adaptés à la masse et au squelette. Les machines et la paire de Hunters ne reçoivent pas la projection humanoïde.

**Rival d’exercice :** Viblik. Duel d’entraînement ou désaccord résolu avant mission ; rivalité originale, aucun meurtre d’un allié exigé pour la campagne.

**Finisher original :** Mara dévie l’arme de la cible avec sa crosse, confirme sa neutralisation par une courte rafale s’il reste des cartouches, puis la repousse hors de la voie. Version sans munitions : désarmement et frappe de crosse. **Fin de route :** elle conserve l’antenne à l’épaule jusqu’au départ du dernier transport, puis transmet la liste des survivants.

**Accès prévu :** départ de campagne ; les cinq fichiers statiques planifiés demeurent absents.

### Dalia Rook — Mobilité au sol et punition courte

**Humain — ODST · Garnison UNSC de Kérane-9.** Dalia a conduit les premières équipes de défense dans les coursives de maintenance. Elle connaît les portes blindées et les itinéraires d’évacuation mieux que les chefs du détachement venu réparer le relais. Son humour sec sert à maintenir la cohésion, pas à banaliser les pertes.

**But de l’histoire :** Guider Mara à travers les passages de service et empêcher le sacrifice des techniciens restés sous le port.

**Silhouette :** Armure ODST de Halo 3: ODST ; casque fermé et plaques balistiques, VISR conservé comme présentation. Palette : Anthracite usé, petit bandeau ocre de section, visière bleu froid. Asymétrie : Poche médicale sur hanche gauche et holster droit ; le visage ne devient pas un portrait d’un personnage officiel.

**Équipement :** M7S ; M6C/SOCOM ; M9 à fragmentation. Aucun bouclier énergétique ; endurance et santé ne sont pas étiquetées « bouclier ». M7S et automag à chargeurs réels ; grenades limitées ; aucune double arme tirée simultanément.

**Faiblesse exploitable :** Portée et résistance inférieures aux grandes armures ; l’esquive ne traverse ni projectile ni adversaire.

**Normaux prévus :** 5LP Coude compact, 5MP Crosse de SMG, 5HP Frappe de paume blindée, 5LK Coup de pied bas, 5MK Genou d’arrêt, 5HK Revers de jambe, 2P Crosse accroupie, 2K Balayage de talon, 2H Remontée au coude, jP Paume en saut, jK Botte tendue, jH Crosse plongeante.

| Spécial original | Fonction et coût | Réponse de l’adversaire |
|---|---|---|
| Deux coups nets | Deux tirs d’automag séparés, sans visée parfaite automatique. Deux cartouches au maximum. | Forcer le tir sur garde puis approcher. |
| Croisement de coursive | Pas latéral bas traduit en déplacement 2D court. Temps de récupération, pas d’invulnérabilité. | Attaque basse ou prise au point d’arrivée. |
| Fenêtre M7S | Courte rafale après un arrêt complet. Munitions M7S. | Sauter tôt ou punir la récupération. |
| Grenade de sortie | Lancer M9 derrière sa position avec arc lisible. Une M9. | Retarder la poursuite ou prendre le côté opposé. |

**Super — Couloir dégagé :** Un contrôle de bras confirmé suivi d’un tir à portée courte et d’un recul ; variante désarmante pour l’exercice. Ouverture confirmée ; présentation courte sur garde ou raté.

**Assist :** Une rafale courte à mi-hauteur, puis retrait par la même entrée. Interrompre à l’arrivée ; rester hors du cône horizontal. **Taunt :** Vérifie son chargeur sans le remplir et referme la poche.

**Prises :** dégagement avant et reprise arrière, adaptés à la masse et au squelette. Les machines et la paire de Hunters ne reçoivent pas la projection humanoïde.

**Rival d’exercice :** Drovak. Duel d’entraînement ou désaccord résolu avant mission ; rivalité originale, aucun meurtre d’un allié exigé pour la campagne.

**Finisher original :** Dalia passe sous le bras de l’adversaire, le déséquilibre d’un croche-pied puis termine au M6C/SOCOM à portée courte. En exercice, désarmement suivi du signal de fin ; sans cartouche, immobilisation au sol. **Fin de route :** elle récupère les plaques d’identification de son unité et s’assure que chaque technicien a une place à bord.

**Accès prévu :** départ de campagne ; les cinq fichiers statiques planifiés demeurent absents.

### Ivo Calder — Contrôle d’espace par grenade commandée

**Humain — technicien du génie UNSC · Équipe de remise en service du relais.** Ivo est un sapeur de carrière habitué à préserver les infrastructures pendant une retraite. Il transforme la connaissance des circuits et des distances en avantage tactique. Ses outils réparent les machines entre deux affrontements ; ils ne reconstituent pas un allié ni un blindage au milieu d’un combo.

**But de l’histoire :** Empêcher la destruction de l’atelier qui contient encore les pièces nécessaires au relais.

**Silhouette :** Équipement du génie basé sur le fantassin UNSC Halo: Reach ; armure balistique et harnais utilitaire, sans châssis MJOLNIR. Palette : Gris ardoise et vert militaire, gants brun sombre, bandes de sécurité jaunes localisées. Asymétrie : Trousse à gauche, grenades de 40 mm à droite ; outils fermés durant la garde.

**Équipement :** M319 IGL — modèle Halo: Reach ; M6G — modèle Halo: Reach ; Mallette d’outils industrielle originale. Aucun bouclier énergétique. M319 à un coup ; réserve de 40 mm bornée, un projectile commandé actif au maximum ; rechargement physique.

**Faiblesse exploitable :** Très vulnérable pendant le basculement du canon ; tir direct moins efficace que l’anticipation du rebond.

**Normaux prévus :** 5LP Coude de sapeur, 5MP Crosse du M319, 5HP Poussée à deux mains, 5LK Coup de botte, 5MK Genou de dégagement, 5HK Talon de recul, 2P Crosse près du sol, 2K Balayage court, 2H Remontée de crosse, jP Coude compact aérien, jK Botte de séparation, jH Crosse lourde en chute.

| Spécial original | Fonction et coût | Réponse de l’adversaire |
|---|---|---|
| Cloche de chantier | Grenade M319 à trajectoire courbe et un rebond lisible. Une munition 40 mm. | Fermer la distance avant le rebond ou sortir de l’arc. |
| Détonation contrôlée | Relâcher la commande du projectile déjà émis ; ne crée aucune seconde grenade. Projectile possédé encore actif. | Sortir du rayon avant le relâchement ; aucun verrouillage de cible. |
| Tir de secours | Coup de M6G après rangement du M319. Une cartouche, transition d’arme. | Punir la transition ou garder. |
| Canon basculé | Recharge du M319 avec douille expulsée et chambre ouverte. Réserve 40 mm ; temps vulnérable. | Pression rapprochée pendant la recharge. |

**Super — Coupe-circuit :** Un tir confirmé permet de placer une seule charge devant la cible, puis de reculer avant sa détonation ; aucun effet EMP universel sur les personnes. Ouverture confirmée ; présentation courte sur garde ou raté.

**Assist :** Grenade commandée dans une zone désignée ; attribution à Ivo conservée après retrait. La zone et le projectile restent visibles jusqu’à résolution. **Taunt :** Referme sa mallette d’un coup de talon, sans gagner de ressource.

**Prises :** dégagement avant et reprise arrière, adaptés à la masse et au squelette. Les machines et la paire de Hunters ne reçoivent pas la projection humanoïde.

**Rival d’exercice :** Shaen ’Vared. Duel d’entraînement ou désaccord résolu avant mission ; rivalité originale, aucun meurtre d’un allié exigé pour la campagne.

**Finisher original :** Ivo écarte l’arme ennemie avec le M319, place une charge commandée derrière la cible et se retire avant son explosion. Cette variante exige une charge restante ; sinon, désarmement et immobilisation adaptés au gabarit. **Fin de route :** il remet l’atelier en sécurité et emporte les schémas de maintenance avec les ouvriers évacués.

**Accès prévu :** récompense permanente de la mission 02 ; les cinq fichiers statiques planifiés demeurent absents.

### Ral ’Nerevam — Duel à l’épée et gestion de la portée

**Sangheili · Escorte locale liée aux Épées de Sanghelios, affectation originale.** Ral escorte un petit convoi d’échange dont les membres ont été pris dans le blocus. Il accepte une coopération pratique avec la garnison humaine sans prétendre parler au nom de tout son peuple. Il cherche d’abord ses disparus ; le conflit devient personnel lorsqu’il découvre que les péages servent à retenir les équipages.

**But de l’histoire :** Récupérer son équipage captif et tenir sa parole donnée aux défenseurs humains.

**Silhouette :** Harnais de combat sangheili — base Halo 3 ; anatomie et géométrie d’armure verrouillées sur cette incarnation. Palette : Cobalt désaturé, marques de transport blanc cassé ; aucune dorure de grade inventé. Asymétrie : Émetteur d’épée à droite, pistolet au flanc gauche ; quatre mandibules et jambes digitigrades.

**Équipement :** Épée à énergie — modèle Halo 3 ; Pistolet à plasma — modèle Halo 3. Bouclier de harnais sangheili ; rupture visuelle propre, sans bouclier de poignet. Batterie de pistolet et énergie d’épée séparées ; recharge de bouclier suspendue par les dégâts.

**Faiblesse exploitable :** Fort à portée d’épée, mais engagements lisibles ; les projectiles de couverture consomment une batterie finie.

**Normaux prévus :** 5LP Pommeau court, 5MP Revers de lame, 5HP Taille engagée, 5LK Griffe de jambe basse, 5MK Genou sangheili, 5HK Poussée digitigrade, 2P Pommeau bas, 2K Fauchage de pied, 2H Remontée de garde, jP Revers aérien, jK Botte digitigrade, jH Lame descendante.

| Spécial original | Fonction et coût | Réponse de l’adversaire |
|---|---|---|
| Fente mesurée | Avancée courte à l’épée, sans téléportation ni poursuite hors écran. Énergie de lame sur contact selon réglage futur. | Recul puis punition ; garde à la bonne distance. |
| Parade de convoi | Fenêtre de parade de mêlée frontale, suivie d’une réponse si contact. Temps engagé ; ne couvre pas tirs lourds ni prises. | Prise, attaque retardée ou angle bas. |
| Trait de plasma | Tir simple au pistolet, pas de surchauffe instantanée. Batterie et chaleur. | Passer la ligne de tir et fermer la distance. |
| Rupture d’élan | Arrêt d’une préparation de fente avant émission. Récupération non nulle ; aucun remboursement après contact. | Lire la feinte et prendre l’espace. |

**Super — Serment du passage :** Une touche d’épée confirmée ouvre deux frappes orientées, puis une rupture de distance ; aucune lame à distance inventée. Ouverture confirmée ; présentation courte sur garde ou raté.

**Assist :** Une seule interception à l’épée à courte portée. Appel inefficace contre une cible qui reste hors portée. **Taunt :** Incline brièvement la tête puis ouvre les mandibules ; mouvement vulnérable.

**Prises :** dégagement avant et reprise arrière, adaptés à la masse et au squelette. Les machines et la paire de Hunters ne reçoivent pas la projection humanoïde.

**Rival d’exercice :** Tessa Oru. Duel d’entraînement ou désaccord résolu avant mission ; rivalité originale, aucun meurtre d’un allié exigé pour la campagne.

**Finisher original :** Ral écarte l’arme adverse avec le pommeau, réalise une coupe brève à l’épée et s’arrête immédiatement après la neutralisation. Si la lame est épuisée, la conclusion utilise le pommeau et une prise compatible. **Fin de route :** il libère les membres de son convoi et laisse le passage aux réfugiés humains avant de reprendre la mer.

**Accès prévu :** récompense permanente de la mission 04 ; les cinq fichiers statiques planifiés demeurent absents.

### Kesh Raal — Défense directionnelle, punition au plasma

**Kig-Yar · Récupérateur indépendant sous contrat.** Kesh négocie l’accès à une cale de pièces qu’il a réunies après plusieurs attaques. Il pourrait vendre les défenseurs, mais la disparition de son associé dans la prison du port change le prix du contrat. Il conserve son intérêt personnel et ne devient pas un allié inconditionnel par une seule réplique.

**But de l’histoire :** Obtenir une place d’évacuation pour son associé captif et récupérer ses registres de cargaison.

**Silhouette :** Kig-Yar à bouclier, anatomie et équipement de Halo 3 ; aucun crâne de Skirmisher ni aile ajoutée. Palette : Peau grise mate, harnais brun, énergie bleu clair ; petit ruban de cargaison cuivre original. Asymétrie : Bouclier au bras gauche, arme à droite ; l’ouverture de tir doit rester au bon côté dans les deux orientations.

**Équipement :** Pistolet à plasma — Halo 3 ; Gantelet de bouclier — Halo 3. Bouclier de poignet directionnel, distinct de la santé ; flanc et dos exposés. Batterie et chaleur du pistolet ; intégrité du bouclier propre à l’équipement ; aucun champ sphérique.

**Faiblesse exploitable :** Contourner le bouclier ou provoquer une surchauffe ; faible corps à corps contre une grande cible.

**Normaux prévus :** 5LP Bord de gantelet, 5MP Poussée de bouclier, 5HP Coup de bec feint, 5LK Griffe basse, 5MK Coup de talon, 5HK Repoussement de gantelet, 2P Gantelet bas, 2K Griffe de cheville, 2H Bec de relevé, jP Gantelet en saut, jK Griffe diagonale, jH Poussée plongeante.

| Spécial original | Fonction et coût | Réponse de l’adversaire |
|---|---|---|
| Fenêtre de tir | Un tir par l’ouverture du bouclier ; protection momentanément réduite. Batterie plasma. | Prendre l’ouverture ou changer de côté. |
| Surcharge tenue | Charge plasma visible suivie d’un tir ; comportement Halo 3 à vérifier séparément du profil Infinite. Batterie, chaleur et temps de charge. | Interrompre la charge ou laisser passer le projectile. |
| Pivot de garde | Tourner la défense sur place ; courte fenêtre sans protection. Temps de pivot, pas d’immunité. | Attaquer pendant le pivot ou utiliser une prise compatible. |
| Recul de soute | Bond arrière bref, bouclier replié. Atterrissage punissable. | Poursuivre l’arrivée ; ne pas frapper le départ trop tard. |

**Super — Contrat respecté :** Un coup de gantelet confirmé ouvre une surcharge à courte portée puis un retrait ; aucun bouclier ne réfléchit automatiquement tous les tirs. Ouverture confirmée ; présentation courte sur garde ou raté.

**Assist :** Interposition frontale brève couvrant une seule direction. Contourner, saisir ou attendre le retrait ; le gantelet peut être brisé. **Taunt :** Vérifie un jeton de cargaison d’une main, laissant le flanc exposé.

**Prises :** dégagement avant et reprise arrière, adaptés à la masse et au squelette. Les machines et la paire de Hunters ne reçoivent pas la projection humanoïde.

**Rival d’exercice :** Elias Senn. Duel d’entraînement ou désaccord résolu avant mission ; rivalité originale, aucun meurtre d’un allié exigé pour la campagne.

**Finisher original :** Kesh bloque l’arme dans l’ouverture de son gantelet, pivote vers le flanc et place un tir de plasma bref. Le gantelet brisé ou la batterie vide sélectionnent une fuite après désarmement, sans bouclier réparé artificiellement. **Fin de route :** il récupère son associé, exige le paiement convenu et accepte de laisser embarquer un passager supplémentaire.

**Accès prévu :** récompense permanente de la mission 05 ; les cinq fichiers statiques planifiés demeurent absents.

### Viblik — Petite silhouette, Needler et fuite mesurée

**Unggoy · Ancien manutentionnaire captif, coalition du port.** Viblik connaît l’emplacement des réserves de méthane et des chaînes de chargement parce qu’il y a travaillé sous contrainte. Il aide la coalition à contourner les équipes de péage. Sa peur est concrète, mais sa capacité à compter les stocks et à repérer les sorties lui donne un rôle décisif.

**But de l’histoire :** Faire embarquer les autres manutentionnaires plutôt que partir seul avec une bouteille de méthane.

**Silhouette :** Unggoy de Halo 3 avec appareil respiratoire complet ; réservoir et masque conservent leurs volumes reconnaissables. Palette : Harnais ocre terne, réservoir brun, petites marques de craie blanches originales. Asymétrie : Tuyau de respiration et attache dorsale à respecter ; mains courtes et large torse, pas de proportions humaines.

**Équipement :** Needler — modèle Halo 3 ; Appareil respiratoire de Halo 3. Aucun bouclier personnel ajouté. Chargeur Needler et aiguilles finies ; accumulation liée à la cible, aux corps vivants compatibles et à la durée spécifiée.

**Faiblesse exploitable :** Portée courte, recul vulnérable, aiguilles interceptables selon le profil ; pas de supercombine universel sur véhicules.

**Normaux prévus :** 5LP Heurt d’avant-bras, 5MP Crosse de Needler, 5HP Poussée de torse, 5LK Pied court, 5MK Botte lourde, 5HK Ruée de ventre, 2P Crosse ras du sol, 2K Coup de pied accroupi, 2H Relevé de torse, jP Heurt en petit saut, jK Pied en diagonale, jH Retombée de corps.

| Spécial original | Fonction et coût | Réponse de l’adversaire |
|---|---|---|
| Grappe courte | Petite salve d’aiguilles à suivi limité. Aiguilles du chargeur. | Distance, couverture et mouvement transversal adapté au plan 2D. |
| Dernière caisse | Tir plus lent et précis, sans créer de réserve. Une aiguille. | Approcher pendant la préparation. |
| Détour de quai | Petite course basse sur courte distance ; ne traverse pas l’adversaire. Temps d’engagement. | Bloquer le trajet, attaquer bas ou saisir. |
| Remplissage prudent | Recharge du Needler ; les aiguilles déjà en cible restent attribuées à Viblik. Réserve d’aiguilles. | Punir la recharge sans supprimer artificiellement les projectiles actifs. |

**Super — Le compte est bon :** Une salve confirmée complète seulement les accumulations réellement présentes ; si le seuil n’est pas atteint, pas d’explosion gratuite. Ouverture confirmée ; présentation courte sur garde ou raté.

**Assist :** Salve courte de Needler, puis fuite vers l’entrée du soutien. Interrompre le soutien ou éviter les aiguilles ; le tag ne les efface pas. **Taunt :** Compte sur ses doigts puis se rend compte qu’il est encore au milieu du combat.

**Prises :** dégagement avant et reprise arrière, adaptés à la masse et au squelette. Les machines et la paire de Hunters ne reçoivent pas la projection humanoïde.

**Rival d’exercice :** Mara Veyne. Duel d’entraînement ou désaccord résolu avant mission ; rivalité originale, aucun meurtre d’un allié exigé pour la campagne.

**Finisher original :** Viblik vise le centre de la cible immobile avec les aiguilles qui restent, puis se couvre avant la résolution réelle. Sans munition suffisante, il désarme la cible avec la crosse et réclame immédiatement le passage. **Fin de route :** il compte les respirateurs à bord et ne ferme la porte qu’après avoir retrouvé tous les noms de sa liste.

**Accès prévu :** récompense permanente de la mission 07 ; les cinq fichiers statiques planifiés demeurent absents.

### Drovak — Poids lourd, portée de marteau, engagements risqués

**Jiralhanae · Déserteur de la troupe de péage paria.** Drovak a quitté son chef lorsque les rançons ont commencé à inclure les propres familles des manutentionnaires parias. Sa défection n’efface pas ses actes antérieurs. La coalition l’accepte pour ouvrir le passage de la carrière, sous la surveillance de ceux qui ont déjà affronté son unité.

**But de l’histoire :** Rompre le contrôle de Kordrath sur les équipes de chargement et repartir sans lui devoir une dette.

**Silhouette :** Jiralhanae paria inspiré des plaques utilitaires Halo Wars 2 ; gabarit massif, torse large et tête basse. Palette : Acier sombre, plaques rouges désaturées, fourrure brun gris ; insigne de péage rayé, sans nouvelle caste officielle. Asymétrie : Plaque d’épaule gauche plus large ; marteau porté à deux mains, arme de secours au côté droit.

**Équipement :** Marteau à gravité — géométrie de référence Halo 3 ; Spiker — modèle Halo 3. Aucun bouclier énergétique ajouté au concept ; blindage et résistance sont des paramètres séparés. Énergie du marteau et munitions de Spiker ; les lourdes attaques ont un engagement et une récupération réels.

**Faiblesse exploitable :** Grande hurtbox, départs lents, difficulté à suivre une cible mobile ; aucune armure universelle pendant toutes les attaques.

**Normaux prévus :** 5LP Pommeau massif, 5MP Heurt d’épaule, 5HP Marteau horizontal, 5LK Coup de pied bas, 5MK Genou lourd, 5HK Poussée brutale, 2P Pommeau au sol, 2K Balayage de jambe, 2H Remontée de manche, jP Coude aérien, jK Botte massive, jH Marteau descendant.

| Spécial original | Fonction et coût | Réponse de l’adversaire |
|---|---|---|
| Dette de fer | Frappe de marteau au sol, onde locale bornée. Énergie du marteau sur émission. | Sortir du rayon ; punir l’impact manqué. |
| Percée courte | Charge au sol à distance limitée ; arrêt sur une cible ou un obstacle. Engagement, pas de course infinie. | Saut anticipé ou blocage puis punition. |
| Pointes de couverture | Rafale de Spiker à courte portée. Munitions physiques. | Profiter de la transition ou rester au-delà de la salve. |
| Garde de manche | Bloquer une mêlée frontale puis repousser ; cède aux prises et tirs lourds. Fenêtre de garde et récupération. | Feinter, saisir ou tirer hors de portée. |

**Super — Ardoise brisée :** Un coup de manche confirmé immobilise brièvement une cible compatible, puis une frappe de marteau projette à portée définie ; adaptation distincte sur machines. Ouverture confirmée ; présentation courte sur garde ou raté.

**Assist :** Poussée de zone devant l’actif, sans poursuite hors champ. Le grand soutien est exposé à l’arrivée et au retrait. **Taunt :** Arrache un jeton de péage de son baudrier et le laisse tomber.

**Prises :** dégagement avant et reprise arrière, adaptés à la masse et au squelette. Les machines et la paire de Hunters ne reçoivent pas la projection humanoïde.

**Rival d’exercice :** Dalia Rook. Duel d’entraînement ou désaccord résolu avant mission ; rivalité originale, aucun meurtre d’un allié exigé pour la campagne.

**Finisher original :** Drovak arrête l’arme adverse avec le manche, la brise d’une frappe de marteau puis termine par un impact au sol près de la cible neutralisée. Aucune projection de Hunter ou de véhicule ; ceux-ci ont un composant final séparé. **Fin de route :** il détruit le registre des rançons, rend les prisonniers à leurs groupes et quitte le port sans réclamer leur loyauté.

**Accès prévu :** récompense permanente de la mission 10 ; les cinq fichiers statiques planifiés demeurent absents.

### Shaen ’Vared — Angles aériens et gestion du propulseur

**Sangheili · Ranger mercenaire indépendant.** Shaen a été engagé pour protéger un transport médical puis retenu par les péages de Kordrath. Son équipement est entretenu avec soin, contrairement à ses contrats. Il accepte de couvrir la voie aérienne à condition que l’équipe récupère d’abord les blessés restés dans le marais salin.

**But de l’histoire :** Extraire les passagers du transport qu’il n’a pas réussi à escorter jusqu’au port.

**Silhouette :** Harnais Ranger fermé de Halo: Reach ; casque, verrière et propulseur dorsal de cette incarnation uniquement. Palette : Bleu gris froid, petites marques de contrat ivoire ; verrière teintée conservée. Asymétrie : Connectiques du propulseur et tenue du fusil vérifiées séparément sur les deux profils.

**Équipement :** Fusil à aiguilles — Halo: Reach ; Propulseur covenant Ranger — Halo: Reach. Bouclier du harnais Ranger, distinct de la réserve du propulseur. Munitions du fusil et jauge thermique du propulseur ; aucun vol perpétuel ni recharge en cinématique.

**Faiblesse exploitable :** Vulnérable à l’atterrissage et aux plafonds bas ; tirs aérien et vol consomment des ressources différentes.

**Normaux prévus :** 5LP Coude de Ranger, 5MP Crosse en revers, 5HP Crosse longue, 5LK Talon bas, 5MK Genou scellé, 5HK Botte d’écartement, 2P Crosse accroupie, 2K Griffe de semelle, 2H Relevé de fusil, jP Crosse en suspension, jK Botte en diagonale, jH Frappe d’atterrissage.

| Spécial original | Fonction et coût | Réponse de l’adversaire |
|---|---|---|
| Saut de service | Impulsion verticale courte, plafond et chaleur respectés. Réserve/thermique du propulseur. | Contrer la montée ou attendre le point d’atterrissage. |
| Angle de traverse | Tir diagonal après stabilisation aérienne. Une munition, maintien de vol. | Passer sous l’angle mort ou couper le vol. |
| Aiguille de garde | Tir au sol à cadence contrôlée. Munition du fusil. | Approcher pendant la récupération ou garder. |
| Descente coupée | Désactiver le propulseur pour tomber plus tôt ; pas d’attaque automatique. Atterrissage toujours vulnérable. | Lire la chute ; ne pas viser seulement la hauteur précédente. |

**Super — Plafond ouvert :** Une interception confirmée permet un bref changement d’angle et une rafale diagonale ; la scène se replie au sol si la réserve de vol manque. Ouverture confirmée ; présentation courte sur garde ou raté.

**Assist :** Un passage diagonal au-dessus de l’actif, limité au plafond de l’arène. Préparer une interception verticale ou garder la direction du tir. **Taunt :** Vérifie une buse et secoue la tête devant la poussière de minerai.

**Prises :** dégagement avant et reprise arrière, adaptés à la masse et au squelette. Les machines et la paire de Hunters ne reçoivent pas la projection humanoïde.

**Rival d’exercice :** Ivo Calder. Duel d’entraînement ou désaccord résolu avant mission ; rivalité originale, aucun meurtre d’un allié exigé pour la campagne.

**Finisher original :** Shaen contourne brièvement la cible par une impulsion, place un tir à angle court puis atterrit. Sans réserve de vol, la version au sol emploie la crosse ; sans munition, aucun tir ne surgit pendant la scène. **Fin de route :** il rejoint le dernier convoi aérien et accepte de rester en couverture jusqu’à son départ.

**Accès prévu :** récompense permanente de la mission 13 ; les cinq fichiers statiques planifiés demeurent absents.

### Tessa Oru — Punition mobile et économies de munitions

**Humain — pilote UNSC · Équipage de transport de la garnison.** Tessa a perdu son appareil au sol et combat pour récupérer les pièces nécessaires à un transport de secours. Elle connaît les routines de chargement, les zones d’aspiration et les alarmes du port. Elle ne convoque pas un bombardement d’alliés absents ; ses capacités au sol restent celles d’une pilote entraînée.

**But de l’histoire :** Remettre un appareil en état et réserver son carburant aux personnes enfermées au port.

**Silhouette :** Combinaison et casque de pilote UNSC — base Halo: Reach, avec gilet balistique simple. Palette : Combinaison gris vert, casque crème usé, visière sombre ; marquage de bord turquoise original. Asymétrie : Carnet de vol sur poche gauche ; holster droit ; aucun réacteur dans le sac de survie.

**Équipement :** M6G — Halo: Reach ; M7 SMG — Halo 3, arme d’appoint stockée dans le transport. Aucun bouclier énergétique et aucune force augmentée. Chargeurs limités ; changement d’arme visible ; déplacements sans invulnérabilité gratuite.

**Faiblesse exploitable :** Très faible portée au contact ; dépend de ses lectures, de ses arrêts et de ses cartouches restantes.

**Normaux prévus :** 5LP Paume de garde, 5MP Crosse d’automag, 5HP Heurt de deux mains, 5LK Pied bas, 5MK Genou d’arrêt, 5HK Botte de recul, 2P Crosse accroupie, 2K Balayage rapide, 2H Coude de relevé, jP Paume aérienne, jK Botte en saut, jH Frappe de crosse en chute.

| Spécial original | Fonction et coût | Réponse de l’adversaire |
|---|---|---|
| Tir de cabine | Tir de pistolet après un pas court. Une cartouche. | Punir le pas ou garder le tir. |
| Roulade de pont | Roulade au sol courte ; collisions conservées. Temps et récupération d’atterrissage. | Attaque basse, saisie ou contrôle de l’arrivée. |
| Rafale d’évacuation | Rafale M7 brève à recul marqué. Munitions du chargeur M7. | Reculer, garder ou punir le rangement. |
| Chargeur d’urgence | Recharge de l’arme courante sans modifier celle rangée. Réserve propre à cette arme. | Pression pendant la recharge. |

**Super — Sortie de secours :** Une crosse confirmée ouvre un tir de précision puis un dégagement ; contre machine, variante visant un composant exposé déjà atteint. Ouverture confirmée ; présentation courte sur garde ou raté.

**Assist :** Un tir d’arrêt puis retrait rapide, jamais un aéronef hors scène. Faible couverture de zone ; le soutien peut être interrompu. **Taunt :** Relit une ligne de son carnet de vol puis le range avec agacement.

**Prises :** dégagement avant et reprise arrière, adaptés à la masse et au squelette. Les machines et la paire de Hunters ne reçoivent pas la projection humanoïde.

**Rival d’exercice :** Ral ’Nerevam. Duel d’entraînement ou désaccord résolu avant mission ; rivalité originale, aucun meurtre d’un allié exigé pour la campagne.

**Finisher original :** Tessa frappe la main armée avec la crosse, récupère sa distance et achève la confrontation par un tir unique s’il reste une cartouche. La variante sans munition immobilise la cible après désarmement. **Fin de route :** elle décolle seulement après confirmation visuelle que le quai est vide, même si cela réduit sa marge de carburant.

**Accès prévu :** récompense permanente de la mission 15 ; les cinq fichiers statiques planifiés demeurent absents.

### Elias Senn — Gestion de rares explosifs et verrouillage proche

**Humain — Spartan-IV · Équipe de neutralisation UNSC.** Elias vient sécuriser le cœur d’alimentation du relais, que le commandement local croit condamné. Il découvre que ses charges pourraient aussi détruire la seule route d’évacuation. Le dernier acte le place devant un choix pratique : retarder la destruction assez longtemps pour sauver ceux qu’il devait laisser derrière.

**But de l’histoire :** Neutraliser les accumulateurs piégés sans couper le courant du port avant le départ des navettes.

**Silhouette :** MJOLNIR GEN2 EOD — base Halo 4 ; casque et plaques d’une seule famille, sans mélange silencieux avec EOD Reach. Palette : Vert foncé et épaules blanc cassé, avertissements noirs discrets ; visière ambre. Asymétrie : Lance-roquettes arrimé au dos selon gabarit dédié ; poche de détonateur à gauche.

**Équipement :** M45D — Halo 4 ; M41 SPNKr — référence Halo 3 ; Charges de neutralisation originales pour les scènes de maintenance seulement. Bouclier MJOLNIR ; l’armure EOD ne donne pas une immunité fictive aux explosions. Cartouches de fusil et roquettes séparées ; deux roquettes initiales proposées pour le prototype, quantité à équilibrer.

**Faiblesse exploitable :** Lourd et très exposé quand il épaule le SPNKr ; l’adversaire peut épuiser ses roquettes par esquive.

**Normaux prévus :** 5LP Coude blindé, 5MP Crosse de fusil, 5HP Crosse à deux mains, 5LK Botte basse, 5MK Genou blindé, 5HK Poussée EOD, 2P Crosse au tibia, 2K Balayage de semelle, 2H Relevé de crosse, jP Coude en saut, jK Botte descendante, jH Crosse lourde en chute.

| Spécial original | Fonction et coût | Réponse de l’adversaire |
|---|---|---|
| Porte fermée | Tir M45D court, dispersion adaptée au plan 2D. Une cartouche de fusil. | Rester hors portée ou punir après le tir. |
| Roquette d’intervalle | Roquette droite sans verrouillage magique de l’infanterie. Une roquette de la réserve propre au SPNKr. | Saut anticipé ou interruption ; explosion dangereuse à proximité. |
| Réarmement séparé | Recharge de l’arme tenue ; celle rangée reste dans son état. Réserve et exposition. | Punir le rechargement le plus long. |
| Recul contrôlé | Pas arrière lourd avant rangement du lanceur. Temps d’engagement. | Suivre l’arrivée ; pas de traversée d’adversaire. |

**Super — Dernière munition :** Contact au fusil confirmé suivi d’une roquette seulement si elle reste en réserve ; variante au fusil annoncée sinon, sans inventer de projectile. Ouverture confirmée ; présentation courte sur garde ou raté.

**Assist :** Un tir M45D de proximité ; aucun cadeau de roquette hors budget. Rester hors de la zone proche ou interrompre le soutien. **Taunt :** Contrôle son détonateur, verrouille son capot, puis reprend la garde.

**Prises :** dégagement avant et reprise arrière, adaptés à la masse et au squelette. Les machines et la paire de Hunters ne reçoivent pas la projection humanoïde.

**Rival d’exercice :** Kesh Raal. Duel d’entraînement ou désaccord résolu avant mission ; rivalité originale, aucun meurtre d’un allié exigé pour la campagne.

**Finisher original :** Elias écarte la garde avec le fusil, met un genou à terre et termine par un tir proche. Une machine exige un composant exposé ; aucune roquette supplémentaire ni immunité aux explosions n’est créée. **Fin de route :** il désamorce la destruction générale et ne déclenche que les charges qui ferment la poursuite des raiders.

**Accès prévu :** récompense permanente de la mission 17 ; les cinq fichiers statiques planifiés demeurent absents.

## 5. Vingt arènes distinctes

Chaque arène demande un master 16:9, puis cinq couches indépendantes (ciel, fond éloigné, architecture intermédiaire, sol, premier plan) et deux accessoires isolés. Cible du master : 3840 × 2160. La projection, l’ancrage des pieds et la lumière sont partagés ; les facteurs de parallaxe proposés restent des paramètres de prototype.

Le profil versus conserve un plan de collision stable et désactive les dangers de scénario. Les variantes de lumière et d’intempéries ne sont pas comptées comme de nouvelles arènes.

### 01 · Jetée d’approche

**Lieu / ambiance :** Littoral basaltique ; Aube grise et embruns. Plages noires, blocs de basalte, passerelle UNSC basse.

**Objectif :** Parcourir les quais et rétablir les signaux locaux. **Espace de combat :** Deux colonnes de caisses protègent des tirs, sans cloisonner le duel.

**Événement :** Grue mobile en fond ; aucune charge mortelle non annoncée. **Pièces indépendantes :** Grue de fret, Balise de quai.

### 02 · Poste des rançons

**Lieu / ambiance :** Port industriel occupé ; Aube, lampes rouges. Barrière paria boulonnée sur un portique humain, guérite, pesée.

**Objectif :** Abattre le poste qui retient les techniciens. **Espace de combat :** Large ligne au sol avec obstacle central destructible en histoire.

**Événement :** Portes se ferment après alarme sonore ; zone de sécurité conservée. **Pièces indépendantes :** Barrière de péage, Cabine de pesée.

### 03 · Serres de dessalement

**Lieu / ambiance :** Serres côtières ; Lumière verte douce. Bassins, vitres quadrillées, cultures basses, conduites d’eau.

**Objectif :** Faire sortir les ouvriers par les portes latérales. **Espace de combat :** Sol stable ; vitres arrière distinctes du plan de collision.

**Événement :** Vapeur en fond à opacité limitée ; aucun camouflage des attaques. **Pièces indépendantes :** Pompe de saumure, Bac hydroponique.

### 04 · Tour de transmission

**Lieu / ambiance :** Plate-forme verticale habitée ; Matin venteux. Mât humain haubané, antennes paraboliques, locaux techniques.

**Objectif :** Faire taire les tireurs du relais de proximité. **Espace de combat :** Duel plat ; deux nids séparés pour la version boss uniquement.

**Événement :** Balise de visée et son avant chaque ligne de tir. **Pièces indépendantes :** Antenne parabolique, Boîtier de commutation.

### 05 · Marché des carlingues

**Lieu / ambiance :** Dépôt de récupération ; Midi couvert. Coques de navettes démontées, étals métalliques, bâches basses.

**Objectif :** Négocier le passage puis repousser une reprise du marché. **Espace de combat :** Allée lisible au centre ; PNJ derrière barrières au second plan.

**Événement :** Les personnages du marché se replient avant le combat. **Pièces indépendantes :** Étal de pièces, Cabine de navette déposée.

### 06 · Lit des convoyeurs

**Lieu / ambiance :** Canal de minerai asséché ; Poussière ocre. Convoyeurs en panne, piliers, rails de maintenance.

**Objectif :** Intercepter le Ghost qui coupe la route du fret. **Espace de combat :** Deux pentes courtes bordent une longue piste centrale.

**Événement :** Déplacement du tapis annoncé ; version versus fixe. **Pièces indépendantes :** Rouleau de convoyeur, Pylône de maintenance.

### 07 · Train de minerai

**Lieu / ambiance :** Wagons ouverts ; Ciel laiteux, mouvement régulier. Wagons, berges rocheuses et paysage éloigné.

**Objectif :** Libérer les manutentionnaires avant l’entrée en tunnel. **Espace de combat :** Toit d’un wagon stable, bords bloqués en versus.

**Événement :** Défilement du fond désactivable ; aucune variation cachée des hitboxes. **Pièces indépendantes :** Attelage de wagon, Benne de minerai.

### 08 · Raffinerie des deux niveaux

**Lieu / ambiance :** Usine côtière ; Cuivre chaud et bleu froid. Réservoirs, passerelle et escalier de maintenance.

**Objectif :** Prendre les clés d’accès du commandant mercenaire. **Espace de combat :** Le niveau haut sert de fond en versus, de route en histoire.

**Événement :** Purge sonore puis jet borné ; voie basse toujours franchissable. **Pièces indépendantes :** Vanne de purge, Passerelle démontable.

### 09 · Échangeur géothermique

**Lieu / ambiance :** Salle thermique ; Orange sombre, bandes de sécurité. Échangeurs massifs, gaines isolées et refroidisseurs.

**Objectif :** Récupérer une unité de puissance encore réparable. **Espace de combat :** Large plate-forme avec deux couvertures basses en histoire.

**Événement :** Surcharge montrée sur jauge ; arrêt possible au panneau. **Pièces indépendantes :** Échangeur tubulaire, Panneau d’isolement.

### 10 · Carrière de cendre

**Lieu / ambiance :** Mine ouverte ; Midi blanc, poussière légère. Gradins miniers, gros blocs gris, voie du Wraith.

**Objectif :** Ouvrir le passage aux convois et désarmer le Wraith. **Espace de combat :** Rampe latérale accessible au plus petit saut du roster.

**Événement :** Marqueurs de mortier visibles ; poussière ne couvre pas la zone dangereuse. **Pièces indépendantes :** Bloc de carrière, Rampe de service.

### 11 · Tunnel de ventilation

**Lieu / ambiance :** Galerie de mine ; Bleu de service et zones sombres. Ventilateurs derrière grilles, conduites et néons espacés.

**Objectif :** Contourner les barrages sans arrêter la ventilation des abris. **Espace de combat :** Couloir bas, propulseur limité par le plafond.

**Événement :** Arrêt des ventilateurs décoratifs en mouvement réduit. **Pièces indépendantes :** Grille de ventilateur, Lampadaire minier.

### 12 · Atelier des Titans

**Lieu / ambiance :** Hangar de maintenance ; Jaune d’atelier. Palans, fosse d’entretien, Mantis stocké et pièces lourdes.

**Objectif :** Empêcher le déplacement du châssis pris aux défenseurs. **Espace de combat :** Sol large ; palettes de service ouvrent l’accès au cockpit.

**Événement :** Charges du palan toujours télégraphiées, neutralisées en versus. **Pièces indépendantes :** Palan industriel, Support de jambe de Mantis.

### 13 · Marais salins

**Lieu / ambiance :** Plaine littorale ; Fin d’après-midi argentée. Canaux peu profonds, herbes salées et pylônes affaissés.

**Objectif :** Récupérer les blessés du transport médical. **Espace de combat :** Eau peu profonde sans ralentissement caché ; berges franchissables.

**Événement :** Reflets atténués ; pas de nappe opaque devant les pieds. **Pièces indépendantes :** Passerelle de secours, Balise médicale.

### 14 · Col des aiguilles

**Lieu / ambiance :** Gorge basaltique ; Vent froid, ciel rose. Arêtes de roche, vieux pont de fret et ravin en fond.

**Objectif :** Franchir la ligne tenue par les deux Hunters. **Espace de combat :** Deux retraits latéraux sûrs ; pont sans chute arbitraire en versus.

**Événement :** Éboulis annoncés en histoire, jamais pendant une prise non annulable. **Pièces indépendantes :** Pilier de pont, Plaque de fret arrachée.

### 15 · Dock des pactes

**Lieu / ambiance :** Darse abritée ; Crépuscule calme. Transport civil, passerelles, poste de contrôle mixte.

**Objectif :** Rassembler les équipages et préparer les appareils. **Espace de combat :** Arène de dialogue/entraînement au centre d’un dock distinct.

**Événement :** Passagers au fond, aucune cible civile dans le plan des coups. **Pièces indépendantes :** Passerelle de navette, Console d’embarquement.

### 16 · Aérodrome sous l’orage

**Lieu / ambiance :** Piste de maintenance ; Nuit humide, éclairs lointains. Feux de piste, hangars bas, tour d’entretien du Banshee.

**Objectif :** Neutraliser la couverture aérienne du blocus. **Espace de combat :** Passerelle supérieure réservée au boss ; arène versus au sol.

**Événement :** Éclairs optionnels ; trajectoires du boss annoncées indépendamment. **Pièces indépendantes :** Balise de piste, Berceau de Banshee.

### 17 · Prison de conteneurs

**Lieu / ambiance :** Camp de transit ; Nuit rouge sombre. Conteneurs verrouillés, portiques et clôtures de fret.

**Objectif :** Libérer les personnes et retrouver l’équipe de neutralisation. **Espace de combat :** Allée sans prisonniers exposés pendant les affrontements.

**Événement :** Alarme modifie les renforts, pas la visibilité des attaques. **Pièces indépendantes :** Porte de conteneur, Serrure mécanique.

### 18 · Rampe de levage

**Lieu / ambiance :** Ascenseur de fret extérieur ; Nuit, ciel ouvert. Plate-forme lourde, câbles épais, tours de guidage.

**Objectif :** Empêcher le chef de capture de reprendre les prisonniers. **Espace de combat :** Sol large, poteaux latéraux pour anticiper les sauts du boss.

**Événement :** Montée limitée au décor en versus ; collisions stables. **Pièces indépendantes :** Câble de levage, Treuil principal.

### 19 · Galerie des accumulateurs

**Lieu / ambiance :** Sous-sol du relais ; Cyan électrique et métal noir. Accumulateurs industriels humains, conduits isolés, panneaux analogiques.

**Objectif :** Désamorcer la destruction du port et ouvrir le dernier accès. **Espace de combat :** Chemin central avec niches de sécurité ; pas de sol électrifié permanent.

**Événement :** Zone sous tension clignote avec symbole et son avant activation. **Pièces indépendantes :** Accumulateur fermé, Sectionneur manuel.

### 20 · Portique du Dernier Signal

**Lieu / ambiance :** Sommet du port de transmission ; Aube suivante. Grande antenne humaine, vue sur navettes, mer et carrières.

**Objectif :** Tenir le signal jusqu’au départ du dernier transport. **Espace de combat :** Plate-forme finale large, ancrages latéraux accessibles à tous.

**Événement :** Le chef commande les portes via console ; chaque cycle laisse une sortie. **Pièces indépendantes :** Relais principal, Console des péages.

## 6. Dix rôles ennemis

Ces rôles sont de nouvelles affectations et doctrines, fondées sur des espèces et équipements existants. Ils ne constituent pas dix espèces ou castes officielles supplémentaires. Les règles de groupe sont bornées et les entrées sont télégraphiées.

| Rôle | Équipement et comportement | Contre-jeu et limite visuelle |
|---|---|---|
| Guetteur de quai (Unggoy) | Pistolet à plasma ; harnais Halo 3. Courtes salves depuis une couverture, recul si isolé. Paniques lisibles quand son chef tombe ; repli réel, pas une disparition. | Approcher entre deux salves, contourner sa caisse. Silhouette basse, réservoir complet ; brassard de péage original. |
| Servant des stocks (Unggoy) | Canon à combustible ; tenue Heavy Halo: Reach. Tir lourd parabolique préparé ; positionnement lent. Arrête le tir pendant une recharge ou une approche trop proche. | Lire le canon levé et se rapprocher après le tir. Arme lourde et réservoir Heavy Reach ; anatomie jamais fusionnée avec Halo 4. |
| Contrôleur de passage (Kig-Yar) | Pistolet à plasma et bouclier de poignet Halo 3. Ferme un axe, laisse un flanc accessible. Tourne après un délai ; protège le collègue derrière lui. | Changement de côté, prise compatible ou épuisement du gantelet. Gantelet à gauche, ouverture au bon côté ; aucun miroir automatique. |
| Tireur des mâts (Kig-Yar) | Fusil de précision covenant — profil Halo 2. Annonce une visée puis tire depuis un nid identifiable. Repositionnement lent après deux engagements. | Casser la ligne de vue, atteindre l’échelle de service. Long fusil, harnais léger, pas de gantelet tenu en même temps. |
| Mercenaire de raffinerie (Sangheili) | Carabine et harnais Halo 3. Alterne tirs contrôlés et changement de couverture. Recharge de bouclier après une période sans pression. | Maintenir la pression ou punir sa sortie de couverture. Harnais entier Halo 3, couleur locale cuivre ; marque non présentée comme grade canonique. |
| Intercepteur de galerie (Sangheili) | Épée à énergie ; harnais Spec Ops Halo: Reach. Prépare une approche camouflée puis une fente courte. Le camouflage laisse une distorsion, cesse pendant l’attaque et n’altère pas les collisions. | Repérer la distorsion et garder l’accès étroit ; pas d’attaque invisible instantanée. Silhouette Spec Ops Reach distincte de Ral ; équipement cohérent avec cette base. |
| Percepteur d’assaut (Jiralhanae) | Spiker et plaques utilitaires parias. Avance par salves puis charge au contact. Change de phase après rupture de sa pièce d’armure prévue. | Garder une distance puis punir la charge manquée. Carrure brute, lourdes épaules, équipement identifiable sans multiplier les pointes décoratives. |
| Récupérateur de toits (Jiralhanae) | Propulseur de saut et Spiker — base Halo 3. Utilise des bonds pour changer d’accès, avec annonce et atterrissage. Thermique de prototype empêche des sauts ininterrompus. | Attendre la réception ou le toucher avant l’allumage. Gros propulseur dorsal lisible ; saut propulsé, pas vol stationnaire. |
| Garde de contrat (Humain) | Armure balistique locale basée sur UNSC Reach, M392 DMR. Tirs espacés, couverture et repli sous pression. Aucune augmentation secrète ni bouclier inventé. | Fenêtres entre tirs ; corps à corps compatible avec son gabarit. Tenue de sécurité réemployée, brassard de société original ; pas un Spartan recoloré. |
| Poste de défense capturé (Machine servie par un tireur humain) | M247H — Halo: Reach, affût fixe et câble industriel local. Balaye un secteur annoncé puis refroidit. Le tireur est un acteur distinct, lié à l’arme ; la tourelle n’agit pas une fois abandonnée. | Contourner le secteur ou neutraliser le servant ; pas de respawn dans le dos. Tripode, arme et servant en sprites distincts ; géométrie M247H à vérifier avant production. |

## 7. Dix rencontres de boss

Dix rencontres ne signifie pas dix nouvelles machines canoniques : un Ghost, un Wraith, un Mantis, un Banshee et une paire de Hunters deviennent des rencontres originales avec occupants, terrain et objectifs propres. Chaque boss ci-dessous garde un chemin de victoire sans projectile ; cette exigence devra être exécutée dans le moteur, elle n’est pas déclarée testée par la seule rédaction.

### Dorgann, percepteur du quai — Poste des rançons

Chef du premier barrage, il défend les prisonniers comme une réserve de rançons. **Base visuelle :** Marteau Halo 3 ; armure utilitaire paria originale. Épaule droite blanche, baudrier de jetons, marteau standard ; aucune taille gigantesque arbitraire.

| Phase | Comportement et annonce | Réponse |
|---|---|---|
| 1. Péage fermé | Bloque le passage par deux frappes lentes ; attaque unique active à la fois. Annonce : Marteau levé et cri bref. | Éviter la frappe puis toucher le flanc. |
| 2. Barrière rompue | Utilise une charge courte après destruction du portillon. Annonce : Poids abaissé et tracé au sol. | Laisser passer puis punir le dos. |
| 3. Retrait refusé | Alterne frappe et recul ; ne répare pas sa santé. Annonce : Changement d’appui et marteau au côté. | Attendre sa récupération, sans obligation de projectile. |

**Route sans projectile :** Le vaincre et actionner la barrière manuelle ; aucune commande de véhicule nécessaire.

**Pièces à séparer :** Portillon et deux plaques d’épaule détachées. **Limite :** Hache/arme supplémentaire exclue ; les phases ne lui inventent pas de pouvoirs.

### Zheeka, l’œil des câbles — Tour de transmission

Elle vend le contrôle du mât à la troupe locale et protège ses voies de sortie. **Base visuelle :** Fusil de précision covenant Halo 2, harnais de tireur. Long cou, dos étroit, capteur au casque et fusil exact ; pas de bouclier de poignet.

| Phase | Comportement et annonce | Réponse |
|---|---|---|
| 1. Ligne tendue | Tir précédé d’une ligne de visée depuis le nid gauche. Annonce : Reflet de lunette et son de charge. | Abri ou course vers l’accès au pied du nid. |
| 2. Câble coupé | Passe au nid droit, déplacement visible sur passerelle. Annonce : Trajet montré sans tir pendant le déplacement. | Couper la retraite et atteindre la plate-forme. |
| 3. Dernier palier | Descend au niveau de jeu avec arme secondaire de la même incarnation. Annonce : Fusil rangé, aucun tir instantané. | Duel de courte portée après l’approche. |

**Route sans projectile :** Les échelles et passerelles sont accessibles à tout gabarit ; un personnage sans tir peut l’atteindre.

**Pièces à séparer :** Deux nids, câble et capteur de visée. **Limite :** Son arme secondaire devra être verrouillée visuellement avant dessin, sans mélanger Halo 5.

### « Faille Rouge », Ghost de poursuite — Lit des convoyeurs

Véhicule léger utilisé pour arrêter les convois terrestres. **Base visuelle :** Ghost — silhouette Halo 3 ; marquage de péage original. Deux carénages latéraux, poste de pilotage et canons cohérents avec Halo 3, pas une fusion avec le Ghost Infinite.

| Phase | Comportement et annonce | Réponse |
|---|---|---|
| 1. Patrouille | Passages horizontaux avec salves limitées. Annonce : Lumières de canons et moteur montant. | Se placer derrière les piliers ou sauter le passage. |
| 2. Moteur exposé | Après collision avec un butoir montré, vitesse réduite et accès au côté. Annonce : Carénage fissuré et arrêt net. | Frapper le moteur exposé ou accéder au pilote. |
| 3. Évacuation du pilote | Le conducteur abandonne le véhicule endommagé ; son arme reste celle du rôle de base. Annonce : Désengagement du siège. | Terminer sur un adversaire individuel, pas sur une explosion obligatoire. |

**Route sans projectile :** La charge peut être amenée sur les butoirs ; fenêtres de mêlée au niveau du sol.

**Pièces à séparer :** Carénages gauche/droit, canons, moteur et pilote. **Limite :** Les dégâts mécaniques sont une chorégraphie originale ; pas de physique officielle revendiquée.

### Shol ’Marev, gardien de la raffinerie — Raffinerie des deux niveaux

Mercenaire qui a prolongé son contrat au prix de l’abandon des ouvriers. **Base visuelle :** Harnais Spec Ops et épée Halo: Reach. Casque Spec Ops Reach, une seule épée, camouflage à distorsion lisible.

| Phase | Comportement et annonce | Réponse |
|---|---|---|
| 1. Contrat visible | Duel à l’épée avec parades frontales courtes. Annonce : Garde haute distincte de sa fente. | Prise compatible ou attaque retardée. |
| 2. Écrans coupés | Camouflage limité, sans téléportation ; distorsion et bruits de pas persistent. Annonce : Extinction graduelle, ruissellement visible. | Suivre les indices ou utiliser le couloir étroit. |
| 3. Clause finale | Bouclier rompu, attaques plus engagées mais aucune invulnérabilité permanente. Annonce : Craquement de bouclier et reprise d’appui. | Punir les longues récupérations. |

**Route sans projectile :** Combat entièrement réalisable en mêlée ; camouflage perceptible en modes d’accessibilité.

**Pièces à séparer :** Émetteur d’épée, casque et générateur de camouflage. **Limite :** Camouflage ne supprime pas les interactions physiques et ne réinitialise pas les PV.

### « Torsion », Wraith du péage minier — Carrière de cendre

Artillerie retenue dans la carrière pour immobiliser les transports de minerai. **Base visuelle :** Wraith — incarnation Halo 3 ; tenue paria locale. Coque et mortier Halo 3 ; ajout de marquage peint, pas de canon inventé.

| Phase | Comportement et annonce | Réponse |
|---|---|---|
| 1. Cadrage | Mortiers annoncés sur le sol, une salve à la fois. Annonce : Arc initial et zone d’impact. | Utiliser les gradins sûrs et avancer entre les salves. |
| 2. Rotation courte | Tourelle secondaire et virage exposent l’arrière. Annonce : Son de pivot, opérateur visible. | Contourner pendant l’arc incomplet. |
| 3. Moteur condamné | Le refroidissement endommagé oblige des arrêts ; accès arrière à pied. Annonce : Fumée localisée et arrêt annoncé. | Frapper le composant arrière durant les arrêts. |

**Route sans projectile :** Rampe latérale et pauses imposées rendent le moteur accessible sans arme à distance.

**Pièces à séparer :** Mortier, coque, moteur, tourelle secondaire et pilote. **Limite :** L’itinéraire du boss appartient à cette arène ; aucun Wraith humanoïde avec une barre de vie arbitraire.

### Neris Voss et le Mantis réquisitionné — Atelier des Titans

Contremaître devenu chef de milice, Voss utilise un matériel capturé pour empêcher la réouverture des hangars. **Base visuelle :** Mantis — incarnation Halo 4. Mantis complet Halo 4 ; peinture de chantier extérieure, aucun nouveau canon sur chaque épaule.

| Phase | Comportement et annonce | Réponse |
|---|---|---|
| 1. Atelier verrouillé | Balayage de mitrailleuse sur un secteur fixe. Annonce : Canon tournant avant tir. | Passer par les piliers et viser l’articulation quand elle est exposée. |
| 2. Stock compté | Salve de missiles finie ; recharge avec capot ouvert. Annonce : Voyants de tubes et bips progressifs. | Changer de niche puis atteindre la plate-forme de service. |
| 3. Mise en sécurité | Une jambe bloquée immobilise le châssis ; cockpit accessible par palan de service. Annonce : Verrou mécanique visible et arme abaissée. | Actionner l’arrêt manuel ou vaincre le pilote au sol selon la scène. |

**Route sans projectile :** Accès au palan et interrupteur utilisables par tous ; l’arrêt manuel valide la victoire autant que les dégâts.

**Pièces à séparer :** Deux jambes, bras-armements, cabine, palan et pilote. **Limite :** Aucun piratage instantané d’IA ni force de Spartan accordée à un humain ordinaire.

### Kol Thun Var et Dal Thun Var — Col des aiguilles

Paire assignée au col qui bloque les sorties du convoi ; la rencontre compte un boss et deux corps. **Base visuelle :** Deux Hunters — incarnation Halo 3. Deux silhouettes Hunter complètes, boucliers et canons dédiés ; liens corporels jamais transformés en monstre à deux têtes.

| Phase | Comportement et annonce | Réponse |
|---|---|---|
| 1. Passage tenu | L’un couvre au canon tandis que l’autre barre la route. Annonce : Charge verte de canon distincte de préparation de mêlée. | Attirer la mêlée puis passer sur le côté. |
| 2. Échelons séparés | Les piliers permettent de séparer brièvement leurs angles de couverture. Annonce : Déplacement de la paire entièrement visible. | Atteindre le dos exposé pendant une frappe manquée. |
| 3. Frère exposé | Le survivant augmente sa fréquence d’engagement ; sa santé restante reste réelle. Annonce : Changement de posture après la chute de son partenaire. | Attendre la charge engagée puis contourner. |

**Route sans projectile :** Zones latérales assez larges pour contourner les deux corps ; aucune exigence de tir de précision.

**Pièces à séparer :** Deux corps, deux boucliers, deux canons, plaques dorsales spécifiques. **Limite :** Deux ennemis biologiquement distincts ; pas de supercombine Needler universel ni de prise humanoïde.

### « Aile-Cendre », couverture du port — Aérodrome sous l’orage

Un chasseur léger défend la baie et revient à son berceau de maintenance déjà endommagé. **Base visuelle :** Banshee atmosphérique — incarnation Halo 3. Ailes, siège, canons et sous-face du Banshee Halo 3 ; pas de variante spatiale silencieusement substituée.

| Phase | Comportement et annonce | Réponse |
|---|---|---|
| 1. Passes basses | Survols annoncés à hauteur constante avec tir limité. Annonce : Trajectoire sonore puis ombre de passage. | Couverture sous hangar ; ne pas poursuivre l’appareil hors zone. |
| 2. Service contraint | Un défaut de refroidissement établi en intro force un arrêt au berceau. Annonce : Retour visible et ouverture de la maintenance. | Atteindre le berceau par l’escalier universel. |
| 3. Immobilisation | Le deuxième verrou de maintenance bloque l’appareil ; composant moteur accessible. Annonce : Voyants des deux verrous. | Détruire le composant ou forcer l’évacuation du pilote. |

**Route sans projectile :** Deux séquences de maintenance garanties donnent une route de victoire à toutes les armes, y compris uniquement en mêlée.

**Pièces à séparer :** Coque, deux ailes, canons, moteur, berceau et pilote. **Limite :** Le défaut est propre à ce véhicule dans le récit ; aucun cycle de panne universel attribué aux Banshees.

### Vorgann, chef des captures — Rampe de levage

Il dirige les équipes qui récupèrent les prisonniers évadés et refuse de laisser le monte-charge partir. **Base visuelle :** Propulseur de saut Halo 3, Spiker et plaques parias locales. Grand propulseur dorsal, armure lourde et crochet de chargement rangé ; le crochet n’est pas une arme magique.

| Phase | Comportement et annonce | Réponse |
|---|---|---|
| 1. Rappel au sol | Sauts vers deux points annoncés, suivis d’une courte salve. Annonce : Buses allumées et ombre de réception. | Quitter la réception puis punir le tir. |
| 2. Treuils coupés | Réduit son trajet quand les deux ancrages sont neutralisés. Annonce : Câbles relâchés, position de départ changée. | Se placer derrière le poteau de guidage. |
| 3. Réserve vide | Après plusieurs bonds, récupération longue du propulseur. Annonce : Buses éteintes et grondement étouffé. | Punir l’arrêt au sol ; aucune phase de vol infini. |

**Route sans projectile :** Deux ancrages au niveau du sol et réceptions longues ; chaque gabarit peut achever la rencontre.

**Pièces à séparer :** Propulseur, deux buses, baudrier de capture, ancrages et arme. **Limite :** Thermique et phases sont des adaptations du projet, fondées sur le saut propulsé plutôt que le vol.

### Kordrath, maître des péages — Portique du Dernier Signal

Commandant local qui a transformé le blocus en monopole des passages. Il préfère détruire les voies d’évacuation plutôt que perdre ses prises. **Base visuelle :** Armure de chef paria inspirée de Halo Wars 2 ; marteau de géométrie Halo 3. Épaulières larges, marque de péage découpée dans une plaque existante, visage distinct d’Atriox ou d’Escharum.

| Phase | Comportement et annonce | Réponse |
|---|---|---|
| 1. Droit de passage | Duel lourd avec commandement de deux portes ; aucune porte ne ferme les deux sorties. Annonce : Console clignotante et annonce vocale avant fermeture. | Choisir la sortie sûre puis punir la récupération du marteau. |
| 2. Registre brûlé | Perte de la console, attaque plus mobile ; un seul groupe de renforts borné. Annonce : Destruction visible du boîtier et signal de renfort. | Écarter le groupe, exploiter ses charges au milieu du plateau. |
| 3. Dernier signal | Reste seul au pied de l’antenne ; ultimes frappes engagées, sans seconde barre cachée. Annonce : Arme levée et fissure déjà visible de la plaque de torse. | Esquiver la série, toucher le flanc puis activer l’antenne. |

**Route sans projectile :** La console et l’antenne possèdent une interaction au sol ; toutes les routes de dégâts et de capture aboutissent au même état d’évacuation.

**Pièces à séparer :** Corps, marteau, plaques, console des portes et relais. **Limite :** Personnage original de portée locale ; aucune parenté, succession ou rivalité canonique inventée avec Atriox.

## 8. Équipes, progression et activités

Les cinq duos ci-dessous ont une relation explicite dans la campagne. En simulation libre, d’autres compositions pourront exister ; elles ne deviennent pas des scènes historiques. Une super réserve le partenaire et son coût avant l’ouverture. Un partenaire KO, en cours d’assist ou hors de portée de son kit ne revient pas pour la présentation.

| Duo | Super d’équipe originale |
|---|---|
| Mara Veyne / Dalia Rook — Canal et coursive | Mara verrouille l’axe par une rafale brève tandis que Dalia passe au contact ; aucune attaque si la partenaire est KO. |
| Ivo Calder / Tessa Oru — Fenêtre de départ | Ivo force un déplacement avec une charge visible ; Tessa punit la sortie avec ses cartouches restantes. |
| Ral ’Nerevam / Shaen ’Vared — Deux hauteurs | Ral confirme la première touche ; Shaen prend un angle haut seulement si le plafond et le propulseur le permettent. |
| Kesh Raal / Viblik — Derrière le gantelet | Kesh ouvre brièvement son bouclier pour laisser passer une salve de Viblik ; un flanc reste vulnérable. |
| Drovak / Elias Senn — Passage forcé | Une frappe de manche de Drovak ouvre une fenêtre de tir proche pour Elias ; aucun projectile lourd sans munition. |

Les finishers d’équipe interviennent seulement après une victoire acquise. La présentation abrégée conserve le même résultat et les ressources engagées. Les projectiles persistent sous leur propriétaire d’origine après un relais ; les faisceaux soutenus s’arrêtent quand leur porteur n’est plus disponible.

### Déblocages sans dépendance circulaire

| Contenu | Obtention prévue |
|---|---|
| Mara Veyne | Disponible au départ |
| Dalia Rook | Disponible au départ |
| Ivo Calder | Mission 02 terminée |
| Ral ’Nerevam | Mission 04 terminée |
| Kesh Raal | Mission 05 terminée |
| Viblik | Mission 07 terminée |
| Drovak | Mission 10 terminée |
| Shaen ’Vared | Mission 13 terminée |
| Tessa Oru | Mission 15 terminée |
| Elias Senn | Mission 17 terminée |

Les huit récompenses de campagne sont permanentes et idempotentes. Quitter entre validation et présentation ne retire pas un déblocage, et rejouer ne l’attribue pas deux fois. L’absence de fichiers n’est pas déguisée en personnage secret. Aucun abonnement réel ou paiement n’est relié à cette extension.

### Cinq bonus facultatifs

| Activité | Épreuve | Apprentissage / récompense proposée |
|---|---|---|
| Manifeste de cargaison — mission 05 | Identifier les caisses utiles sous contrainte de temps lisible. | Lecture des icônes et planification ; pas un test de lore encyclopédique. Dossier de Kesh et coloris de contrat cosmétique. |
| Décrochage de wagon — mission 07 | Actionner les deux verrous dans l’ordre sans manquer la fenêtre sonore. | Positionnement et interactions, version sans QTE rapide disponible. Accessoire de sélection cosmétique pour Viblik. |
| Ligne de secours — mission 09 | Raccorder trois sections de circuit dans un ordre explicite. | Entités d’environnement, alternance de sécurité et d’exposition. Fiche d’atelier et palette d’Ivo. |
| Dernier brancard — mission 13 | Escorter les blessés sur un trajet borné sans tir sur eux. | Protection d’un objectif et relais ; pas de santé infinie à protéger. Insigne de transport médical original. |
| Coordination de quai — mission 15 | Réussir assist, relais puis super confirmé sur mannequins. | Actions d’équipe sans dégâts de scénario. Dossier des cinq duos et thème de menu prévu. |

## 9. Direction de présentation

Le menu de l’extension reprend le relais humain comme objet central : liste des personnes, carte locale, routes de fret et état de l’évacuation. La composition demeure une interface originale de Halo Combats. Les textes essentiels restent de vrais textes localisables ; ils ne sont pas cachés dans une image de console.

Le HUD expose santé, protection réellement possédée, munitions de chaque arme, ressource d’équipe et disponibilité du partenaire. Chez Kesh, le bouclier directionnel a une icône propre ; chez Viblik, l’état des aiguilles ne devient pas un bouclier. Chez les humains ordinaires, aucune barre d’énergie artificielle n’est ajoutée pour remplir un emplacement.

Les alertes de boss associent forme, son et texte bref ; les daltonismes, effets réduits et volumes séparés sont prévus. La caméra garde l’actif et la menace visible ; aucun zoom cinématique ne masque une fenêtre de réponse. Les plans de machine ne réduisent pas toute l’infanterie à quelques pixels.

Quatre premières commandes audio sont planifiées : servomoteur des barrières, états du relais, ambiance des quais et musique originale d’évacuation. Les sons officiels ne sont pas annoncés comme acquis, et ces commandes ne sont pas des WAV déjà produits.

## 10. Production et état mesurable

| Élément | Conçu ici | Produit ici |
|---|---:|---:|
| Combattants originaux | 10 | 0 jouable / 0 PNG |
| Arènes originales | 20 | 0 master / 0 calque |
| Rôles ennemis | 10 | 0 sprite / 0 IA intégrée |
| Rencontres de boss | 10 | 0 combat intégré |
| Tâches d’images statiques | 290 | 0 |
| Commandes audio | 4 | 0 |
| Certification visuelle 1:1 | Critères définis | 0 |

Le backlog JSON donne pour chaque fichier un identifiant, un propriétaire, une destination prévue et `actual_asset_path: null`. Un chemin planifié ne constitue pas un fichier existant. Les quatre premiers composants par boss sont le minimum de préparation ; les pièces détaillées décrites dans chaque rencontre restent à développer en tâches supplémentaires avant sa production complète.

### Ordre de réalisation

1. **Références et bible visuelle.** Captures face/profil/dos des équipements retenus ; palette et asymétries propres à chaque original.
2. **Lot statique prioritaire.** Deux combattants de départ, classes du quai, Dorgann et les quatre premières arènes ; fichiers individuels, transparence contrôlée.
3. **Première tranche jouable.** Missions 1–4, ressources réelles, tags, collisions, sauvegarde et route de boss sans projectile.
4. **Production des actes 2–5.** Rosters, environnements et composants de boss ; mêmes règles de validation et conservation.
5. **Animation, audio et réception.** Clips par kit/gabarit, transitions, sous-titres, manette et navigation ; tests sur appareils et modes définis.

Les anciennes versions et leurs visuels sont conservés. Ce pack ne remplace ni les incarnations canoniques du catalogue ni les 34 dossiers de `expansion_characters.json`. Son import dans une sélection doit garder un filtre « Originaux Halo Combats » et un état de disponibilité réel.

## 11. Vérification du document structuré

Le validateur [original_validate.py](../work/wave13/original_validate.py) contrôle les identifiants, les compteurs, les liens entre personnages/arènes/boss/missions, la progression atteignable, les récompenses, l’absence de faux assets produits et la parité des données hors ligne. Ses **31 contrôles passent** dans le [reçu de conception](../work/wave13/original_design_validation.json). Il ne valide pas les pixels, le lore officiel, l’équilibrage ou la jouabilité.

La [page de consultation](../prototype/halo_originals_v13.html) fonctionne avec les données embarquées, sans requête réseau. Une [simulation du contrat DOM](../work/wave13/original_dom_check.cjs) exécute son véritable code avec les données de l’extension : **16 contrôles passent** pour les filtres, la recherche, les quatre types de fiches, le résultat vide, la fermeture et le retour du focus. Le [reçu](../work/wave13/original_dom_validation.json) conserve les empreintes des fichiers exercés. Le navigateur réel n’étant pas disponible dans cet environnement, la mise en page CSS, les comportements natifs du dialogue et les appareils tactiles restent à réceptionner.

```sh
python3 work/wave13/original_validate.py
node work/wave13/original_dom_check.cjs
```

## 12. Sources et limites de leur usage

- **OR-S01 — [Canon Fodder: In-Zane in the Membrane](https://www.halowaypoint.com/news/canon-fodder-in-zane-in-the-membrane)**, consulté le 14 décembre 2026. Contexte des Créés après octobre 2558 et recrutement paria ouvert à plusieurs espèces. Limite : Kérane-9, ses personnages ou la présence de cette troupe : inventions du projet.
- **OR-S02 — [Halo: Anvil Accord](https://www.halowaypoint.com/news/halo-anvil-accord)**, consulté le 14 décembre 2026. Une coopération humaine et sangheili existe dans le canon ; la lettre de juillet 2553 fournit un précédent. Limite : Aucune affiliation à Anvil ni ordre de Hood ou de l’Arbiter n’est attribué à cette opération originale.
- **OR-S03 — [Canon Fodder: Food For Thought](https://www.halowaypoint.com/news/canon-fodder-food-for-thought)**, consulté le 14 décembre 2026. Programme SPARTAN-IV et armures MJOLNIR GEN2 dans l’après-guerre. Limite : Les carrières, armures personnalisées et capacités de Mara/Elias sont des choix de conception à référencer visuellement.
- **OR-S04 — [Canon Fodder: Encyclopedic Enlightenment](https://www.halowaypoint.com/news/canon-fodder-encyclopedic-enlightenment)**, consulté le 14 décembre 2026. Précédent de bandes de mercenaires sangheili, kig-yar et unggoy après la fragmentation covenante. Limite : La coalition du Dernier Signal n’est ni la lance Shields of Requiem ni un événement décrit par cet article.
- **OR-S05 — [Canon Fodder – Fighting Words](https://www.halowaypoint.com/news/canon-fodder-fighting-words)**, consulté le 14 décembre 2026. Rôles de Rangers sangheili et factions issues de l’ancien Covenant ; différenciation des harnais. Limite : Le kit aérien 2D et les noms de ses techniques ne sont pas attestés.
- **OR-S06 — [Halo Infinite Weapon, Equipment, and Vehicle Inventory](https://support.halowaypoint.com/hc/en-us/articles/6882880281364-Halo-Infinite-Weapon-Equipment-and-Vehicle-Inventory)**, consulté le 14 décembre 2026. Fonctions générales du Ghost, du Wraith, du Banshee, de l’épée, du pistolet plasma et du Needler. Limite : Ne certifie pas les modèles antérieurs, leur géométrie, les dates d’affectation locales ni des valeurs de combat 2D.
- **OR-S07 — [Halo 3 AI Brute Variations](https://learn.microsoft.com/en-us/halo-master-chief-collection/h3/ai/brutevariations)**, consulté le 14 décembre 2026. Comportements d’assaut, d’évitement et de saut propulsé des Brutes dans Halo 3. Limite : Aucune validation des nouveaux chefs ou de leurs phases de boss.
- **OR-S08 — [Anniversary Angle: Epic Vehicles](https://www.halowaypoint.com/news/anniversary-angle-epic-vehicles)**, consulté le 14 décembre 2026. Mantis bipède armé ; références de véhicules à rechercher ensuite dans leur incarnation exacte. Limite : L’illustration communautaire de la page ne sert pas de référence 1:1 pour le Mantis Halo 4.
- **OR-S09 — [Halo Waypoint — Grenade Launcher, texte officiel archivé](https://www.halopedia.org/Archive:Halo_Waypoint/2009_to_2014/Universe/Weapons)**, consulté le 14 décembre 2026. Texte original Waypoint sur le M319 à un coup et sa détonation commandée. Limite : Le réhébergement n’est pas une capture multi-vue ; modèle et animation exacts restent à vérifier dans Halo: Reach.

Les sources visuelles exactes des équipements restent un jalon de production. Les références du corpus déjà présent dans le dépôt peuvent être réutilisées si le jeu et la version correspondent. Une illustration communautaire, une vue cachée ou une déduction anatomique n’obtient pas le statut de contrôle 1:1.
