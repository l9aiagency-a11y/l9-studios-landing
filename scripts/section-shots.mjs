import { chromium } from '@playwright/test';

const browser = await chromium.launch();
const page = await browser.newPage();
await page.setViewportSize({ width: 1440, height: 900 });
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

// Get actual section positions by ID
const sections = ['hero', 'problem', 'solution', 'how-it-works', 'features', 'dashboard', 'demo', 'pricing', 'early-access', 'faq'];

for (const id of sections) {
  const top = await page.evaluate((sectionId) => {
    const el = document.getElementById(sectionId);
    return el ? el.getBoundingClientRect().top + window.scrollY : null;
  }, id);

  if (top !== null) {
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), top);
    await page.waitForTimeout(300);
    await page.screenshot({ path: `screenshots/v4-${id}.png` });
    console.log(`Saved v4-${id}.png (y=${top})`);
  } else {
    console.log(`Section #${id} not found`);
  }
}

await browser.close();
