const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const {chromium} = require(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES + '/playwright');

const repo = '/tmp/halo-combats-1827faf';
const out = '/tmp/halo-v14-browser-qa';
let base;
const catalog = JSON.parse(fs.readFileSync(path.join(repo, 'data/universe_catalog_v14.json'), 'utf8'));
const latest = catalog.entries.filter(entry => entry.assets?.some(asset => asset.generation_wave === 14));
const uniqueAssets = new Set(catalog.entries.flatMap(entry => (entry.assets || []).map(asset => asset.path)));
const missing = catalog.entries.filter(entry => !entry.assets?.length).length;
const report = {
  date: '2026-12-14', runtime: 'Playwright with actual headless Chromium /tmp/chromium',
  base, expected: {entries: catalog.entries.length, assets: uniqueAssets.size, missing, latest: latest.length},
  pageErrors: [], failedRequests: [], httpErrors: [], checks: [], assets: [], screenshots: []
};
let browser, server;
function check(name, passed, observed) {
  report.checks.push({name, passed, observed});
  if (!passed) process.stderr.write('CHECK FAILED: ' + name + '\n');
}
async function shot(page, name, fullPage = false) {
  const file = path.join(out, name + '.png');
  await page.screenshot({path: file, fullPage, animations: 'disabled'});
  report.screenshots.push(file);
}
async function imageInfo(page, selector) {
  return page.locator(selector).evaluate(img => {
    const style = getComputedStyle(img), rect = img.getBoundingClientRect();
    const parent = img.parentElement.getBoundingClientRect();
    return {src: img.currentSrc, complete: img.complete, naturalWidth: img.naturalWidth,
      naturalHeight: img.naturalHeight, objectFit: style.objectFit, transform: style.transform,
      rect: {x: rect.x, y: rect.y, width: rect.width, height: rect.height},
      containedInParent: rect.left >= parent.left - 1 && rect.right <= parent.right + 1 && rect.top >= parent.top - 1 && rect.bottom <= parent.bottom + 1};
  });
}
async function waitImage(page) {
  await page.locator('#detail-image img').waitFor({state: 'visible'});
  await page.waitForFunction(() => {
    const img = document.querySelector('#detail-image img');
    return img?.complete && img.naturalWidth > 0;
  });
}
(async () => {
  fs.mkdirSync(out, {recursive: true});
  server = http.createServer((request, response) => {
    const url = new URL(request.url, 'http://127.0.0.1');
    const target = path.resolve(repo, '.' + decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname));
    if (!target.startsWith(repo + '/')) {response.writeHead(403); response.end(); return;}
    fs.readFile(target, (error, bytes) => {
      if (error) {response.writeHead(404); response.end('Not found'); return;}
      const types = {'.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.md': 'text/plain'};
      response.writeHead(200, {'Content-Type': types[path.extname(target)] || 'application/octet-stream'});
      response.end(bytes);
    });
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  base = 'http://127.0.0.1:' + server.address().port;
  report.base = base;
  browser = await chromium.launch({executablePath: '/tmp/chromium', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage']});
  report.browserVersion = browser.version();
  const context = await browser.newContext({viewport: {width: 1440, height: 1000}, deviceScaleFactor: 1});
  const page = await context.newPage();
  page.on('pageerror', error => report.pageErrors.push(error.message));
  page.on('requestfailed', request => report.failedRequests.push({url: request.url(), error: request.failure()?.errorText}));
  page.on('response', response => {if (response.status() >= 400) report.httpErrors.push({url: response.url(), status: response.status()});});

  await page.goto(base + '/index.html', {waitUntil: 'networkidle'});
  check('Portal V14 main navigation', await page.locator('.brand span').textContent() === 'V14', await page.locator('.brand').innerText());
  check('Portal latest link targets V14', await page.locator('a.primary').getAttribute('href') === 'prototype/halo_universe_v14.html#nouveautes', await page.locator('a.primary').getAttribute('href'));
  check('Portal desktop no horizontal document overflow', await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), await page.evaluate(() => ({width: innerWidth, scrollWidth: document.documentElement.scrollWidth})));
  await shot(page, 'portal-desktop', true);
  await page.locator('a.primary').click();
  await page.locator('#catalogue').waitFor({state: 'visible'});
  await page.waitForLoadState('networkidle');
  check('Latest hash enables V14 filter', await page.locator('#latest-only').isChecked(), page.url());
  check('Latest card count', await page.locator('.entry-card').count() === latest.length, await page.locator('#result-count').innerText());
  const stats = await page.locator('#stat-entries, #stat-images, #stat-missing').allTextContents();
  check('Catalog totals rendered', stats.map(v => Number(v.replace(/\s/g, ''))).join(',') === [catalog.entries.length, uniqueAssets.size, missing].join(','), stats);
  check('Catalog desktop no horizontal document overflow', await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), await page.evaluate(() => ({width: innerWidth, scrollWidth: document.documentElement.scrollWidth})));
  await shot(page, 'catalog-latest-desktop', true);

  for (const entry of latest) {
    await page.locator(`[data-entry-id="${entry.id}"]`).click();
    await waitImage(page);
    const selected = await page.locator('#asset-selector').inputValue();
    const main = await imageInfo(page, '#detail-image img');
    const preferred = entry.assets.find(asset => asset.id === entry.preferred_asset_id) || entry.assets[entry.assets.length - 1];
    check('Preferred asset loaded: ' + entry.id, main.src.endsWith(preferred.path), {expected: preferred.path, actual: main.src, selected});
    for (let index = 0; index < entry.assets.length; index += 1) {
      const asset = entry.assets[index];
      if (entry.assets.length > 1) await page.locator('#asset-selector').selectOption(String(index));
      await waitImage(page);
      const img = await imageInfo(page, '#detail-image img');
      const status = await page.locator('#detail-status').innerText();
      const observed = {entryId: entry.id, assetId: asset.id, status, ...img};
      report.assets.push(observed);
      check('Image shown fully without mirror: ' + asset.id, img.naturalWidth > 0 && img.naturalHeight > 0 && img.objectFit === 'contain' && img.transform === 'none' && img.containedInParent, observed);
      const expectedStatus = asset.art_status === 'needs_correction' ? 'À corriger' : 'Candidat';
      check('Variant badge: ' + asset.id, status === expectedStatus, {expectedStatus, actualStatus: status});
    }
    if (entry.assets.length > 1) await page.locator('#asset-selector').selectOption(selected);
    await waitImage(page);
    if (['st_library_ce', 'st_control_room_ce', 'st_metropolis_h2', 'st_cairo_h2', 'costume_lasky_h4', 'chief_h3_markvi'].includes(entry.id)) {
      await page.locator('#entry-dialog').evaluate(dialog => {dialog.scrollTop = 0;});
      await shot(page, 'detail-' + entry.id + '-desktop');
    }
    if (entry.id === 'ethan_graves_raven') {
      const sequence = [];
      for (const index of [1, 0, 1]) {
        await page.locator('#asset-selector').selectOption(String(index));
        await waitImage(page);
        sequence.push({index, badge: await page.locator('#detail-status').innerText(), src: await page.locator('#detail-image img').getAttribute('src')});
      }
      check('Ethan V02 to V01 to V02 badge sequence', sequence.map(v => v.badge).join('|') === 'Candidat|À corriger|Candidat', sequence);
      await shot(page, 'detail-ethan-v02-desktop');
    }
    await page.locator('#dialog-close').click();
  }

  await page.locator('[data-category="stage"]').click();
  check('Latest stages filter', await page.locator('.entry-card').count() === latest.filter(entry => entry.category === 'stage').length, await page.locator('#result-count').innerText());
  await page.locator('#search').fill('bibliothèque');
  check('Accent search selects Library', await page.locator('.entry-card').count() === 1 && await page.locator('.entry-card').getAttribute('data-entry-id') === 'st_library_ce', await page.locator('#result-count').innerText());
  await page.locator('#reset-filters').click();
  await page.locator('#missing-toggle').click();
  check('Missing total matches data', (await page.locator('#result-count strong').innerText()).replace(/\s/g, '') === String(missing), await page.locator('#result-count').innerText());

  await page.setViewportSize({width: 390, height: 844});
  await page.goto(base + '/index.html', {waitUntil: 'networkidle'});
  check('Portal mobile no horizontal document overflow', await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), await page.evaluate(() => ({width: innerWidth, scrollWidth: document.documentElement.scrollWidth})));
  await shot(page, 'portal-mobile');
  await page.locator('a.primary').click();
  await page.locator('#catalogue').waitFor({state: 'visible'});
  await page.waitForLoadState('networkidle');
  check('Latest mobile no horizontal document overflow', await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), await page.evaluate(() => ({width: innerWidth, scrollWidth: document.documentElement.scrollWidth})));
  await shot(page, 'catalog-mobile-top');
  await page.locator('[data-category="stage"]').click();
  await page.locator('#gallery').scrollIntoViewIfNeeded();
  await shot(page, 'catalog-stages-mobile');
  await page.locator('[data-entry-id="st_cairo_h2"]').click();
  await waitImage(page);
  await page.locator('#entry-dialog').evaluate(dialog => {dialog.scrollTop = 0;});
  const mobileDialog = await page.locator('#entry-dialog').evaluate(dialog => ({clientWidth: dialog.clientWidth, scrollWidth: dialog.scrollWidth, width: dialog.getBoundingClientRect().width, viewport: innerWidth}));
  check('Mobile detail no horizontal overflow', mobileDialog.scrollWidth <= mobileDialog.clientWidth + 1 && mobileDialog.width <= mobileDialog.viewport, mobileDialog);
  await shot(page, 'detail-cairo-mobile');
  await page.locator('#dialog-close').click();

  for (const pathname of ['halo_projectiles_v13.html', 'halo_originals_v13.html']) {
    await page.goto(base + '/prototype/' + pathname, {waitUntil: 'networkidle'});
    const backLinks = await page.locator('a[href*="halo_universe_v14.html"]').count();
    check('V13 return link reaches V14: ' + pathname, backLinks > 0, {backLinks});
  }
  check('No runtime JavaScript exceptions', report.pageErrors.length === 0, report.pageErrors);
  check('No failed asset requests', report.failedRequests.length === 0, report.failedRequests);
  check('No HTTP failures on visited pages', report.httpErrors.length === 0, report.httpErrors);
  report.passed = report.checks.every(check => check.passed);
})().catch(error => {
  report.fatalError = {message: error.message, stack: error.stack};
  report.passed = false;
}).finally(async () => {
  if (browser) await browser.close();
  if (server) await new Promise(resolve => server.close(resolve));
  fs.writeFileSync(path.join(out, 'report.json'), JSON.stringify(report, null, 2));
  process.stdout.write(JSON.stringify({passed: report.passed, checks: report.checks.length, assets: report.assets.length, screenshots: report.screenshots.length, fatalError: report.fatalError?.message, failed: report.checks.filter(check => !check.passed).map(check => check.name), report: path.join(out, 'report.json')}) + '\n');
  process.exitCode = report.passed ? 0 : 1;
});
