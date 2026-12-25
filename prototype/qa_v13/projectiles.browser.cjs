'use strict';
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { pathToFileURL } = require('node:url');
const { createHash } = require('node:crypto');
const root = path.resolve(__dirname, '../..');
const out = process.env.HALO_QA_OUTPUT_DIR || __dirname;
fs.mkdirSync(out, { recursive: true });
const checks = [], errors = [], failedRequests = [];
const files = ['prototype/halo_projectiles_v13.html', 'prototype/projectiles_v13/app.js', 'prototype/projectiles_v13/rules.js', 'prototype/projectiles_v13/assets.js', 'prototype/projectiles_v13/style.css'];
const check = (name, value) => { assert.ok(value, name); checks.push(name); };
const inspect = page => page.evaluate(() => HaloProjectilesLab.getState());
const advance = (page, frames, controls) => page.evaluate(([n, c]) => HaloProjectilesLab.advance(n, c), [frames, controls]);
(async function () {
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://local');
    if (url.pathname === '/favicon.ico') { res.writeHead(204); return res.end(); }
    const file = path.resolve(root, '.' + decodeURIComponent(url.pathname));
    if (!file.startsWith(root + path.sep) || !fs.existsSync(file) || !fs.statSync(file).isFile()) { res.writeHead(404); return res.end(); }
    res.setHeader('Content-Type', ({ '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.css': 'text/css', '.png': 'image/png' })[path.extname(file)] || 'text/plain');
    fs.createReadStream(file).pipe(res);
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}/prototype/halo_projectiles_v13.html`;
  let browser, success = false;
  try {
    browser = await chromium.launch({ ...(process.env.HALO_QA_CHROMIUM ? { executablePath: process.env.HALO_QA_CHROMIUM } : {}), headless: true, args: ['--no-sandbox'] });
    const context = await browser.newContext({ viewport: { width: 1365, height: 1100 }, deviceScaleFactor: 1 });
    const page = await context.newPage();
    page.on('pageerror', e => errors.push(e.message));
    page.on('requestfailed', r => failedRequests.push(r.url()));
    page.on('response', r => { if (r.status() >= 400) failedRequests.push(`${r.status()} ${r.url()}`); });
    await page.goto(base);
    await page.waitForFunction(() => window.HaloProjectilesLab && Object.values(HaloProjectilesLab.getImages()).every(i => i.ready));
    await page.evaluate(() => HaloProjectilesLab.setAuto(false));
    await page.locator('img').evaluateAll(imgs => Promise.all(imgs.map(img => img.decode())));
    check('desktop: all original PNGs decode and every canvas binding loads', await page.locator('img').evaluateAll(imgs => imgs.every(i => i.naturalWidth > 0)));
    check('desktop: no horizontal overflow', await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.screenshot({ path: path.join(out, 'projectiles_desktop.png'), fullPage: true });

    await page.locator('#fire').click();
    check('M9: real button spends one grenade', (await inspect(page)).sources.chief_infinite.ammo.frag === 1);
    await advance(page, 90);
    check('M9: real trajectory rebounds and damages the target', (await inspect(page)).stats.bounces > 0 && (await inspect(page)).stats.damage > 0);

    await page.locator('#reset').click(); await page.locator('[data-weapon="plasma"]').click(); await page.locator('#fire').click();
    await page.locator('#pause').click(); const paused = await inspect(page); await advance(page, 120);
    check('pause: visible overlay and unchanged projectile state', await page.locator('#paused-overlay').isVisible() && JSON.stringify(await inspect(page)) === JSON.stringify(paused));
    check('pause: fire control is unavailable', await page.locator('#fire').isDisabled());
    await page.locator('#resume').click(); await advance(page, 90);
    check('plasma: attached grenade detonates through the real input path', (await inspect(page)).stats.sticks === 1 && (await inspect(page)).stats.detonations === 1);

    await page.locator('[data-weapon="needler"]').click(); await page.locator('#reset').click();
    await page.evaluate(() => HaloProjectilesLab.aim(830, 412));
    await page.locator('#arena').focus(); await page.keyboard.down('Space'); await advance(page, 72, { fire: true }); await page.keyboard.up('Space');
    check('Needler: sustained input produces a supercombine with real swept hits', (await inspect(page)).stats.supercombines > 0 && (await inspect(page)).stats.damage > 350);
    check('Needler: live journal reports the supercombine', /SUPERCOMBINE/.test(await page.locator('#event-log').innerText()));
    await advance(page, 10); await page.locator('#reload').click(); await advance(page, 60);
    check('Needler: recharge transfers finite reserve through the user control', (await inspect(page)).sources.chief_infinite.ammo.needler === 20 && (await inspect(page)).sources.chief_infinite.reserve < 60);
    await page.screenshot({ path: path.join(out, 'projectiles_needler.png'), fullPage: true });

    await page.locator('#target-kind').selectOption('vehicle'); await page.evaluate(() => HaloProjectilesLab.aim(830, 432));
    await page.locator('#fire').click(); await advance(page, 80);
    check('vehicle: crystal hit creates no living-target stack', (await inspect(page)).stacks.length === 0 && (await inspect(page)).stats.damage === 0 && (await inspect(page)).events.some(e => e.type === 'needle_rejected'));

    await page.locator('#target-kind').selectOption('combatant'); await page.locator('#cover').check();
    await page.evaluate(() => HaloProjectilesLab.aim(830, 412)); await page.locator('#fire').click(); await advance(page, 80);
    check('cover: the obstruction blocks a real shot and preserves target health', (await inspect(page)).stats.damage === 0 && (await inspect(page)).events.some(e => e.type === 'needle_absorbed'));
    await page.locator('#arena').focus(); await page.keyboard.press('3');
    check('keyboard: numbered equipment shortcut works', (await inspect(page)).selected === 'spike');
    await page.locator('#reset').click(); await page.locator('#fire').click(); await advance(page, 180);
    check('CU32: spike contact starts its fuse and produces one bounded detonation', (await inspect(page)).stats.sticks > 0 && (await inspect(page)).stats.detonations === 1 && (await inspect(page)).projectiles.length === 0);

    await page.locator('#moving-target').check(); const x = (await inspect(page)).targets[0].x; await advance(page, 50);
    check('moving target: checkbox changes its actual simulated position', (await inspect(page)).targets[0].x !== x);
    const beforeMove = (await inspect(page)).player.x;
    await page.locator('#arena').focus(); await page.keyboard.down('ArrowRight'); await advance(page, 20, { move: 1 }); await page.keyboard.up('ArrowRight');
    check('movement: emitter moves inside the arena', (await inspect(page)).player.x > beforeMove);
    await page.locator('#reset').click();
    check('reset: all projectiles, stacks and damage are cleared, grenade supplies restored', (await inspect(page)).projectiles.length === 0 && (await inspect(page)).stacks.length === 0 && (await inspect(page)).stats.damage === 0 && (await inspect(page)).sources.chief_infinite.ammo.spike === 2);

    await page.locator('#cover').uncheck(); await page.locator('#moving-target').uncheck(); await page.locator('[data-weapon="dynamo"]').click();
    await page.evaluate(() => HaloProjectilesLab.aim(830, 250)); await page.locator('#fire').click(); await advance(page, 180);
    check('Dynamo: V13 PNG card and real periodic field are connected', await page.locator('[data-weapon="dynamo"] img').evaluate(img => img.naturalWidth > 0) && (await inspect(page)).stats.dynamoPulses > 0 && (await inspect(page)).stats.damage > 0);
    const damageAfterField = (await inspect(page)).stats.damage; await advance(page, 180);
    check('Dynamo: the expired field leaves no perpetually damaging entity', (await inspect(page)).projectiles.length === 0 && (await inspect(page)).stats.damage === damageAfterField);

    const mobileContext = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
    const mobile = await mobileContext.newPage(); mobile.on('pageerror', e => errors.push(e.message));
    await mobile.goto(base); await mobile.waitForFunction(() => window.HaloProjectilesLab && Object.values(HaloProjectilesLab.getImages()).every(i => i.ready));
    await mobile.evaluate(() => HaloProjectilesLab.setAuto(false));
    await mobile.locator('[data-weapon="plasma"]').tap(); await mobile.locator('#fire').tap(); await advance(mobile, 90);
    check('mobile: touch selection and fire complete a real plasma interaction', (await inspect(mobile)).stats.sticks > 0 && (await inspect(mobile)).stats.damage > 0);
    check('mobile: no horizontal overflow', await mobile.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    check('mobile: actionable controls retain readable minimum touch height', await mobile.locator('.touch-controls button').evaluateAll(buttons => buttons.every(b => b.getBoundingClientRect().height >= 43)));
    await mobile.screenshot({ path: path.join(out, 'projectiles_mobile.png'), fullPage: true });

    const local = await context.newPage(); local.on('pageerror', e => errors.push(e.message));
    await local.goto(pathToFileURL(path.join(root, 'prototype/halo_projectiles_v13.html')).href);
    await local.waitForFunction(() => window.HaloProjectilesLab && Object.values(HaloProjectilesLab.getImages()).every(i => i.ready));
    check('file://: no fetch dependency and all sprites load directly from the checkout', await local.evaluate(() => Object.values(HaloProjectilesLab.getImages()).every(i => i.ready)));
    check('all scenarios: no JavaScript exception', errors.length === 0);
    check('all scenarios: no failed HTTP asset request', failedRequests.length === 0);
    success = true;
  } catch (error) {
    errors.push(error.message);
    throw error;
  } finally {
    if (browser) await browser.close(); await new Promise(resolve => server.close(resolve));
    const report = { version: 13, checkedAt: new Date().toISOString(), success, checks: checks.map(name => ({ name, passed: true })), count: checks.length, errors, failedRequests, testedFiles: Object.fromEntries(files.map(file => [file, createHash('sha256').update(fs.readFileSync(path.join(root, file))).digest('hex')])) };
    fs.writeFileSync(path.join(out, 'projectiles_browser_results.json'), JSON.stringify(report, null, 2) + '\n');
    console.log(JSON.stringify({ success, checks: checks.length, errors, failedRequests }, null, 2));
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
