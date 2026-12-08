import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright-core';

const executablePath =
  process.env.CHROME_PATH ??
  'C:\\Users\\ALICOM4\\AppData\\Local\\ms-playwright\\chromium-1255\\chrome-win64\\chrome.exe';

const base = process.env.BASE_URL ?? 'http://127.0.0.1:5173';

await mkdir('shots', { recursive: true });

const browser = await chromium.launch({
  executablePath,
  headless: true,
  args: ['--disable-gpu', '--renderer-process-limit=2'],
});

const page = await browser.newPage({ viewport: { width: 1440, height: 980 }, deviceScaleFactor: 1 });

page.on('pageerror', (error) => console.log('PAGE ERROR:', error.message));
page.on('console', (message) => {
  if (message.type() === 'error') console.log('CONSOLE:', message.text());
});

await page.goto(base, { waitUntil: 'networkidle', timeout: 60_000 });
await page.waitForTimeout(3200);

const shots = [
  ['.hero', 'v4-hero'],
  ['.numbers', 'v4-numbers'],
  ['#drill', 'v4-drill'],
  ['#try', 'v4-try'],
  ['#scoring', 'v4-scoring'],
  ['#features', 'v4-features'],
  ['#record', 'v4-record'],
  ['.creed', 'v4-creed'],
  ['#faq', 'v4-faq'],
  ['.cta', 'v4-cta'],
  ['.site-foot', 'v4-footer'],
];

for (const [selector, name] of shots) {
  await page.locator(selector).scrollIntoViewIfNeeded();
  await page.waitForTimeout(750);
  await page.screenshot({ path: `shots/${name}.png` });
}

await page.evaluate(() => window.scrollTo({ top: 720, behavior: 'instant' }));
await page.waitForTimeout(600);
await page.screenshot({ path: 'shots/v4-header-scrolled.png' });

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1 });
await mobile.goto(base, { waitUntil: 'networkidle' });
await mobile.waitForTimeout(3000);
await mobile.screenshot({ path: 'shots/v4-mobile-hero.png' });

await mobile.locator('.hero-lab').scrollIntoViewIfNeeded();
await mobile.waitForTimeout(500);
await mobile.screenshot({ path: 'shots/v4-mobile-lab.png' });

await mobile.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
await mobile.waitForTimeout(400);
await mobile.locator('.head-burger').click();
await mobile.waitForTimeout(800);
await mobile.screenshot({ path: 'shots/v4-mobile-menu.png' });

const height = await page.evaluate(() => document.documentElement.scrollHeight);
console.log('page height', height);

await browser.close();
