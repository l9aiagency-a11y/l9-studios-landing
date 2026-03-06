'use client';

import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';
import { translations, type Lang, type Translations } from './translations';

const STORAGE_KEY = 'l9-lang';

/** Map global lang code ('cs') to coming-soon code ('cz') and vice-versa */
function readStoredLang(): Lang {
  if (typeof window === 'undefined') return 'cz';
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === 'cs') return 'cz';
  if (stored === 'cz' || stored === 'en' || stored === 'de') return stored;
  return 'cz';
}

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'cz',
  setLang: () => {},
  t: translations.cz,
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangRaw] = useState<Lang>('cz');

  // Hydrate from localStorage on mount + sync when other providers write
  useEffect(() => {
    setLangRaw(readStoredLang());
    const sync = () => setLangRaw(readStoredLang());
    window.addEventListener('l9-lang-change', sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener('l9-lang-change', sync);
      window.removeEventListener('storage', sync);
    };
  }, []);

  const setLang = useCallback((newLang: Lang) => {
    setLangRaw(newLang);
    localStorage.setItem(STORAGE_KEY, newLang);
    window.dispatchEvent(new Event('l9-lang-change'));
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations[lang] as Translations }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
