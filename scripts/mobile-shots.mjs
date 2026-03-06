import { chromium } from '@playwright/test';

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setViewportSize({ width: 375, height: 812 }); // iPhone 13 size
await page.goto('http://localhost:3001', { waitUntil: 'networkidle', timeout: 20000 });
await page.waitForTimeout(500);
await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });

// Scroll through to trigger all animations
const totalHeight = await page.evaluate(() => document.body.scrollHeight);
for (let y = 0; y <= totalHeight; y += 400) {
  await page.evaluate((scrollY) => window.scrollTo({ top: scrollY, behavior: 'instant' }), y);
  await page.waitForTimeout(200);
}
await page.waitForTimeout(1000);

// Full page
await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
await page.waitForTimeout(300);
await page.screenshot({ path: 'screenshots/mobile-01-full.png', fullPage: true });
console.log('Saved mobile-01-full.png');

// Section shots
const sections = ['hero', 'problem', 'how-it-works', 'features', 'pricing'];
for (const id of sections) {
  const top = await page.evaluate((sectionId) => {
    const el = document.getElementById(sectionId);
    return el ? el.getBoundingClientRect().top + window.scrollY : null;
  }, id);
  if (top !== null) {
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), top);
    await page.waitForTimeout(300);
    await page.screenshot({ path: `screenshots/mobile-${id}.png` });
    console.log(`Saved mobile-${id}.png (y=${top})`);
  }
}

await browser.close();
