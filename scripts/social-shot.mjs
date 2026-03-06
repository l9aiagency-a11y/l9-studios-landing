import { chromium } from '@playwright/test';
const browser = await chromium.launch();
const page = await browser.newPage();
await page.setViewportSize({ width: 1440, height: 900 });
await page.goto('http://localhost:3001', { waitUntil: 'networkidle', timeout: 20000 });
await page.waitForTimeout(500);
await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
const totalHeight = await page.evaluate(() => document.body.scrollHeight);
for (let y = 0; y <= totalHeight; y += 400) {
  await page.evaluate((scrollY) => window.scrollTo({ top: scrollY, behavior: 'instant' }), y);
  await page.waitForTimeout(200);
}
await page.waitForTimeout(1000);
const top = await page.evaluate(() => {
  const el = document.getElementById('social-proof');
  return el ? el.getBoundingClientRect().top + window.scrollY : null;
});
console.log('social-proof y:', top);
if (top !== null) {
  await page.evaluate((y) => window.scrollTo({ top: Math.max(0, y - 100), behavior: 'instant' }), top);
  await page.waitForTimeout(300);
  await page.screenshot({ path: 'screenshots/v5-social-proof.png' });
  console.log('Saved v5-social-proof.png');
}
await browser.close();
