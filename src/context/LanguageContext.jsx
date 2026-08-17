import React, { createContext, useState, useEffect } from 'react';
import { translations, SUPPORTED_LANGUAGES } from '../data/translations';

export const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [currentLang, setCurrentLangState] = useState(() => {
    try {
      const saved = localStorage.getItem('threebrothers_lang');
      if (saved && ['TR', 'EN', 'DE', 'RU'].includes(saved.toUpperCase())) {
        return saved.toUpperCase();
      }
    } catch {
      // LocalStorage access fallback
    }
    return 'TR';
  });

  const setLanguage = (langCode) => {
    const formatted = langCode.toUpperCase();
    if (translations[formatted]) {
      setCurrentLangState(formatted);
      try {
        localStorage.setItem('threebrothers_lang', formatted);
      } catch {
        // LocalStorage fallback
      }
      document.documentElement.lang = formatted.toLowerCase();
    }
  };

  useEffect(() => {
    document.documentElement.lang = currentLang.toLowerCase();
  }, [currentLang]);

  const value = {
    currentLang,
    setLanguage,
    t: translations[currentLang] || translations.TR,
    languages: SUPPORTED_LANGUAGES
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export { useLanguage } from './useLanguage';
