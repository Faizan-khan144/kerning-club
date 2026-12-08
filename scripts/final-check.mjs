import { chromium } from 'playwright-core';

const executablePath =
  process.env.CHROME_PATH ??
  'C:\\Users\\ALICOM4\\AppData\\Local\\ms-playwright\\chromium-1255\\chrome-win64\\chrome.exe';

const browser = await chromium.launch({
  executablePath,
  headless: true,
  args: ['--disable-gpu', '--renderer-process-limit=2'],
});
const page = await browser.newPage({ viewport: { width: 1440, height: 980 }, deviceScaleFactor: 1 });
page.setDefaultTimeout(30_000);
await page.goto('http://localhost:5173', { waitUntil: 'load' });
await page.waitForTimeout(6500);
await page.screenshot({ path: 'shots/final-hero.png' });

await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
await page.waitForTimeout(500);

await page.locator('.site-foot').scrollIntoViewIfNeeded();
await page.waitForTimeout(900);
const sticky = await page.evaluate(() => ({
  isOn: document.querySelector('.sticky-play')?.classList.contains('is-on'),
  top: document.querySelector('.sticky-play')?.getBoundingClientRect().top,
}));
console.log('sticky at footer:', JSON.stringify(sticky));

await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
await page.waitForTimeout(400);
const menuVisible = await page.locator('.head-burger').isVisible();
console.log('burger visible:', menuVisible);

await browser.close();
console.log('final check done');
