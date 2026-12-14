'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const R = require('../projectiles_v13/rules.js');
const A = require('../projectiles_v13/assets.js');
const source = s => s.sources[s.activeSourceId];
const target = s => s.targets[0];
const fire = (s, kind) => { const out = R.fire(s, kind); assert.ok(out.ok, out.code); return s.projectiles.find(p => p.id === out.projectileId); };
const stillGrenade = (s, kind, x = 830, y = 425) => { const p = fire(s, kind); p.x = x; p.y = y; p.vx = 0; p.vy = 0; p.atRest = true; return p; };
function hitNeedle(s) {
  if (source(s).cooldown) R.step(s, source(s).cooldown);
  const p = fire(s, 'needler'); p.targetId = null;
  p.x = target(s).x - 90; p.y = target(s).y - target(s).h / 2; p.vx = 180; p.vy = 0;
  R.step(s, 1);
}

test('all displayed PNG bindings resolve; the authored sources and projectile IDs remain explicit', () => {
  for (const spec of Object.values(A.assets)) {
    assert.ok(fs.existsSync(path.resolve(__dirname, '../..', spec.path)), spec.path);
    assert.ok(spec.bbox[0] >= 0 && spec.bbox[3] <= spec.height);
  }
  const catalogue = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../../data/projectiles_v10.json')));
  for (const def of Object.values(R.WEAPONS)) assert.ok(catalogue.entries.some(e => e.id === def.catalogId));
});

test('swept collision catches a fast crystal crossing a thin target in one frame', () => {
  const s = R.createState(); target(s).x = 500; target(s).w = 8;
  const p = fire(s, 'needler'); p.targetId = null; p.x = 100; p.y = 410; p.vx = 900; p.vy = 0;
  R.step(s, 1);
  assert.equal(target(s).hp, 1392); assert.equal(s.projectiles.length, 0); assert.equal(s.stacks[0].needles.length, 1);
  R.step(s, 20); assert.equal(target(s).hp, 1392);
});

test('the first wall blocks a fast shot before a target behind it', () => {
  const s = R.createState({ obstacle: true }); s.obstacles[0].w = 3;
  const p = fire(s, 'needler'); p.targetId = null; p.x = 100; p.y = 410; p.vx = 1000; p.vy = 0;
  R.step(s, 1);
  assert.equal(target(s).hp, 1400); assert.equal(s.stacks.length, 0); assert.equal(s.projectiles.length, 0);
  assert.ok(s.events.some(e => e.type === 'needle_absorbed'));
});

test('invalid input, cooldown and an exhausted grenade stock never spend extra ammunition', () => {
  const s = R.createState(); assert.equal(R.fire(s, 'invented').ok, false);
  fire(s, 'frag'); assert.equal(R.fire(s, 'frag').code, 'cooldown'); assert.equal(source(s).ammo.frag, 1);
  R.step(s, R.WEAPONS.frag.cooldown); fire(s, 'frag'); R.step(s, R.WEAPONS.frag.cooldown);
  assert.equal(R.fire(s, 'frag').code, 'no_grenade'); assert.equal(source(s).ammo.frag, 0);
  assert.equal(s.stats.spent.frag, 2); assert.equal(R.setAim(s, NaN, 0).ok, false);
});

test('reload waits for the full duration, transfers only the remaining reserve and refuses concurrent fire', () => {
  const s = R.createState(); source(s).ammo.needler = 0; source(s).reserve = 3;
  assert.ok(R.reload(s).ok); assert.equal(R.fire(s, 'frag').code, 'reloading');
  R.step(s, 59); assert.equal(source(s).ammo.needler, 0); assert.equal(source(s).reserve, 3);
  R.step(s, 1); assert.equal(source(s).ammo.needler, 3); assert.equal(source(s).reserve, 0);
  assert.equal(R.reload(s).code, 'reserve_empty');
});

