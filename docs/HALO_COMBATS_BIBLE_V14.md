# Halo Combats — Bible active V14

État du **14 décembre 2026**. Cette révision prolonge la [bible V13](HALO_COMBATS_BIBLE_V13.md), la [bible V10](HALO_COMBATS_BIBLE_V10.md) et les [trois guides complets](HALO_COMBATS_GUIDE_INTEGRATION_V10.md). Elle documente le lot de personnages, costumes et décors V14, son raccord au catalogue et les limites encore ouvertes.

## 1. Point de reprise et résultat

La base de travail vérifiée est le commit V13 **288024afeb509be39692d033d6ec0df62c296f0f**, sur la branche `content/halo-v13-reprise-assets-gameplay` de la [PR nº 9](https://github.com/darknigthmare/halo-combats-/pull/9). Ses **123 PNG** et leurs métadonnées historiques sont conservés. Le contrôle utilise leurs empreintes SHA-256, pas seulement leurs noms.

Le lot ajoute **14 fichiers PNG pour 12 fiches auparavant sans illustration** : cinq personnages, trois costumes et quatre stages. Ethan et l’Arbiter possèdent chacun deux versions ; leurs versions V02 sont préférées dans le catalogue. Le journal conserve **19 appels de génération : 14 sorties et 5 refus du service**.

| Mesure | V13 | V14 |
|---|---:|---:|
| Fiches du catalogue | 256 | 256 |
| PNG distincts | 123 | 137 |
| Fiches possédant au moins une image | 93 | 105 |
| Fiches sans image | 163 | 151 |
| Nouveaux clips animés du lot | — | 0 |
| Nouveaux calques de parallaxe indépendants | — | 0 |
| Nouveaux fichiers certifiés 1:1 | — | 0 |

Une fiche illustrée peut contenir un candidat à corriger. Ce compteur mesure la présence d’un visuel, pas l’achèvement d’un combattant ou d’une arène. L’ensemble de la PR, comparé à sa base V10, ajoute désormais **26 PNG et 21 fiches nouvellement illustrées** ; les 111 PNG V10 restent conservés.

## 2. Contrat de fidélité et de production

Chaque fichier reste rattaché à une incarnation précise : œuvre, époque, modèle, équipement, palette et latéralité. Les modèles des cinématiques Blur de Halo 2: Anniversary sont explicitement distingués des modèles de Halo 2 classique et des modèles en temps réel. Les membres de Fireteam Raven restent des ODST avec leur équipement propre ; leur couleur ne suffit pas à définir leur apparence.

Les références ont été inspectées avant génération. Le [dossier de références](../work/wave14/reference_audit.md) distingue les kits de presse, les rendus d’artiste, les captures de contributeurs et les images de provenance moins détaillée. Les fichiers sources téléchargés servent à la comparaison ; ils ne sont pas ajoutés aux assets produits.

Les personnages et costumes sont des PNG indépendants avec transparence native. Les sorties ont été copiées sans découpe, recoloration, miroir ou redimensionnement par script. Les deux retouches de transparence ont été réalisées par le générateur d’images puis contrôlées. Les mesures d’alpha, dimensions, marges et empreintes figurent dans le [manifeste](../data/asset_manifest_v14.json).

La revue porte sur la silhouette, les pièces d’armure, l’arme, la pose, le cadrage et les côtés anatomiques visibles. Les détails fins reconstruits, les parties masquées et les vues non documentées restent des réserves. Les nouveaux fichiers sont **13 candidats et 1 version historique à corriger** ; leurs douze versions préférées sont candidates. Aucun n’est déclaré fidèle pixel pour pixel.

## 3. Personnages et costumes livrés

| Fiche | Incarnation et éléments contrôlés | Fichiers V14 | Réserve principale |
|---|---|---:|---|
| Sarah Palmer | Halo 4 ; Scout grise, tête découverte, M6H levé dans la main gauche anatomique | 1 | Visage, emblèmes et microdétails reconstruits ; marges verticales courtes. |
| Ava Lang | Fireteam Raven, DEMO ; ODST violet/gris, casquée, MA5B abaissé, profil vers la gauche | 1 | Grandes marges latérales ; autres faces non documentées. |
| Ethan Graves | Fireteam Raven, TAC ; ODST bleu, MA5B en visée vers la droite | 2 | V01 conserve un triangle de fond semi-transparent ; V02 corrige cette zone. |
| Marcus Hudson | Fireteam Raven, COMM ; ODST cuivre/orange, antenne à droite anatomique, MA5B | 1 | Corps entier mais marges haut/bas très serrées : 4 et 8 px au seuil alpha > 16. |
| Victor Ramos | Fireteam Raven, HVY ; ODST vert/gris, double bande verte du casque, MA5B du rendu source | 1 | Microdétails et faces masquées à compléter ; aucune arme lourde inventée à partir du rôle HVY. |
| Major — Halo 2: Anniversary | Costume Mark VI, modèle des cinématiques Blur, olive, BR55 porté en travers du corps | 1 | Marges latérales de 6 et 4 px ; ne constitue pas un modèle Halo 2 classique. |
| Arbiter — Halo 2: Anniversary | Costume des cinématiques Blur, armure argentée gravée, mains vides et pieds digitigrades | 2 | Gravures fines reconstruites ; V02 réduit les faibles alpha périphériques. |
| Thomas Lasky — officier | Costume Halo 4 adulte, uniforme gris/noir, galons dorés, M6H abaissé dans la main droite anatomique | 1 | Source principale de 440 × 900 px : visage, insignes et arme ne sont pas certifiés dans leurs détails fins. |

La fiche Lasky demeure un costume de son identité existante ; elle n’ajoute pas un nouveau personnage au compteur. Les huit fiches ci-dessus reçoivent **10 PNG**. Les corps, armes et pieds sont visibles dans les versions retenues, sans miroir automatique pour imposer un sens de combat.

### Corrections de transparence

Pour Ethan, les points de contrôle `(800, 315)` et `(830, 340)` situés dans le triangle sous l’arme contenaient un alpha de 25 et 30 dans V01. Ces points et leurs voisinages de 9 × 9 pixels ont un alpha nul dans V02. L’ancienne image reste accessible avec le statut **À corriger**.

Pour l’Arbiter, la zone grisâtre visible dans certains outils de prévisualisation contient déjà du RGB sous alpha zéro. Elle ne constitue pas un fond opaque. V02 est retenue pour son contour transparent plus propre ; la conservation de la silhouette a été vérifiée. Le choix de V01 ou V02 reste possible.

Les marges de Hudson et du Major devront être élargies avant un travail d’animation. Un cadrage entier suffit pour cette consultation statique, mais ne réserve pas encore le débattement des membres ou de l’arme.

## 4. Stages livrés

Les quatre fichiers sont des **masters RGB aplatis de 1672 × 941 px**, au format proche du 16:9. Ils sont visibles dans le catalogue. Leur profondeur et leur composition proviennent des références ; ils n’offrent pas encore une caméra latérale orthographique, des collisions, des plans de parallaxe séparés ou une arène jouable.

| Stage | Référence verrouillée | Composition retenue et adaptation |
|---|---|---|
| La Bibliothèque | Halo CE classique, chambre supérieure de l’Index | Faisceau cyan, structure polygonale et disque central ; premier plan rendu plus lisible. |
| Salle de contrôle | Halo CE classique, extérieur enneigé | Pyramide métallique, pont rocheux, rampe centrale distincte et pilier cyan ; caméra abaissée, arbres redistribués et ouverture du ravin simplifiée. |
| Metropolis | Halo 2 classique, pont de New Mombasa | Arches, câbles, ville, ascenseur orbital et croiseur conservés ; route élargie et dégagée dans une perspective frontale. |
| Station Le Caire | Halo 2 classique, zone plantée Commons R-01 | Panneaux bruns, bacs plantés, passerelle vitrée à croisillons et plafond donnant sur les étoiles ; bande du premier plan dégagée. |

La référence du Caire est un habitat intérieur, pas le hangar. Les accessoires restant incorporés aux masters ne sont pas comptés comme objets indépendants. Une future passe devra produire les calques, zones de déplacement et composants propres au jeu de combat.

## 5. Catalogue et accès

L’[accueil](../index.html) ouvre désormais le [catalogue V14](../prototype/halo_universe_v14.html). L’ancre [nouveautés](../prototype/halo_universe_v14.html#nouveautes) sélectionne les douze fiches de ce lot. Les compteurs, filtres, recherches et tâches visuelles sont reconstruits depuis les données et le manifeste V14.

Le détail affiche l’image entière, ses dimensions, ses références, ses réserves et ses variantes. Le badge suit le statut **de l’image sélectionnée** : Ethan V02 est « Candidat », V01 « À corriger », puis V02 redevient « Candidat ». Le filtre général suit le statut de la version préférée de la fiche. Les données ne sont pas mutées par ce changement d’affichage.

Les données sont embarquées pour une ouverture locale sans serveur. Le stand de tir et le dossier original possèdent un retour vers le catalogue actif. Les anciennes pages restent consultables.

| Module | Référence conservée |
|---|---|
| Arsenal à cinq équipements | [Stand V13](../prototype/halo_projectiles_v13.html) et [guide de fonctionnement](../prototype/projectiles_v13/README.md) |
| Extension originale Dernier Signal | [Page de consultation](../prototype/halo_originals_v13.html) et [bible de conception](HALO_COMBATS_ORIGINAL_EXPANSION_V13.md) |
| Duel et équipes historiques | [Laboratoire V8](../prototype/halo_combats_lab_v8.html), [équipes V10](../prototype/halo_extensions_v10.html) |
| Exigences de conception | [Trois guides, 68 sections et 311 exigences](HALO_COMBATS_GUIDE_INTEGRATION_V10.md) |

La V14 ne déclare pas de nouveaux movesets, animations, sons ou personnages jouables. Le dossier Dernier Signal conserve son état de conception V13 : ses tâches de production ne deviennent pas terminées du fait de ces nouvelles illustrations canoniques.

## 6. Manquants et limites de l’inventaire

| Catégorie | Fiches | Illustrées | Sans visuel |
|---|---:|---:|---:|
| Personnages | 128 | 60 | 68 |
| Costumes | 24 | 5 | 19 |
| Stages | 46 | 12 | 34 |
| Boss | 34 | 22 | 12 |
| Projectiles | 19 | 6 | 13 |
| VFX | 5 | 0 | 5 |
| **Total** | **256** | **105** | **151** |

Le registre bibliographique conserve **112 œuvres ou composants**, dont **50 ont des fiches détaillées**. Les 151 fiches sans visuel sont les manquants de ce catalogue actuel, pas un inventaire exhaustif de toutes les apparitions de Halo. Les statuts de publication hérités ne constituent pas une nouvelle vérification bibliographique V14.

Les essais V14 d’Esparza, Jul ’Mdama, du Major CE, du Major Halo 3 et du Major Halo 5 ont été refusés par le service de génération. Leurs erreurs sont consignées dans le [journal](../work/wave14/generation_results.json). Aucun fichier ne leur est attribué et leurs fiches restent manquantes.

Les références examinées pour Yoroi/Tenrai, Eaglestrike et Cutter Halo Wars 2 étaient tronquées ou ne verrouillaient pas suffisamment la configuration de base. Aucune génération n’est comptée pour ces dossiers. La suite exige des références entières et compatibles avec l’incarnation avant de compléter les zones cachées.

Les priorités artistiques restantes comprennent aussi les corrections historiques, les silhouettes de profil adaptées au duel, les vues opposées réellement redessinées lorsque les asymétries l’exigent, les objets indépendants des décors et leurs calques de parallaxe. Chaque fiche conserve ses réserves avant passage à l’animation.

## 7. Réception reproductible

Le constructeur [build_wave14.py](../scripts/build_wave14.py) mesure les PNG, contrôle les identifiants et chemins historiques, refuse les PNG V14 non enregistrés et reconstruit catalogue, manifeste, tâches et données embarquées. Il ne modifie aucun pixel.

```sh
python3 scripts/build_wave14.py
node --test prototype/qa_v14/catalog.test.cjs
node prototype/qa_v14/catalog.dom.cjs
```

Le constructeur nécessite Python 3 avec Pillow. Les deux contrôles du catalogue utilisent Node.js et ses modules standards. La [synthèse de réception](../work/wave14/qa_summary.json) consolide les résultats suivants :

| Réception V14 | Résultat |
|---|---:|
| Tests Node ciblés | 7 / 7 |
| Contrôles DOM simulé | 11 / 11 |
| Chromium réel, accès HTTP | 59 / 59 |
| Chromium réel, ouverture `file://` avec réseau désactivé | 20 / 20 |
| Préparation et contrôle des captures finales | 4 / 4 |
| PNG historiques vérifiés par SHA-256 | 123 / 123 |

Les **79 contrôles navigateur** couvrent les quatorze images, les douze fiches récentes, les variantes, les filtres, la recherche, les compteurs et les retours des modules V13 vers V14. Chromium 158.0.8127.0 a été exécuté avec des fenêtres de **1440 × 1000** et **390 × 844**. Aucun débordement horizontal du document ou de la modale mobile, erreur JavaScript ou requête échouée n’a été relevé sur les parcours testés.

Les [rapports et quatorze captures](../work/wave14/browser/) sont archivés avec les scripts exacts de réception. Les captures globales ont été prises après défilement et décodage des vignettes chargées à la demande. L’ouverture hors ligne et le texte de Lasky ont été contrôlés après le dernier rebuild ; les empreintes des fichiers finaux sont enregistrées.

Cette réception utilise un navigateur réel sans interface graphique, avec une taille mobile simulée, pas un appareil physique. Elle vérifie l’affichage et la navigation, sans certifier la fidélité artistique ou le gameplay. Les reçus V13 restent historiques ; ils ne sont pas comptés comme une nouvelle exécution V14.

## 8. Sources, fichiers et preuves

- [Manifeste V14](../data/asset_manifest_v14.json), [catalogue V14](../data/universe_catalog_v14.json), [tâches V14](../data/production_tasks_v14.json).
- [Métadonnées des quatorze sorties](../work/wave14/asset_records.json), [journal des dix-neuf appels](../work/wave14/generation_results.json), prompts complets dans `work/wave14/generation_prompts_batch1.json` à `batch6.json`.
- [Dossier de références](../work/wave14/reference_audit.md) et métadonnées d’acquisition dans `work/wave14/reference_audits/`.
- Revues indépendantes : [personnages](../work/wave14/independent_characters_review.json), [corrections et Raven](../work/wave14/independent_followup_review.json), [Lasky](../work/wave14/independent_lasky_review.json), [stages](../work/wave14/independent_stages_review.json).
- [Réconciliation des fichiers et empreintes](../work/wave14/reconciliation.json), [contrôles V14](../prototype/qa_v14/).

Projet de fan non officiel. La fidélité 1:1 reste le but de production, évalué sujet par sujet sur des références identifiées.
