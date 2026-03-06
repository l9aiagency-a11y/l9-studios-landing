import Anthropic from '@anthropic-ai/sdk';
import type { ExtractedHTML } from './htmlExtractor';

const anthropic = new Anthropic();

export interface AuditCategory {
  key: string;
  label: string;
  score: number;
  recommendation: string;
}

export interface AuditResult {
  language: string;
  overall: number;
  summary: string;
  categories: AuditCategory[];
}

const SYSTEM_PROMPT = `Jsi expert na webový design, UX, SEO a konverzní optimalizaci.

Dostaneš 3 vstupy o jednom webu:
1. Screenshot desktop verze (obrázek)
2. Screenshot mobilní verze (obrázek)
3. Očištěné HTML data (strukturovaný JSON)

Analyzuj web a ohodnoť ho v 7 kategoriích na stupnici 1-10. Ke každé kategorii napiš 1-2 věty co konkrétně zlepšit.

Pravidla hodnocení:
- Design & Vizuál: Hodnoť ze screenshotů — barvy, typografie, vizuální hierarchie, modernost
- UX & Navigace: Hodnoť ze screenshotů + HTML navigace — přehlednost, intuitivnost
- Mobilní verze: Hodnoť z mobile screenshotu + viewport meta — responsivita, čitelnost
- SEO & Vyhledávače: Hodnoť z HTML — meta tagy, nadpisy, alt texty, strukturovaná data
- Obsah & Copy: Hodnoť ze screenshotů + HTML texty — kvalita, jasnost, tone of voice
- CTA & Konverze: Hodnoť ze screenshotů + HTML buttony/formuláře — výraznost, umístění
- Rychlost & Výkon: Hodnoť z HTML — počet skriptů, stylesheetů, obrázků bez rozměrů

Buď upřímný a konkrétní. Piš přesně co vidíš a co by pomohlo. Žádné obecné fráze.

Detekuj jazyk webu a odpověz VE STEJNÉM JAZYCE.

Odpověz POUZE tímto JSON (žádný další text, žádné backticky):
{
  "language": "cs",
  "overall": 5.4,
  "summary": "Jednověté shrnutí celkového stavu webu.",
  "categories": [
    { "key": "design", "label": "Design & Vizuál", "score": 6, "recommendation": "..." },
    { "key": "ux", "label": "UX & Navigace", "score": 5, "recommendation": "..." },
    { "key": "mobile", "label": "Mobilní verze", "score": 4, "recommendation": "..." },
    { "key": "seo", "label": "SEO & Vyhledávače", "score": 7, "recommendation": "..." },
    { "key": "content", "label": "Obsah & Copy", "score": 5, "recommendation": "..." },
    { "key": "cta", "label": "CTA & Konverze", "score": 3, "recommendation": "..." },
    { "key": "speed", "label": "Rychlost & Výkon", "score": 6, "recommendation": "..." }
  ]
}`;

export async function analyzeWithClaude(
  url: string,
  desktopBase64: string,
  mobileBase64: string,
  htmlData: ExtractedHTML,
): Promise<AuditResult> {
  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-20250514',
    max_tokens: 1500,
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: 'user',
        content: [
          {
            type: 'text',
            text: `Zanalyzuj tento web: ${url}\n\nHTML data:\n${JSON.stringify(htmlData)}`,
          },
          {
            type: 'image',
            source: { type: 'base64', media_type: 'image/png', data: desktopBase64 },
          },
          {
            type: 'image',
            source: { type: 'base64', media_type: 'image/png', data: mobileBase64 },
          },
        ],
      },
    ],
  });

  const text =
    response.content[0].type === 'text' ? response.content[0].text : '';

  const parsed: AuditResult = JSON.parse(text);

  // Validate structure
  if (
    typeof parsed.overall !== 'number' ||
    !Array.isArray(parsed.categories) ||
    parsed.categories.length !== 7
  ) {
    throw new Error('Invalid Claude response structure');
  }

  return parsed;
}