test('M9 detonates once at the fuse deadline and retains no damaging body afterward', () => {
  const s = R.createState(); stillGrenade(s, 'frag');
  R.step(s, 89); assert.equal(s.stats.detonations, 0); assert.equal(target(s).hp, 1400);
  R.step(s, 1); assert.equal(s.stats.detonations, 1); assert.equal(s.projectiles.length, 0); const hp = target(s).hp;
  assert.ok(hp < 1400); R.step(s, 180); assert.equal(target(s).hp, hp); assert.equal(s.stats.detonations, 1);
});

test('M9 resolves a ground rebound without sinking through the collision plane', () => {
  const s = R.createState(); const p = fire(s, 'frag'); p.x = 400; p.y = 460; p.vx = 4; p.vy = 10;
  R.step(s, 1); assert.equal(p.bounces, 1); assert.ok(p.y < R.WORLD.floor - p.radius); assert.ok(p.vy < 0);
  R.step(s, 89); assert.equal(s.stats.detonations, 1);
});

test('a launched grenade keeps its source and damage credit across a tag', () => {
  const s = R.createState(); const p = stillGrenade(s, 'frag');
  assert.ok(R.setActiveSource(s, 'range_partner').ok);
  R.step(s, 90); assert.equal(p.sourceId, 'chief_infinite');
  assert.ok(s.events.filter(e => e.type === 'damage').every(e => e.sourceId === 'chief_infinite'));
  assert.equal(s.sources.chief_infinite.ammo.frag, 1); assert.equal(source(s).ammo.frag, 2);
});

test('an emitted grenade survives owner KO without allowing its owner to fire or resurrect', () => {
  const s = R.createState(); stillGrenade(s, 'frag'); assert.ok(R.defeatSource(s, 'chief_infinite').ok);
  assert.equal(R.fire(s, 'frag').code, 'owner_ko'); R.step(s, 90);
  assert.ok(target(s).hp < 1400); assert.equal(source(s).alive, false); assert.equal(s.stats.emitted, 1);
});

test('pause and cinematic freeze all timers, positions, ammo and damage', () => {
  for (const flag of ['paused', 'cinematic']) {
    const s = R.createState({ movingTarget: true }); fire(s, 'spike'); R.step(s, 10); s[flag] = true;
    const snapshot = R.getSnapshot(s); R.step(s, 200, { move: 1, fire: true });
    assert.deepEqual(s, snapshot); assert.equal(R.fire(s, 'frag').code, 'frozen');
    s[flag] = false; R.step(s, 1); assert.equal(s.tick, snapshot.tick + 1);
  }
});

test('CU32 spike fuse never starts in flight and lifetime expiry does not invent an airburst', () => {
  const s = R.createState(); const p = fire(s, 'spike'); p.x = 500; p.y = 80; p.vx = 0; p.vy = 0; p.age = 359;
  assert.equal(p.fuseRemaining, null); R.step(s, 1);
  assert.equal(s.projectiles.length, 0); assert.equal(s.stats.detonations, 0);
  assert.ok(s.events.some(e => e.type === 'expired' && e.exploded === false));
});

test('spike receives a full 72-frame fuse at contact and emits one group of twelve fragments', () => {
  const s = R.createState(); const p = fire(s, 'spike'); p.x = 400; p.y = 460; p.vx = 0; p.vy = 3;
  R.step(s, 1); assert.equal(p.attachment.type, 'surface'); assert.equal(p.fuseRemaining, 72);
  R.step(s, 71); assert.equal(s.stats.detonations, 0); assert.equal(p.fuseRemaining, 1);
  R.step(s, 1); assert.equal(s.stats.detonations, 1); assert.equal(s.projectiles.filter(p => p.kind === 'shrapnel').length, 12);
  R.step(s, 50); assert.equal(s.stats.detonations, 1); assert.equal(s.projectiles.length, 0); assert.equal(Object.keys(s.groups).length, 0);
});

