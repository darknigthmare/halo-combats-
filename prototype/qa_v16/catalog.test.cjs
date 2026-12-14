'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const vm = require('node:vm');
const ROOT = path.resolve(__dirname, '../..');
const read = file => JSON.parse(fs.readFileSync(path.join(ROOT, file), 'utf8'));
const sha = file => crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, file))).digest('hex');
const data = read('data/universe_catalog_v16.json');
const base = read('data/universe_catalog_v15.json');
const previous = read('data/asset_manifest_v15.json');
const manifest = read('data/asset_manifest_v16.json');
const records = read('work/wave16/asset_records.json');
const journal = read('work/wave16/generation_results.json');
const tasks = read('data/production_tasks_v16.json');
const previousTasks = read('data/production_tasks_v15.json');
const app = require('../universe_v16/app.js');
const setEqual = (a, b) => assert.deepEqual([...new Set(a)].sort(), [...new Set(b)].sort());
const entries = new Map(data.entries.map(entry => [entry.id, entry]));

test('la V16 conserve tous les PNG V15, leurs métadonnées et les identités des fiches', () => {
  assert.equal(manifest.legacy_assets_count, previous.all_assets.length);
  for (const asset of previous.all_assets) {
    assert.deepEqual(manifest.all_assets.find(a => a.id === asset.id), asset, asset.id);
    assert.equal(sha(asset.path), asset.sha256, asset.path);
  }
  assert.equal(entries.size, data.entries.length);
  setEqual(data.entries.map(e => e.id), base.entries.map(e => e.id));
  setEqual(data.titles.map(t => t.id), base.titles.map(t => t.id));
  for (const old of base.entries) {
    const current = entries.get(old.id);
    for (const key of ['name', 'work_id', 'work_title', 'continuity', 'category', 'prototype_rule_binding']) assert.deepEqual(current[key], old[key], `${old.id}:${key}`);
    for (const asset of old.assets) assert.deepEqual(current.assets.find(a => a.id === asset.id), asset);
    if (!records.some(r => r.entity_id === old.id)) assert.deepEqual(current, old, `Fiche non touchée : ${old.id}`);
  }
});

test('les nouvelles images existent et relient une fiche, un record, un manifeste et une provenance', () => {
  assert.ok(records.length > 0);
  const allIds = manifest.all_assets.map(a => a.id), allPaths = manifest.all_assets.map(a => a.path);
  assert.equal(new Set(allIds).size, allIds.length);
  assert.equal(new Set(allPaths).size, allPaths.length);
  setEqual(manifest.new_assets.map(a => a.id), records.map(r => r.id));
  for (const record of records) {
    const asset = manifest.new_assets.find(a => a.id === record.id);
    const entry = entries.get(record.entity_id);
    assert.ok(entry && ['character', 'costume', 'stage', 'boss'].includes(entry.category));
    assert.deepEqual(entry.assets.find(a => a.id === record.id), asset);
    assert.equal(asset.entity_id, record.entity_id);
    assert.equal(asset.path, record.path);
    assert.equal(asset.art_status, record.art_status);
    assert.equal(asset.prompt_key, record.prompt_key);
    assert.deepEqual(asset.notes, record.notes);
    assert.ok(app.assetURL(asset.path));
    const bytes = fs.readFileSync(path.join(ROOT, asset.path));
    assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert.equal(bytes.readUInt32BE(16), asset.width); assert.equal(bytes.readUInt32BE(20), asset.height);
    assert.equal(bytes.length, asset.bytes); assert.equal(sha(asset.path), asset.sha256);
    assert.equal(asset.generation_wave, 16); assert.equal(asset.animation_status, 'not_animated');
    assert.equal(asset.fidelity_1_to_1_certified, false); assert.equal(asset.automatically_mirrored, false);
    assert.ok(asset.reference_urls.length && asset.reference_urls.every(app.referenceURL));
    assert.ok(asset.notes.length && asset.prompt_key && fs.existsSync(path.join(ROOT, asset.journal)));
    if (entry.category !== 'stage') {
      assert.ok(asset.alpha_zero_pixels > 0, 'transparence native requise pour une pose');
      if (asset.art_status === 'candidate') assert.ok(
        Object.values(asset.margins_threshold16).every(margin => margin > 0),
        `${asset.id} : un candidat doit garder une marge au seuil alpha > 16 sur chaque côté`
      );
    }
  }
  for (const entry of data.entries) {
    assert.equal(entry.art_status === 'missing', entry.assets.length === 0, entry.id);
    if (entry.preferred_asset_id) assert.ok(entry.assets.some(a => a.id === entry.preferred_asset_id));
    for (const asset of entry.assets) assert.ok(manifest.all_assets.some(a => a.id === asset.id && a.sha256 === asset.sha256));
  }
  for (const id of new Set(records.map(record => record.entity_id))) {
    assert.doesNotMatch(entries.get(id).notes.join(' '), /Fiche répertoriée, non générée/, id);
  }
});

