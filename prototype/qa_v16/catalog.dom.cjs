/* Catalogue acceptance through its real DOM event handlers.
 * This is a simulated DOM contract, not Chromium/CSS/device validation.
 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const ROOT = path.resolve(__dirname, '../..');
const files = ['prototype/halo_universe_v16.html', 'prototype/universe_v16/catalog.js', 'prototype/universe_v16/app.js'];
const input = Object.fromEntries(files.map(file => [file, fs.readFileSync(path.join(ROOT, file), 'utf8')]));
const html = input[files[0]], checks = [];
const check = (name, value) => { assert.ok(value, name); checks.push(name); };

class Element {
  constructor(tag = 'div', id = '') {
    this.tagName = tag.toUpperCase(); this.id = id; this.nodeType = 1; this.children = []; this.parentNode = null; this.attrs = {}; this.dataset = {}; this.events = {};
    this._text = ''; this.value = ''; this.className = ''; this.checked = false; this.hidden = false; this.disabled = false; this.open = false;
    this.classList = {
      add: (...names) => { this.className = [...new Set(this.className.split(/\s+/).filter(Boolean).concat(names))].join(' '); },
      remove: (...names) => { this.className = this.className.split(/\s+/).filter(n => n && !names.includes(n)).join(' '); },
      contains: name => this.className.split(/\s+/).includes(name)
    };
  }
  set textContent(value) { this._text = String(value); this.children = []; }
  get textContent() { return this._text + this.children.map(c => c.textContent || '').join(''); }
  get childElementCount() { return this.children.filter(c => c.nodeType === 1).length; }
  append(...children) {
    for (const child of children) {
      if (child.nodeType === 11) { this.append(...child.children); child.children = []; }
      else { this.children.push(child); child.parentNode = this; }
    }
  }
  replaceChildren(...children) { for (const child of this.children) child.parentNode = null; this.children = []; this._text = ''; this.append(...children); }
  remove() { if (this.parentNode) this.parentNode.children = this.parentNode.children.filter(c => c !== this); this.parentNode = null; }
  setAttribute(name, value) { this.attrs[name] = String(value); }
  addEventListener(type, cb) { (this.events[type] ||= []).push(cb); }
  dispatch(type, data = {}) { for (const fn of this.events[type] || []) fn(Object.assign({ target: this, detail: 0, preventDefault() {} }, data)); }
  showModal() { this.open = true; }
  close() { this.open = false; this.dispatch('close'); }
  getBoundingClientRect() { return { left: 0, top: 0, right: 1000, bottom: 800, width: 1000, height: 800 }; }
  scrollIntoView() {}
}
const elements = Object.fromEntries([...html.matchAll(/<([a-z][a-z0-9]*)\b[^>]*\bid="([^"]+)"[^>]*>/g)].map(m => [m[2], new Element(m[1], m[2])]));
for (const id of ['filter-title-select', 'filter-medium', 'filter-continuity', 'filter-status']) elements[id].value = 'all';
elements.sort.value = 'catalog'; elements.catalogue.hidden = true;
const categories = [...html.matchAll(/\bdata-category="([^"]+)"/g)].map(m => { const el = new Element('button'); el.dataset.category = m[1]; return el; });
const categoryCounts = [...html.matchAll(/\bdata-category-count="([^"]+)"/g)].map(m => { const el = new Element('span'); el.dataset.categoryCount = m[1]; return el; });
const document = {
  readyState: 'complete', body: new Element('body'),
  getElementById(id) { assert.ok(elements[id], `HTML control #${id} exists`); return elements[id]; },
  createElement: tag => new Element(tag), createTextNode: text => ({ nodeType: 3, textContent: String(text) }),
  createDocumentFragment() { const e = new Element('fragment'); e.nodeType = 11; return e; },
  querySelectorAll(selector) { if (selector === '[data-category]') return categories; if (selector === '[data-category-count]') return categoryCounts; throw new Error('Unsupported DOM selector ' + selector); },
  addEventListener() {}
};
let fetchCalls = 0;
const context = { document, location: { hash: '#nouveautes' }, URL, Intl, console, fetch() { fetchCalls++; throw new Error('Offline catalogue must not fetch'); } };
context.window = context;
vm.createContext(context);
vm.runInContext(input[files[1]], context, { filename: files[1] });
vm.runInContext(input[files[2]], context, { filename: files[2] });
const data = JSON.parse(JSON.stringify(context.HALO_UNIVERSE_V16));
const lookup = new Map(data.entries.map(e => [e.id, e]));
const latest = data.entries.filter(e => e.assets.some(a => a.generation_wave === 16));
const images = el => (el.tagName === 'IMG' ? [el] : []).concat((el.children || []).flatMap(images));
const visibleIds = () => elements.gallery.children.map(c => c.dataset.entryId);
const setEqual = (a, b) => JSON.stringify([...a].sort()) === JSON.stringify([...b].sort());
const reset = () => elements['reset-filters'].dispatch('click');
const change = (id, value) => { elements[id].value = value; elements[id].dispatch('change'); };
const search = query => { elements.search.value = query; elements.search.dispatch('input'); };
const latestOnly = value => { elements['latest-only'].checked = value; elements['latest-only'].dispatch('change'); };
const card = id => elements.gallery.children.find(c => c.dataset.entryId === id);
const showEntry = id => { reset(); search(id); assert.ok(card(id), id); card(id).dispatch('click'); };
let success = false;
try {
  check('ouverture hors ligne : les données embarquées initialisent l’interface et ses compteurs sans réseau', fetchCalls === 0 && elements['load-status'].hidden && !elements.catalogue.hidden && elements['stat-images'].textContent === String(data.counts.unique_png_assets) && elements['stat-entries'].textContent === String(data.entries.length));
  check('l’ancre #nouveautes active le filtre et ne montre que les fiches portant un PNG V16', elements['latest-only'].checked && setEqual(visibleIds(), latest.slice(0, 48).map(e => e.id)) && visibleIds().every(id => lookup.get(id).assets.some(a => a.generation_wave === 16)));

  latestOnly(false); const first = visibleIds(); elements['load-more'].dispatch('click'); const second = visibleIds();
  check('désactivation du filtre et pagination préservent les fiches historiques sans répétition', setEqual(first, data.entries.slice(0, 48).map(e => e.id)) && setEqual(second, data.entries.slice(0, 96).map(e => e.id)) && new Set(second).size === second.length);

  latestOnly(true); categories.find(c => c.dataset.category === 'costume').dispatch('click');
  check('la catégorie se combine au filtre du dernier lot par les vrais boutons', setEqual(visibleIds(), latest.filter(e => e.category === 'costume').slice(0, 48).map(e => e.id)) && categories.find(c => c.dataset.category === 'costume').attrs['aria-pressed'] === 'true');

  const chosen = latest.find(e => e.prototype_rule_binding && e.assets.length) || latest[0];
  assert.ok(chosen, 'au moins une nouvelle fiche pour ce lot');
  reset(); latestOnly(true); search(context.HaloUniverseCatalog.normalize(chosen.name).toUpperCase()); change('filter-title-select', chosen.work_id);
  check('recherche normalisée et filtre d’œuvre trouvent le sujet sans mélanger son incarnation', visibleIds().includes(chosen.id) && visibleIds().every(id => lookup.get(id).work_id === chosen.work_id));

  card(chosen.id).dispatch('click');
  const preferred = chosen.assets.find(a => a.id === chosen.preferred_asset_id) || chosen.assets[0];
  check('la fiche ouvre le PNG préféré entier, son incarnation propre, ses références et le statut de prototype limité', elements['entry-dialog'].open && elements['detail-name'].textContent === chosen.name && images(elements['detail-image'])[0]?.src === context.HaloUniverseCatalog.assetURL(preferred.path) && elements['asset-caption'].textContent.includes('Sans miroir') && (!preferred.source_version || elements['asset-caption'].textContent.includes('Incarnation du visuel : ' + preferred.source_version)) && elements['detail-sources'].children.every(a => /^https?:/.test(a.href)) && (!chosen.prototype_rule_binding || /Prototype V13 disponible/.test(elements['detail-facts'].textContent)));

  elements['dialog-close'].dispatch('click'); reset(); latestOnly(true); card(latest[0].id).dispatch('click');
  const firstName = elements['detail-name'].textContent;
  if (latest.length > 1) elements['next-entry'].dispatch('click');
  const secondName = elements['detail-name'].textContent;
  if (latest.length > 1) elements['previous-entry'].dispatch('click');
  elements['dialog-close'].dispatch('click');
  check('navigation de fiche et fermeture restent dans la sélection filtrée', firstName === latest[0].name && secondName === (latest[1] || latest[0]).name && elements['detail-name'].textContent === firstName && !elements['entry-dialog'].open && !document.body.classList.contains('dialog-open'));

  const variant = latest.find(e => e.assets.length > 1) || data.entries.find(e => e.assets.length > 1);
  assert.ok(variant, 'une fiche conserve plusieurs images');
  const snapshot = JSON.stringify(context.HALO_UNIVERSE_V16);
  showEntry(variant.id); change('asset-selector', '0');
  const image = images(elements['detail-image'])[0];
  const selectedHistorical = image?.src === context.HaloUniverseCatalog.assetURL(variant.assets[0].path);
  image.dispatch('error');
  check('sélection d’une variante historique et erreur d’image ne modifient jamais le catalogue', !elements['asset-selector-label'].hidden && selectedHistorical && images(elements['detail-image']).length === 0 && /Image liée indisponible/.test(elements['detail-image'].textContent) && JSON.stringify(context.HALO_UNIVERSE_V16) === snapshot);

  elements['dialog-close'].dispatch('click');
  const ethan = lookup.get('ethan_graves_raven');
  const ethanV01 = ethan.assets.findIndex(a => a.id === 'ethan_graves_raven_static_v01');
  const ethanV02 = ethan.assets.findIndex(a => a.id === 'ethan_graves_raven_clean_v02');
  assert.ok(ethanV01 >= 0 && ethanV02 >= 0, 'les deux versions d’Ethan sont présentes');
  showEntry(ethan.id);
  const initialCandidate = elements['detail-status'].textContent === 'Candidat' && images(elements['detail-image'])[0]?.src === context.HaloUniverseCatalog.assetURL(ethan.assets[ethanV02].path);
  change('asset-selector', String(ethanV01));
  const historicalCorrection = elements['detail-status'].textContent === 'À corriger' && elements['detail-status'].classList.contains('needs_correction') && images(elements['detail-image'])[0]?.src === context.HaloUniverseCatalog.assetURL(ethan.assets[ethanV01].path) && elements['asset-selector'].children[ethanV01].textContent.includes('À corriger');
  change('asset-selector', String(ethanV02));
  const restoredCandidate = elements['detail-status'].textContent === 'Candidat' && elements['detail-status'].classList.contains('candidate') && images(elements['detail-image'])[0]?.src === context.HaloUniverseCatalog.assetURL(ethan.assets[ethanV02].path) && elements['asset-selector'].children[ethanV02].textContent.includes('Candidat');
  check('Ethan V02 → V01 → V02 : le badge et les options suivent la revue du visuel sans changer le statut de la fiche', initialCandidate && historicalCorrection && restoredCandidate && ethan.art_status === 'candidate' && context.HaloUniverseCatalog.matches(ethan, {status: 'candidate'}) && !context.HaloUniverseCatalog.matches(ethan, {status: 'needs_correction'}) && JSON.stringify(context.HALO_UNIVERSE_V16) === snapshot);

  elements['dialog-close'].dispatch('click'); reset(); elements['missing-toggle'].dispatch('click');
  const missing = data.entries.filter(e => context.HaloUniverseCatalog.entryStatus(e) === 'missing');
  assert.ok(missing.length, 'le reste à produire est conservé');
  card(missing[0].id).dispatch('click');
  check('les manquants conservent une fiche consultable sans PNG fictif ni verrou de paiement', setEqual(visibleIds(), missing.slice(0, 48).map(e => e.id)) && images(elements['detail-image']).length === 0 && /VISUEL À PRODUIRE/.test(elements['detail-image'].textContent) && elements['detail-name'].textContent === missing[0].name);

  elements['dialog-close'].dispatch('click'); search('zzzz_catalogue_inexistant_v16');
  const empty = !elements['empty-state'].hidden && visibleIds().length === 0;
  elements['empty-reset'].dispatch('click');
  check('une recherche vide affiche un état explicite et sa réinitialisation restaure le catalogue', empty && elements['empty-state'].hidden && !elements['latest-only'].checked && elements['missing-toggle'].attrs['aria-pressed'] === 'false' && setEqual(visibleIds(), data.entries.slice(0, 48).map(e => e.id)));
  success = true;
} finally {
  const report = { version: 16, checkedAt: new Date().toISOString(), scope: 'DOM simulé : gestionnaires réels, filtres, fiches et navigation hors ligne ; aucun contrôle navigateur, CSS ou appareil', success, count: checks.length, checks: checks.map(name => ({ name, passed: true })), dataSnapshot: { entries: data.entries.length, pngs: data.counts.unique_png_assets, latestEntries: latest.length }, testedFiles: Object.fromEntries(files.map(file => [file, createHash('sha256').update(input[file]).digest('hex')])) };
  fs.writeFileSync(path.join(__dirname, 'catalog_dom_results.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify({ success, checks: checks.length, snapshot: report.dataSnapshot }, null, 2));
}
