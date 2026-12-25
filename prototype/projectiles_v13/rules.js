/* Halo Combats V13. Standalone projectile rules: browser + Node, no render dependency.
 * Infinite identities / CU32 behaviour; distances, damage and frame data are 2D design.
 * Every state is JSON serializable. One step = 1/60 s; no wall clock or randomness.
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.HaloProjectileRules = factory();
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  const HZ = 60;
  const WORLD = Object.freeze({ width: 1200, height: 560, floor: 470, gravity: 0.23 });
  const WEAPONS = Object.freeze({
    frag: Object.freeze({ catalogId: 'proj_frag_infinite', name: 'M9 · fragmentation', radius: 8, speed: 13, gravity: 0.23, lifetime: 90, fuse: 90, cooldown: 24, blastRadius: 145, damage: 260, capacity: 2 }),
    plasma: Object.freeze({ catalogId: 'proj_plasma_grenade_infinite', name: 'Grenade à plasma', radius: 8, speed: 13, gravity: 0.23, lifetime: 90, fuse: 90, cooldown: 24, blastRadius: 110, damage: 360, capacity: 2 }),
    spike: Object.freeze({ catalogId: 'proj_spike_infinite', name: 'Jovokada · pointes', radius: 8, speed: 13, gravity: 0.23, lifetime: 360, fuse: 72, cooldown: 24, blastRadius: 46, damage: 120, capacity: 2, fragments: 12, damageCap: 300 }),
    needler: Object.freeze({ catalogId: 'proj_needler_shard_infinite', name: 'Needler · cristal', radius: 3, speed: 18, gravity: 0, lifetime: 75, cooldown: 6, damage: 8, capacity: 20, reserve: 60, reload: 60, turnRate: 0.045, lockRange: 760, lockCone: 0.45, stackLifetime: 120, threshold: 7, superDamage: 350, superRadius: 85 }),
    dynamo: Object.freeze({ catalogId: 'proj_dynamo_infinite', name: 'Grenade dynamo', radius: 8, speed: 13, gravity: 0.23, lifetime: 180, cooldown: 24, capacity: 2, fieldRadius: 170, pulseInterval: 30, armDelay: 12, damage: 38 })
  });
  const clone = value => JSON.parse(JSON.stringify(value));
  const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
  const finite = value => typeof value === 'number' && Number.isFinite(value);
  const normalizeAngle = angle => Math.atan2(Math.sin(angle), Math.cos(angle));
  const result = (ok, code, extra) => Object.assign({ ok, code }, extra || {});

  function newSource(id, teamId) {
    return { id, teamId, alive: true, cooldown: 0, reloading: 0, ammo: { frag: 2, plasma: 2, spike: 2, needler: 20, dynamo: 2 }, reserve: 60 };
  }
  function newTarget(kind) {
    const shape = kind === 'vehicle' ? { w: 138, h: 76 } : kind === 'structure' ? { w: 96, h: 150 } : { w: 48, h: 116 };
    return { id: 'target-1', kind, teamId: 'red', x: 830, y: WORLD.floor, homeX: 830, w: shape.w, h: shape.h, hp: 1400, maxHp: 1400, alive: true, active: true, motion: false };
  }
  function createState(options) {
    const opts = options || {};
    const kind = ['combatant', 'vehicle', 'structure'].includes(opts.targetKind) ? opts.targetKind : 'combatant';
    const target = newTarget(kind);
    target.motion = Boolean(opts.movingTarget);
    return {
      version: 13, tick: 0, round: 1, ended: false, paused: false, cinematic: false,
      serial: 0, activeSourceId: 'chief_infinite', selected: 'frag',
      sources: { chief_infinite: newSource('chief_infinite', 'blue'), range_partner: newSource('range_partner', 'blue') },
      player: { x: 170, y: WORLD.floor, w: 38, h: 116, aim: -0.22 },
      targets: [target], obstacles: opts.obstacle ? [{ id: 'cover-1', x: 610, y: 310, w: 44, h: 160 }] : [],
      projectiles: [], stacks: [], effects: [], events: [], groups: {},
      stats: { emitted: 0, impacts: 0, bounces: 0, sticks: 0, detonations: 0, supercombines: 0, dynamoPulses: 0, damage: 0, spent: { frag: 0, plasma: 0, spike: 0, needler: 0, dynamo: 0 } }
    };
  }
  function emit(state, type, details) {
    const event = Object.assign({ tick: state.tick, type }, details || {});
    state.events.push(event);
    if (state.events.length > 120) state.events.shift();
    return event;
  }
  function source(state) { return state.sources[state.activeSourceId]; }
  function frozen(state) { return state.ended || state.paused || state.cinematic; }
  function targetRect(target) { return { x: target.x - target.w / 2, y: target.y - target.h, w: target.w, h: target.h }; }

  // Swept disk against an expanded AABB. Returns earliest time and outward normal.
  // This deliberately does not infer a hurtbox from a transparent PNG.
  function sweep(x0, y0, x1, y1, box, radius) {
    const r = radius || 0, dx = x1 - x0, dy = y1 - y0;
    const minX = box.x - r, maxX = box.x + box.w + r, minY = box.y - r, maxY = box.y + box.h + r;
    let near = -Infinity, far = Infinity, nx = 0, ny = 0;
    for (const [p, d, min, max, ax, ay] of [[x0, dx, minX, maxX, 1, 0], [y0, dy, minY, maxY, 0, 1]]) {
      if (Math.abs(d) < 1e-10) { if (p < min || p > max) return null; continue; }
      let a = (min - p) / d, b = (max - p) / d;
      const direction = d > 0 ? -1 : 1;
      if (a > b) [a, b] = [b, a];
      if (a > near) { near = a; nx = ax * direction; ny = ay * direction; }
      far = Math.min(far, b);
      if (near > far) return null;
    }
    if (near > 1 || far < 0 || !Number.isFinite(near)) return null;
    return { t: Math.max(0, near), nx, ny };
  }
  function environment(state) {
    return state.obstacles.concat([
      { id: 'floor', x: -40, y: WORLD.floor, w: WORLD.width + 80, h: 2000 },
      { id: 'left', x: -2000, y: -2000, w: 2000, h: 5000 },
      { id: 'right', x: WORLD.width, y: -2000, w: 2000, h: 5000 },
      { id: 'ceiling', x: -40, y: -2000, w: WORLD.width + 80, h: 2000 }
    ]);
  }
  function solidBetween(state, x0, y0, x1, y1) {
    return state.obstacles.some(box => { const hit = sweep(x0, y0, x1, y1, box, 0); return hit && hit.t < 0.999; });
  }
  function collision(state, p, x1, y1) {
    let best = null;
    const consider = (box, kind, object) => {
      const hit = sweep(p.x, p.y, x1, y1, box, p.radius);
      if (!hit) return;
      if (!best || hit.t < best.t - 1e-9) best = Object.assign(hit, { kind, object });
    };
    // Cover wins exact ties. A fast shot cannot tunnel through a wall to an enemy.
    for (const box of environment(state)) consider(box, 'surface', box);
    for (const target of state.targets) {
      if (!target.active || !target.alive || target.teamId === p.teamId || (p.hitTargetIds || []).includes(target.id)) continue;
      consider(targetRect(target), 'target', target);
    }
    return best;
  }
  function lockTarget(state, p, angle) {
    const def = WEAPONS.needler;
    return state.targets.filter(t => t.active && t.alive && t.kind === 'combatant' && t.teamId !== p.teamId)
      .map(t => ({ target: t, distance: Math.hypot(t.x - p.x, t.y - t.h / 2 - p.y), angle: Math.atan2(t.y - t.h / 2 - p.y, t.x - p.x) }))
      .filter(c => c.distance <= def.lockRange && Math.abs(normalizeAngle(c.angle - angle)) <= def.lockCone && !solidBetween(state, p.x, p.y, c.target.x, c.target.y - c.target.h / 2))
      .sort((a, b) => a.distance - b.distance || a.target.id.localeCompare(b.target.id))[0]?.target.id || null;
  }
  function setAim(state, x, y) {
    if (!finite(x) || !finite(y)) return result(false, 'invalid_aim');
    state.player.aim = Math.atan2(y - (state.player.y - 78), x - state.player.x);
    return result(true, 'aimed');
  }
  function fire(state, type) {
    if (frozen(state)) return result(false, 'frozen');
    const key = type || state.selected, def = WEAPONS[key], owner = source(state);
    if (!def) return result(false, 'unknown_projectile');
    if (!owner?.alive) return result(false, 'owner_ko');
    if (owner.reloading > 0) return result(false, 'reloading');
    if (owner.cooldown > 0) return result(false, 'cooldown');
    if (owner.ammo[key] <= 0) return result(false, key === 'needler' ? 'magazine_empty' : 'no_grenade');
    if (state.projectiles.length >= 192) return result(false, 'entity_limit');
    const angle = state.player.aim;
    const p = {
      id: `${state.round}:${++state.serial}`, catalogId: def.catalogId, kind: key,
      sourceId: owner.id, teamId: owner.teamId, spawnTick: state.tick,
      x: state.player.x + Math.cos(angle) * 34, y: state.player.y - 78 + Math.sin(angle) * 34,
      vx: Math.cos(angle) * def.speed, vy: Math.sin(angle) * def.speed,
      age: 0, radius: def.radius, alive: true, bounces: 0,
      fuseRemaining: ['frag', 'plasma'].includes(key) ? def.fuse : null, fuseStartedTick: null, nextPulseTick: null,
      attachment: null, normal: null, atRest: false, targetId: null, hitTargetIds: []
    };
    if (key === 'needler') p.targetId = lockTarget(state, p, angle);
    state.projectiles.push(p);
    owner.ammo[key]--; owner.cooldown = def.cooldown;
    state.stats.emitted++; state.stats.spent[key]++;
    emit(state, 'emitted', { projectileId: p.id, kind: key, sourceId: p.sourceId, targetId: p.targetId });
    return result(true, 'emitted', { projectileId: p.id });
  }
  function reload(state) {
    const owner = source(state);
    if (frozen(state)) return result(false, 'frozen');
    if (!owner?.alive) return result(false, 'owner_ko');
    if (owner.reloading > 0 || owner.cooldown > 0) return result(false, 'busy');
    if (owner.ammo.needler >= WEAPONS.needler.capacity) return result(false, 'magazine_full');
    if (owner.reserve <= 0) return result(false, 'reserve_empty');
    owner.reloading = WEAPONS.needler.reload;
    emit(state, 'reload_started', { sourceId: owner.id });
    return result(true, 'reload_started');
  }
  // Integration seam for a real tag controller: no launched projectile is re-owned.
  function setActiveSource(state, id) {
    if (frozen(state)) return result(false, 'frozen');
    if (!state.sources[id]?.alive) return result(false, 'source_unavailable');
    const previous = source(state);
    if (previous?.id === id) return result(false, 'already_active');
    if (previous) previous.reloading = 0;
    state.activeSourceId = id;
    emit(state, 'source_changed', { sourceId: id });
    return result(true, 'source_changed');
  }
  function defeatSource(state, id) {
    const owner = state.sources[id];
    if (!owner) return result(false, 'unknown_source');
    owner.alive = false; owner.reloading = 0;
    emit(state, 'source_ko', { sourceId: id });
    return result(true, 'source_ko');
  }
  function damage(state, target, amount, p, damageKind, groupId) {
    if (!target.active || !target.alive || target.teamId === p.teamId) return 0;
    let requested = Math.max(0, Math.round(amount));
    if (groupId) {
      const group = state.groups[groupId];
      if (!group) return 0;
      requested = Math.min(requested, Math.max(0, group.cap - (group.targets[target.id] || 0)));
      group.targets[target.id] = (group.targets[target.id] || 0) + requested;
    }
    const dealt = Math.min(target.hp, requested);
    if (!dealt) return 0;
    target.hp -= dealt; state.stats.damage += dealt;
    emit(state, 'damage', { targetId: target.id, sourceId: p.sourceId, projectileId: p.id, kind: damageKind, amount: dealt, groupId: groupId || null });
    if (target.hp <= 0) {
      target.alive = false;
      state.stacks = state.stacks.filter(s => s.targetId !== target.id);
      emit(state, 'target_ko', { targetId: target.id, sourceId: p.sourceId });
    }
    return dealt;
  }
  function radialDamage(state, p, radius, amount, kind, groupId) {
    for (const target of state.targets) {
      const rect = targetRect(target);
      const qx = clamp(p.x, rect.x, rect.x + rect.w), qy = clamp(p.y, rect.y, rect.y + rect.h);
      const distance = Math.hypot(qx - p.x, qy - p.y);
      if (distance > radius || solidBetween(state, p.x, p.y, qx, qy)) continue;
      const multiplier = Math.max(0.25, 1 - distance / radius);
      damage(state, target, amount * multiplier, p, kind, groupId);
    }
  }
  function effect(state, type, p, radius) {
    state.effects.push({ id: `effect:${p.id}:${state.tick}`, type, x: p.x, y: p.y, radius, remaining: 22, lifetime: 22 });
  }
  function detonate(state, p) {
    if (!p.alive) return;
    p.alive = false;
    const def = WEAPONS[p.kind];
    state.stats.detonations++;
    emit(state, 'detonated', { projectileId: p.id, sourceId: p.sourceId, kind: p.kind });
    effect(state, p.kind, p, def.blastRadius);
    if (p.kind !== 'spike') { radialDamage(state, p, def.blastRadius, def.damage, p.kind); return; }
    const groupId = p.id;
    state.groups[groupId] = { cap: def.damageCap, targets: {}, expires: state.tick + 32 };
    radialDamage(state, p, def.blastRadius, def.damage, 'spike_blast', groupId);
    // A stuck surface directs the fan away from itself; a body attachment sprays radially.
    const wall = p.attachment?.type === 'surface';
    const center = wall && p.normal ? Math.atan2(p.normal.y, p.normal.x) : 0;
    for (let i = 0; i < def.fragments; i++) {
      const angle = wall ? center - Math.PI * 0.44 + i / (def.fragments - 1) * Math.PI * 0.88 : i * Math.PI * 2 / def.fragments;
      state.projectiles.push({ id: `${p.id}:s${i}`, kind: 'shrapnel', sourceId: p.sourceId, teamId: p.teamId,
        catalogId: 'proj_spike_shrapnel_infinite', groupId, x: p.x + Math.cos(angle) * 10, y: p.y + Math.sin(angle) * 10,
        vx: Math.cos(angle) * 18, vy: Math.sin(angle) * 18, radius: 2, age: 0, alive: true, bounces: 0, hitTargetIds: [] });
    }
  }
  function stick(state, p, hit) {
    p.vx = 0; p.vy = 0; p.atRest = true; p.normal = { x: hit.nx, y: hit.ny };
    if (hit.kind === 'target') p.attachment = { type: 'target', id: hit.object.id, dx: p.x - hit.object.x, dy: p.y - hit.object.y };
    else p.attachment = { type: 'surface', id: hit.object.id };
    if (p.kind === 'spike' && p.fuseRemaining === null) { p.fuseRemaining = WEAPONS.spike.fuse; p.fuseStartedTick = state.tick; }
    state.stats.sticks++;
    emit(state, 'stuck', { projectileId: p.id, kind: p.kind, targetId: hit.object.id, sourceId: p.sourceId });
  }
  function attachNeedle(state, p, target) {
    p.alive = false;
    if (target.kind !== 'combatant') { emit(state, 'needle_rejected', { targetId: target.id, kind: target.kind, projectileId: p.id }); return; }
    damage(state, target, WEAPONS.needler.damage, p, 'needle');
    if (!target.alive) return;
    let stack = state.stacks.find(s => s.targetId === target.id && s.sourceId === p.sourceId);
    if (!stack) { stack = { targetId: target.id, sourceId: p.sourceId, teamId: p.teamId, needles: [] }; state.stacks.push(stack); }
    stack.needles.push({ id: p.id, expires: state.tick + WEAPONS.needler.stackLifetime, dx: p.x - target.x, dy: p.y - target.y });
    emit(state, 'needle_attached', { targetId: target.id, projectileId: p.id, sourceId: p.sourceId, count: stack.needles.length });
    if (stack.needles.length < WEAPONS.needler.threshold) return;
    state.stacks = state.stacks.filter(s => s !== stack);
    const origin = Object.assign({}, p, { x: target.x, y: target.y - target.h / 2 });
    state.stats.supercombines++;
    effect(state, 'supercombine', origin, WEAPONS.needler.superRadius);
    emit(state, 'supercombine', { projectileId: p.id, targetId: target.id, sourceId: p.sourceId, consumed: WEAPONS.needler.threshold });
    radialDamage(state, origin, WEAPONS.needler.superRadius, WEAPONS.needler.superDamage, 'supercombine');
  }
  function bounce(state, p, hit) {
    p.bounces++; state.stats.bounces++;
    const restitution = p.kind === 'shrapnel' ? 0.85 : 0.48;
    const dot = p.vx * hit.nx + p.vy * hit.ny;
    p.vx = (p.vx - 2 * dot * hit.nx) * restitution;
    p.vy = (p.vy - 2 * dot * hit.ny) * restitution;
    p.x += hit.nx * 0.06; p.y += hit.ny * 0.06;
    emit(state, 'bounced', { projectileId: p.id, kind: p.kind, surfaceId: hit.object.id, count: p.bounces });
    if (p.kind === 'shrapnel' && p.bounces > 1) p.alive = false;
    if (p.kind !== 'shrapnel' && hit.kind === 'surface' && hit.ny < 0 && (Math.abs(p.vy) < 0.7 || p.bounces >= 5)) {
      p.vx = 0; p.vy = 0; p.atRest = true;
    }
  }
  function updateProjectile(state, p) {
    if (!p.alive) return;
    p.age++;
    const def = WEAPONS[p.kind];
    if (p.attachment?.type === 'target') {
      const target = state.targets.find(t => t.id === p.attachment.id && t.active && t.alive);
      if (target) { p.x = target.x + p.attachment.dx; p.y = target.y + p.attachment.dy; }
      else {
        p.attachment = null; p.atRest = false; p.vx = 0; p.vy = 0;
        emit(state, 'attachment_dropped', { projectileId: p.id, kind: p.kind });
      }
    }
    if (p.kind === 'needler' && p.targetId) {
      const target = state.targets.find(t => t.id === p.targetId && t.active && t.alive && t.kind === 'combatant' && t.teamId !== p.teamId);
      if (target && !solidBetween(state, p.x, p.y, target.x, target.y - target.h / 2)) {
        const heading = Math.atan2(p.vy, p.vx), desired = Math.atan2(target.y - target.h / 2 - p.y, target.x - p.x);
        const turn = clamp(normalizeAngle(desired - heading), -def.turnRate, def.turnRate);
        p.vx = Math.cos(heading + turn) * def.speed; p.vy = Math.sin(heading + turn) * def.speed;
      } else p.targetId = null;
    }
    if (!p.attachment && !p.atRest) {
      p.vy += def?.gravity || 0;
      const nextX = p.x + p.vx, nextY = p.y + p.vy;
      const hit = collision(state, p, nextX, nextY);
      if (!hit) { p.x = nextX; p.y = nextY; }
      else {
        p.x += p.vx * hit.t; p.y += p.vy * hit.t;
        state.stats.impacts++;
        if (p.kind === 'needler') {
          if (hit.kind === 'target') attachNeedle(state, p, hit.object);
          else { p.alive = false; emit(state, 'needle_absorbed', { projectileId: p.id, surfaceId: hit.object.id }); }
        } else if (p.kind === 'shrapnel') {
          if (hit.kind === 'target') { damage(state, hit.object, 44, p, 'shrapnel', p.groupId); p.hitTargetIds.push(hit.object.id); p.alive = false; }
          else bounce(state, p, hit);
        } else if (p.kind === 'spike' || (p.kind === 'plasma' && hit.kind === 'target' && hit.object.kind !== 'structure')) stick(state, p, hit);
        else {
          if (p.kind === 'dynamo' && p.nextPulseTick === null) {
            p.nextPulseTick = state.tick + def.armDelay;
            emit(state, 'dynamo_armed', { projectileId: p.id, sourceId: p.sourceId, surfaceId: hit.object.id });
          }
          bounce(state, p, hit);
        }
      }
    }
    if (!p.alive) return;
    if (p.kind === 'dynamo' && p.nextPulseTick !== null && state.tick >= p.nextPulseTick && p.age < def.lifetime) {
      p.nextPulseTick += def.pulseInterval;
      state.stats.dynamoPulses++;
      emit(state, 'dynamo_pulse', { projectileId: p.id, sourceId: p.sourceId });
      radialDamage(state, p, def.fieldRadius, def.damage, 'dynamo_pulse');
      effect(state, 'dynamo', p, def.fieldRadius);
    }
    // A newly attached spike starts its full fuse now; a flight frame is not subtracted.
    if (p.fuseRemaining !== null && p.fuseRemaining !== undefined) {
      const justStuck = p.kind === 'spike' && p.fuseStartedTick === state.tick;
      if (!justStuck) p.fuseRemaining--;
      if (p.fuseRemaining <= 0) { detonate(state, p); return; }
    }
    if (p.age >= (def?.lifetime || 30) && !(p.kind === 'spike' && p.fuseRemaining !== null)) {
      p.alive = false;
      emit(state, 'expired', { projectileId: p.id, kind: p.kind, exploded: false });
    }
  }
  function step(state, frames, controls) {
    const count = frames === undefined ? 1 : frames;
    if (!Number.isInteger(count) || count < 0 || count > 36000) throw new RangeError('frames must be an integer from 0 to 36000');
    const input = controls || {};
    for (let n = 0; n < count; n++) {
      if (frozen(state)) break;
      state.tick++;
      for (const owner of Object.values(state.sources)) {
        if (owner.cooldown > 0) owner.cooldown--;
        if (owner.reloading > 0 && --owner.reloading === 0 && owner.alive) {
          const amount = Math.min(WEAPONS.needler.capacity - owner.ammo.needler, owner.reserve);
          owner.ammo.needler += amount; owner.reserve -= amount;
          emit(state, 'reloaded', { sourceId: owner.id, amount });
        }
      }
      if (source(state)?.alive) {
        const direction = clamp(Number(input.move) || 0, -1, 1);
        const candidate = clamp(state.player.x + direction * 3.5, 50, WORLD.width - 50);
        const crossingCover = state.obstacles.some(o => candidate + state.player.w / 2 > o.x && candidate - state.player.w / 2 < o.x + o.w);
        if (!crossingCover) state.player.x = candidate;
      }
      for (const target of state.targets) {
        if (target.motion && target.alive && target.active) {
          const phase = state.tick % 240;
          target.x = target.homeX + (phase <= 120 ? phase : 240 - phase) * 1.15;
        }
      }
      state.stacks = state.stacks.filter(stack => {
        const target = state.targets.find(t => t.id === stack.targetId && t.active && t.alive);
        if (!target) return false;
        stack.needles = stack.needles.filter(needle => needle.expires > state.tick);
        return stack.needles.length > 0;
      });
      for (const e of state.effects) e.remaining--;
      state.effects = state.effects.filter(e => e.remaining > 0);
      if (input.fire) fire(state);
      const pending = state.projectiles.slice();
      for (const p of pending) updateProjectile(state, p);
      state.projectiles = state.projectiles.filter(p => p.alive);
      for (const [id, group] of Object.entries(state.groups)) if (state.tick >= group.expires) delete state.groups[id];
    }
    return state;
  }
  function endRound(state) {
    state.ended = true; state.projectiles = []; state.stacks = []; state.effects = []; state.groups = {};
    for (const owner of Object.values(state.sources)) { owner.cooldown = 0; owner.reloading = 0; }
    emit(state, 'round_ended');
    return state;
  }
  function restart(state, options) {
    const next = createState(options);
    next.round = state.round + 1;
    for (const key of Object.keys(state)) delete state[key];
    Object.assign(state, next);
    return state;
  }
  function getSnapshot(state) { return clone(state); }
  return { HZ, WORLD, WEAPONS, createState, step, fire, reload, setAim, setActiveSource, defeatSource, endRound, restart, getSnapshot, targetRect, sweep };
});
