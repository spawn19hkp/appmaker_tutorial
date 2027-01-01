import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

const PAGES = [
  'index.html',
  'Tutorial_Videos/basic-11.html',
  'Tutorial_Videos/advanced-8.html',
  'Tutorial_Videos/spark-1.html',
  'Tutorial_Videos/telegram-1.html',
  'Tutorial_Videos/other-7.html',
  'Tutorial_Videos/other-8.html',
  'Tutorial_Videos/after-launch-4.html'
];

const VIEWPORTS = [
  { name: 'tablet', viewport: { width: 768, height: 1024 }, colorScheme:'dark', lang:'ta' },
  { name: 'desktop', viewport: { width: 1365, height: 768 } },
  { name: 'mobile-iphone', lang:'si', viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true }
];

const BASE_URL = process.env.VISUAL_BASE_URL || 'http://127.0.0.1:4173';
const OUT_DIR = path.resolve('tests/visual/artifacts');
fs.mkdirSync(OUT_DIR, { recursive: true });

function fail(msg) {
  console.error(`❌ ${msg}`);
  process.exitCode = 1;
}

const browser = await chromium.launch({ headless: true });

for (const view of VIEWPORTS) {
  const context = await browser.newContext({
    viewport: view.viewport,
    colorScheme: view.colorScheme,
    deviceScaleFactor: view.deviceScaleFactor,
    isMobile: view.isMobile,
    hasTouch: view.hasTouch
  });

  // Avoid analytics traffic and variable third-party embeds during layout checks.
  await context.route('https://**', route => route.fulfill({body:'',contentType:'text/html'}));
  if (view.lang) await context.addInitScript(lang => { if (window === window.top && location.protocol.startsWith('http')) localStorage.setItem('am_tutorial_lang', lang); }, view.lang);
  for (const rel of PAGES) {
    const page = await context.newPage();
    const url = `${BASE_URL}/${rel}`;
    console.log(`\nChecking [${view.name}] ${url}`);

    const errors = [];
    page.on('console', msg => {
      if (msg.type() !== 'error') return;
      const text = msg.text();
      const isExternalResourceFailure = text.includes('Failed to load resource:') && (
        text.includes('ERR_TUNNEL_CONNECTION_FAILED') ||
        text.includes('ERR_CERT_AUTHORITY_INVALID')
      );
      if (!isExternalResourceFailure) errors.push(`console: ${text}`);
    });
    page.on('pageerror', err => errors.push(`pageerror: ${err.message}`));

    await page.goto(url, { waitUntil: 'networkidle' });

    // Full-page screenshots include lazy images below the viewport.
    await page.locator('.section-card img').evaluateAll(images => Promise.all(images.map(img => {
      img.loading = 'eager';
      return img.decode();
    })));
    const issues = await page.evaluate(() => {
      const problems = [];
      const requireText = selector => {
        if (!document.querySelector(selector)?.textContent.trim()) problems.push('Missing ' + selector);
      };
      if (document.documentElement.scrollWidth > innerWidth) problems.push('Horizontal overflow');
      if (document.querySelector('.lesson')) {
        for (const selector of ['#lesson-title', '.about p',
          '.lesson-item[aria-current]', '#complete']) requireText(selector);
        if (/\/(other-[78]|after-launch-4)\.html$/.test(location.pathname)) {
          requireText('.about h2');
          requireText('.about h2 + p');
        }
        if (!document.querySelector('iframe[data-src], a[data-facebook][href]')) problems.push('Missing video');
        const items = document.querySelectorAll('.lesson-item');
        if (items.length !== document.querySelector('aside progress')?.max) problems.push('Wrong course total');
        items.forEach((item,i) => {
          if (!item.querySelector('[data-i18n]')?.textContent.trim()) problems.push('Empty lesson ' + (i+1));
        });
      } else {
        requireText('#hub-title');
        requireText('.feature h2');
        if (document.querySelectorAll('.section-card').length !== 10) problems.push('Expected ten courses');
      }
      return problems;
    });
    errors.push(...issues);

    const shot = path.join(OUT_DIR, `${view.name}__${rel.replace(/[/.]/g, '_')}.png`);
    await page.screenshot({ path: shot, fullPage: true });
    console.log(`Saved screenshot: ${shot}`);

    if (errors.length) {
      errors.forEach(msg => fail(`[${view.name}] ${rel}: ${msg}`));
    } else {
      console.log(`✅ [${view.name}] Visual content checks passed`);
    }

    await page.close();
  }

  await context.close();
}

await browser.close();
if (process.exitCode) process.exit(process.exitCode);
