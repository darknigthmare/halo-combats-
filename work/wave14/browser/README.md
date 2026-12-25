# Réception navigateur V14

Réception du 14 décembre 2026 avec **Chromium 158.0.8127.0**, piloté par Playwright, sans interface graphique. Fenêtres bureau 1440 × 1000 et mobile simulée 390 × 844.

| Rapport | Résultat |
|---|---:|
| [Synthèse](summary.json) | Réception réussie, empreintes et limites |
| [HTTP](report.json) | 59 / 59 contrôles |
| [Ouverture locale hors ligne](offline_report.json) | 20 / 20 contrôles |
| [Captures finales](capture_report.json) | 4 / 4 contrôles de préparation |

Les 14 captures PNG de ce dossier sont des preuves d’affichage, distinctes des 14 nouveaux assets de jeu. Le [catalogue complet du lot](catalog-latest-desktop.png), le [détail mobile du Caire](detail-cairo-mobile.png) et [Ethan V01 hors ligne](file-offline-ethan-v01.png) montrent les nouvelles fiches et le changement de statut par variante.

Les scripts `review.cjs`, `offline.cjs` et `capture.cjs` sont les copies exactes des scripts exécutés. Ils conservent les chemins de l’environnement de réception : dépôt `/tmp/halo-combats-1827faf`, sortie `/tmp/halo-v14-browser-qa`, binaire Chromium `/tmp/chromium`. Les rapports conservent aussi ces chemins comme traces d’exécution. Pour reproduire dans un autre environnement, adapter ces constantes dans une copie des scripts, fournir Playwright via `CODEX_PRIMARY_RUNTIME_NODE_MODULES` et choisir un dossier de sortie distinct des preuves archivées.

Ordre d’exécution dans l’environnement d’origine :

```sh
"$CODEX_PRIMARY_RUNTIME_NODE" /tmp/halo-v14-browser-qa/review.cjs
"$CODEX_PRIMARY_RUNTIME_NODE" /tmp/halo-v14-browser-qa/offline.cjs
"$CODEX_PRIMARY_RUNTIME_NODE" /tmp/halo-v14-browser-qa/capture.cjs
```

Les scripts HTTP démarrent un serveur local éphémère. Le contrôle hors ligne utilise `file://` avec le réseau du contexte navigateur désactivé. La dernière passe défile dans les cartes et attend le décodage des images chargées à la demande avant les captures longues. Aucun téléchargement de navigateur n’a été nécessaire.

Les scripts et images sont archivés sans modification. Les empreintes des fichiers applicatifs au dernier contrôle figurent dans [summary.json](summary.json) et ont été comparées à nouveau lors de l’archivage. Aucun contrôle sur téléphone physique, certification 1:1 ou nouveau comportement de combat n’est déduit de cette réception.
