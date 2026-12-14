/* Headless DOM contract + real Canvas rasterization. NOT a browser layout test.
 * Uses the bundled @napi-rs/canvas only for this acceptance harness.
 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const { createHash } = require('node:crypto');
const { createCanvas, ImageData } = require('@napi-rs/canvas');
const { PNG } = require('pngjs');
const root = path.resolve(__dirname, '../..');
const html = fs.readFileSync(path.join(root, 'prototype/halo_projectiles_v13.html'), 'utf8');
const checks = [];
const check = (name, value) => { assert.ok(value, name); checks.push(name); };
class Element {
  constructor(id = '') { this.id = id; this.value = ''; this.checked = false; this.hidden = false; this.disabled = false; this.dataset = {}; this.textContent = ''; this.firstChild = { textContent: '' }; this.children = []; this.events = {}; this.attrs = {}; this.classList = { toggle() {}, add() {}, remove() {} }; }
  addEventListener(type, cb) { (this.events[type] ||= []).push(cb); }
  dispatch(type, data = {}) { for (const fn of this.events[type] || []) fn(Object.assign({ target: this, detail: 0, preventDefault() {} }, data)); }
  setAttribute(name, value) { this.attrs[name] = value; }
  append(...children) { this.children.push(...children); }
  replaceChildren(...children) { this.children = children; }
  matches(selector) { return selector.split(',').includes(this.tag || ''); }
  focus() {}
  setPointerCapture() {}
}
const ids = Object.fromEntries([...html.matchAll(/\bid="([^"]+)"/g)].map(m => [m[1], new Element(m[1])]));
ids['target-kind'].value = 'combatant'; ids['target-kind'].tag = 'select'; ids.aim.value = '-13'; ids.aim.tag = 'input';
const weaponButtons = [...html.matchAll(/data-weapon="([^"]+)"/g)].map(m => { const e = new Element(); e.dataset.weapon = m[1]; e.tag = 'button'; return e; });
const moveButtons = ['left', 'right'].map(direction => { const e = new Element(); e.dataset.hold = direction; e.tag = 'button'; return e; });
const canvas = createCanvas(1200, 560), raster = canvas.getContext('2d');
const drawCalls = [];
const drawing = new Proxy(raster, {
  get(target, prop) { const value = target[prop]; if (typeof value !== 'function') return value; return (...args) => { if (prop === 'drawImage') { drawCalls.push({ arguments: args.length, width: args[3], height: args[4] }); args[0] = args[0].bitmap; } return value.apply(target, args); }; },
  set(target, prop, value) { target[prop] = value; return true; }
});
ids.arena.width = 1200; ids.arena.height = 560; ids.arena.getContext = () => drawing;
ids.arena.getBoundingClientRect = () => ({ left: 0, top: 0, width: 1200, height: 560 });
const document = {
  hidden: false, events: {},
  getElementById(id) { assert.ok(ids[id], `HTML element #${id} exists`); return ids[id]; },
  querySelectorAll(selector) { if (selector === '[data-weapon]') return weaponButtons; if (selector === '[data-hold]') return moveButtons; throw new Error('Unimplemented selector ' + selector); },
  createElement() { return new Element(); }, createTextNode(value) { return { textContent: value }; },
  addEventListener(type, cb) { (this.events[type] ||= []).push(cb); }
};
const pendingImages = [];
class LocalImage {
  constructor() { this.bitmap = null; this.complete = false; this.naturalWidth = 0; this.naturalHeight = 0; }
  set src(value) {
    pendingImages.push(new Promise((resolve, reject) => {
      try {
        // The packaged Skia build lacks a PNG decoder. Decode its unchanged bytes
        // with pngjs and hand exact RGBA pixels to a native canvas image source.
        const png = PNG.sync.read(fs.readFileSync(path.resolve(root, 'prototype', value)));
        this.bitmap = createCanvas(png.width, png.height);
        this.bitmap.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(png.data), png.width, png.height), 0, 0);
        this.complete = true; this.naturalWidth = png.width; this.naturalHeight = png.height;
        queueMicrotask(() => { if (this.onload) this.onload(); resolve(); });
      } catch (error) { reject(error); }
    }));
  }
}
const sandbox = { document, HTMLElement: Element, Image: LocalImage, console, Math, Date, JSON, Set, Number, Boolean, String, Object, Array };
sandbox.window = sandbox; sandbox.globalThis = sandbox; sandbox.events = {};
sandbox.addEventListener = (type, cb) => { (sandbox.events[type] ||= []).push(cb); };
sandbox.requestAnimationFrame = () => {};
vm.createContext(sandbox);
const files = ['prototype/projectiles_v13/rules.js', 'prototype/projectiles_v13/assets.js', 'prototype/projectiles_v13/app.js'];
for (const file of files) vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), sandbox, { filename: file });
(async () => {
  await Promise.all(pendingImages);
  const app = sandbox.HaloProjectilesLab; app.setAuto(false);
  check('application initializes against every declared HTML control', Boolean(app));
  check('all local PNG bindings decode with real image bytes', Object.values(app.getImages()).every(i => i.ready && !i.failed));
  ids.fire.dispatch('click'); app.advance(90);
  check('fire button invokes a damaging M9 trajectory and updates HUD text', app.getState().stats.damage > 0 && ids['hud-damage'].textContent !== '0');
  ids.reset.dispatch('click'); weaponButtons.find(b => b.dataset.weapon === 'plasma').dispatch('click'); ids.fire.dispatch('click'); ids.pause.dispatch('click');
  const frozen = JSON.stringify(app.getState()); app.advance(120);
  check('pause control freezes all rule state and displays the paused overlay', JSON.stringify(app.getState()) === frozen && !ids['paused-overlay'].hidden && ids.fire.disabled);
  ids.resume.dispatch('click'); app.advance(90);
  check('resume control resolves the existing attached plasma grenade', app.getState().stats.sticks === 1 && app.getState().stats.damage > 0);
  weaponButtons.find(b => b.dataset.weapon === 'needler').dispatch('click'); ids.reset.dispatch('click'); app.aim(830, 412); app.advance(100, { fire: true });
  check('equipment card selection, real Needler hits and counter display agree', app.getState().stats.supercombines > 0 && Number(ids['stat-super'].textContent) > 0 && weaponButtons.find(b => b.dataset.weapon === 'needler').attrs['aria-pressed'] === 'true');
  app.advance(10); ids.reload.dispatch('click'); app.advance(60);
  check('reload control updates the actual magazine from a finite reserve', app.getState().sources.chief_infinite.ammo.needler === 20 && app.getState().sources.chief_infinite.reserve < 60);
  ids['target-kind'].value = 'vehicle'; ids['target-kind'].dispatch('change'); app.aim(830, 432); ids.fire.dispatch('click'); app.advance(80);
  check('target selector resets the round and excludes nonliving needle stacks', app.getState().targets[0].kind === 'vehicle' && app.getState().stats.damage === 0 && app.getState().stacks.length === 0);
  ids['target-kind'].value = 'combatant'; ids['target-kind'].dispatch('change'); ids.cover.checked = true; ids.cover.dispatch('change'); app.aim(830, 412); ids.fire.dispatch('click'); app.advance(80);
  check('cover toggle changes the real collision geometry', app.getState().obstacles.length === 1 && app.getState().events.some(e => e.type === 'needle_absorbed'));
  for (const callback of sandbox.events.keydown) callback({ key: '3', target: ids.arena, repeat: false, preventDefault() {} });
  check('numbered keyboard selection dispatches the same equipment state', app.getState().selected === 'spike');
  ids.cover.checked = false; ids.cover.dispatch('change'); ids.aim.value = '-18'; ids.aim.dispatch('input'); ids.fire.dispatch('click'); app.advance(85);
  check('all raster sprites are drawn complete, with positive dimensions and without clipping or mirrors', drawCalls.length > 10 && drawCalls.every(c => c.arguments === 5 && c.width > 0 && c.height > 0));
  fs.writeFileSync(path.join(__dirname, 'projectiles_canvas.png'), canvas.toBuffer('image/png'));
  weaponButtons.find(b => b.dataset.weapon === 'dynamo').dispatch('click'); ids.reset.dispatch('click'); app.aim(830, 250); ids.fire.dispatch('click'); app.advance(150);
  check('new Dynamo card loads its V13 sprite and its real field causes spaced damage', app.getImages().dynamo.ready && app.getState().stats.dynamoPulses > 0 && app.getState().stats.damage > 0);
  fs.writeFileSync(path.join(__dirname, 'projectiles_dynamo_canvas.png'), canvas.toBuffer('image/png'));
  app.advance(120); const afterField = app.getState().stats.damage; app.advance(120);
  check('Dynamo user flow ends its field without additional delayed damage', app.getState().projectiles.length === 0 && app.getState().stats.damage === afterField);
  const report = { version: 13, checkedAt: new Date().toISOString(), scope: 'DOM event contract with real native Canvas rasterization; no browser, CSS/layout or mobile device verification', success: true, checks: checks.map(name => ({ name, passed: true })), count: checks.length, drawCalls: drawCalls.length, files: Object.fromEntries(files.map(file => [file, createHash('sha256').update(fs.readFileSync(path.join(root, file))).digest('hex')])) };
  fs.writeFileSync(path.join(__dirname, 'projectiles_dom_results.json'), JSON.stringify(report, null, 2) + '\n');
  console.log(JSON.stringify({ success: true, checks: checks.length, drawCalls: drawCalls.length }, null, 2));
})().catch(error => { console.error(error); process.exitCode = 1; });
