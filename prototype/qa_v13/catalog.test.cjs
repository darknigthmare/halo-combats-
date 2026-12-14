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
const data = read('data/universe_catalog_v13.json');
const base = read('data/universe_catalog_v10.json');
const previous = read('data/asset_manifest_v10.json');
const manifest = read('data/asset_manifest_v13.json');
const records = read('work/wave13/asset_records.json');
const journal = read('work/wave13/generation_results.json');
const projectiles = read('data/projectiles_v13.json');
const tasks = read('data/production_tasks_v13.json');
const app = require('../universe_v13/app.js');
const setEqual = (a, b, message) => assert.deepEqual([...new Set(a)].sort(), [...new Set(b)].sort(), message);
const entryById = new Map(data.entries.map(entry => [entry.id, entry]));
const newById = new Map(manifest.new_assets.map(asset => [asset.id, asset]));

test('les 111 PNG V10 et leur métadonnée de manifeste restent intacts', () => {
  assert.equal(previous.all_assets.length, 111);
  assert.equal(manifest.legacy_assets_count, previous.all_assets.length);
  for (const asset of previous.all_assets) {
    assert.deepEqual(manifest.all_assets.find(a => a.id === asset.id), asset, asset.id);
    assert.equal(sha(asset.path), asset.sha256, asset.path);
  }
});

test('les identités, œuvres et continuités héritées restent distinctes de l’extension originale', () => {
  assert.equal(entryById.size, data.entries.length, 'identifiants de fiches uniques');
  setEqual(data.entries.map(e => e.id), base.entries.map(e => e.id), 'V13 enrichit les fiches existantes ; les originaux sont séparés');
  setEqual(data.titles.map(t => t.id), base.titles.map(t => t.id), 'registre d’œuvres conservé');
  assert.equal(new Set(data.titles.map(t => t.id)).size, data.titles.length);
  const works = new Set(data.titles.map(t => t.id));
  for (const old of base.entries) {
    const next = entryById.get(old.id);
    for (const key of ['name', 'work_id', 'work_title', 'continuity', 'category']) assert.equal(next[key], old[key], `${old.id}:${key}`);
    assert.ok(works.has(next.work_id), `${next.id} possède une œuvre existante`);
    for (const asset of old.assets) assert.deepEqual(next.assets.find(a => a.id === asset.id), asset, `${old.id}:${asset.id}`);
  }
  assert.equal(data.counts.original_expansion_counted_separately, true);
});

test('chaque nouveau PNG provient d’un record unique et ses octets/dimensions correspondent au manifeste', () => {
  assert.equal(newById.size, manifest.new_assets.length);
  assert.equal(new Set(records.map(r => r.id)).size, records.length);
  assert.equal(new Set(records.map(r => r.path)).size, records.length);
  setEqual(manifest.new_assets.map(a => a.id), records.map(r => r.id));
  assert.equal(new Set(manifest.all_assets.map(a => a.path)).size, manifest.all_assets.length);
  for (const record of records) {
    const asset = newById.get(record.id), entry = entryById.get(record.entity_id);
    assert.ok(entry, record.entity_id); assert.equal(asset.entity_id, record.entity_id); assert.equal(asset.path, record.path);
    assert.deepEqual(entry.assets.find(a => a.id === asset.id), asset, record.id);
    const bytes = fs.readFileSync(path.join(ROOT, asset.path));
    assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a');
    assert.equal(bytes.readUInt32BE(16), asset.width); assert.equal(bytes.readUInt32BE(20), asset.height);
    assert.equal(bytes.length, asset.bytes); assert.equal(sha(asset.path), asset.sha256, asset.path);
    assert.equal(asset.generation_wave, 13); assert.equal(asset.fidelity_1_to_1_certified, false);
    assert.equal(asset.automatically_mirrored, false); assert.equal(asset.animation_status, 'not_animated');
    assert.ok(asset.reference_urls.length > 0 && asset.reference_urls.every(app.referenceURL), asset.id);
    assert.ok(asset.notes.length > 0 && asset.prompt_key, `provenance et réserves ${asset.id}`);
  }
});

