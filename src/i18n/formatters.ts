import type {
  ContentTranslation,
  LanguageCode,
  LocalizedText,
  MultilingualEntity,
  ResolvedTranslation,
} from '../types';

const URDU_MONTHS = [
  'جنوری',
  'فروری',
  'مارچ',
  'اپریل',
  'مئی',
  'جون',
  'جولائی',
  'اگست',
  'ستمبر',
  'اکتوبر',
  'نومبر',
  'دسمبر',
];

const EN_MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

export function getLocalizedText(text: LocalizedText, language: LanguageCode): string {
  return text[language] || text.en;
}

/**
 * Resolves the best published translation for a content entity.
 * Respects independent language publishing: if the requested language is in DRAFT or absent,
 * falls back gracefully to the other published language and marks `isFallback = true`.
 */
export function resolvePublishedTranslation(
  entity: MultilingualEntity,
  preferredLanguage: LanguageCode
): ResolvedTranslation | null {
  const primary = entity.translations[preferredLanguage];
  if (primary && primary.status === 'PUBLISHED') {
    return {
      translation: primary,
      isFallback: false,
      resolvedLanguage: preferredLanguage,
    };
  }

  const alternateLang: LanguageCode = preferredLanguage === 'en' ? 'ur' : 'en';
  const fallback = entity.translations[alternateLang];
  if (fallback && fallback.status === 'PUBLISHED') {
    return {
      translation: fallback,
      isFallback: true,
      resolvedLanguage: alternateLang,
    };
  }

  return null;
}

export function getPublishedLanguages(entity: MultilingualEntity): LanguageCode[] {
  const langs: LanguageCode[] = [];
  if (entity.translations.en?.status === 'PUBLISHED') langs.push('en');
  if (entity.translations.ur?.status === 'PUBLISHED') langs.push('ur');
  return langs;
}

export function formatDisplayDate(isoDate: string, language: LanguageCode): string {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return isoDate;
  }
  const [year, month, day] = parts;
  const monthIndex = Math.max(0, Math.min(11, month - 1));

  if (language === 'ur') {
    return `${day} ${URDU_MONTHS[monthIndex]} ${year}`;
  }
  return `${day} ${EN_MONTHS[monthIndex]} ${year}`;
}

export function extractDateParts(isoDate: string, language: LanguageCode): {
  day: string;
  month: string;
  year: string;
} {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return { day: '--', month: '', year: '' };
  }
  const [year, month, day] = parts;
  const monthIndex = Math.max(0, Math.min(11, month - 1));
  return {
    day: String(day).padStart(2, '0'),
    month: language === 'ur' ? URDU_MONTHS[monthIndex] : EN_MONTHS[monthIndex],
    year: String(year),
  };
}

export function getAvailableTranslationText(
  translation: ContentTranslation | undefined
): string {
  return translation?.title ?? '';
}