test('a late spike contact completes its fuse even if its flight lifetime is then exceeded', () => {
  const s = R.createState(); const p = fire(s, 'spike'); p.x = 400; p.y = 460; p.vx = 0; p.vy = 3; p.age = 358;
  R.step(s, 1); assert.equal(p.fuseRemaining, 72);
  R.step(s, 72); assert.equal(s.stats.detonations, 1);
});

test('plasma follows the actual target offset and drops at its last location when the target disappears', () => {
  const s = R.createState(); const p = fire(s, 'plasma'); p.x = 700; p.y = 410; p.vx = 180; p.vy = 0;
  R.step(s, 1); assert.equal(p.attachment.type, 'target'); const x = p.x, fuse = p.fuseRemaining;
  target(s).x += 41; R.step(s, 1); assert.equal(p.x, x + 41); assert.equal(p.fuseRemaining, fuse - 1);
  target(s).active = false; R.step(s, 1); assert.equal(p.attachment, null); assert.equal(p.x, x + 41);
  assert.equal(p.fuseRemaining, fuse - 2); assert.ok(s.events.some(e => e.type === 'attachment_dropped'));
});

test('plasma sticks to a vehicle target but bounces off a structural surface', () => {
  for (const kind of ['vehicle', 'structure']) {
    const s = R.createState({ targetKind: kind }), p = fire(s, 'plasma'); p.x = 650; p.y = 430; p.vx = 300; p.vy = 0;
    R.step(s, 1);
    if (kind === 'vehicle') assert.equal(p.attachment.type, 'target');
    else { assert.equal(p.attachment, null); assert.equal(p.bounces, 1); }
  }
});

test('Needler consumes exactly one seven-crystal stack and does not repeat its supercombine', () => {
  const s = R.createState();
  for (let i = 0; i < 6; i++) hitNeedle(s);
  assert.equal(s.stats.supercombines, 0); assert.equal(s.stacks[0].needles.length, 6);
  hitNeedle(s); assert.equal(s.stats.supercombines, 1); assert.equal(s.stacks.length, 0);
  const hp = target(s).hp; R.step(s, 180); assert.equal(s.stats.supercombines, 1); assert.equal(target(s).hp, hp);
});

test('Needler counters are separated by source and cannot combine across two teammates', () => {
  const s = R.createState();
  for (let i = 0; i < 3; i++) hitNeedle(s);
  R.setActiveSource(s, 'range_partner'); for (let i = 0; i < 4; i++) hitNeedle(s);
  assert.equal(s.stats.supercombines, 0); assert.equal(s.stacks.length, 2);
  R.setActiveSource(s, 'chief_infinite'); for (let i = 0; i < 4; i++) hitNeedle(s);
  assert.equal(s.stats.supercombines, 1); assert.equal(s.stacks.length, 1); assert.equal(s.stacks[0].sourceId, 'range_partner');
  assert.ok(s.events.filter(e => e.type === 'supercombine').every(e => e.sourceId === 'chief_infinite'));
});

test('individual crystals expire on their own deadline; another hit cannot refresh the old stack', () => {
  const s = R.createState(); hitNeedle(s); const firstExpiry = s.stacks[0].needles[0].expires;
  R.step(s, 60); hitNeedle(s); assert.equal(s.stacks[0].needles.length, 2);
  R.step(s, firstExpiry - s.tick); assert.equal(s.stacks[0].needles.length, 1);
  R.step(s, 120); assert.equal(s.stacks.length, 0); assert.equal(s.stats.supercombines, 0);
});

test('crystals never stick, home or accumulate on vehicle and structure targets', () => {
  for (const kind of ['vehicle', 'structure']) {
    const s = R.createState({ targetKind: kind });
    const first = fire(s, 'needler'); assert.equal(first.targetId, null); first.alive = false; R.step(s, 6);
    hitNeedle(s); assert.equal(s.stacks.length, 0); assert.equal(s.stats.supercombines, 0); assert.equal(target(s).hp, 1400);
    assert.ok(s.events.some(e => e.type === 'needle_rejected'));
  }
});

