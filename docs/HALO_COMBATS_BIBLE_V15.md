# Halo Combats — Bible active V15

État du **14 décembre 2026**. Cette révision prolonge la [V14](HALO_COMBATS_BIBLE_V14.md) et les [trois guides de conception](HALO_COMBATS_GUIDE_INTEGRATION_V10.md). Elle documente dix PNG, leur raccord au catalogue et les manquants qui restent ouverts.

## 1. Résultat et base de reprise

La V15 part du commit V14 **2fd697462ce5f8719c3e54e98dbf32e28b1276a2**, sur la branche `content/halo-v13-reprise-assets-gameplay` de la [PR nº 9](https://github.com/darknigthmare/halo-combats-/pull/9). Ses **137 PNG**, leurs empreintes SHA-256 et leurs métadonnées historiques sont conservés. Le [README V14](../README_V14.md) reste disponible.

Le nouveau lot contient **10 PNG pour 9 fiches nouvellement illustrées** : trois personnages, deux costumes, trois stages et un vaisseau classé parmi les événements/boss. Le fichier supplémentaire est la première version de Romeo, conservée avec son cadrage insuffisant ; sa V02 est préférée.

| Mesure | V14 | V15 |
|---|---:|---:|
| Fiches du catalogue | 256 | 256 |
| PNG distincts | 137 | 147 |
| Fiches possédant au moins un visuel | 105 | 114 |
| Fiches sans visuel | 151 | 142 |
| Nouveaux clips animés | — | 0 |
| Nouveaux calques de parallaxe indépendants | — | 0 |
| Nouveaux fichiers certifiés 1:1 | — | 0 |

Les dix nouveaux PNG représentent **17 264 891 octets**. La PR complète, comparée à sa base V10, ajoute désormais **36 PNG et 30 fiches nouvellement illustrées**. Une fiche illustrée mesure la présence d'une image ; elle ne signifie pas un personnage animé ou une arène jouable terminée.

## 2. Personnages et costumes

| Fiche | Incarnation verrouillée | Fichiers V15 | Décision et réserves |
|---|---|---:|---|
| Kelly-087 | Halo 5, HERMES GEN2 et shotgun du render promotionnel | 1 | Candidate ; silhouette et arme entières. Marges de 12 à 17 px, à élargir avant animation ; microdétails de la référence 540 × 1020 reconstruits. |
| Kojo « Romeo » Agu | Halo 3: ODST, casque à capteurs et SRS99D-S2 AM | 2 | V02 préférée : casque, coudes, bottes, bipied et bouche du canon entiers. V01 reste « À corriger » parce que le sommet touche le bord. |
| Gretchen Ketola | Illustration officielle Encyclopedia, Spartan-IV | 1 | Candidate ; prothèse de jambe gauche anatomique et épaules asymétriques conservées. Petits marquages et articulations reconstruits. |
| Avery Johnson — CE classique | Graphismes CE classiques, casquette souple, treillis et MA5B | 1 | Costume de l'identité Johnson existante. Le verrou hérité « casque » est corrigé en « casquette ». Références de contributeurs, avec plein pied de 272 × 608 et gros plan MCC classique. |
| CHIMERA — Executor FIREWALL | Configuration du mannequin central de l'Armor Hall dans les notes officielles Saison 3 | 1 | Costume précis, mains vides ; plaques claires, visière jaune/orange et câbles magenta. La fiche conserve la distinction entre cadre canonique et événements simulés ; cette capture ne documente pas toutes les permutations CHIMERA. |

Les cinq fiches reçoivent six PNG indépendants à transparence native. Le lot complet comprend **9 fichiers candidats et 1 version à corriger** ; les neuf versions préférées sont candidates. Aucun miroir automatique, détourage, recoloration ou redimensionnement par script n'a été appliqué aux fichiers livrés. Les retouches de cadrage de Romeo ont été réalisées par le générateur d'images.

Les marges de Romeo V02 sont de **69 / 93 / 61 / 74 px** à gauche, en haut, à droite et en bas au seuil alpha > 16. Sa V01 avait **7 / 0 / 5 / 1 px**. Les deux variantes restent sélectionnables et affichent leur propre statut.

Le halo gris visible dans certains aperçus du fichier CHIMERA correspond à du RGB sous alpha zéro aux points de contrôle inspectés. Les quatre coins sont transparents. Gretchen et Karve possèdent quelques résidus de très faible alpha loin du contour principal ; leurs silhouettes ont des marges aux seuils alpha > 16 et > 128. Ces mesures n'autorisent pas une affirmation de contour parfait à toute opacité.

## 3. Stages

Les trois fichiers sont des **masters RGB aplatis de 1672 × 941 px**. Ils conservent une perspective de scène comparable aux références. Ce ne sont pas encore des arènes latérales orthographiques : les calques, accessoires indépendants, collisions et zones de déplacement restent à produire.

| Stage | Lieu précis | Éléments contrôlés et adaptations |
|---|---|---|
| Genesis | Gateway, mission **The Breaking** de Halo 5 | Passerelle axiale, plateformes symétriques, arcs cyan et double flèche conservés. Lumière et contraste rehaussés ; textures et nuages réinterprétés. Ce n'est pas le sentier de Reunion. |
| Sunaion | Passerelles et générateurs extérieurs de **Battle of Sunaion** | Plateformes circulaires au-dessus de la mer, ponts obliques, cylindres et arcs cyan. Petits ennemis de la capture omis ; ornements et lumière réinterprétés. La ville est dans l'état intact de la scène retenue. |
| Boneyard | Vue **Junkyard**, Reach dans MCC | Frégate démontée, deux grues jaunes, chantier sableux et conduite du premier plan conservés. Petit Scorpion retiré ; lisibilité et jaunes renforcés. La source est une capture du jeu par JackVibe, pas un kit presse. |

L'eau, les arcs électriques et les grues sont encore peints dans les masters. Leur présence n'ajoute aucun effet animé, objet détaché ou calque au compteur.

## 4. Karve paria

Le PNG utilise exclusivement le profil supérieur gauche de la planche officielle de Martin Deschambault, publiée par Halo Waypoint pour l'Encyclopedia. La proue reste à gauche, avec les deux grandes sections avant, les canons, les antennes et les blocs arrière.

Le fichier est **RGBA de 1920 × 819 px**, entier et isolé. La patine, les petits panneaux et certaines mécaniques sont réinterprétés ; des franges rouges fines restent signalées près des canons. La fiche `event_karve` appartient à la catégorie historique boss/événement du catalogue. Ce visuel ne constitue ni une bataille spatiale implémentée, ni une nouvelle rencontre canonique.

## 5. Raccord au catalogue

L'[accueil](../index.html) ouvre le [catalogue V15](../prototype/halo_universe_v15.html). Le lien [nouveautés](../prototype/halo_universe_v15.html#nouveautes) filtre les neuf fiches contenant une image `generation_wave = 15`. Les compteurs et les tâches visuelles sont reconstruits depuis les données et le manifeste.

Le détail conserve l'image entière, le sélecteur de variantes, les sources et les réserves. Sa légende affiche maintenant **l'incarnation du visuel sélectionné** (`asset.source_version`), ce qui évite de confondre l'œuvre de première apparition avec la référence graphique utilisée. Le statut suit lui aussi l'image choisie ; les fiches historiques ne sont pas mutées par cette sélection.

Les données sont embarquées pour une ouverture locale sans serveur. Le stand de tir V13 et Dernier Signal possèdent un retour vers V15. Les pages et données V14 restent présentes.

Cette livraison ne modifie pas les règles du moteur de combat. Le [stand de tir](../prototype/halo_projectiles_v13.html), le [duel V8](../prototype/halo_combats_lab_v8.html), les [équipes V10](../prototype/halo_extensions_v10.html) et l'[extension originale Dernier Signal](HALO_COMBATS_ORIGINAL_EXPANSION_V13.md) restent à leur état fonctionnel documenté. Les 290 PNG et quatre fichiers audio planifiés pour Dernier Signal ne deviennent pas produits à travers ce lot canonique.

## 6. Références, revues et refus

Les prompts complets utilisent le générateur d'images intégré, une requête par sujet ou variante. Ils sont conservés dans `work/wave15/root_prompts.json`, `character_prompts.json` et `additional_costume_prompts.json`. Les fichiers officiels et captures de référence restent hors des assets produits ; leurs URL et attributions sont documentées.

- [Audit principal](../work/wave15/reference_audit.md) : Gretchen, Karve, les deux essais H4 et les trois décors.
- [Références des personnages](../work/wave15/character_reference_audit.json) : Kelly, Romeo et Didact.
- [Références des costumes](../work/wave15/additional_costume_reference_audit.json) : Johnson et CHIMERA.
- [Revue indépendante de cinq visuels](../work/wave15/independent_initial_review.json) et [revue indépendante des costumes](../work/wave15/independent_costumes_review.json).

Le [journal consolidé](../work/wave15/generation_results.json) contient **13 appels : 10 sorties et 3 refus**. Il est regroupé par travail parallèle ; les indices de chaque sous-journal restent locaux, ils ne prétendent pas établir un ordre temporel global.

| Tentative sans PNG | Réponse du service | État conservé |
|---|---|---|
| Didact Halo 4 | Contrôle de sortie `moderation_blocked`, catégorie `other` | Fiche manquante |
| Major Halo 4 | Contrôle de sortie `moderation_blocked`, catégorie `other` | Costume manquant |
| Cortana Halo 4 | Contrôle de sortie `moderation_blocked`, catégorie `sexual` | Costume manquant |

Les réponses et identifiants de requête sont consignés. Ces refus du service ne sont pas des décisions artistiques ou des preuves que les références sont incorrectes. Aucun PNG n'est attribué à ces trois tentatives.

Les références tronquées de Kurt, Glory, Abaddon et Helioskrill restent insuffisantes pour une silhouette entière. La capture repérée de Pinnacle Station ne remplit pas automatiquement la fiche de la station coloniale de Meridian, car il s'agit d'un autre lieu.

## 7. Manquants actuels

| Catégorie | Fiches | Illustrées | Sans visuel |
|---|---:|---:|---:|
| Personnages | 128 | 63 | 65 |
| Costumes | 24 | 7 | 17 |
| Stages | 46 | 15 | 31 |
| Boss et événements | 34 | 23 | 11 |
| Projectiles | 19 | 6 | 13 |
| VFX | 5 | 0 | 5 |
| **Total** | **256** | **114** | **142** |

Le registre bibliographique conserve **112 œuvres ou composants**, dont **50 ont des fiches détaillées**. Les 142 fiches sans visuel décrivent le catalogue courant ; elles ne forment pas un inventaire exhaustif de toutes les apparitions de Halo. Les statuts de publication hérités ne constituent pas une nouvelle vérification bibliographique V15.

La suite artistique comprend les silhouettes encore sans image, les variantes strictement documentées, les profils adaptés au duel, les vues opposées redessinées lorsque les asymétries l'exigent et les éléments indépendants des décors. Les candidats et corrections historiques restent visibles dans les filtres.

## 8. Réception reproductible

Le [constructeur V15](../scripts/build_wave15.py) lit les records, mesure les PNG, vérifie les identifiants et chemins historiques, refuse les fichiers V15 non enregistrés et reconstruit catalogue, manifeste, tâches et données embarquées. Il ne modifie aucun pixel.

```sh
python3 scripts/build_wave15.py
node --test prototype/qa_v15/catalog.test.cjs
node prototype/qa_v15/catalog.dom.cjs
node prototype/qa_v15/catalog.browser.cjs
```

Le constructeur utilise Python 3 avec Pillow. Les contrôles Node et DOM emploient les modules standards de Node.js ; la réception navigateur utilise Playwright et Chromium. `HALO_CHROMIUM_PATH` permet de choisir le binaire et `HALO_V15_QA_OUTPUT` le dossier des rapports/captures.

Les résultats de cette exécution sont consignés dans la [synthèse de réception](../work/wave15/qa_summary.json).

| Réception V15 | Résultat |
|---|---:|
| Tests Node | 7 / 7 |
| Contrôles DOM simulé | 11 / 11 |
| Chromium HTTP, bureau 1440 × 1000 | 36 / 36 |
| Chromium mobile simulé 390 × 844 | 11 / 11 |
| Chromium hors ligne, réseau désactivé | 26 / 26 |
| Chromium variantes historiques, HTTP et hors ligne | 9 / 9 |

Les quatre processus Chromium séparés produisent **82 résultats d’exécution, soit 79 contrôles distincts** après retrait des trois répétitions du contrôle initial du lot. Les fichiers produit ont les mêmes empreintes dans les quatre segments ; aucune erreur JavaScript, requête échouée, erreur HTTP ou nouveau plantage n’y est enregistré. Les dix PNG sont contrôlés en HTTP et en `file://` hors ligne.

Le parcours ciblé couvre l'accueil, les nouveautés, tous les PNG V15, les statuts, incarnations, variantes, filtres, retours de navigation et la largeur mobile simulée. Il comprend la conservation du parcours historique Ethan V02 → V01 → V02. La capture mobile finale attend le décodage et la peinture de l’image ; sa revue visuelle confirme que Genesis apparaît en entier.

**Limite de stabilité :** deux premières tentatives en session continue ont subi un plantage du moteur de rendu, après 7 puis 33 contrôles. Leur cause reste indéterminée ; aucune cause mémoire n’est établie. Les rapports `report_attempt1.json` et `report_attempt2.json` ainsi que le script utilisé sont conservés dans le [dossier navigateur](../work/wave15/browser/). Ces passages ne sont pas ajoutés aux 79 contrôles. Les segments réussis ne constituent pas une validation d’une longue session continue, un nouveau test exhaustif du moteur de combat ou un contrôle sur appareil mobile physique.

Les [données V15](../data/universe_catalog_v15.json), le [manifeste](../data/asset_manifest_v15.json), les [tâches](../data/production_tasks_v15.json), les [records](../work/wave15/asset_records.json) et la [réconciliation](../work/wave15/reconciliation.json) constituent l'état courant. Les reçus V13/V14 restent des résultats historiques distincts.

Projet de fan non officiel. La fidélité 1:1 demeure l'objectif de production, évalué sur les références identifiées ; les dix fichiers de ce lot sont des candidats statiques ou une version historique à corriger.
