/* Focused acceptance of the delivered catalogue in actual Chromium.
 * Run after build_wave15.py and the production records are final.
 * No game rules are exercised or claimed as tested by this script.
 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const { pathToFileURL } = require('node:url');
const { createHash } = require('node:crypto');
const { chromium } = require(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES
  ? path.join(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES, 'playwright') : 'playwright');

const ROOT = path.resolve(__dirname, '../..');
const OUT = path.resolve(process.env.HALO_V15_QA_OUTPUT || path.join(__dirname, 'browser'));
const PHASE = process.env.HALO_V15_QA_PHASE || 'all';
if (!['all', 'http', 'mobile', 'offline', 'variants'].includes(PHASE)) throw new Error('Unsupported HALO_V15_QA_PHASE: ' + PHASE);
const reportFile = path.join(OUT, PHASE === 'all' ? 'report.json' : 'report_' + PHASE + '.json');
const data = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/universe_catalog_v15.json'), 'utf8'));
const manifest = JSON.parse(fs.readFileSync(path.join(ROOT, 'data/asset_manifest_v15.json'), 'utf8'));
const latest = data.entries.filter(entry => entry.assets.some(asset => asset.generation_wave === 15));
const labels = { candidate: 'Candidat', needs_correction: 'À corriger', missing: 'Manquant' };
const files = ['index.html', 'prototype/portal_v15.js', 'prototype/halo_universe_v15.html',
  'prototype/universe_v15/app.js', 'prototype/universe_v15/catalog.js', 'prototype/universe_v15/style.css',
  'prototype/halo_projectiles_v13.html', 'prototype/halo_originals_v13.html'];
const report = {
  version: 15, checkedAt: new Date().toISOString(), phase: PHASE,
  executionMode: 'Isolated browser phases; each phase uses fresh page contexts. Not a continuous-session endurance test.',
  scope: 'Real headless Chromium; catalogue HTTP desktop/mobile and file:// offline. No combat-engine acceptance.',
  expected: { entries: data.entries.length, images: data.counts.unique_png_assets,
    missing: data.counts.missing_images, latestEntries: latest.length, latestAssets: manifest.new_assets.length },
  checks: [], assets: [], pageErrors: [], pageCrashes: [], targetCrashes: [], failedRequests: [], httpErrors: [], screenshots: [],
  testedFiles: Object.fromEntries(files.map(file => [file,
    createHash('sha256').update(fs.readFileSync(path.join(ROOT, file))).digest('hex')]))
};
let browser, server;
function check(name, passed, observed) {
  report.checks.push({ name, passed: Boolean(passed), observed });
  if (!passed) throw new Error('Acceptance failed: ' + name);
}
function observe(page, mode) {
  page.on('crash', () => report.pageCrashes.push({ mode, url: page.url(), at: new Date().toISOString() }));
  page.on('pageerror', error => report.pageErrors.push({ mode, message: error.message }));
  page.on('requestfailed', request => report.failedRequests.push({ mode, url: request.url(), error: request.failure()?.errorText }));
  page.on('response', response => { if (response.status() >= 400) report.httpErrors.push({ mode, url: response.url(), status: response.status() }); });
}
async function waitImage(page, expectedPath) {
  await page.waitForFunction(expected => {
    const image = document.querySelector('#detail-image img');
    return image?.complete && image.naturalWidth > 0 && decodeURI(image.currentSrc).endsWith(expected);
  }, expectedPath);
  await page.locator('#detail-image img').evaluate(async image => {
    await image.decode();
    await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
  });
}
async function imageInfo(page) {
  return page.locator('#detail-image img').evaluate(image => {
    const style = getComputedStyle(image), bounds = image.getBoundingClientRect();
    const parent = image.parentElement.getBoundingClientRect();
    return { src: image.currentSrc, width: image.naturalWidth, height: image.naturalHeight,
      objectFit: style.objectFit, transform: style.transform,
      contained: bounds.left >= parent.left - 1 && bounds.right <= parent.right + 1
        && bounds.top >= parent.top - 1 && bounds.bottom <= parent.bottom + 1 };
  });
}
async function capture(page, name, fullPage = false) {
  const file = path.join(OUT, name + '.png');
  await page.screenshot({ path: file, fullPage, animations: 'disabled' });
  report.screenshots.push(path.relative(ROOT, file));
}
async function noOverflow(page, name, selector = 'html') {
  const dimensions = await page.locator(selector).evaluate(element => ({
    scrollWidth: element.scrollWidth, clientWidth: element.clientWidth,
    width: element.getBoundingClientRect().width, viewport: innerWidth
  }));
  check(name, dimensions.scrollWidth <= dimensions.clientWidth + 1 && dimensions.width <= dimensions.viewport + 1, dimensions);
}
async function inspectNewImages(page, mode) {
  for (const entry of latest) {
    await page.locator(`[data-entry-id="${entry.id}"]`).click();
    const preferred = entry.assets.find(asset => asset.id === entry.preferred_asset_id) || entry.assets[0];
    await waitImage(page, preferred.path);
    check(mode + ': preferred image ' + entry.id,
      (await page.locator('#detail-image img').getAttribute('src')).endsWith(preferred.path), preferred.id);
    for (let index = 0; index < entry.assets.length; index += 1) {
      const asset = entry.assets[index];
      if (asset.generation_wave !== 15) continue;
      if (entry.assets.length > 1) await page.locator('#asset-selector').selectOption(String(index));
      await waitImage(page, asset.path);
      const info = await imageInfo(page), badge = await page.locator('#detail-status').innerText();
      const caption = await page.locator('#asset-caption').innerText();
      const incarnationShown = !asset.source_version || caption.includes('Incarnation du visuel : ' + asset.source_version);
      const observed = { mode, entryId: entry.id, assetId: asset.id, badge, incarnation: asset.source_version, incarnationShown, ...info };
      report.assets.push(observed);
      check(mode + ': complete unmirrored image ' + asset.id,
        info.width === asset.width && info.height === asset.height && info.objectFit === 'contain'
          && info.transform === 'none' && info.contained && badge === labels[asset.art_status] && incarnationShown, observed);
    }
    await page.locator('#dialog-close').click();
  }
}
async function inspectHistoricalVariant(page, mode) {
  const entry = data.entries.find(item => item.id === 'ethan_graves_raven');
  const first = entry.assets.findIndex(asset => asset.id === 'ethan_graves_raven_static_v01');
  const clean = entry.assets.findIndex(asset => asset.id === 'ethan_graves_raven_clean_v02');
  check(mode + ': historical variants remain available', first >= 0 && clean >= 0, { first, clean });
  await page.locator('#reset-filters').click();
  await page.locator('#search').fill(entry.id);
  await page.locator(`[data-entry-id="${entry.id}"]`).click();
  const sequence = [];
  for (const index of [clean, first, clean]) {
    await page.locator('#asset-selector').selectOption(String(index));
    await waitImage(page, entry.assets[index].path);
    sequence.push(await page.locator('#detail-status').innerText());
  }
  check(mode + ': historical correction badge follows the selected image',
    sequence.join('|') === 'Candidat|À corriger|Candidat', sequence);
  await page.locator('#dialog-close').click();
}

async function testHTTP(base) {
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  const page = await context.newPage(); observe(page, 'HTTP');
  await page.goto(base + '/index.html', { waitUntil: 'networkidle' });
  check('Portal opens V15', await page.locator('.brand span').innerText() === 'V15');
  const portalCounts = (await page.locator('#entries, #images, #added, #missing').allTextContents()).map(value => Number(value.replace(/\s/g, '')));
  check('Portal totals reflect the delivered data', portalCounts.join(',') ===
    [data.entries.length, data.counts.unique_png_assets, manifest.new_assets.length, data.counts.missing_images].join(','), portalCounts);
  await noOverflow(page, 'Desktop portal has no horizontal overflow');
  await page.locator('a.primary').click();
  await page.locator('#catalogue').waitFor({ state: 'visible' });
  check('Latest anchor selects the V15 lot', await page.locator('#latest-only').isChecked()
    && await page.locator('.entry-card').count() === latest.length, await page.locator('#result-count').innerText());
  const counts = (await page.locator('#stat-entries, #stat-images, #stat-missing').allTextContents()).map(value => Number(value.replace(/\s/g, '')));
  check('Catalogue totals reflect the delivered data', counts.join(',') ===
    [data.entries.length, data.counts.unique_png_assets, data.counts.missing_images].join(','), counts);
  await noOverflow(page, 'Desktop catalogue has no horizontal overflow');
  for (const card of await page.locator('.entry-card').all()) await card.scrollIntoViewIfNeeded();
  await page.locator('#gallery img').evaluateAll(images => Promise.all(images.map(image => image.decode())));
  await page.evaluate(() => scrollTo(0, 0));
  await capture(page, 'catalogue-desktop', true);
  await inspectNewImages(page, 'HTTP');
  for (const category of ['character', 'costume', 'stage', 'boss']) {
    await page.locator(`[data-category="${category}"]`).click();
    const expected = latest.filter(entry => entry.category === category).length;
    check('Latest category filter: ' + category, await page.locator('.entry-card').count() === expected,
      await page.locator('#result-count').innerText());
  }
  await page.locator('#reset-filters').click();
  await page.locator('#search').fill(latest[0].id);
  check('Search finds an exact new identity', await page.locator('.entry-card').count() === 1
    && await page.locator('.entry-card').getAttribute('data-entry-id') === latest[0].id);
  await page.locator('#reset-filters').click();
  await page.locator('#missing-toggle').click();
  check('Missing filter retains the truthful backlog',
    Number((await page.locator('#result-count strong').innerText()).replace(/\s/g, '')) === data.counts.missing_images);
  await context.close();
}
async function testMobile(base) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
  const page = await context.newPage(); observe(page, 'mobile');
  await page.goto(base + '/index.html', { waitUntil: 'networkidle' });
  await noOverflow(page, 'Mobile portal has no horizontal overflow');
  await page.locator('a.primary').click();
  await page.locator('#catalogue').waitFor({ state: 'visible' });
  await noOverflow(page, 'Mobile catalogue has no horizontal overflow');
  await capture(page, 'catalogue-mobile');
  const mobileEntry = latest.find(entry => entry.category === 'stage') || latest[0];
  await page.locator(`[data-entry-id="${mobileEntry.id}"]`).click();
  const preferred = mobileEntry.assets.find(asset => asset.id === mobileEntry.preferred_asset_id) || mobileEntry.assets[0];
  await waitImage(page, preferred.path);
  await noOverflow(page, 'Mobile detail has no horizontal overflow', '#entry-dialog');
  const mobileInfo = await imageInfo(page);
  check('Mobile detail preserves the complete native orientation', mobileInfo.objectFit === 'contain'
    && mobileInfo.transform === 'none' && mobileInfo.contained, mobileInfo);
  await capture(page, 'detail-mobile');
  await page.locator('#dialog-close').click();
  for (const name of ['halo_projectiles_v13.html', 'halo_originals_v13.html']) {
    await page.goto(base + '/prototype/' + name, { waitUntil: 'networkidle' });
    await page.locator('a[href="halo_universe_v15.html"]').first().click();
    await page.locator('#catalogue').waitFor({ state: 'visible' });
    check('Historical module returns to the active catalogue: ' + name, page.url().endsWith('/halo_universe_v15.html'));
  }
  await context.close();
}
async function testOffline() {
  const offline = await browser.newContext({ viewport: { width: 1440, height: 1000 }, offline: true });
  const local = await offline.newPage(); observe(local, 'offline');
  await local.goto(pathToFileURL(path.join(ROOT, 'index.html')).href, { waitUntil: 'networkidle' });
  check('Portal works with network disabled', await local.locator('.brand span').innerText() === 'V15');
  await local.locator('a.primary').click();
  await local.locator('#catalogue').waitFor({ state: 'visible' });
  check('Embedded catalogue and latest filter work offline', await local.locator('#latest-only').isChecked()
    && await local.locator('.entry-card').count() === latest.length);
  await inspectNewImages(local, 'offline');
  await offline.close();
}
async function testVariants(base) {
  for (const offline of [false, true]) {
    const mode = offline ? 'offline' : 'HTTP';
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, offline });
    const page = await context.newPage(); observe(page, mode + ' variants');
    const url = offline ? pathToFileURL(path.join(ROOT, 'prototype/halo_universe_v15.html')).href
      : base + '/prototype/halo_universe_v15.html';
    await page.goto(url + '#nouveautes', { waitUntil: 'networkidle' });
    await page.locator('#catalogue').waitFor({ state: 'visible' });
    await inspectHistoricalVariant(page, mode);
    await context.close();
  }
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  check('The latest lot has recorded images', latest.length > 0 && manifest.new_assets.length > 0);
  server = http.createServer((request, response) => {
    const url = new URL(request.url, 'http://127.0.0.1');
    const target = path.resolve(ROOT, '.' + decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname));
    if (!target.startsWith(ROOT + path.sep)) { response.writeHead(403); response.end(); return; }
    fs.readFile(target, (error, bytes) => {
      if (error) { response.writeHead(404); response.end('Not found'); return; }
      const types = { '.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json',
        '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.md': 'text/plain' };
      response.writeHead(200, { 'Content-Type': types[path.extname(target)] || 'application/octet-stream' });
      response.end(bytes);
    });
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = 'http://127.0.0.1:' + server.address().port;
  const executablePath = process.env.HALO_CHROMIUM_PATH || (fs.existsSync('/tmp/chromium') ? '/tmp/chromium' : undefined);
  browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage'] });
  report.browserVersion = browser.version();
  report.executablePath = executablePath || 'Playwright default';
  const cdp = await browser.newBrowserCDPSession();
  await cdp.send('Target.setDiscoverTargets', { discover: true });
  cdp.on('Target.targetCrashed', event => report.targetCrashes.push({ ...event, at: new Date().toISOString() }));
  if (PHASE === 'all' || PHASE === 'http') await testHTTP(base);
  if (PHASE === 'all' || PHASE === 'mobile') await testMobile(base);
  if (PHASE === 'all' || PHASE === 'offline') await testOffline();
  if (PHASE === 'all' || PHASE === 'variants') await testVariants(base);
  check(PHASE + ': no runtime exceptions', report.pageErrors.length === 0, report.pageErrors);
  check(PHASE + ': no renderer crashes', report.pageCrashes.length === 0 && report.targetCrashes.length === 0,
    { pageCrashes: report.pageCrashes, targetCrashes: report.targetCrashes });
  check(PHASE + ': no failed resource requests', report.failedRequests.length === 0, report.failedRequests);
  check(PHASE + ': no HTTP errors on visited pages', report.httpErrors.length === 0, report.httpErrors);
  report.passed = report.checks.every(item => item.passed);
})().catch(error => {
  report.passed = false;
  report.fatalError = { message: error.message, stack: error.stack };
}).finally(async () => {
  if (browser) await browser.close();
  if (server) await new Promise(resolve => server.close(resolve));
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(reportFile, JSON.stringify(report, null, 2) + '\n');
  process.stdout.write(JSON.stringify({ passed: report.passed, checks: report.checks.length, assets: report.assets.length,
    screenshots: report.screenshots.length, fatalError: report.fatalError?.message, report: reportFile }) + '\n');
  process.exitCode = report.passed ? 0 : 1;
});
