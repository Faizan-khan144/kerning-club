import { chromium } from 'playwright-core';

const executablePath =
  process.env.CHROME_PATH ??
  'C:\\Users\\ALICOM4\\AppData\\Local\\ms-playwright\\chromium-1255\\chrome-win64\\chrome.exe';

const base = process.env.BASE_URL ?? 'http://localhost:5173';

const browser = await chromium.launch({
  executablePath,
  headless: true,
  args: ['--disable-gpu', '--renderer-process-limit=2'],
  timeout: 45_000,
});

const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
page.setDefaultTimeout(30_000);

await page.goto(`${base}/og-card.html`, { waitUntil: 'load', timeout: 30_000 });
await page.evaluate(() => document.fonts.ready.then(() => true));
await page.waitForTimeout(500);
await page.screenshot({ path: 'public/og.png' });
await browser.close();

console.log('wrote public/og.png');
