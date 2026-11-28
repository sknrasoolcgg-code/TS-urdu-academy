import type { ContentTranslation, LanguageCode, LocalizedText } from './language';

export interface Category {
  id: string;
  slug: string;
  name: LocalizedText;
  module: 'news' | 'announcements' | 'events' | 'publications' | 'literature' | 'gallery';
}

export interface MediaAsset {
  id: string;
  url: string;
  mimeType: string;
  fileName: string;
  alt: LocalizedText;
  caption?: LocalizedText;
  width?: number;
  height?: number;
  uploadedAt: string;
}

export interface AttachmentDocument {
  id: string;
  fileName: string;
  fileSizeLabel: string;
  mimeType: 'application/pdf';
  label: LocalizedText;
  downloadUrl: string;
}

/**
 * Base multilingual content entity suitable for Spring Boot / PostgreSQL serialization.
 */
export interface MultilingualEntity {
  id: string;
  slug: string;
  category: Category;
  featuredImage?: MediaAsset;
  translations: Partial<Record<LanguageCode, ContentTranslation>>;
  createdAt: string;
  updatedAt: string;
}

export interface NewsItem extends MultilingualEntity {
  isFeatured: boolean;
  publishedDate: string;
  readTimeMinutes: number;
  authorLabel: LocalizedText;
  attachments?: AttachmentDocument[];
}

export interface AnnouncementItem extends MultilingualEntity {
  referenceNumber: string;
  announcementDate: string;
  expiryDate?: string;
  isPinned: boolean;
  attachments: AttachmentDocument[];
}

export interface EventItem extends MultilingualEntity {
  eventDate: string;
  eventTime: LocalizedText;
  venue: LocalizedText;
  isUpcoming: boolean;
  registrationNote?: LocalizedText;
}

export interface PublicationItem extends MultilingualEntity {
  author: LocalizedText;
  publisher: LocalizedText;
  publicationYear: number;
  bookLanguage: LocalizedText;
  isbnOrCatalogNo: string;
  pagesCount: number;
  coverTone: 'emerald' | 'dark-green' | 'charcoal' | 'bronze';
  pdfAttachment?: AttachmentDocument;
}

export interface LiteraryPiece extends MultilingualEntity {
  genre: 'poetry' | 'essay' | 'personality';
  writerName: LocalizedText;
  eraOrContext: LocalizedText;
  featuredCoupletUrdu?: string[];
  featuredCoupletEnglish?: string[];
}

export interface AwardItem {
  id: string;
  year: number;
  awardName: LocalizedText;
  categoryLabel: LocalizedText;
  recipientLabel: LocalizedText;
  citation: LocalizedText;
  image?: MediaAsset;
}

export interface AcademyActivity {
  id: string;
  indexNumber: string;
  title: LocalizedText;
  summary: LocalizedText;
  scopeLabel: LocalizedText;
  targetRoute: string;
}

export interface GalleryImage {
  id: string;
  media: MediaAsset;
  sortOrder: number;
}

export interface GalleryAlbum {
  id: string;
  slug: string;
  title: LocalizedText;
  description: LocalizedText;
  eventDate: string;
  coverImage: MediaAsset;
  images: GalleryImage[];
}

export interface NavigationMenuItem {
  id: string;
  label: LocalizedText;
  path: string;
  isExternal?: boolean;
  sortOrder: number;
  visible: boolean;
  children?: NavigationMenuItem[];
}

export interface SiteSettings {
  academyName: LocalizedText;
  governmentAffiliation: LocalizedText;
  tagline: LocalizedText;
  addressPlaceholder: LocalizedText;
  phonePlaceholder: string;
  emailPlaceholder: string;
  officeHoursPlaceholder: LocalizedText;
  importantLinks: Array<{
    id: string;
    label: LocalizedText;
    path: string;
    description: LocalizedText;
  }>;
}

export interface HomePagePayload {
  heroFeature: {
    eyebrow: LocalizedText;
    headline: LocalizedText;
    subheadline: LocalizedText;
    primaryCta: { label: LocalizedText; path: string };
    secondaryCta: { label: LocalizedText; path: string };
    image: MediaAsset;
    institutionalHighlights: Array<{
      id: string;
      label: LocalizedText;
      value: LocalizedText;
      note: LocalizedText;
    }>;
  };
  featuredAnnouncements: AnnouncementItem[];
  latestNews: NewsItem[];
  upcomingEvents: EventItem[];
  featuredPublications: PublicationItem[];
  featuredLiterature: LiteraryPiece[];
  activities: AcademyActivity[];
  awards: AwardItem[];
  galleryAlbums: GalleryAlbum[];
  siteSettings: SiteSettings;
}

export interface SearchResultItem {
  id: string;
  module: 'news' | 'announcements' | 'events' | 'publications' | 'literature';
  title: string;
  summary: string;
  dateLabel: string;
  categoryLabel: string;
  languageAvailable: LanguageCode[];
  route: string;
  referenceNumber?: string;
}

export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
