import { chromium } from 'playwright';
import assert from 'node:assert/strict';
import fs from 'node:fs';

// Paths, title keys and exact embed URLs from the published inventory and approved lesson updates.
const inventory = JSON.parse(fs.readFileSync(new URL('urls.json', import.meta.url)));
const base = (process.env.VISUAL_BASE_URL || 'http://127.0.0.1:4173/tutorial').replace(/\/$/, '') + '/';
const lessons = Object.keys(inventory).filter(path => inventory[path].video);
const browser = await chromium.launch();
const failures = [];
let direct = 0, legacy = 0;

async function fresh(width = 390) {
  const page = await browser.newPage({viewport: {width, height: 844}});
  page.setDefaultTimeout(15000);
  page.on('pageerror', error => failures.push(page.url() + ' ' + error.message));
  await page.route('https://**', route => route.fulfill({body:'',contentType:'text/html'}));
  return page;
}

async function checkLinks(page) {
  const links = await page.locator('a[href]').evaluateAll(anchors => anchors.map(a => a.href));
  for (const url of links) {
    if (url.startsWith('https:') || url === 'mailto:support@appmaker.lk') continue;
    assert.ok(url.startsWith(base), url);
    const file = url.slice(base.length).split('#')[0].split('?')[0];
    assert.ok(!file || file === 'Tutorial_Videos/' || inventory[file]?.hub || inventory[file]?.video, url);
  }
}

async function check(path, item) {
  const page = await fresh();
  try {
    const response = await page.goto(base + path);
    assert.equal(response.status(), 200);
    if (item.legacy) {
      await page.waitForURL(base + item.legacy);
      await page.waitForSelector('#hub-title');
      legacy++;
      return;
    }
    assert.equal(response.request().redirectedFrom(), null);
    assert.equal(page.url(), base + path);
    const heading = page.locator(item.hub ? '#hub-title' : '#lesson-title');
    assert.ok(await heading.textContent());
    if (item.video) {
      assert.equal(await heading.getAttribute('data-i18n'), item.key);
      const facebook = item.video.startsWith('https://www.facebook.com/');
      if (facebook) {
        assert.equal(await page.locator('a[data-facebook]').getAttribute('href'), item.video);
        assert.equal(await page.locator('iframe').count(), 0);
      } else {
        assert.equal(await page.locator('iframe.lazyload').getAttribute('data-src'), item.video);
      }
      assert.equal(await page.locator('[aria-current]').getAttribute('href'), path.split('/').pop());
      assert.equal(await page.locator('#complete').getAttribute('aria-pressed'), 'false');
      assert.equal(await page.locator('aside progress').getAttribute('max'), String(await page.locator('li').count()));
      assert.equal(await page.locator('aside progress').getAttribute('value'), '0');
    } else {
      assert.equal(await page.locator('.section-card').count(), 10);
      const reached = [];
      for (const button of await page.locator('.section-card button').all()) {
        await button.click();
        const urls = await page.locator('dialog li a').evaluateAll(nodes => nodes.map(a => a.href));
        reached.push(...urls);
        await page.keyboard.press('Escape');
      }
      assert.deepEqual(reached.sort(), lessons.map(l => base + l).sort());
    }
    await checkLinks(page);
    const original = await heading.textContent();
    for (const lang of ['si','ta']) {
      await page.selectOption('select', lang);
      assert.notEqual(await heading.textContent(), original, path + ' ' + lang);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390);
      assert.equal(await page.locator('html').getAttribute('lang'), lang);
    }
    const deep = base + path + '?ref=faq&source=chat%20link#' + (item.hub ? 'hub-title' : 'lesson-title');
    await page.goto(deep);
    assert.equal(page.url(), deep);
    assert.equal(await page.locator('select').inputValue(), 'ta');
    assert.ok(await page.locator(':target').count());
    if (item.video?.includes('facebook.com')) {
      await page.click('#complete');
      await page.reload();
      assert.equal(await page.locator('#complete').getAttribute('aria-pressed'), 'true');
    } else if (item.video) {
      assert.equal(await page.locator('iframe').getAttribute('data-src'), item.video);
    }
    direct++;
  } finally { await page.close(); }
}

const entries = Object.entries({'':{hub:true}, 'Tutorial_Videos/':{hub:true}, ...inventory});
for (let i = 0; i < entries.length; i += 3) {
  await Promise.all(entries.slice(i, i+3).map(([path, item]) =>
    check(path, item).catch(error => failures.push(path + ' ' + error.message))));
}
async function interactions() {
  const page = await fresh(1280);
  page.setDefaultTimeout(12000);
  try {
    await page.addInitScript(() => {
      // Simulate only the YouTube event interface, keeping real lazy-loading logic.
      window.YT = {PlayerState: {ENDED: 0}, Player: class {
        constructor(frame, options) { window.videoState = data => options.events.onStateChange({data}); }
      }};
    });
    await page.goto(base);
    await page.evaluate(() => localStorage.setItem('am_visited_lessons', '{"basic-1":true}'));
    await page.reload();
    assert.equal(await page.locator('.feature progress').getAttribute('value'), '0');
    await page.click('[data-theme-toggle]');
    await page.selectOption('select','si');
    const input = page.locator('input');
    for (const query of ['PDF','வெளியிட','ඇප්','Versa AI','Web Edge','Appmaker']) {
      await input.fill(query);
      assert.ok(await page.locator('#results a').count(), query);
      await checkLinks(page);
    }
    for (const [query, file] of [['API Page','advanced-8'], ['Spark','spark-1'],
      ['Signup.lk','telegram-1'], ['Edit Your Appmaker Profile','basic-11']]) {
      await input.fill(query);
      assert.equal(await page.locator('#results a[href="Tutorial_Videos/' + file + '.html"]').count(), 1);
    }
    await input.fill('xyz_no_lessons');
    assert.equal(await page.locator('#results a').count(),0);
    await page.click('.search button');
    assert.ok(await page.locator('#results').isHidden());
    await input.fill('PDF');
    await input.press('ArrowDown');
    assert.equal(await page.evaluate(() => document.activeElement.tagName),'A');
    await page.keyboard.press('Escape');
    assert.ok(await page.locator('#results').isHidden());
    await page.click('.feature a');
    await page.waitForLoadState('domcontentloaded');
    assert.equal(page.url(),base+'Tutorial_Videos/basic-1.html');
    assert.equal(await page.locator('html').getAttribute('data-theme'),'dark');
    assert.equal(await page.locator('select').inputValue(),'si');
    await page.click('#complete');
    await page.selectOption('select','ta');
    const bar = page.locator('aside progress');
    assert.equal(await bar.getAttribute('value'),'1');
    await page.click('#complete');
    assert.equal(await bar.getAttribute('value'),'0');
    await page.waitForFunction(() => !!window.videoState);
    await page.evaluate(() => window.videoState(1));
    assert.equal(await bar.getAttribute('value'),'0');
    await page.evaluate(() => window.videoState(0));
    assert.equal(await bar.getAttribute('value'),'1');
    assert.equal(await bar.getAttribute('max'),'11');
    await page.click('.brand');
    await page.waitForLoadState('domcontentloaded');
    assert.equal(await page.locator('.feature a').getAttribute('href'),'Tutorial_Videos/basic-2.html');
    assert.equal(await page.locator('.feature progress').getAttribute('value'),'1');
    await page.click('.section-card button');
    assert.equal(await page.locator('dialog .finished').count(),1);
  } finally { await page.close(); }
}
await interactions().catch(error => failures.push(error.stack));
console.log({ direct, legacy, failures });
await browser.close();
assert.equal(failures.length, 0);