test('friendly targets are excluded from homing, attachment and damage', () => {
  const s = R.createState(); target(s).teamId = 'blue';
  const p = fire(s, 'needler'); assert.equal(p.targetId, null); p.targetId = null; p.x = 700; p.y = 410; p.vx = 180;
  R.step(s, 10); assert.equal(s.stacks.length, 0); assert.equal(target(s).hp, 1400);
  stillGrenade(s, 'frag'); R.step(s, 90); assert.equal(target(s).hp, 1400);
});

test('target KO clears accumulated crystals and prevents posthumous supercombines', () => {
  const s = R.createState(); hitNeedle(s); target(s).hp = 8; hitNeedle(s);
  assert.equal(target(s).alive, false); assert.equal(s.stacks.length, 0); assert.equal(s.stats.supercombines, 0);
  R.step(s, 200); assert.equal(target(s).hp, 0);
});

test('spike burst and fragments share one bounded per-target damage budget', () => {
  const s = R.createState(), p = fire(s, 'spike');
  p.x = target(s).x; p.y = target(s).y - target(s).h / 2; p.vx = p.vy = 0;
  p.attachment = { type: 'target', id: target(s).id, dx: 0, dy: -target(s).h / 2 }; p.fuseRemaining = 1;
  R.step(s, 2);
  const dealt = 1400 - target(s).hp;
  assert.equal(dealt, R.WEAPONS.spike.damageCap);
  const events = s.events.filter(e => e.type === 'damage');
  assert.equal(events.reduce((sum, e) => sum + e.amount, 0), dealt);
  assert.ok(events.every(e => e.groupId === p.id && e.sourceId === p.sourceId));
});

test('solid cover blocks radial damage as well as a direct projectile', () => {
  const s = R.createState(); s.obstacles = [{ id: 'solid', x: 620, y: 200, w: 24, h: 270 }]; target(s).x = 690;
  stillGrenade(s, 'frag', 600, 412); R.step(s, 90);
  assert.equal(s.stats.detonations, 1); assert.equal(target(s).hp, 1400);
});

test('homing is bounded and disappears when its living target is removed', () => {
  const s = R.createState(); R.setAim(s, target(s).x, target(s).y - target(s).h / 2);
  const p = fire(s, 'needler'); assert.equal(p.targetId, target(s).id);
  const heading = Math.atan2(p.vy, p.vx); target(s).x = 400; target(s).y = 160;
  R.step(s, 1); assert.ok(Math.abs(Math.atan2(p.vy, p.vx) - heading) <= R.WEAPONS.needler.turnRate + 1e-8);
  target(s).active = false; R.step(s, 1); assert.equal(p.targetId, null);
});

test('step grouping is deterministic and state can be resumed from a plain JSON snapshot', () => {
  const a = R.createState({ movingTarget: true }), b = R.createState({ movingTarget: true });
  for (const s of [a, b]) { s.selected = 'needler'; R.setAim(s, 830, 412); }
  R.step(a, 100, { fire: true }); for (let i = 0; i < 100; i++) R.step(b, 1, { fire: true });
  assert.deepEqual(a, b);
  const resumed = JSON.parse(JSON.stringify(a)); R.step(a, 40); R.step(resumed, 40); assert.deepEqual(a, resumed);
});

test('round end clears every live entity and stack; a restart gets fresh IDs and supplies', () => {
  const s = R.createState(); hitNeedle(s); R.step(s, 6); const old = fire(s, 'plasma').id;
  R.endRound(s); assert.equal(s.projectiles.length, 0); assert.equal(s.stacks.length, 0); assert.equal(s.effects.length, 0); assert.deepEqual(s.groups, {});
  const tick = s.tick; R.step(s, 90); assert.equal(s.tick, tick); assert.equal(R.fire(s, 'frag').code, 'frozen');
  R.restart(s); const fresh = fire(s, 'plasma').id; assert.notEqual(fresh, old); assert.equal(s.round, 2); assert.equal(source(s).ammo.frag, 2);
});

