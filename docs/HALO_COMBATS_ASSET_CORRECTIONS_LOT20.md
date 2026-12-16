# Lot 20 — Plan de correction graphique par fichier

Déduplication par chemin, sans suppression. Les marges sont des alertes, pas des défauts certifiés. Les PNG hors catalogue dans le diff peuvent être des références, des aperçus ou des assets non indexés.

| Chemin | Sujet | Alertes |
|---|---|---|
| assets/bosses_wave9/mammoth_h4_profile_left_v01.png | M510 Mammoth — Halo 4 | declared_correction, margin_review |
| assets/characters_wave9/linda_h5_initial_right_v01.png | Linda-058 | margin_review |
| assets/characters_wave9/ntho_h3_initial_right_v01.png | N’tho ’Sraom | margin_review |
| assets/characters_wave9/dare_odst_initial_right_v01.png | Veronica Dare | margin_review |
| assets/costumes_wave9/arbiter_h5_kaidon_initial_right_v01.png | Thel ’Vadam — Halo 5 | margin_review |
| assets/characters_wave14/ethan_graves_raven_static_v01.png | Ethan Graves | declared_correction |
| assets/characters_wave14/marcus_hudson_raven_static_v01.png | Marcus Hudson | margin_review |
| assets/costumes_wave14/chief_h2a_blur_static_v01.png | John-117 — Halo 2 Anniversary | margin_review |
| assets/stages_wave15/genesis_gateway_master_v01.png | Genesis — plateforme forerunner | margin_review |
| assets/stages_wave14/library_ce_master_v01.png | La Bibliothèque — CE classique | margin_review |
| assets/stages_wave16/meridian_station_h5_reference_v01.png | Meridian — station coloniale | margin_review |
| assets/stages_wave16/silent_auditorium_intact_reference_v01.png | Silent Auditorium | margin_review |
| assets/stages_wave13/truth_hangar_ce_master_v01.png | Truth and Reconciliation — hangar | margin_review |
| assets/bosses_wave5/boss_locust_hw_profile_v01.png | Locust | declared_correction |
| assets/bosses_wave5/boss_warden_h5_profile_v01.png | Warden Eternal, Warden Eternal | shared_path |
| assets/characters_wave4/carter_reach_neutral_right_v01.png | Carter A259 | declared_correction |
| assets/characters_wave13/knight_h4_static_v01.png | Chevalier prométhéen — standard | declared_correction |
| assets/characters_wave13/knight_h4_corrected_v02.png | Chevalier prométhéen — standard | declared_correction |
| assets/characters_wave13/agryna_infinite_static_v01.png | Commandante Laurette Agryna | margin_review |
| assets/characters_wave4/escharum_infinite_neutral_right_v01.png | Escharum | declared_correction |
| assets/characters_wave6/flood_human_h3_initial_right_v01.png | Flood — forme de combat humaine | declared_correction |
| assets/characters_wave6/dinh_infinite_initial_right_v01.png | Hieu Dinh | declared_correction |
| assets/characters_wave4/kat_reach_neutral_right_v01.png | Kat B320 | declared_correction |
| assets/characters_wave15/kelly_h5_reference_v01.png | Kelly-087 | margin_review |
| assets/characters_wave15/romeo_odst_reference_v01.png | Kojo « Romeo » Agu | declared_correction, margin_review |
| assets/stages_wave15/boneyard_junkyard_master_v01.png | Boneyard | margin_review |
| assets/stages_wave16/citadel_h3_rings_reference_v01.png | Citadelle de l’Alliance | declared_correction, margin_review |
| assets/stages_wave16/citadel_h3_rings_reference_v02.png | Citadelle de l’Alliance | margin_review |
| assets/stages_wave13/guardian_h3_master_v01.png | Guardian la forêt | margin_review |
| assets/stages_wave15/sunaion_powerwalkways_master_v01.png | Passerelle de Sunaion | margin_review |
| assets/stages_wave10/silent_cartographer_ce_master_v01.png | Plage du Cartographe silencieux | declared_correction |
| assets/stages_wave14/metropolis_h2_master_v01.png | Pont de New Mombasa | margin_review |
| assets/stages_wave14/cairo_h2_commons_master_v01.png | Station Le Caire | margin_review |
| assets/stages_wave16/nmpd_odst_reference_v01.png | Toit du NMPD | margin_review |
| assets/stages_wave14/control_room_ce_master_v01.png | Vallée de la salle de contrôle | margin_review |
| assets/projectiles_wave10/spike_infinite_profile_right_v01.png | Grenade à pointes Jovokada | margin_review |

## PNG du diff hors catalogue

- `prototype/qa_v13/projectiles_canvas.png`
- `prototype/qa_v13/projectiles_dynamo_canvas.png`
- `work/wave14/browser/catalog-latest-desktop.png`
- `work/wave14/browser/catalog-mobile-top.png`
- `work/wave14/browser/catalog-stages-mobile.png`
- `work/wave14/browser/detail-cairo-mobile.png`
- `work/wave14/browser/detail-costume_lasky_h4-desktop.png`
- `work/wave14/browser/detail-ethan-v02-desktop.png`
- `work/wave14/browser/detail-st_cairo_h2-desktop.png`
- `work/wave14/browser/detail-st_control_room_ce-desktop.png`
- `work/wave14/browser/detail-st_library_ce-desktop.png`
- `work/wave14/browser/detail-st_metropolis_h2-desktop.png`
- `work/wave14/browser/file-offline-catalog.png`
- `work/wave14/browser/file-offline-ethan-v01.png`
- `work/wave14/browser/portal-desktop.png`
- `work/wave14/browser/portal-mobile.png`
- `work/wave15/browser/catalogue-desktop.png`
- `work/wave15/browser/catalogue-mobile.png`
- `work/wave15/browser/detail-mobile-attempt1.png`
- `work/wave15/browser/detail-mobile.png`
- `work/wave16/browser/catalogue-desktop.png`
- `work/wave16/browser/catalogue-mobile.png`
- `work/wave16/browser/detail-mobile.png`

## Contrôle à exécuter

Décoder chaque PNG, recalculer SHA-256, comparer dimensions, alpha et marges, puis vérifier visuellement contre l'incarnation source. Ne pas supprimer les versions historiques. Aucun contrôle binaire effectué dans ce lot.
