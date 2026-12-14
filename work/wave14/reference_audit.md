# Références et décisions visuelles — Halo Combats V14

Date de l’inspection : **14 décembre 2026**. Les liens ci-dessous identifient les sources utilisées pour la comparaison et transmises au générateur. Les images téléchargées ne sont pas des assets produits et ne sont pas publiées dans les dossiers `assets/*_wave14`.

Les métadonnées d’acquisition originales sont archivées dans [reference_audits](reference_audits/). Elles conservent les URL, dimensions, chemins de travail et, lorsque mesurées à l’acquisition, les empreintes des fichiers. Les chemins temporaires documentent cette exécution ; ils ne sont pas nécessaires à l’ouverture du catalogue. Les sorties sont identifiées par leur chemin de dépôt et SHA-256 dans le [manifeste](../../data/asset_manifest_v14.json).

## Personnages et costumes produits

| Sujet | Source inspectée | Provenance et limites |
|---|---|---|
| Sarah Palmer — Halo 4 | [H4 Palmer render](https://www.halopedia.org/File:H4_Palmer_render.png) | Rendu entier de 1200 × 2420 px archivé sur Halopedia ; la page ne suffit pas à attribuer un kit presse précis. La planche SDCC 2012 supplémentaire est une préversion, pas un modèle final équivalent. |
| Ava Lang — Fireteam Raven | [Profil Ava](https://www.halopedia.org/File:HFR_AvaLang_Render_Profile.png) | Image de kit de communication archivée, 4096 × 4096 px ; profil gauche casqué, armure violette et MA5B. |
| Ethan Graves — Fireteam Raven | [Rendu Ethan](https://www.halopedia.org/File:HFR_Ethan_Graves_render.png) | Image de kit de communication archivée, 4096 × 4096 px ; armure bleue, visée à droite. |
| Marcus Hudson — Fireteam Raven | [Rendu Hudson](https://www.halopedia.org/File:HFR_Hudson_Render.png) | Image de kit de communication archivée, 2632 × 4096 px ; vue de face supplémentaire. Antenne à droite anatomique, armure cuivre/orange, MA5B. |
| Victor Ramos — Fireteam Raven | [Rendu Ramos](https://www.halopedia.org/File:HFR_Ramos_Render.png) | Image de kit de communication archivée, 2369 × 3880 px ; vue de face supplémentaire. Armure verte/grise, double bande verte du casque, MA5B. |
| Major — Halo 2: Anniversary | [Rendu entier](https://www.halopedia.org/File:H2A_MC_FullBody_Render.png) | Rendu d’artiste, Akin Bilgic, 614 × 1399 px. Modèle des cinématiques Blur ; ne valide pas les modèles de jeu Halo 2 classique ou Anniversary. |
| Arbiter — Halo 2: Anniversary | [Planche de rendu](https://www.halopedia.org/File:H2A-ArbiterThelVadam-Render.jpg) | Planche d’artiste James Ku / Blur, quatre vues sur 1420 × 800 px. Le nombre de vues améliore le contrôle de silhouette, mais les détails fins restent petits. |
| Lasky — officier Halo 4 | [Profil de presse](https://www.halopedia.org/File:H4_profile_-_Lasky.png), [uniforme et galons](https://www.halopedia.org/File:H4_-_Uniform_Rank_Commander_Lasky_full.png) | Rendu entier de presse 440 × 900 px et complément 529 × 997 px. L’insuffisance de résolution empêche de certifier visage, insignes et mécanique du pistolet. |

Les noms de fichiers du kit Raven ne changent pas la nature des personnages : les quatre membres sont traités comme des ODST. Aucun changement de côté par miroir, mélange de casque ou ajout d’arme supposée par le rôle n’est appliqué.

## Stages produits

| Stage et version | Source inspectée | Provenance et décision |
|---|---|---|
| Bibliothèque — Halo CE classique | [Libraryon04](https://www.halopedia.org/File:Libraryon04.jpg) | Capture de contributeur, MCC en graphismes classiques, 1910 × 1080 px. Chambre supérieure de l’Index et faisceau central identifiés. |
| Salle de contrôle — Halo CE classique | [Controlroom](https://www.halopedia.org/File:Controlroom.jpg) | Capture de contributeur, 1920 × 1080 px. Pont rocheux, rampe distincte, pyramide et neige ; caméra de l’adaptation abaissée. |
| Metropolis — Halo 2 classique | [Pont de Mombasa](https://www.halopedia.org/File:H2_MombasaBridge.jpg) | Capture de contributeur, 1600 × 1200 px. Pont 105 East, arches, câbles, ville, ascenseur et croiseur ; élargissement de la route pour le master. |
| Station Le Caire — Halo 2 classique | [Cairo Habitat](https://www.halopedia.org/File:HTMCC-H2_Cairo_Habitat.jpg) | Capture du kit de presse MCC, 1920 × 1080 px. Zone Commons R-01 plantée ; ce dossier ne décrit pas le hangar. |

Les quatre sorties font 1672 × 941 px. Elles sont des images aplaties avec une perspective adaptée au master visuel. Elles ne valident pas encore la géométrie d’une arène latérale, les collisions ou les calques de parallaxe.

## Références inspectées sans sortie attribuée

Les essais d’Esparza, de Jul ’Mdama, du Major CE, du Major Halo 3 et du Major Halo 5 ont reçu un refus du service. Le [journal des appels](generation_results.json) conserve le résultat réel et ne leur attribue aucun chemin d’asset. Ces fiches restent sans visuel nouveau.

Yoroi/Tenrai, Eaglestrike et Cutter Halo Wars 2 ont été étudiés comme alternatives. Les références trouvées coupaient les jambes ou ne verrouillaient pas la configuration de base. Aucun appel de génération n’a été effectué pour ces trois dossiers. Les membres cachés ne sont pas complétés au hasard.

## Revue après génération

Les fichiers et notes d’intégration sont dans [asset_records.json](asset_records.json). Les quatre rapports indépendants sont liés depuis la [bible active](../../docs/HALO_COMBATS_BIBLE_V14.md). Ils distinguent ce qui correspond à la référence et ce qui reste reconstruit.

Ethan V01 possède un triangle de fond semi-transparent entre le fusil et le bras de soutien. La retouche V02 a été faite avec le générateur, puis les points et voisinages concernés ont été contrôlés à alpha nul. V01 est conservée avec `needs_correction`.

L’Arbiter V01 possède déjà une transparence réelle ; du RGB gris sous alpha zéro pouvait tromper une prévisualisation brute. V02 améliore les faibles alpha périphériques. La documentation ne transforme pas ce diagnostic en affirmation de fond opaque initial.

La couverture est celle des vues fournies. Aucune fiche n’obtient de certification 1:1 globale, de vue de dos validée ou d’animation complète du seul fait de ces comparaisons.
