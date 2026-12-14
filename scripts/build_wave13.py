#!/usr/bin/env python3
"""Rebuild the V13 production catalogue from reviewed assets; never alter PNGs."""
import copy
import hashlib
import json
from collections import Counter
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
DATE = '2026-12-14'


def read(path):
    return json.loads((ROOT / path).read_text(encoding='utf-8'))


def write(path, data):
    dest = ROOT / path
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def inspect_image(record, entry):
    path = ROOT / record['path']
    with Image.open(path) as im:
        width, height = im.size
        mode = im.mode
        alpha = im.getchannel('A') if 'A' in im.getbands() else None
        # Inspect a thresholded alpha mask only; do not save or modify the image.
        box = alpha.point(lambda value: 255 if value > 16 else 0).getbbox() if alpha else (0, 0, width, height)
        histogram = alpha.histogram() if alpha else None
        alpha_range = list(alpha.getextrema()) if alpha else None
        corners = [alpha.getpixel(point) for point in [(0, 0), (width-1, 0), (0, height-1), (width-1, height-1)]] if alpha else None
    status = record['art_status']
    return {
        'id': record['id'], 'entity_id': entry['id'],
        'type': record.get('type', {'character': 'fighter_pose', 'costume': 'costume_pose', 'boss': 'boss_pose', 'stage': 'stage_master', 'projectile': 'projectile', 'vfx': 'vfx_static'}.get(entry['category'], 'static_asset')),
        'source_version': record.get('source_version', entry.get('source_version') or entry['work_title']),
        'path': record['path'], 'width': width, 'height': height, 'mode': mode,
        'bytes': path.stat().st_size, 'sha256': sha(path),
        'alpha_range': alpha_range, 'alpha_bbox_threshold16': list(box) if box else None,
        'margins_threshold16': dict(zip(['left', 'top', 'right', 'bottom'], [box[0], box[1], width-box[2], height-box[3]])) if box else None,
        'alpha_zero_pixels': histogram[0] if histogram else None,
        'alpha_255_pixels': histogram[255] if histogram else None,
        'corner_alpha': corners,
        'observed_facing': record['observed_facing'], 'art_status': status,
        'notes': record['notes'], 'generation_wave': 13,
        'journal': 'work/wave13/generation_results.json',
        'prompt_key': record['prompt_key'],
        'reference_urls': list(dict.fromkeys(entry.get('reference_urls', []) + record.get('reference_urls', []))),
        'full_body_visible': record.get('full_body_visible'),
        'whole_object_visible': record.get('whole_object_visible'),
        'animation_status': 'not_animated', 'fidelity_1_to_1_certified': False,
        'automatically_mirrored': False,
        'postprocessing': 'none; copied byte-for-byte from built-in image generation',
        'review_date': DATE,
        'render_role': record.get('render_role', 'static_catalogue_preview'),
    }


