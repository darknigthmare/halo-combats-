#!/usr/bin/env python3
"""Build the reviewed V16 visual lot on V15 without changing historical assets.

Inputs are work/wave16/asset_records.json, generation_results.json and their PNGs.
Images are inspected for metadata only. No crop, recolor, mirror or resize is done.
"""
import copy
import hashlib
import json
from collections import Counter
from pathlib import Path
from urllib.parse import urlparse

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
DATE = '2026-12-14'
BASELINE_COMMIT = '6eb117247fd254b188a6f290ee9aaa8602b23d6f'
VERSION = 16
ALLOWED_CATEGORIES = {'character', 'costume', 'stage', 'boss'}
ALLOWED_ART_STATUSES = {'candidate', 'needs_correction'}


def read(path):
    return json.loads((ROOT / path).read_text(encoding='utf-8'))


def write(path, data):
    dest = ROOT / path
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(json.dumps(data, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')


def sha(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def unique(values):
    return list(dict.fromkeys(values))


def checked_asset_path(value):
    assert isinstance(value, str) and value.startswith('assets/'), 'Asset must be inside assets/'
    assert '\\' not in value and not any(part in ('', '.', '..') for part in value.split('/')), value
    path = (ROOT / value).resolve()
    assert path.is_relative_to(ROOT / 'assets'), value
    assert path.suffix.lower() == '.png' and path.is_file(), f'Missing PNG: {value}'
    return path


def inspect_image(record, entry):
    path = checked_asset_path(record['path'])
    assert record['art_status'] in ALLOWED_ART_STATUSES, f"Unreviewed art status: {record['id']}"
    assert isinstance(record.get('prompt_key'), str) and record['prompt_key'], f"Missing prompt: {record['id']}"
    assert isinstance(record.get('notes'), list) and record['notes'] and all(isinstance(note, str) and note for note in record['notes']), f"Missing review: {record['id']}"
    refs = unique(entry.get('reference_urls', []) + record.get('reference_urls', []))
    assert refs and all(isinstance(url, str) and urlparse(url).scheme in ('https', 'http') for url in refs), record['id']
    with Image.open(path) as im:
        assert im.format == 'PNG', path
        width, height = im.size
        mode = im.mode
        alpha = im.getchannel('A') if 'A' in im.getbands() else None
        # A temporary mask measures the visible bounds; it is never saved.
        box = alpha.point(lambda value: 255 if value > 16 else 0).getbbox() if alpha else (0, 0, width, height)
        histogram = alpha.histogram() if alpha else None
        alpha_range = list(alpha.getextrema()) if alpha else None
        corners = [alpha.getpixel(point) for point in [(0, 0), (width-1, 0), (0, height-1), (width-1, height-1)]] if alpha else None
        assert box, f'Empty visual: {path}'
        margins = dict(zip(['left', 'top', 'right', 'bottom'], [box[0], box[1], width-box[2], height-box[3]]))
        if entry['category'] in ('character', 'costume', 'boss'):
            assert alpha is not None and histogram[0] > 0, f'Expected native transparency: {path}'
            if record['art_status'] == 'candidate':
                assert min(margins.values()) > 0, f'Candidate touches a canvas edge at alpha > 16: {path}; review or regenerate before accepting it'
    return {
        'id': record['id'], 'entity_id': entry['id'],
        'type': record.get('type', {'character': 'fighter_pose', 'costume': 'costume_pose', 'stage': 'stage_master', 'boss': 'boss_pose'}[entry['category']]),
        'source_version': record.get('source_version', entry.get('source_version') or entry['work_title']),
        'path': record['path'], 'width': width, 'height': height, 'mode': mode,
        'bytes': path.stat().st_size, 'sha256': sha(path),
        'alpha_range': alpha_range, 'alpha_bbox_threshold16': list(box),
        'margins_threshold16': margins,
        'alpha_zero_pixels': histogram[0] if histogram else None,
        'alpha_255_pixels': histogram[255] if histogram else None,
        'corner_alpha': corners,
        'observed_facing': record['observed_facing'], 'art_status': record['art_status'],
        'notes': record['notes'], 'generation_wave': VERSION,
        'journal': 'work/wave16/generation_results.json', 'prompt_key': record['prompt_key'],
        'reference_urls': refs,
        'full_body_visible': record.get('full_body_visible'),
        'whole_object_visible': record.get('whole_object_visible'),
        'animation_status': 'not_animated', 'fidelity_1_to_1_certified': False,
        'automatically_mirrored': False,
        'postprocessing': 'none; copied byte-for-byte from built-in image generation',
        'review_date': DATE,
        'render_role': record.get('render_role', 'static_catalogue_preview'),
    }


def main():
    base = read('data/universe_catalog_v15.json')
    previous_manifest = read('data/asset_manifest_v15.json')
    records = read('work/wave16/asset_records.json')
    journal = read('work/wave16/generation_results.json')
    assert isinstance(records, list) and records, 'A V16 delivery must contain reviewed PNG records'
    assert isinstance(journal, list), 'Generation journal must be an array'
    catalogue = copy.deepcopy(base)
    entries = {entry['id']: entry for entry in catalogue['entries']}
    old_entries = {entry['id']: entry for entry in base['entries']}
    legacy = copy.deepcopy(previous_manifest['all_assets'])
    old_ids, old_paths = {a['id'] for a in legacy}, {a['path'] for a in legacy}
    assert len({r['id'] for r in records}) == len(records), 'Duplicate asset ID'
    assert len({r['path'] for r in records}) == len(records), 'Duplicate asset path'
    assert old_ids.isdisjoint(r['id'] for r in records), 'Historical asset IDs must not be overwritten'
    assert old_paths.isdisjoint(r['path'] for r in records), 'Historical PNG paths must not be overwritten'
    new_paths = {r['path'] for r in records}
    on_disk = {p.relative_to(ROOT).as_posix() for directory in (ROOT / 'assets').glob('*_wave16') for p in directory.rglob('*.png')}
    assert on_disk <= new_paths, f'Unregistered V16 PNGs: {sorted(on_disk - new_paths)}'
    preservation = []
    for asset in legacy:
        current = sha(ROOT / asset['path'])
        assert current == asset['sha256'], f"Historical PNG changed: {asset['path']}"
        preservation.append({'path': asset['path'], 'sha256': current, 'preserved': True})
    new_assets = []
    for record in records:
        assert record['entity_id'] in entries, f"Unknown catalogue entity: {record['entity_id']}"
        entry = entries[record['entity_id']]
        assert entry['category'] in ALLOWED_CATEGORIES, f"Outside V16 visual scope: {entry['id']}"
        asset = inspect_image(record, entry)
        entry['assets'].append(asset)
        if record.get('preferred', True) or not entry.get('preferred_asset_id'):
            entry['preferred_asset_id'] = asset['id']
        preferred = next(a for a in entry['assets'] if a['id'] == entry['preferred_asset_id'])
        entry['art_status'] = preferred['art_status']
        if 'asset_state' in entry:
            entry['asset_state'] = 'static_candidate' if entry['art_status'] == 'candidate' else 'static_needs_correction'
        entry['reference_urls'] = asset['reference_urls']
        entry['visual_reference_status'] = 'V16 : références inspectées et réserves consignées ; les détails cachés et animations restent à documenter.'
        prior_notes = [note.replace('Fiche répertoriée, non générée ;', 'Fiche répertoriée, pose fixe disponible ;') for note in entry.get('notes', [])]
        entry['notes'] = unique(prior_notes + ['V16 : ' + note for note in record['notes']])
        for field in ('visual_lock', 'implementation_status'):
            if record.get(field):
                entry[field] = record[field]
        new_assets.append(asset)
    # All pre-existing per-entry image metadata is retained byte for byte as data.
    for old in base['entries']:
        current = entries[old['id']]
        for asset in old['assets']:
            assert next(a for a in current['assets'] if a['id'] == asset['id']) == asset, asset['id']
        for field in ('name', 'work_id', 'work_title', 'continuity', 'category'):
            assert current.get(field) == old.get(field), f"Identity changed: {old['id']}:{field}"
    paths = {a['path'] for e in entries.values() for a in e['assets']}
    assert paths == old_paths | {a['path'] for a in new_assets}, 'Manifest/catalogue mismatch'
    illustrated = sum(bool(e['assets']) for e in entries.values())
    changed_entries = {r['entity_id'] for r in records}
    coverage = {}
    for category in sorted({e['category'] for e in entries.values()}):
        group = [e for e in entries.values() if e['category'] == category]
        coverage[category] = {'entries': len(group), 'illustrated': sum(bool(e['assets']) for e in group), 'missing': sum(not e['assets'] for e in group)}
    counts = {
        'entries': len(entries), 'legacy_entries': len(base['entries']), 'new_entries': 0,
        'titles': len(catalogue['titles']), 'titles_with_entries': len({e['work_id'] for e in entries.values()}),
        'by_category': dict(sorted(Counter(e['category'] for e in entries.values()).items())),
        'new_by_category': {}, 'coverage_by_category': coverage,
        'unique_png_assets': len(paths), 'legacy_png_assets': len(legacy), 'new_png_assets': len(new_assets),
        'new_png_by_category': dict(sorted(Counter(entries[a['entity_id']]['category'] for a in new_assets).items())),
        'illustrated_entries': illustrated, 'missing_images': len(entries)-illustrated,
        'missing_images_before': base['counts']['missing_images'],
        'newly_illustrated_entries': sum(not old_entries[entity_id]['assets'] for entity_id in changed_entries),
        'enriched_existing_entries': sum(bool(old_entries[entity_id]['assets']) for entity_id in changed_entries),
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
    catalogue.update(version=VERSION, updated_on=DATE, previous_catalogue='data/universe_catalog_v15.json', counts=counts,
                     scope='Lot V16 : personnages, moniteurs, Condor et masters de stages référencés ; poses fixes et réserves de fidélité documentées.')
    catalogue['limitations'] = unique(catalogue['limitations'] + [
        'La V16 part du catalogue V15 vérifié au commit ' + BASELINE_COMMIT + ' ; ses PNG et métadonnées historiques sont conservés.',
        'Les personnages, moniteurs et le Condor V16 sont des poses fixes. Les nouveaux stages sont des masters aplatis, sans calques de parallaxe indépendants.',
        'Les visuels V16 restent des candidats ou des versions à corriger selon leur revue ; aucune fidélité 1:1 intégrale ni nouvelle animation n’est certifiée.',
    ])
    manifest = {'version': VERSION, 'legacy_manifest': 'data/asset_manifest_v15.json',
                'legacy_assets_count': len(legacy), 'new_assets': new_assets, 'all_assets': legacy + new_assets, 'counts': counts}
    tasks = copy.deepcopy(read('data/production_tasks_v15.json'))
    tasks.update(version=VERSION, updated_on=DATE)
    for task in tasks['tasks']:
        entry = entries.get(task.get('entity_id'))
        if entry and task['id'].endswith('::art'):
            task['status'] = entry['art_status']
            task['evidence'] = [a['path'] for a in entry['assets']]
    tasks['count'] = len(tasks['tasks'])
    write('data/universe_catalog_v16.json', catalogue)
    write('data/asset_manifest_v16.json', manifest)
    write('data/production_tasks_v16.json', tasks)
    out = ROOT / 'prototype/universe_v16'
    out.mkdir(parents=True, exist_ok=True)
    (out / 'catalog.js').write_text('window.HALO_UNIVERSE_V16 = ' + json.dumps(catalogue, ensure_ascii=False, separators=(',', ':')) + ';\n', encoding='utf-8')
    write('work/wave16/reconciliation.json', {
        'baseline_commit': BASELINE_COMMIT, 'baseline_version': 15, 'version': VERSION, 'counts': counts,
        'legacy_preservation': preservation, 'all_legacy_png_byte_identical': True,
        'historical_asset_metadata_preserved': True,
        'new_png_sha256': {a['path']: a['sha256'] for a in new_assets},
        'generated_images_modified_by_script': False,
    })
    print(json.dumps(counts, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()
