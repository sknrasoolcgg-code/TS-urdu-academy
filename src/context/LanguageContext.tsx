import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { LanguageCode, TextDirection } from '../types';
import { translations, type PortalTranslations } from '../i18n/translations';
import {
  DEFAULT_LANGUAGE,
  getLanguageConfig,
  getOppositeLanguage,
  isSupportedLanguage,
  LANGUAGE_LIST,
  LANGUAGE_STORAGE_KEY,
  type LanguageConfig,
} from '../i18n/config';

interface LanguageContextValue {
  language: LanguageCode;
  dir: TextDirection;
  isRTL: boolean;
  config: LanguageConfig;
  supportedLanguages: LanguageConfig[];
  t: PortalTranslations;
  setLanguage: (lang: LanguageCode) => void;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextValue | undefined>(undefined);

function resolveInitialLanguage(): LanguageCode {
  try {
    const params = new URLSearchParams(window.location.search);
    const queryLang = params.get('lang');
    if (isSupportedLanguage(queryLang)) {
      return queryLang;
    }
    const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (isSupportedLanguage(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage or URL access errors in restricted environments
  }
  return DEFAULT_LANGUAGE;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<LanguageCode>(resolveInitialLanguage);

  const config = getLanguageConfig(language);
  const dir: TextDirection = config.dir;
  const isRTL = dir === 'rtl';

  // Apply language and direction to the document root and persist selection
  useEffect(() => {
    const html = document.documentElement;
    html.lang = language;
    html.dir = dir;
    html.setAttribute('data-dir', dir);
    html.setAttribute('data-lang', language);
    document.body.dir = dir;
    document.title = config.documentTitle;

    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore persistence failures
    }
  }, [language, dir, config.documentTitle]);

  // Synchronize language selection across browser tabs
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === LANGUAGE_STORAGE_KEY && isSupportedLanguage(event.newValue)) {
        setLanguageState(event.newValue);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const setLanguage = useCallback((nextLang: LanguageCode) => {
    if (isSupportedLanguage(nextLang)) {
      setLanguageState(nextLang);
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => getOppositeLanguage(prev));
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      language,
      dir,
      isRTL,
      config,
      supportedLanguages: LANGUAGE_LIST,
      t: translations[language],
      setLanguage,
      toggleLanguage,
    }),
    [language, dir, isRTL, config, setLanguage, toggleLanguage]
  );

  return (
    <LanguageContext.Provider value={value}>
      {/* Apply direction explicitly at the React application root */}
      <div dir={dir} lang={language} data-dir={dir} className="min-h-screen">
        {children}
      </div>
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