test('toutes les images et préférences sont reliées à une seule entrée de manifeste existante', () => {
  const assets = new Map(manifest.all_assets.map(a => [a.id, a]));
  assert.equal(assets.size, manifest.all_assets.length);
  for (const entry of data.entries) {
    assert.ok(Array.isArray(entry.assets));
    if (entry.preferred_asset_id) assert.ok(entry.assets.some(a => a.id === entry.preferred_asset_id), `${entry.id}:preferred`);
    for (const asset of entry.assets) {
      assert.ok(app.assetURL(asset.path), asset.path);
      assert.ok(fs.existsSync(path.join(ROOT, asset.path)), asset.path);
      assert.equal(assets.get(asset.id)?.sha256, asset.sha256, asset.id);
      assert.equal(assets.get(asset.id)?.path, asset.path, asset.id);
    }
    if (!entry.assets.length) assert.equal(entry.art_status, 'missing', entry.id);
    else assert.notEqual(entry.art_status, 'missing', entry.id);
  }
});

test('les compteurs se recalculent depuis les records, les fiches et les tentatives actuels, sans nombre V13 figé', () => {
  const summary = app.summarize(data), c = data.counts;
  assert.equal(c.entries, summary.entries); assert.equal(c.legacy_entries, base.entries.length); assert.equal(c.new_entries, 0);
  assert.equal(c.unique_png_assets, summary.assets); assert.equal(c.legacy_png_assets, previous.all_assets.length);
  assert.equal(c.new_png_assets, records.length); assert.equal(c.unique_png_assets, previous.all_assets.length + records.length);
  assert.equal(c.illustrated_entries, summary.illustrated); assert.equal(c.missing_images, summary.missing);
  assert.equal(c.newly_illustrated_entries, summary.illustrated - base.counts.illustrated_entries);
  assert.equal(c.corrected_existing_entries, new Set(records.filter(r => r.corrects_historical_asset).map(r => r.entity_id)).size);
  assert.equal(c.generation_calls, journal.length);
  assert.equal(c.generation_successes, journal.filter(j => j.status === 'fulfilled').length);
  assert.equal(c.generation_rejections, journal.filter(j => j.status === 'rejected').length);
  assert.deepEqual(manifest.counts, c);
  const byCategory = {};
  for (const entry of data.entries) byCategory[entry.category] = (byCategory[entry.category] || 0) + 1;
  assert.deepEqual(c.by_category, byCategory);
  for (const title of data.titles) {
    const entries = data.entries.filter(e => e.work_id === title.id);
    assert.equal(title.catalogued_entries, entries.length, title.id);
    assert.equal(title.illustrated_entries, entries.filter(e => e.assets.length).length, title.id);
    assert.equal(title.backlog_entry_count, entries.filter(e => !e.assets.length).length, title.id);
  }
  for (const key of ['certified_1_to_1_assets', 'new_animation_clips', 'independent_parallax_layers']) assert.equal(c[key], 0, key);
});

test('le filtre Nouveautés inclut exactement les fiches portant un asset V13, y compris les corrections', () => {
  const latest = app.filterEntries(data.entries, { latestOnly: true });
  setEqual(latest.map(e => e.id), records.map(r => r.entity_id));
  assert.ok(latest.every(e => e.assets.some(a => a.generation_wave === 13)));
  const untouched = data.entries.filter(e => !e.assets.some(a => a.generation_wave === 13));
  assert.ok(untouched.every(e => !app.matches(e, { latestOnly: true })));
  for (const category of Object.keys(data.counts.by_category)) {
    setEqual(app.filterEntries(data.entries, { latestOnly: true, category }).map(e => e.id), latest.filter(e => e.category === category).map(e => e.id));
  }
  assert.equal(app.filterEntries(data.entries, { latestOnly: true, missingOnly: true }).length, 0);
  for (const record of records.filter(r => r.corrects_historical_asset)) assert.ok(latest.some(e => e.id === record.entity_id), record.entity_id);
});