test('les comptes V16 et par catégorie correspondent aux octets livrés et aux fiches restantes', () => {
  const summary = app.summarize(data), c = data.counts;
  assert.equal(c.entries, summary.entries); assert.equal(c.titles, summary.titles);
  assert.equal(c.unique_png_assets, summary.assets); assert.equal(c.legacy_png_assets, previous.all_assets.length);
  assert.equal(c.new_png_assets, records.length); assert.equal(c.unique_png_assets, previous.all_assets.length + records.length);
  assert.equal(c.illustrated_entries, summary.illustrated); assert.equal(c.missing_images, summary.missing);
  assert.equal(c.newly_illustrated_entries, summary.illustrated - base.counts.illustrated_entries);
  assert.equal(c.missing_images_before, base.counts.missing_images);
  assert.equal(c.generation_calls, journal.length);
  assert.equal(c.generation_successes, journal.filter(j => j.status === 'fulfilled').length);
  assert.equal(c.generation_rejections, journal.filter(j => j.status === 'rejected').length);
  assert.equal(c.new_entries, 0); assert.equal(c.original_expansion_counted_separately, true);
  assert.deepEqual(manifest.counts, c);
  for (const [category, coverage] of Object.entries(c.coverage_by_category)) {
    const group = data.entries.filter(e => e.category === category);
    assert.equal(coverage.entries, group.length);
    assert.equal(coverage.illustrated, group.filter(e => e.assets.length).length);
    assert.equal(coverage.missing, group.filter(e => !e.assets.length).length);
    assert.equal(c.new_png_by_category[category] || 0, records.filter(r => entries.get(r.entity_id).category === category).length);
  }
  for (const title of data.titles) {
    const group = data.entries.filter(e => e.work_id === title.id);
    assert.equal(title.catalogued_entries, group.length);
    assert.equal(title.illustrated_entries, group.filter(e => e.assets.length).length);
    assert.equal(title.backlog_entry_count, group.filter(e => !e.assets.length).length);
  }
  for (const key of ['certified_1_to_1_assets', 'new_animation_clips', 'independent_parallax_layers']) assert.equal(c[key], 0);
});

test('le filtre du lot V16 trouve seulement les nouvelles fiches et conserve costumes et incarnations', () => {
  const latest = app.filterEntries(data.entries, { latestOnly: true });
  setEqual(latest.map(e => e.id), records.map(r => r.entity_id));
  assert.ok(latest.every(e => e.assets.some(a => a.generation_wave === 16)));
  assert.equal(app.filterEntries(data.entries, { latestOnly: true, missingOnly: true }).length, 0);
  for (const category of ['character', 'costume', 'stage', 'boss']) {
    setEqual(app.filterEntries(data.entries, { latestOnly: true, category }).map(e => e.id), latest.filter(e => e.category === category).map(e => e.id));
  }
  for (const entry of latest) {
    assert.ok(app.filterEntries(data.entries, { latestOnly: true, work: entry.work_id, search: entry.id }).some(e => e.id === entry.id));
  }
});

test('les scripts chargent le catalogue V16 exact hors ligne et le portail affiche ses comptes', () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'prototype/universe_v16/catalog.js'), 'utf8'), context);
  assert.deepEqual(JSON.parse(JSON.stringify(context.window.HALO_UNIVERSE_V16)), data);
  const fields = Object.fromEntries(['entries', 'images', 'added', 'missing'].map(id => [id, { textContent: '' }]));
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'prototype/portal_v16.js'), 'utf8'), {
    window: context.window, document: { getElementById: id => fields[id] }
  });
  assert.equal(fields.entries.textContent, data.counts.entries.toLocaleString('fr'));
  assert.equal(fields.images.textContent, data.counts.unique_png_assets.toLocaleString('fr'));
  assert.equal(fields.added.textContent, data.counts.new_png_assets.toLocaleString('fr'));
  assert.equal(fields.missing.textContent, data.counts.missing_images.toLocaleString('fr'));
  const html = fs.readFileSync(path.join(ROOT, 'prototype/halo_universe_v16.html'), 'utf8');
  assert.ok(html.indexOf('universe_v16/catalog.js') < html.indexOf('universe_v16/app.js'));
  assert.match(html, /id="latest-only"/); assert.match(html, /Fidélité 1:1 non certifiée/);
});

test('les tâches visuelles suivent les assets et les tâches de gameplay V15 restent inchangées', () => {
  assert.equal(tasks.count, tasks.tasks.length); assert.equal(tasks.count, previousTasks.count);
  assert.equal(new Set(tasks.tasks.map(t => t.id)).size, tasks.tasks.length);
  for (const old of previousTasks.tasks.filter(t => !t.id.endsWith('::art'))) assert.deepEqual(tasks.tasks.find(t => t.id === old.id), old);
  for (const record of records) {
    const art = tasks.tasks.find(t => t.id === `${record.entity_id}::art`);
    assert.ok(art && art.evidence.includes(record.path));
    assert.equal(art.status, entries.get(record.entity_id).art_status);
  }
});

test('l’accueil et le catalogue V16 ont des liens existants et gardent les activités historiques', () => {
  for (const relative of ['index.html', 'prototype/halo_universe_v16.html']) {
    const file = path.join(ROOT, relative), html = fs.readFileSync(file, 'utf8');
    for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
      const url = match[1]; if (url.startsWith('#') || /^https?:/.test(url)) continue;
      const target = path.resolve(path.dirname(file), url.split('#')[0]);
      assert.ok(target.startsWith(ROOT + path.sep) && fs.existsSync(target), `${relative} → ${url}`);
    }
    assert.match(html, /halo_projectiles_v13\.html/);
    assert.match(html, /halo_originals_v13\.html/);
    assert.match(html, /HALO_COMBATS_BIBLE_V16\.md/);
  }
  for (const relative of ['prototype/halo_projectiles_v13.html', 'prototype/halo_originals_v13.html']) {
    const html = fs.readFileSync(path.join(ROOT, relative), 'utf8');
    assert.match(html, /href="halo_universe_v16\.html"/, `${relative} revient au catalogue actif`);
    assert.doesNotMatch(html, /href="halo_universe_v(?:10|13|14|15)\.html"/);
  }
});
