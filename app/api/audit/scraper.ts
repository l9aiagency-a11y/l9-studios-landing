import puppeteer, { type Browser } from 'puppeteer-core';

const isLocal = process.env.NODE_ENV === 'development';

async function getBrowser(): Promise<Browser> {
  if (isLocal) {
    return puppeteer.launch({
      args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu'],
      executablePath:
        '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
      headless: true,
    });
  }

  const chromium = (await import('@sparticuz/chromium')).default;
  return puppeteer.launch({
    args: chromium.args,
    defaultViewport: null,
    executablePath: await chromium.executablePath(),
    headless: (chromium as unknown as { headless: boolean }).headless,
  });
}

async function dismissCookieBanners(page: import('puppeteer-core').Page) {
  try {
    await page.evaluate(() => {
      const selectors = [
        '#CybotCookiebotDialogBodyLevelButtonLevelOptinAllowAll',
        '#CybotCookiebotDialogBodyButtonAccept',
        '#CybotCookiebotDialogBodyButtonDecline',
        '[data-cky-tag="accept-button"]',
        '.cookie-accept', '.accept-cookies',
        '#onetrust-accept-btn-handler',
        'button[aria-label="Accept"]',
        'button[aria-label="Accept all"]',
        '.cc-accept', '.cc-btn.cc-allow',
        '[data-testid="cookie-policy-dialog-accept-button"]',
        '.js-cookie-consent-agree',
      ];
      for (const sel of selectors) {
        const btn = document.querySelector<HTMLElement>(sel);
        if (btn) { btn.click(); break; }
      }
    });
    await new Promise((r) => setTimeout(r, 1500));
  } catch {
    // Ignore — cookie banner dismissal is best-effort
  }
}

export interface ScraperResult {
  desktopScreenshot: string;
  mobileScreenshot: string;
  html: string;
}

export async function scrapeWebsite(url: string): Promise<ScraperResult> {
  let browser: Browser | null = null;

  try {
    browser = await getBrowser();
    const page = await browser.newPage();

    // Block heavy resources
    await page.setRequestInterception(true);
    page.on('request', (req) => {
      const type = req.resourceType();
      if (['font', 'media'].includes(type)) {
        req.abort();
      } else {
        req.continue();
      }
    });

    // Desktop screenshot
    await page.setViewport({ width: 1920, height: 1080 });
    await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 15000 });
    await new Promise((r) => setTimeout(r, 2000));

    // Dismiss cookie banners before screenshots
    await dismissCookieBanners(page);

    const desktopScreenshot = (await page.screenshot({
      encoding: 'base64',
      type: 'png',
    })) as string;

    // Get HTML
    const html = await page.content();

    // Mobile screenshot
    await page.setViewport({ width: 375, height: 812, isMobile: true });
    await page.reload({ waitUntil: 'domcontentloaded', timeout: 15000 });
    await new Promise((r) => setTimeout(r, 2000));
    await dismissCookieBanners(page);

    const mobileScreenshot = (await page.screenshot({
      encoding: 'base64',
      type: 'png',
    })) as string;

    return { desktopScreenshot, mobileScreenshot, html };
  } finally {
    if (browser) {
      try {
        await browser.close();
      } catch {
        // Force kill the browser process if close fails
        browser.process()?.kill('SIGKILL');
      }
    }
  }
}