test('a tag cancels an unfinished reload without consuming reserve or filling a magazine', () => {
  const s = R.createState(); source(s).ammo.needler = 4; R.reload(s); R.step(s, 40);
  R.setActiveSource(s, 'range_partner'); R.step(s, 100);
  assert.equal(s.sources.chief_infinite.ammo.needler, 4); assert.equal(s.sources.chief_infinite.reserve, 60); assert.equal(s.sources.chief_infinite.reloading, 0);
});

test('the controllable emitter cannot walk through the range cover', () => {
  const s = R.createState({ obstacle: true }); R.step(s, 300, { move: 1 });
  assert.ok(s.player.x + s.player.w / 2 <= s.obstacles[0].x);
  R.step(s, 300, { move: -1 }); assert.equal(s.player.x, 50);
});

test('Dynamo arms on contact, waits twelve frames and damages only at thirty-frame intervals', () => {
  const s = R.createState(), p = fire(s, 'dynamo');
  p.x = target(s).x - 60; p.y = 460; p.vx = 0; p.vy = 3;
  R.step(s, 1); assert.equal(p.nextPulseTick, s.tick + 12); const armed = s.tick;
  R.step(s, 11); assert.equal(s.stats.dynamoPulses, 0); assert.equal(target(s).hp, 1400);
  R.step(s, 1); assert.equal(s.stats.dynamoPulses, 1); const hp = target(s).hp; assert.ok(hp < 1400);
  R.step(s, 29); assert.equal(s.stats.dynamoPulses, 1); assert.equal(target(s).hp, hp);
  R.step(s, 1); assert.equal(s.stats.dynamoPulses, 2);
  assert.deepEqual(s.events.filter(e => e.type === 'dynamo_pulse').map(e => e.tick), [armed + 12, armed + 42]);
});

test('Dynamo expiry and pause bound its area damage and prevent a perpetual field', () => {
  const s = R.createState(), p = fire(s, 'dynamo'); p.x = 770; p.y = 460; p.vx = 0; p.vy = 3;
  R.step(s, 20); s.paused = true; const snapshot = R.getSnapshot(s); R.step(s, 300); assert.deepEqual(s, snapshot);
  s.paused = false; R.step(s, 160); assert.equal(s.projectiles.length, 0); assert.equal(s.stats.dynamoPulses, 6);
  const hp = target(s).hp; R.step(s, 300); assert.equal(target(s).hp, hp); assert.equal(s.effects.length, 0);
  assert.equal(s.stats.detonations, 0);
});

test('Dynamo field respects a solid obstruction and friendly-fire exclusion', () => {
  for (const blocked of [true, false]) {
    const s = R.createState(); target(s).x = 850;
    if (blocked) s.obstacles = [{ id: 'solid', x: 800, y: 200, w: 20, h: 270 }];
    else target(s).teamId = 'blue';
    const p = fire(s, 'dynamo'); p.x = 770; p.y = 460; p.vx = 0; p.vy = 3;
    R.step(s, 180); assert.equal(s.stats.dynamoPulses, 6); assert.equal(target(s).hp, 1400);
  }
});

test('Dynamo does not acquire an unsourced EMP status or detonate while still in flight', () => {
  const s = R.createState({ targetKind: 'vehicle' }), p = fire(s, 'dynamo'); p.x = 500; p.y = 80; p.vx = 0; p.vy = 0; p.age = 179;
  R.step(s, 1); assert.equal(s.stats.dynamoPulses, 0); assert.equal(s.projectiles.length, 0); assert.equal(target(s).disabled, undefined);
});
