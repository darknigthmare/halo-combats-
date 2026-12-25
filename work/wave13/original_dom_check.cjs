/* Focused DOM contract simulation. This does not run a browser or render CSS. */
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const root = path.resolve(__dirname, '../..');
let document;

class Element {
  constructor(tag, id) {
    this.tagName = tag; this.id = id; this.children = []; this.handlers = {};
    this.attributes = {}; this._text = ''; this.value = ''; this.hidden = false; this.isConnected = true;
  }
  set textContent(value) { this._text = String(value); this.children = []; }
  get textContent() { return this._text + this.children.map(child => child.textContent).join(''); }
  append(...nodes) { for (const n of nodes) this.children.push(typeof n === 'string' ? new Text(n) : n); }
  replaceChildren(...nodes) { this._text = ''; this.children = []; this.append(...nodes); }
  setAttribute(key, value) { this.attributes[key] = value; }
  addEventListener(type, fn) { (this.handlers[type] ??= []).push(fn); }
  emit(type) { for (const fn of this.handlers[type] ?? []) fn({ preventDefault() {} }); }
  focus() { document.activeElement = this; }
  showModal() { this.open = true; }
  close() { this.open = false; this.emit('close'); }
}
class Text { constructor(value) { this.textContent = value; } }
const elements = new Map();
document = {
  activeElement: null,
  getElementById(id) { if (!elements.has(id)) elements.set(id, new Element('div', id)); return elements.get(id); },
  createElement: tag => new Element(tag), createTextNode: value => new Text(value)
};
const dataPath = path.join(root, 'data/original_expansion_v13.json');
const appPath = path.join(root, 'prototype/originals_v13/app.js');
const dataText = fs.readFileSync(dataPath, 'utf8');
const appText = fs.readFileSync(appPath, 'utf8');
document.getElementById('category').value = 'all';
const context = { window: { HaloOriginalsV13Data: JSON.parse(dataText) }, document };
vm.createContext(context);
vm.runInContext(appText, context);
const get = id => document.getElementById(id);
const checks = [];
function ok(condition, message) { assert.ok(condition, message); checks.push(message); }
function changeCategory(category) { get('category').value = category; get('search').value = ''; get('category').emit('change'); }
function search(text) { get('search').value = text; get('search').emit('input'); }
function collect(element, predicate) {
  return (element.children ?? []).flatMap(child => [...(predicate(child) ? [child] : []), ...collect(child, predicate)]);
}
function firstButton() { return collect(get('cards'), item => item.tagName === 'button')[0]; }

ok(get('cards').children.length === 50, 'all fifty dossiers render');
ok(get('produced-images').textContent === '0', 'zero produced images remains visible');
changeCategory('fighters');
ok(get('cards').children.length === 10, 'fighter filter');
search('ODST');
ok(get('cards').children.length === 1 && get('cards').textContent.includes('Dalia Rook'), 'equipment and species search');
const opener = firstButton(); opener.emit('click');
ok(get('detail').open && get('detail-body').textContent.includes('Aucun bouclier énergétique'), 'fighter detail preserves equipment limits');
ok(collect(get('detail-body'), item => item.className === 'move').length === 4, 'four special techniques displayed');
get('close-detail').emit('click');
ok(!get('detail').open && document.activeElement === opener, 'close returns focus to invoking button');
search("Ral 'Nerevam");
ok(get('cards').children.length === 1, 'straight apostrophe matches typographic name');
changeCategory('stages');
ok(get('cards').children.length === 20, 'stage filter');
firstButton().emit('click');
ok(get('detail-body').textContent.includes('Couches et accessoires') && get('detail-body').textContent.includes('Accessoires :'), 'stage-specific detail branch renders');
get('close-detail').emit('click');
changeCategory('bosses'); search('Mantis');
ok(get('cards').children.length === 1, 'boss chassis search');
firstButton().emit('click');
ok(collect(get('detail-body'), item => item.className === 'phase').length === 3 && get('detail-body').textContent.includes('Route sans projectile'), 'boss phases and proposed melee route render');
get('close-detail').emit('click');
changeCategory('enemy_roles');
ok(get('cards').children.length === 10, 'enemy filter');
firstButton().emit('click');
ok(get('detail-body').textContent.includes('Comportement prévu'), 'enemy-specific detail branch renders');
get('close-detail').emit('click');
search('zzzzzz-no-match');
ok(get('cards').children.length === 0 && !get('empty-state').hidden, 'empty result state');
get('clear-search').emit('click');
ok(get('cards').children.length === 10 && get('clear-search').disabled && document.activeElement === get('search'), 'clear resets results and returns input focus');

const digest = value => crypto.createHash('sha256').update(value).digest('hex');
const result = {
  status: 'passed', checks: checks.length, scope: 'DOM contract simulation, actual app.js and real expansion data',
  verified: checks, files: { app_sha256: digest(appText), data_sha256: digest(dataText) },
  not_verified: ['native browser dialog behavior', 'CSS layout', 'visual rendering', 'touch devices']
};
fs.writeFileSync(path.join(__dirname, 'original_dom_validation.json'), JSON.stringify(result, null, 2) + '\n');
console.log(JSON.stringify(result, null, 2));
