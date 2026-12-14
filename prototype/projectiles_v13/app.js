(function () {
  'use strict';
  const R = window.HaloProjectileRules, A = window.HaloProjectileAssets;
  const $ = id => document.getElementById(id);
  const canvas = $('arena'), ctx = canvas.getContext('2d');
  const state = R.createState();
  const held = { left: false, right: false, fire: false };
  const images = {}, failed = new Set();
  let auto = true, accumulator = 0, lastTime = 0, eventSignature = '', lastNotice = '';
  const eventLabels = {
    emitted: 'Projectile émis', bounced: 'Rebond', stuck: 'Grenade attachée', detonated: 'Détonation',
    damage: 'Dégâts', needle_attached: 'Cristal planté', needle_rejected: 'Cible sans accumulation',
    needle_absorbed: 'Cristal arrêté par le couvert', supercombine: 'SUPERCOMBINE', target_ko: 'Cible hors combat',
    reloaded: 'Chargeur renouvelé', reload_started: 'Rechargement', expired: 'Projectile dissipé',
    attachment_dropped: 'Grenade déposée après disparition de la cible', source_changed: 'Émetteur changé',
    source_ko: 'Émetteur hors combat', round_ended: 'Exercice terminé', dynamo_armed: 'Champ Dynamo armé', dynamo_pulse: 'Impulsion électrique'
  };
  const failureLabels = { frozen: 'L’exercice est en pause.', owner_ko: 'Émetteur hors combat.', cooldown: 'L’équipement récupère.', reloading: 'Rechargement en cours.', magazine_empty: 'Chargeur vide. Appuyez sur R pour recharger.', no_grenade: 'Stock épuisé. Lancez un nouvel exercice pour vous ravitailler.', reserve_empty: 'Réserve épuisée. Lancez un nouvel exercice.', magazine_full: 'Le chargeur est déjà plein.', busy: 'Attendez la récupération de l’équipement.' };
  function notice(message) {
    if (message === lastNotice) return;
    lastNotice = message;
    $('status').textContent = message;
  }
  function loadImages() {
    for (const [key, spec] of Object.entries(A.assets)) {
      const img = new Image();
      img.onload = () => { draw(); };
      img.onerror = () => { failed.add(key); notice('Une image est indisponible : un repère de collision la remplace.'); draw(); };
      img.src = A.base + spec.path;
      images[key] = img;
    }
  }
  function select(kind) {
    if (!R.WEAPONS[kind]) return;
    state.selected = kind;
    held.fire = false;
    document.querySelectorAll('[data-weapon]').forEach(button => {
      const chosen = button.dataset.weapon === kind;
      button.classList.toggle('active', chosen); button.setAttribute('aria-pressed', String(chosen));
    });
    $('weapon-description').textContent = A.descriptions[kind];
    $('fire').firstChild.textContent = kind === 'needler' ? 'Tirer ' : 'Lancer ';
    notice(A.descriptions[kind]);
    render();
  }
  function fire() {
    const outcome = R.fire(state);
    if (!outcome.ok) notice(failureLabels[outcome.code] || outcome.code);
    else notice(state.selected === 'needler' ? 'Cristal émis. Maintenez le tir pour cumuler les impacts.' : 'Grenade lancée. Observez sa trajectoire et sa fusée.');
    render();
    return outcome;
  }
  function reload() {
    const outcome = R.reload(state);
    notice(outcome.ok ? 'Rechargement du Needler : 1 seconde.' : failureLabels[outcome.code] || outcome.code);
    render();
    return outcome;
  }
  function reset() {
    const selected = state.selected, aim = state.player.aim;
    R.endRound(state);
    R.restart(state, { targetKind: $('target-kind').value, movingTarget: $('moving-target').checked, obstacle: $('cover').checked });
    state.selected = selected; state.player.aim = aim;
    clearHeld(); accumulator = 0; eventSignature = '';
    notice('Nouvel exercice : cible, stocks et projectiles réinitialisés.');
    render();
  }
  function clearHeld() { held.left = false; held.right = false; held.fire = false; }
  function pause(value) {
    state.paused = value === undefined ? !state.paused : Boolean(value);
    clearHeld(); accumulator = 0;
    notice(state.paused ? 'Pause : les trajectoires, fusées et récupérations sont gelées.' : 'Exercice repris.');
    render();
  }
  function aimAtPointer(event) {
    const rect = canvas.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width * canvas.width;
    const y = (event.clientY - rect.top) / rect.height * canvas.height;
    R.setAim(state, x, y);
    const degrees = state.player.aim * 180 / Math.PI;
    $('aim').value = Math.max(-80, Math.min(80, degrees));
    draw();
  }
  function imgReady(key) { const i = images[key]; return i?.complete && i.naturalWidth > 0; }
  function wholeSprite(key, x, y, size, anchor, angle) {
    if (!imgReady(key)) return false;
    const spec = A.assets[key], b = spec.bbox, img = images[key];
    const dimension = anchor === 'feet' ? b[3] - b[1] : Math.max(b[2] - b[0], b[3] - b[1]);
    const scale = size / dimension;
    ctx.save(); ctx.translate(x, y); ctx.rotate(angle || 0);
    const by = anchor === 'feet' ? b[3] : (b[1] + b[3]) / 2;
    // Draw the complete PNG; bbox only sets a proportional scale and origin.
    // No source clipping and no negative scale / automatic horizontal mirror.
    ctx.drawImage(img, -(b[0] + b[2]) / 2 * scale, -by * scale, img.naturalWidth * scale, img.naturalHeight * scale);
    ctx.restore();
    return true;
  }
  function text(label, x, y, size, color, align) {
    ctx.font = `${size || 12}px system-ui`; ctx.textAlign = align || 'left'; ctx.fillStyle = color || '#adc5cc'; ctx.fillText(label, x, y);
  }
  function backdrop() {
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    gradient.addColorStop(0, '#081a27'); gradient.addColorStop(1, '#112c38'); ctx.fillStyle = gradient; ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = '#7396a510'; ctx.lineWidth = 1;
    for (let x = 0; x < canvas.width; x += 60) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, R.WORLD.floor); ctx.stroke(); }
    for (let y = 10; y < R.WORLD.floor; y += 60) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(canvas.width, y); ctx.stroke(); }
    ctx.fillStyle = '#08202a'; ctx.fillRect(0, R.WORLD.floor, canvas.width, canvas.height - R.WORLD.floor);
    ctx.strokeStyle = '#73a6b0'; ctx.beginPath(); ctx.moveTo(0, R.WORLD.floor + 1); ctx.lineTo(canvas.width, R.WORLD.floor + 1); ctx.stroke();
    for (let x = 50; x < canvas.width; x += 100) {
      ctx.strokeStyle = '#6f9ca652'; ctx.beginPath(); ctx.moveTo(x, R.WORLD.floor + 1); ctx.lineTo(x, R.WORLD.floor + 9); ctx.stroke();
      text(String(x), x, R.WORLD.floor + 28, 9, '#648e9b', 'center');
    }
    text('CHAMP DE TIR / SIMULATION LATÉRALE', 28, 34, 11, '#9cc5d1');
    text('CIBLES D’EXERCICE ORIGINALES', canvas.width - 28, 34, 10, '#729caa', 'right');
    for (const box of state.obstacles) {
      ctx.fillStyle = '#24434f'; ctx.fillRect(box.x, box.y, box.w, box.h);
      ctx.strokeStyle = '#7098a4'; ctx.strokeRect(box.x + .5, box.y + .5, box.w - 1, box.h - 1);
      ctx.strokeStyle = '#cfb873'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(box.x, box.y); ctx.lineTo(box.x + box.w, box.y); ctx.stroke();
      text('COUVERT', box.x + box.w / 2, box.y - 14, 9, '#cfb873', 'center');
    }
  }
  function drawTarget(target) {
    if (!target.active) return;
    const box = R.targetRect(target);
    const color = target.alive ? '#edb76a' : '#697c85';
    ctx.save(); ctx.globalAlpha = target.alive ? 1 : .45;
    ctx.strokeStyle = color; ctx.fillStyle = target.alive ? '#e5aa3f15' : '#9aafba14'; ctx.lineWidth = 2;
    if (target.kind === 'combatant') {
      ctx.beginPath(); ctx.arc(target.x, box.y + 16, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(target.x - 20, box.y + 36); ctx.lineTo(target.x + 20, box.y + 36); ctx.lineTo(target.x + 14, box.y + 77); ctx.lineTo(target.x + 20, target.y); ctx.lineTo(target.x + 4, target.y); ctx.lineTo(target.x, box.y + 84); ctx.lineTo(target.x - 4, target.y); ctx.lineTo(target.x - 20, target.y); ctx.lineTo(target.x - 14, box.y + 77); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(target.x - 20, box.y + 39); ctx.lineTo(target.x - 25, box.y + 66); ctx.moveTo(target.x + 20, box.y + 39); ctx.lineTo(target.x + 25, box.y + 66); ctx.stroke();
    } else {
      ctx.fillRect(box.x, box.y, box.w, box.h); ctx.strokeRect(box.x, box.y, box.w, box.h);
      ctx.beginPath(); ctx.moveTo(box.x, box.y); ctx.lineTo(box.x + box.w, box.y + box.h); ctx.moveTo(box.x + box.w, box.y); ctx.lineTo(box.x, box.y + box.h); ctx.stroke();
      if (target.kind === 'vehicle') {
        for (const dx of [-45, 45]) { ctx.beginPath(); ctx.arc(target.x + dx, target.y - 7, 11, 0, Math.PI * 2); ctx.fillStyle = '#122a35'; ctx.fill(); ctx.stroke(); }
      }
    }
    ctx.fillStyle = '#0a1e28'; ctx.fillRect(target.x - 45, box.y - 28, 90, 5);
    ctx.fillStyle = color; ctx.fillRect(target.x - 45, box.y - 28, 90 * target.hp / target.maxHp, 5);
    const labels = { combatant: 'COMBATTANT', vehicle: 'VÉHICULE', structure: 'STRUCTURE' };
    text(target.alive ? labels[target.kind] : 'HORS COMBAT', target.x, box.y - 41, 10, color, 'center');
    if ($('hitboxes').checked) { ctx.setLineDash([5, 5]); ctx.strokeStyle = '#ff927d'; ctx.strokeRect(box.x, box.y, box.w, box.h); }
    ctx.restore();
    const stacks = state.stacks.filter(s => s.targetId === target.id);
    let visibleNeedles = 0;
    for (const stack of stacks) for (const needle of stack.needles) {
      wholeSprite('needler', target.x + needle.dx, target.y + needle.dy, 24, 'center', -.14);
      visibleNeedles++;
    }
    if (visibleNeedles) text(`${visibleNeedles} / ${R.WEAPONS.needler.threshold} CRISTAUX`, target.x, box.y - 60, 11, '#f2b1ed', 'center');
  }
  function drawAim() {
    const p = state.player, def = R.WEAPONS[state.selected];
    const ox = p.x + Math.cos(p.aim) * 34, oy = p.y - 78 + Math.sin(p.aim) * 34;
    ctx.strokeStyle = '#a2e8de55'; ctx.setLineDash([3, 7]); ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(ox, oy);
    let x = ox, y = oy, vx = Math.cos(p.aim) * def.speed, vy = Math.sin(p.aim) * def.speed;
    for (let i = 0; i < (state.selected === 'needler' ? 16 : 85); i++) {
      vy += def.gravity; x += vx; y += vy;
      if (y >= R.WORLD.floor || x < 0 || x > R.WORLD.width || y < 0) break;
      ctx.lineTo(x, y);
    }
    ctx.stroke(); ctx.setLineDash([]);
    ctx.strokeStyle = '#a2e8de'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(ox, oy, 5, 0, Math.PI * 2); ctx.stroke();
  }
  function drawProjectile(p) {
    const color = { frag: '#e5bd75', plasma: '#99cfff', spike: '#e6a668', needler: '#ef98e4', shrapnel: '#e9c4a0', dynamo: '#8de8fa' }[p.kind];
    if (p.kind === 'shrapnel') {
      // Technical shard indicator while the independent production PNG is missing.
      ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(p.x - p.vx * .45, p.y - p.vy * .45); ctx.stroke(); return;
    }
    const angle = ['needler', 'spike'].includes(p.kind) ? p.attachment ? 0 : Math.atan2(p.vy, p.vx) : 0;
    if (!wholeSprite(p.kind, p.x, p.y, p.kind === 'spike' ? 47 : p.kind === 'needler' ? 33 : 25, 'center', angle)) {
      ctx.strokeStyle = color; ctx.beginPath(); ctx.arc(p.x, p.y, p.radius + 3, 0, Math.PI * 2); ctx.stroke();
    }
    if (p.fuseRemaining !== null && p.fuseRemaining !== undefined) {
      const fraction = Math.max(0, p.fuseRemaining / R.WEAPONS[p.kind].fuse);
      ctx.strokeStyle = color; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(p.x, p.y, 18, -Math.PI / 2, -Math.PI / 2 + fraction * Math.PI * 2); ctx.stroke();
    }
    if (p.kind === 'dynamo' && p.nextPulseTick !== null) {
      ctx.strokeStyle = '#8de8fa30'; ctx.lineWidth = 1; ctx.setLineDash([3, 8]); ctx.beginPath(); ctx.arc(p.x, p.y, R.WEAPONS.dynamo.fieldRadius, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
    }
    if ($('hitboxes').checked) { ctx.strokeStyle = '#ff927d'; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2); ctx.stroke(); }
  }
  function draw() {
    backdrop();
    for (const target of state.targets) drawTarget(target);
    if (!wholeSprite('chief', state.player.x, state.player.y, 153, 'feet', 0)) {
      ctx.strokeStyle = '#a2e8de'; ctx.strokeRect(state.player.x - 19, state.player.y - 116, 38, 116);
    }
    text('ÉMETTEUR · POSE FIXE', state.player.x, state.player.y - 169, 10, '#a2e8de', 'center');
    drawAim();
    for (const projectile of state.projectiles) drawProjectile(projectile);
    for (const effect of state.effects) {
      const progress = 1 - effect.remaining / effect.lifetime;
      const color = effect.type === 'supercombine' ? '237,144,236' : ['plasma', 'dynamo'].includes(effect.type) ? '141,202,255' : '235,185,111';
      ctx.fillStyle = `rgba(${color},${(1 - progress) * .16})`; ctx.strokeStyle = `rgba(${color},${(1 - progress) * .8})`; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(effect.x, effect.y, effect.radius * (.4 + progress * .6), 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
  }
  function updateHud() {
    const owner = state.sources[state.activeSourceId], def = R.WEAPONS[state.selected];
    $('hud-weapon').textContent = def.name;
    $('hud-ammo').textContent = state.selected === 'needler' ? `${owner.ammo.needler} / ${owner.reserve}${owner.reloading ? ' · recharge' : ''}` : `${owner.ammo[state.selected]} / ${def.capacity}`;
    $('hud-target').textContent = state.targets[0].alive ? `${state.targets[0].hp.toLocaleString('fr-FR')} PV` : 'Hors combat';
    $('hud-damage').textContent = state.stats.damage.toLocaleString('fr-FR');
    $('stat-impacts').textContent = state.stats.impacts; $('stat-bounces').textContent = state.stats.bounces;
    $('stat-sticks').textContent = state.stats.sticks; $('stat-super').textContent = state.stats.supercombines;
    $('sim-time').textContent = (state.tick / R.HZ).toFixed(2).replace('.', ',') + ' s';
    $('pause').firstChild.textContent = state.paused ? 'Reprendre ' : 'Pause ';
    $('paused-overlay').hidden = !state.paused;
    const degrees = Math.round(state.player.aim * 180 / Math.PI);
    $('aim-value').textContent = `${Math.abs(degrees)}° ${degrees < 0 ? 'vers le haut' : 'vers le bas'}`;
    $('reload').disabled = state.selected !== 'needler' || state.paused || Boolean(owner.reloading) || owner.ammo.needler >= def.capacity || owner.reserve < 1;
    $('fire').disabled = state.paused || !owner.alive || owner.ammo[state.selected] <= 0 || Boolean(owner.reloading);
    const latest = state.events.at(-1), signature = `${state.events.length}/${latest?.tick}/${latest?.type}/${state.stats.damage}`;
    if (signature !== eventSignature) {
      eventSignature = signature;
      const events = state.events.filter(e => !['emitted', 'expired'].includes(e.type)).slice(-10).reverse();
      const list = $('event-log'); list.replaceChildren();
      if (!events.length) { const li = document.createElement('li'); li.textContent = 'Prêt à tirer.'; list.append(li); }
      for (const e of events) {
        const li = document.createElement('li'), time = document.createElement('time');
        time.textContent = (e.tick / R.HZ).toFixed(2) + ' s'; li.append(time);
        li.append(document.createTextNode((eventLabels[e.type] || e.type) + (e.amount ? ` · ${e.amount} PV` : e.count ? ` · ${e.count}` : ''))); list.append(li);
      }
      if (latest?.type === 'target_ko') notice('Cible hors combat. Lancez un nouvel exercice pour poursuivre.');
      else if (latest?.type === 'supercombine') notice('Supercombine : le compteur de cristaux a été consommé une seule fois.');
      else if (latest?.type === 'reloaded') notice('Needler rechargé.');
    }
  }
  function render() { updateHud(); draw(); }
  function frame(time) {
    if (!lastTime) lastTime = time;
    const elapsed = Math.min((time - lastTime) / 1000, .1); lastTime = time;
    if (auto && !state.paused) {
      accumulator += elapsed;
      while (accumulator >= 1 / R.HZ) {
        R.step(state, 1, { move: Number(held.right) - Number(held.left), fire: held.fire && state.selected === 'needler' });
        accumulator -= 1 / R.HZ;
      }
    }
    render();
    window.requestAnimationFrame(frame);
  }
  document.querySelectorAll('[data-weapon]').forEach(button => button.addEventListener('click', () => select(button.dataset.weapon)));
  $('reset').addEventListener('click', reset); $('pause').addEventListener('click', () => pause()); $('resume').addEventListener('click', () => pause(false));
  $('reload').addEventListener('click', reload);
  $('aim').addEventListener('input', () => { state.player.aim = Number($('aim').value) * Math.PI / 180; render(); });
  for (const id of ['target-kind', 'moving-target', 'cover']) $(id).addEventListener('change', reset);
  $('hitboxes').addEventListener('change', draw);
  for (const button of document.querySelectorAll('[data-hold]')) {
    button.addEventListener('pointerdown', event => { event.preventDefault(); held[button.dataset.hold] = true; button.setPointerCapture(event.pointerId); });
    for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) button.addEventListener(name, () => { held[button.dataset.hold] = false; });
    button.addEventListener('click', event => { if (!event.detail) { R.step(state, 10, { move: button.dataset.hold === 'right' ? 1 : -1 }); render(); } });
  }
  $('fire').addEventListener('pointerdown', event => { event.preventDefault(); $('fire').setPointerCapture(event.pointerId); fire(); held.fire = state.selected === 'needler'; });
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) $('fire').addEventListener(name, () => { held.fire = false; });
  $('fire').addEventListener('click', event => { if (!event.detail) fire(); });
  canvas.addEventListener('pointermove', aimAtPointer);
  canvas.addEventListener('pointerdown', event => { event.preventDefault(); canvas.focus({ preventScroll: true }); canvas.setPointerCapture(event.pointerId); aimAtPointer(event); fire(); held.fire = state.selected === 'needler'; });
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture']) canvas.addEventListener(name, () => { held.fire = false; });
  const isEditing = target => target instanceof HTMLElement && (target.matches('input,select,textarea') || target.isContentEditable);
  window.addEventListener('keydown', event => {
    if (isEditing(event.target)) return;
    const key = event.key.toLowerCase();
    if (key === ' ' && event.target instanceof HTMLElement && event.target.matches('button,summary,a')) return;
    if (['arrowleft', 'arrowright', ' ', 'q', 'a', 'd', 'p', 'r', '1', '2', '3', '4', '5'].includes(key)) event.preventDefault();
    if (key === 'arrowleft' || key === 'q' || key === 'a') held.left = true;
    else if (key === 'arrowright' || key === 'd') held.right = true;
    else if (key === ' ') { if (!event.repeat) fire(); held.fire = state.selected === 'needler'; }
    else if (!event.repeat && key === 'p') pause();
    else if (!event.repeat && key === 'r') reload();
    else if (!event.repeat && /^[1-5]$/.test(key)) select(['frag', 'plasma', 'spike', 'needler', 'dynamo'][Number(key) - 1]);
  });
  window.addEventListener('keyup', event => {
    const key = event.key.toLowerCase();
    if (['arrowleft', 'q', 'a'].includes(key)) held.left = false;
    if (['arrowright', 'd'].includes(key)) held.right = false;
    if (key === ' ') held.fire = false;
  });
  window.addEventListener('blur', () => { pause(true); });
  document.addEventListener('visibilitychange', () => { if (document.hidden) pause(true); });
  // Read-only snapshots + real controls for reproducible browser acceptance scenarios.
  // advance() advances only actual rules; it cannot inject a hit or award a result.
  window.HaloProjectilesLab = {
    getState: () => R.getSnapshot(state), getImages: () => Object.fromEntries(Object.keys(images).map(key => [key, { ready: imgReady(key), failed: failed.has(key) }])),
    setAuto(value) { auto = Boolean(value); accumulator = 0; }, select, fire, reload, reset, pause,
    aim(x, y) { R.setAim(state, x, y); render(); },
    advance(frames, controls) { R.step(state, frames, controls); render(); return R.getSnapshot(state); }
  };
  loadImages(); select('frag'); render(); window.requestAnimationFrame(frame);
})();