def main():
    base = read('data/universe_catalog_v10.json')
    catalogue = copy.deepcopy(base)
    entries = {entry['id']: entry for entry in catalogue['entries']}
    records = read('work/wave13/asset_records.json')
    assert len({r['id'] for r in records}) == len(records), 'Duplicate asset ID'
    assert len({r['path'] for r in records}) == len(records), 'Duplicate asset path'
    new_assets = []
    for record in records:
        entry = entries[record['entity_id']]
        asset = inspect_image(record, entry)
        assert all(a['id'] != asset['id'] for a in entry['assets']), 'Historical asset ID must not be overwritten'
        entry['assets'].append(asset)
        if record.get('preferred', True) and asset['art_status'] in ['candidate', 'needs_correction']:
            entry['preferred_asset_id'] = asset['id']
            entry['art_status'] = asset['art_status']
        elif not entry.get('preferred_asset_id'):
            entry['art_status'] = asset['art_status']
        if asset['art_status'] != 'candidate' and len(entry['assets']) == 1:
            entry['art_status'] = asset['art_status']
        if 'asset_state' in entry:
            entry['asset_state'] = 'static_candidate' if entry['art_status'] == 'candidate' else 'static_needs_correction'
        entry['reference_urls'] = asset['reference_urls']
        entry['visual_reference_status'] = 'V13 : référence inspectée et comparaison visuelle consignée ; précision des détails et vues cachées à contrôler.'
        entry['notes'] = list(dict.fromkeys(entry.get('notes', []) + ['V13 : ' + note for note in record['notes']]))
        if record.get('visual_lock'):
            entry['visual_lock'] = record['visual_lock']
        if record.get('implementation_status'):
            entry['implementation_status'] = record['implementation_status']
        new_assets.append(asset)
    prototype_profiles = {
        'proj_frag_infinite': 'frag',
        'proj_plasma_grenade_infinite': 'plasma',
        'proj_spike_infinite': 'spike',
        'proj_needler_shard_infinite': 'needler',
        'proj_dynamo_infinite': 'dynamo',
        'proj_spike_shrapnel_infinite': 'spike_fragment',
        'vfx_needler_supercombine_infinite': 'supercombine',
    }
    for entity_id, profile in prototype_profiles.items():
        entry = entries[entity_id]
        entry['implementation_status'] = 'Sous-ensemble jouable dans le laboratoire V13 : règles déterministes et représentations Canvas ; intégration aux duels V8 et animations finales encore à produire.'
        entry['prototype_rule_binding'] = {'profile': profile, 'source': 'prototype/projectiles_v13/rules.js', 'page': 'prototype/halo_projectiles_v13.html', 'simulation_hz': 60, 'scope': 'isolated_projectile_laboratory', 'balance_origin': 'original_2d_adaptation'}
    legacy = read('data/asset_manifest_v10.json')['all_assets']
    preservation = []
    for asset in legacy:
        current = sha(ROOT / asset['path'])
        assert current == asset['sha256'], f"Historical PNG changed: {asset['path']}"
        preservation.append({'path': asset['path'], 'sha256': current, 'preserved': True})
    unique_paths = {a['path'] for e in catalogue['entries'] for a in e['assets']}
    assert len(unique_paths) == len(legacy) + len(new_assets), 'Unreconciled asset count'
    illustrated = sum(bool(e['assets']) for e in catalogue['entries'])
    journal_path = ROOT / 'work/wave13/generation_results.json'
    journal = json.loads(journal_path.read_text()) if journal_path.exists() else []
    counts = {
        'entries': len(entries), 'legacy_entries': len(base['entries']), 'new_entries': 0,
        'titles': len(catalogue['titles']), 'titles_with_entries': len({e['work_id'] for e in entries.values()}),
        'by_category': dict(sorted(Counter(e['category'] for e in entries.values()).items())),
        'new_by_category': {}, 'unique_png_assets': len(unique_paths),
        'legacy_png_assets': len(legacy), 'new_png_assets': len(new_assets),
        'illustrated_entries': illustrated, 'missing_images': len(entries)-illustrated,
        'missing_images_before': base['counts']['missing_images'],
        'newly_illustrated_entries': illustrated-base['counts']['illustrated_entries'],
        'corrected_existing_entries': len({r['entity_id'] for r in records if r.get('corrects_historical_asset')}),
        'generation_calls': len(journal),
        'generation_successes': sum(j.get('status') == 'fulfilled' for j in journal),
        'generation_rejections': sum(j.get('status') == 'rejected' for j in journal),
        'certified_1_to_1_assets': 0, 'new_animation_clips': 0, 'independent_parallax_layers': 0,
        'original_expansion_counted_separately': True,
    }
    for title in catalogue['titles']:
        related = [e for e in entries.values() if e['work_id'] == title['id']]
        title['catalogued_entries'] = len(related)
        title['illustrated_entries'] = sum(bool(e['assets']) for e in related)
        title['backlog_entry_count'] = sum(not e['assets'] for e in related)
    catalogue.update(version=13, updated_on=DATE, previous_catalogue='data/universe_catalog_v10.json', counts=counts,
                     scope='Reprise V13 : sprites statiques référencés, corrections ciblées, laboratoire des projectiles et extension originale séparée.')
    catalogue['limitations'] = list(dict.fromkeys(catalogue['limitations'] + [
        'Le point de reprise GitHub vérifié est V10 au commit 1e4c3c2548fd1ef4488df5eaa8bed5731fa81bf9 ; les lots V11/V12 évoqués dans le contexte ne sont pas récupérés ni comptabilisés.',
        'Les PNG V13 sont des poses fixes examinées ; aucun moveset animé ou fidélité pixel pour pixel intégrale n’est certifié.',
        'Dernier Signal est une extension originale de conception : ses personnages, lieux et rencontres ne sont pas des ajouts au canon officiel et sont comptés séparément.',
    ]))
    write('data/universe_catalog_v13.json', catalogue)
    write('data/asset_manifest_v13.json', {'version': 13, 'legacy_manifest': 'data/asset_manifest_v10.json',
          'legacy_assets_count': len(legacy), 'new_assets': new_assets, 'all_assets': legacy + new_assets, 'counts': counts})
    projectile_data = copy.deepcopy(read('data/projectiles_v10.json'))
    projectile_data.update(version=13, updated_on=DATE, scope='24 dossiers Infinite : cinq équipements et leurs éclats/supercombine disposent d’un sous-ensemble testé dans le laboratoire V13 ; les autres restent spécifiés.')
    projectile_data['rules']['runtime_status'] = 'partial_projectile_laboratory_implemented'
    projectile_data['rules']['runtime_boundary'] = 'Cinq équipements, éclats de pointes et supercombine dans un stand isolé. Aucune intégration complète aux duels V8, aux animations finales ou au réseau.'
    projectile_data['rules']['canon_vs_design'] = 'Les faits d’identité sont sourcés ; les paramètres 2D exécutés dans rules.js appartiennent au projet. Les design_proposal V10 restent des propositions historiques.'
    for entry in projectile_data['entries']:
        current = entries[entry['id']]
        for key in ['assets', 'preferred_asset_id', 'art_status', 'asset_state', 'notes', 'reference_urls', 'implementation_status', 'prototype_rule_binding']:
            if key in current:
                entry[key] = copy.deepcopy(current[key])
    write('data/projectiles_v13.json', projectile_data)
    tasks = copy.deepcopy(read('data/production_tasks_v10.json'))
    tasks.update(version=13, updated_on=DATE)
    tasks['status_semantics'] += ' prototype_implemented désigne un sous-ensemble testé dans un laboratoire isolé, sans validation du jeu complet.'
    for task in tasks['tasks']:
        entry = entries.get(task.get('entity_id'))
        if entry and task['id'].endswith('::art'):
            task['status'] = entry['art_status']
            task['evidence'] = [a['path'] for a in entry['assets']]
    for tid, label in [('collision', 'Projectiles : collision balayée et propriétaire stable'),
                       ('grenades', 'Grenades : rebond, adhérence et minuterie'),
                       ('needler', 'Needler : compteur par cible et source'),
                       ('lifecycle', 'Cycle de simulation : pause, reset et expiration')]:
        tasks['tasks'].append({'id': 'v13_projectiles::'+tid, 'entity_id': 'projectile_laboratory_v13',
                               'category': 'gameplay', 'task': label, 'status': 'prototype_implemented',
                               'evidence': ['prototype/projectiles_v13/rules.js', 'prototype/qa_v13/projectiles.test.cjs'],
                               'limits': 'Sous-ensemble décrit dans le guide du laboratoire ; valeurs de combat originales, pas un équilibrage officiel.'})
    tasks['count'] = len(tasks['tasks'])
    write('data/production_tasks_v13.json', tasks)
    out = ROOT / 'prototype/universe_v13'
    out.mkdir(parents=True, exist_ok=True)
    (out / 'catalog.js').write_text('window.HALO_UNIVERSE_V13 = ' + json.dumps(catalogue, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
    source_app = (ROOT / 'prototype/universe_v10/app.js').read_text(encoding='utf-8')
    source_app = source_app.replace('V10', 'V13').replace('v10', 'v13')
    source_app = source_app.replace("function matches(entry, filters) {", "function matches(entry, filters) {\n    if (filters.latestOnly && !assetsOf(entry).some(asset => asset.generation_wave === 13)) return false;")
    source_app = source_app.replace("missingOnly: false, sort: 'catalog'", "missingOnly: false, latestOnly: false, sort: 'catalog'")
    source_app = source_app.replace('function applyFilters() {', "function applyFilters() {\n    $('latest-only').checked = state.filters.latestOnly;")
    source_app = source_app.replace('function bindEvents() {', "function bindEvents() {\n    $('latest-only').addEventListener('change', event => { state.filters.latestOnly = event.target.checked; applyFilters(); });")
    source_app = source_app.replace('state.data = data; state.entries = data.entries;', "state.data = data; state.entries = data.entries; state.filters.latestOnly = root.location?.hash === '#nouveautes';")
    source_app = source_app.replace("fact('Spécification 2D', 'Proposition de design ; non implémentée');", "fact('Spécification 2D', entry.prototype_rule_binding ? 'Prototype V13 disponible ; paramètres de combat originaux dans rules.js' : 'Proposition de design ; non implémentée');")
    (out / 'app.js').write_text(source_app, encoding='utf-8')
    catalogue_css = (ROOT / 'prototype/universe_v10/style.css').read_text(encoding='utf-8')
    catalogue_css += '\n.filter-panel .latest-filter{display:flex;align-items:center;gap:10px;line-height:1.5}.latest-filter input[type="checkbox"]{width:18px;height:18px;flex:0 0 18px;padding:0;accent-color:var(--cyan)}@media(max-width:800px){.filter-panel .latest-filter{grid-column:1/-1}}@media(max-width:560px){.site-header{flex-wrap:wrap}.site-header nav{flex-wrap:wrap}}\n'
    (out / 'style.css').write_text(catalogue_css, encoding='utf-8')
    page = (ROOT / 'prototype/halo_universe_v10.html').read_text(encoding='utf-8')
    page = page.replace('universe_v10', 'universe_v13').replace('universe_catalog_v10', 'universe_catalog_v13').replace('Archives de l’univers V10', 'Archives de l’univers V13').replace('ÉDITION V10', 'ÉDITION V13').replace('ARCHIVES V10', 'ARCHIVES V13').replace('catalogue JSON V10', 'catalogue JSON V13')
    page = page.replace('<label class="search-label">', '<label class="latest-filter"><input id="latest-only" type="checkbox"> Nouveautés et corrections V13</label>\n          <label class="search-label">')
    page = page.replace('HALO_COMBATS_BIBLE_V10.md', 'HALO_COMBATS_BIBLE_V13.md')
    page = page.replace('<a href="halo_extensions_v10.html">Extensions V10 <span aria-hidden="true">↗</span></a>',
                        '<a href="halo_projectiles_v13.html">Arsenal jouable <span aria-hidden="true">↗</span></a>\n      <a href="halo_originals_v13.html">Dernier Signal <span aria-hidden="true">↗</span></a>')
    (ROOT / 'prototype/halo_universe_v13.html').write_text(page, encoding='utf-8')
    rows = ['# Halo Combats — Catalogue de production V13', '',
            f"État du {DATE} : **{counts['entries']} fiches**, **{counts['unique_png_assets']} PNG distincts**, **{illustrated} fiches illustrées** et **{counts['missing_images']} sans visuel**.", '',
            'Les images sont des candidats statiques. Les incarnations, sources et réserves complètes figurent dans [le catalogue JSON](../data/universe_catalog_v13.json).', '',
            'L’[extension originale Dernier Signal](HALO_COMBATS_ORIGINAL_EXPANSION_V13.md) est une conception distincte ; ses fiches ne gonflent pas les comptes canoniques.', '',
            '| Identifiant | Sujet | Œuvre | État visuel | PNG |', '|---|---|---|---|---:|']
    for e in catalogue['entries']:
        clean = lambda text: str(text).replace('|', '/')
        rows.append(f"| `{e['id']}` | {clean(e['name'])} | {clean(e['work_title'])} | {e['art_status']} | {len(e['assets'])} |")
    (ROOT / 'docs/HALO_COMBATS_CATALOGUE_V13.md').write_text('\n'.join(rows)+'\n', encoding='utf-8')
    write('work/wave13/reconciliation.json', {'baseline_commit': '1e4c3c2548fd1ef4488df5eaa8bed5731fa81bf9',
          'baseline_version': 10, 'version': 13, 'counts': counts, 'legacy_preservation': preservation,
          'all_legacy_png_byte_identical': True,
          'new_png_sha256': {a['path']: a['sha256'] for a in new_assets},
          'v11_v12_status': 'Not recovered; no claims of integration or counts from memory.',
          'generated_images_modified_by_script': False})
    print(json.dumps(counts, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()