test('les données embarquées hors ligne sont exactement le JSON V13 et la page charge leur bon nom global', () => {
  const context = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'prototype/universe_v13/catalog.js'), 'utf8'), context);
  assert.deepEqual(JSON.parse(JSON.stringify(context.window.HALO_UNIVERSE_V13)), data);
  const html = fs.readFileSync(path.join(ROOT, 'prototype/halo_universe_v13.html'), 'utf8');
  assert.match(html, /src="universe_v13\/catalog\.js"/); assert.match(html, /src="universe_v13\/app\.js"/);
  assert.ok(html.indexOf('universe_v13/catalog.js') < html.indexOf('universe_v13/app.js'));
  assert.match(html, /id="latest-only"/); assert.match(html, /Fidélité 1:1 non certifiée/);
});

test('les sept profils de projectile décrivent un laboratoire partiel et gardent les limites du jeu complet', () => {
  const supported = new Set(['frag', 'plasma', 'spike', 'needler', 'dynamo', 'spike_fragment', 'supercombine']);
  const bound = projectiles.entries.filter(e => e.prototype_rule_binding);
  setEqual(bound.map(e => e.prototype_rule_binding.profile), [...supported]);
  assert.match(projectiles.rules.runtime_status, /partial|subset|partiel|prototype|isolated/i, 'en-tête V13 : sous-ensemble implémenté, pas héritage « tout non implémenté »');
  for (const entry of projectiles.entries) {
    const global = entryById.get(entry.id); assert.ok(global, entry.id);
    for (const key of ['assets', 'preferred_asset_id', 'art_status', 'implementation_status', 'prototype_rule_binding']) assert.deepEqual(entry[key], global[key], `${entry.id}:${key}`);
    if (!entry.prototype_rule_binding) continue;
    const binding = entry.prototype_rule_binding;
    assert.equal(binding.scope, 'isolated_projectile_laboratory'); assert.equal(binding.balance_origin, 'original_2d_adaptation'); assert.equal(binding.simulation_hz, 60);
    assert.ok(fs.existsSync(path.join(ROOT, binding.source))); assert.ok(fs.existsSync(path.join(ROOT, binding.page)));
    assert.match(entry.implementation_status, /laboratoire/i); assert.match(entry.implementation_status, /encore à produire|non implément|partiel/i);
  }
});

test('les nouvelles tâches ont des preuves présentes sans transformer une pose en jeu terminé', () => {
  assert.equal(tasks.count, tasks.tasks.length); assert.equal(new Set(tasks.tasks.map(t => t.id)).size, tasks.tasks.length);
  assert.match(tasks.status_semantics, /sous-ensemble|partiel/); assert.match(tasks.status_semantics, /sans validation du jeu complet/);
  const newTasks = tasks.tasks.filter(t => t.id.startsWith('v13_projectiles::'));
  assert.ok(newTasks.length > 0);
  for (const task of newTasks) {
    assert.equal(task.status, 'prototype_implemented'); assert.ok(task.limits?.length);
    for (const evidence of task.evidence) assert.ok(fs.existsSync(path.join(ROOT, evidence)), evidence);
  }
  for (const record of records) {
    const art = tasks.tasks.find(t => t.id === `${record.entity_id}::art`);
    assert.ok(art, record.entity_id); assert.ok(art.evidence.includes(record.path));
    assert.equal(art.status, entryById.get(record.entity_id).art_status);
  }
});

test('les routes locales et nouvelles entrées du catalogue pointent vers des fichiers livrés', () => {
  const page = path.join(ROOT, 'prototype/halo_universe_v13.html');
  const html = fs.readFileSync(page, 'utf8');
  for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const url = match[1]; if (url.startsWith('#') || /^https?:/.test(url)) continue;
    const file = path.resolve(path.dirname(page), url.split('#')[0]);
    assert.ok(file.startsWith(ROOT + path.sep), url); assert.ok(fs.existsSync(file), url);
  }
  assert.match(html, /href="halo_projectiles_v13\.html"/);
  assert.match(html, /href="halo_originals_v13\.html"/);
  assert.match(html, /href="\.\.\/docs\/HALO_COMBATS_BIBLE_V13\.md"/);
});
