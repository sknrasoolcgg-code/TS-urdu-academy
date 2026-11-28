import type { LanguageCode, TextDirection } from '../types';

export interface LanguageConfig {
  code: LanguageCode;
  locale: string;
  dir: TextDirection;
  nativeLabel: string;
  englishLabel: string;
  documentTitle: string;
  fontClass: string;
}

export const LANGUAGE_STORAGE_KEY = 'tsua_portal_language';
export const DEFAULT_LANGUAGE: LanguageCode = 'en';

export const SUPPORTED_LANGUAGES: Record<LanguageCode, LanguageConfig> = {
  en: {
    code: 'en',
    locale: 'en-IN',
    dir: 'ltr',
    nativeLabel: 'English',
    englishLabel: 'English',
    documentTitle: 'Telangana State Urdu Academy | Official Portal',
    fontClass: 'latin-script',
  },
  ur: {
    code: 'ur',
    locale: 'ur-IN',
    dir: 'rtl',
    nativeLabel: 'اردو',
    englishLabel: 'Urdu',
    documentTitle: 'تلنگانہ اسٹیٹ اردو اکیڈمی | سرکاری پورٹل',
    fontClass: 'urdu-script',
  },
};

export const LANGUAGE_LIST: LanguageConfig[] = [
  SUPPORTED_LANGUAGES.en,
  SUPPORTED_LANGUAGES.ur,
];

export function isSupportedLanguage(value: string | null | undefined): value is LanguageCode {
  return value === 'en' || value === 'ur';
}

export function getLanguageConfig(code: LanguageCode): LanguageConfig {
  return SUPPORTED_LANGUAGES[code] ?? SUPPORTED_LANGUAGES[DEFAULT_LANGUAGE];
}

export function getTextDirection(code: LanguageCode): TextDirection {
  return getLanguageConfig(code).dir;
}

export function getOppositeLanguage(code: LanguageCode): LanguageCode {
  return code === 'en' ? 'ur' : 'en';
}
