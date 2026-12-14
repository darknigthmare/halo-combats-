const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require(process.env.CODEX_PRIMARY_RUNTIME_NODE_MODULES + '/playwright');
const repo = '/tmp/halo-combats-1827faf', out = '/tmp/halo-v14-browser-qa';
const data = JSON.parse(fs.readFileSync(path.join(repo, 'data/universe_catalog_v14.json'), 'utf8'));
const latest = data.entries.filter(entry => entry.assets?.some(asset => asset.generation_wave === 14));
const result = {date: '2026-12-14', mode: 'file:// with Playwright context offline=true', errors: [], failedRequests: [], checks: [], assets: [], screenshots: []};
let browser;
function check(name, passed, observed) {result.checks.push({name, passed, observed});}
async function waitImage(page) {
  await page.waitForFunction(() => {const image = document.querySelector('#detail-image img'); return image?.complete && image.naturalWidth > 0;});
}
(async () => {
  browser = await chromium.launch({executablePath: '/tmp/chromium', headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage']});
  const context = await browser.newContext({viewport: {width: 1440, height: 1000}, offline: true});
  const page = await context.newPage();
  page.on('pageerror', error => result.errors.push(error.message));
  page.on('requestfailed', request => result.failedRequests.push({url: request.url(), error: request.failure()?.errorText}));
  await page.goto('file://' + repo + '/index.html', {waitUntil: 'networkidle'});
  check('Local portal loads offline', await page.locator('.brand span').innerText() === 'V14', page.url());
  await page.locator('a.primary').click();
  await page.locator('#catalogue').waitFor({state: 'visible'});
  await page.waitForLoadState('networkidle');
  check('Local V14 catalogue bundle loads offline', await page.locator('.entry-card').count() === latest.length, await page.locator('#result-count').innerText());
  check('Local latest filter enabled', await page.locator('#latest-only').isChecked(), page.url());
  const catalogShot = out + '/file-offline-catalog.png';
  await page.screenshot({path: catalogShot, fullPage: true}); result.screenshots.push(catalogShot);
  for (const entry of latest) {
    await page.locator(`[data-entry-id="${entry.id}"]`).click();
    for (let index = 0; index < entry.assets.length; index += 1) {
      if (entry.assets.length > 1) await page.locator('#asset-selector').selectOption(String(index));
      await waitImage(page);
      const observed = await page.locator('#detail-image img').evaluate(image => ({src: image.currentSrc, width: image.naturalWidth, height: image.naturalHeight}));
      result.assets.push({entryId: entry.id, assetId: entry.assets[index].id, ...observed});
      check('Local image offline: ' + entry.assets[index].id, observed.src.startsWith('file://') && observed.width > 0 && observed.height > 0, observed);
    }
    if (entry.id === 'ethan_graves_raven') {
      const sequence = [];
      for (const index of [1, 0, 1]) {
        await page.locator('#asset-selector').selectOption(String(index)); await waitImage(page);
        sequence.push(await page.locator('#detail-status').innerText());
        if (index === 0) {
          const image = out + '/file-offline-ethan-v01.png';
          await page.locator('#entry-dialog').evaluate(dialog => {dialog.scrollTop = 0;});
          await page.screenshot({path: image}); result.screenshots.push(image);
        }
      }
      check('Local Ethan V02 V01 V02 badge sequence', sequence.join('|') === 'Candidat|À corriger|Candidat', sequence);
    }
    await page.locator('#dialog-close').click();
  }
  check('No offline runtime exceptions', result.errors.length === 0, result.errors);
  check('No offline failed requests', result.failedRequests.length === 0, result.failedRequests);
  result.passed = result.checks.every(check => check.passed);
})().catch(error => {result.fatalError = {message: error.message, stack: error.stack}; result.passed = false;})
  .finally(async () => {
    if (browser) await browser.close();
    fs.writeFileSync(out + '/offline_report.json', JSON.stringify(result, null, 2));
    process.stdout.write(JSON.stringify({passed: result.passed, checks: result.checks.length, assets: result.assets.length, failed: result.checks.filter(check => !check.passed), fatalError: result.fatalError?.message, report: out + '/offline_report.json'}) + '\n');
    process.exitCode = result.passed ? 0 : 1;
  });
