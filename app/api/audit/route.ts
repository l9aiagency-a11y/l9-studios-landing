import { NextRequest, NextResponse } from 'next/server';
import { scrapeWebsite } from './scraper';
import { extractRelevantHTML } from './htmlExtractor';
import { analyzeWithClaude } from './claudeAnalysis';
import { getCachedAudit, saveAudit, checkRateLimitKV } from './kvStore';

function normalizeUrl(raw: string): string {
  let url = raw.trim();
  if (!url.startsWith('http://') && !url.startsWith('https://')) {
    url = 'https://' + url;
  }
  new URL(url); // validate
  return url;
}

function getHostname(url: string): string {
  return new URL(url).hostname.replace(/^www\./, '');
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const rawUrl: string = body?.url;

    if (!rawUrl || typeof rawUrl !== 'string') {
      return NextResponse.json(
        { error: true, message: 'Zadejte prosím platnou webovou adresu.' },
        { status: 400 },
      );
    }

    let url: string;
    try {
      url = normalizeUrl(rawUrl);
    } catch {
      return NextResponse.json(
        { error: true, message: 'Zadejte prosím platnou webovou adresu.' },
        { status: 400 },
      );
    }

    // Rate limit (persistent via Redis)
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip') ||
      'unknown';

    if (!(await checkRateLimitKV(ip))) {
      return NextResponse.json(
        { error: true, message: 'Dosáhli jste denního limitu 3 auditů. Zkuste to zítra.' },
        { status: 429 },
      );
    }

    // Check cache by hostname (24h)
    const hostname = getHostname(url);
    const cached = await getCachedAudit(hostname);
    if (cached) {
      return NextResponse.json({
        url: cached.url,
        auditId: cached.id,
        screenshots: cached.screenshots,
        audit: cached.audit,
      });
    }

    // Scrape website
    let scraperResult;
    try {
      scraperResult = await scrapeWebsite(url);
    } catch (err: unknown) {
      const message =
        err instanceof Error && err.message.includes('timeout')
          ? 'Web se načítá příliš dlouho. Zkuste to za chvíli.'
          : 'Web se nepodařilo načíst. Zkontrolujte URL a zkuste to znovu.';
      return NextResponse.json({ error: true, message }, { status: 422 });
    }

    // Extract HTML + Claude analysis
    const htmlData = extractRelevantHTML(scraperResult.html, url);

    let audit;
    try {
      audit = await analyzeWithClaude(
        url,
        scraperResult.desktopScreenshot,
        scraperResult.mobileScreenshot,
        htmlData,
      );
    } catch {
      return NextResponse.json(
        { error: true, message: 'Analýza se nezdařila. Zkuste to prosím znovu.' },
        { status: 502 },
      );
    }

    const screenshots = {
      desktop: `data:image/png;base64,${scraperResult.desktopScreenshot}`,
      mobile: `data:image/png;base64,${scraperResult.mobileScreenshot}`,
    };

    // Save to Redis
    const auditId = await saveAudit({ url, screenshots, audit }, hostname);

    return NextResponse.json({ url, auditId, screenshots, audit });
  } catch {
    return NextResponse.json(
      { error: true, message: 'Něco se pokazilo. Zkuste to prosím znovu.' },
      { status: 500 },
    );
  }
}
