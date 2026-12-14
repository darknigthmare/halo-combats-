const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const {chromium} = require(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES + '/playwright');
const repo = '/tmp/halo-combats-1827faf', out = '/tmp/halo-v14-browser-qa';
let browser, server;
const result = {date: '2026-12-14', purpose: 'Final screenshots after native lazy images enter viewport and finish loading', screenshots: [], checks: []};
async function thumbnails(page) {
  const cards = page.locator('.entry-card');
  for (let index = 0; index < await cards.count(); index += 1) {
    await cards.nth(index).scrollIntoViewIfNeeded();
    await cards.nth(index).locator('img').evaluate(image => image.decode());
  }
  const images = await page.locator('.entry-card img').evaluateAll(images => images.map(image => ({src: image.currentSrc, complete: image.complete, width: image.naturalWidth})));
  result.checks.push({name: 'All visible catalogue thumbnails decoded before screenshot', passed: images.every(image => image.complete && image.width > 0), observed: images});
}
async function shot(page, name, fullPage = false) {const file = path.join(out, name + '.png'); await page.screenshot({path: file, fullPage, animations: 'disabled'}); result.screenshots.push(file);}
(async () => {
  server = http.createServer((request, response) => {
    const url = new URL(request.url, 'http://127.0.0.1');
    const target = path.resolve(repo, '.' + decodeURIComponent(url.pathname === '/' ? '/index.html' : url.pathname));
    if (!target.startsWith(repo + '/')) {response.writeHead(403); response.end(); return;}
    fs.readFile(target, (error, bytes) => {
      if (error) {response.writeHead(404); response.end(); return;}
      const types = {'.html': 'text/html', '.js': 'application/javascript', '.json': 'application/json', '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.md': 'text/plain'};
      response.writeHead(200, {'Content-Type': types[path.extname(target)] || 'application/octet-stream'}); response.end(bytes);
    });
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const base = 'http://127.0.0.1:' + server.address().port;
  browser = await chromium.launch({executablePath: '/tmp/chromium', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage']});
  const context = await browser.newContext({viewport: {width: 1440, height: 1000}});
  const page = await context.newPage();
  await page.goto(base + '/prototype/halo_universe_v14.html#nouveautes');
  await page.locator('#catalogue').waitFor({state: 'visible'});
  await thumbnails(page);
  await page.evaluate(() => window.scrollTo(0, 0));
  await shot(page, 'catalog-latest-desktop', true);
  await page.locator('[data-entry-id="costume_lasky_h4"]').click();
  await page.locator('#detail-image img').evaluate(image => image.decode());
  const notes = await page.locator('#detail-notes').innerText();
  result.checks.push({name: 'Lasky notes do not claim no image generated', passed: !notes.includes('non générée'), observed: notes});
  await shot(page, 'detail-costume_lasky_h4-desktop');
  await page.locator('#dialog-close').click();
  await page.setViewportSize({width: 390, height: 844});
  await page.locator('[data-category="stage"]').click();
  await thumbnails(page);
  await page.locator('#gallery').scrollIntoViewIfNeeded();
  await shot(page, 'catalog-stages-mobile');
  await page.locator('[data-entry-id="st_cairo_h2"]').click();
  await page.locator('#detail-image img').evaluate(image => image.decode());
  await page.locator('#entry-dialog').evaluate(dialog => {dialog.scrollTop = 0;});
  await shot(page, 'detail-cairo-mobile');
  await context.close();
  const offline = await browser.newContext({viewport: {width: 1440, height: 1000}, offline: true});
  const local = await offline.newPage();
  await local.goto('file://' + repo + '/prototype/halo_universe_v14.html#nouveautes');
  await local.locator('#catalogue').waitFor({state: 'visible'});
  await thumbnails(local);
  await local.evaluate(() => window.scrollTo(0, 0));
  await shot(local, 'file-offline-catalog', true);
  result.passed = result.checks.every(check => check.passed);
})().catch(error => {result.fatalError = {message: error.message, stack: error.stack};result.passed = false;})
  .finally(async () => {
    if (browser) await browser.close();
    if (server) await new Promise(resolve => server.close(resolve));
    fs.writeFileSync(out + '/capture_report.json', JSON.stringify(result, null, 2));
    process.stdout.write(JSON.stringify({passed: result.passed, screenshots: result.screenshots.length, fatalError: result.fatalError?.message, report: out + '/capture_report.json'}) + '\n');
    process.exitCode = result.passed ? 0 : 1;
  });
