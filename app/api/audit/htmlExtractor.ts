import * as cheerio from 'cheerio';

export interface ExtractedHTML {
  meta: {
    title: string;
    description: string;
    viewport: string;
    ogTitle: string;
    ogDescription: string;
    ogImage: string;
    canonical: string;
  };
  headings: {
    h1: string[];
    h2: string[];
    h3: string[];
  };
  navigation: string[];
  images: { src: string; alt: string; width: string; height: string }[];
  cta: {
    buttons: string[];
    forms: { action: string; fields: string[] }[];
  };
  content: {
    paragraphs: string[];
    internalLinks: number;
    externalLinks: number;
  };
  technical: {
    hasViewportMeta: boolean;
    scriptsCount: number;
    stylesheetsCount: number;
    hasStructuredData: boolean;
    language: string;
  };
}

export function extractRelevantHTML(rawHtml: string, baseUrl: string): ExtractedHTML {
  const $ = cheerio.load(rawHtml);

  const meta = {
    title: $('title').first().text().trim(),
    description: $('meta[name="description"]').attr('content') || '',
    viewport: $('meta[name="viewport"]').attr('content') || '',
    ogTitle: $('meta[property="og:title"]').attr('content') || '',
    ogDescription: $('meta[property="og:description"]').attr('content') || '',
    ogImage: $('meta[property="og:image"]').attr('content') || '',
    canonical: $('link[rel="canonical"]').attr('href') || '',
  };

  const headings = {
    h1: $('h1').map((_, el) => $(el).text().trim()).get().slice(0, 5),
    h2: $('h2').map((_, el) => $(el).text().trim()).get().slice(0, 10),
    h3: $('h3').map((_, el) => $(el).text().trim()).get().slice(0, 10),
  };

  const navigation = $('nav a, header a')
    .map((_, el) => $(el).text().trim())
    .get()
    .filter((t) => t.length > 0 && t.length < 50)
    .slice(0, 20);

  const images = $('img')
    .map((_, el) => ({
      src: $(el).attr('src') || '',
      alt: $(el).attr('alt') || '',
      width: $(el).attr('width') || '',
      height: $(el).attr('height') || '',
    }))
    .get()
    .slice(0, 20);

  const buttons = $('button, a[class*="btn"], a[class*="cta"], input[type="submit"]')
    .map((_, el) => $(el).text().trim())
    .get()
    .filter((t) => t.length > 0 && t.length < 80)
    .slice(0, 15);

  const forms = $('form')
    .map((_, el) => ({
      action: $(el).attr('action') || '',
      fields: $(el)
        .find('input, textarea, select')
        .map((__, field) => $(field).attr('name') || $(field).attr('type') || '')
        .get()
        .filter(Boolean),
    }))
    .get()
    .slice(0, 5);

  const paragraphs = $('p')
    .map((_, el) => $(el).text().trim())
    .get()
    .filter((t) => t.length > 20)
    .slice(0, 10)
    .map((t) => (t.length > 200 ? t.slice(0, 200) + '…' : t));

  let internalLinks = 0;
  let externalLinks = 0;
  let host: string;
  try {
    host = new URL(baseUrl).host;
  } catch {
    host = '';
  }
  $('a[href]').each((_, el) => {
    const href = $(el).attr('href') || '';
    if (href.startsWith('http') && !href.includes(host)) {
      externalLinks++;
    } else {
      internalLinks++;
    }
  });

  const technical = {
    hasViewportMeta: !!meta.viewport,
    scriptsCount: $('script').length,
    stylesheetsCount: $('link[rel="stylesheet"]').length,
    hasStructuredData: $('script[type="application/ld+json"]').length > 0,
    language: $('html').attr('lang') || '',
  };

  return {
    meta,
    headings,
    navigation,
    images,
    cta: { buttons, forms },
    content: { paragraphs, internalLinks, externalLinks },
    technical,
  };
}
