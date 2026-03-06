import { chromium } from '@playwright/test';

const url = process.argv[2] || 'http://localhost:3001';
const outFile = process.argv[3] || '/tmp/pw-screenshot.png';

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setViewportSize({ width: 1440, height: 900 });

await page.goto(url, { waitUntil: 'networkidle', timeout: 20000 });
await page.waitForTimeout(500);

// Disable smooth scroll for reliable viewport positioning
await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });

// Scroll through the entire page to trigger all whileInView animations
const totalHeight = await page.evaluate(() => document.body.scrollHeight);
const step = 400;
for (let y = 0; y <= totalHeight; y += step) {
  await page.evaluate((scrollY) => window.scrollTo({ top: scrollY, behavior: 'instant' }), y);
  await page.waitForTimeout(250);
}
// Wait for all animations to fully complete
await page.waitForTimeout(1500);
// Scroll back to top
await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
await page.waitForTimeout(500);

await page.screenshot({ path: outFile, fullPage: true });
await browser.close();
console.log(`Saved: ${outFile}`);
