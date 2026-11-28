export type LanguageCode = 'en' | 'ur';
export type TextDirection = 'ltr' | 'rtl';

export type ContentStatus =
  | 'DRAFT'
  | 'SUBMITTED'
  | 'UNDER_REVIEW'
  | 'RETURNED'
  | 'APPROVED'
  | 'SCHEDULED'
  | 'PUBLISHED'
  | 'ARCHIVED';

export type UserRole =
  | 'ADMINISTRATOR'
  | 'AUTHOR'
  | 'EDITOR'
  | 'APPROVER'
  | 'PUBLISHER'
  | 'MEDIA_MANAGER';

/**
 * Relational-ready translation record (maps to PostgreSQL content_translations table).
 * Each language version maintains an independent publishing status and SEO metadata.
 */
export interface ContentTranslation {
  id: string;
  contentId: string;
  languageCode: LanguageCode;
  title: string;
  summary: string;
  body: string;
  slug: string;
  seoTitle?: string;
  seoDescription?: string;
  status: ContentStatus;
  publishedAt?: string;
  updatedAt: string;
}

export interface LocalizedText {
  en: string;
  ur: string;
}

export interface ResolvedTranslation {
  translation: ContentTranslation;
  isFallback: boolean;
  resolvedLanguage: LanguageCode;
}
