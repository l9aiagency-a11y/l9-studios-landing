export const INDUSTRY_AVERAGE = 6.8;

export interface AuditCategoryData {
  key: string;
  icon: string;
  label: string;
  score: number;
  recommendation: string;
}

export interface AuditData {
  url: string;
  overall: number;
  summary: string;
  categories: AuditCategoryData[];
}

export const DEMO_AUDIT: AuditData = {
  url: 'www.vasbarber.cz',
  overall: 4.2,
  summary:
    'Web má zastaralý design bez jasných výzev k akci. Mobilní verze je nefunkční a SEO chybí základní optimalizace.',
  categories: [
    {
      key: 'design',
      icon: '🎨',
      label: 'Design & Vizuál',
      score: 3,
      recommendation:
        'Zastaralý vizuál bez jednotného stylu. Chybí moderní typografie a konzistentní barevná paleta.',
    },
    {
      key: 'ux',
      icon: '🧭',
      label: 'UX & Navigace',
      score: 5,
      recommendation:
        'Navigace je funkční, ale nepřehledná. Uživatel musí příliš klikat, než se dostane k cíli.',
    },
    {
      key: 'mobile',
      icon: '📱',
      label: 'Mobilní verze',
      score: 3,
      recommendation:
        'Web není responzivní. Na mobilu se text překrývá a tlačítka jsou příliš malá na dotek.',
    },
    {
      key: 'seo',
      icon: '🔍',
      label: 'SEO & Vyhledávače',
      score: 4,
      recommendation:
        'Chybí meta description, alt texty u obrázků a strukturovaná data pro Google.',
    },
    {
      key: 'content',
      icon: '✍️',
      label: 'Obsah & Copy',
      score: 6,
      recommendation:
        'Texty jsou informativní, ale postrádají strukturu a jasné výzvy k akci.',
    },
    {
      key: 'cta',
      icon: '🎯',
      label: 'CTA & Konverze',
      score: 2,
      recommendation:
        'Žádné jasné CTA. Návštěvník neví, co má udělat jako další krok — chybí formulář i tlačítka.',
    },
    {
      key: 'speed',
      icon: '⚡',
      label: 'Rychlost & Výkon',
      score: 5,
      recommendation:
        'Načítání 4.2s na mobilu. Neoptimalizované obrázky a chybí lazy loading.',
    },
  ],
};
