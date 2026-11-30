import type { ContentStatus, ContentTranslation, LanguageCode, LocalizedText } from './language';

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
  primaryLanguage: LanguageCode;
  status: ContentStatus;
  relatedNewsIds: string[];
  attachments?: AttachmentDocument[];
}

export interface NewsQueryParams {
  page?: number;
  pageSize?: number;
  categorySlug?: string;
  search?: string;
  dateFrom?: string;
  dateTo?: string;
  language?: LanguageCode | 'all';
  featuredOnly?: boolean;
}

export interface NewsDetailPayload {
  article: NewsItem;
  relatedNews: NewsItem[];
}

export interface AnnouncementItem extends MultilingualEntity {
  referenceNumber: string;
  announcementDate: string;
  expiryDate?: string;
  isPinned: boolean;
  status: ContentStatus;
  issuingOffice: LocalizedText;
  attachments: AttachmentDocument[];
}

export interface AnnouncementQueryParams {
  page?: number;
  pageSize?: number;
  categorySlug?: string;
  search?: string;
  dateFrom?: string;
  dateTo?: string;
  validity?: 'all' | 'active' | 'expired';
  language?: LanguageCode | 'all';
}

export interface AnnouncementDetailPayload {
  announcement: AnnouncementItem;
  relatedAnnouncements: AnnouncementItem[];
}

export interface EventItem extends MultilingualEntity {
  eventDate: string;
  eventTime: LocalizedText;
  venue: LocalizedText;
  isUpcoming: boolean;
  isFeatured: boolean;
  primaryLanguage: LanguageCode;
  status: ContentStatus;
  poster?: MediaAsset;
  gallery: MediaAsset[];
  relatedEventIds: string[];
  registrationNote?: LocalizedText;
}

export interface EventQueryParams {
  page?: number;
  pageSize?: number;
  categorySlug?: string;
  search?: string;
  timeframe?: 'all' | 'upcoming' | 'past';
  dateFrom?: string;
  dateTo?: string;
  language?: LanguageCode | 'all';
}

export interface EventDetailPayload {
  event: EventItem;
  relatedEvents: EventItem[];
}

export type PublicationLanguageCode = 'ur' | 'en' | 'bilingual' | 'trilingual';

export interface PublicationItem extends MultilingualEntity {
  author: LocalizedText;
  publisher: LocalizedText;
  publicationYear: number;
  bookLanguage: LocalizedText;
  bookLanguageCode: PublicationLanguageCode;
  isbnOrCatalogNo: string;
  pagesCount: number;
  coverTone: 'emerald' | 'dark-green' | 'charcoal' | 'bronze';
  status: ContentStatus;
  isFeatured: boolean;
  primaryLanguage: LanguageCode;
  editionLabel?: LocalizedText;
  pdfAuthorizationNote?: LocalizedText;
  pdfAttachment?: AttachmentDocument;
  relatedPublicationIds: string[];
}

export interface PublicationQueryParams {
  page?: number;
  pageSize?: number;
  categorySlug?: string;
  search?: string;
  bookLanguage?: 'all' | PublicationLanguageCode;
  publicationYear?: number | 'all';
  editionLanguage?: LanguageCode | 'all';
  pdfOnly?: boolean;
}

export interface PublicationDetailPayload {
  publication: PublicationItem;
  relatedPublications: PublicationItem[];
}

export type LiterarySectionType =
  | 'poetry'
  | 'articles'
  | 'writers'
  | 'poets'
  | 'personalities'
  | 'essays'
  | 'resources';

export interface LiteraryPiece extends MultilingualEntity {
  genre: 'poetry' | 'essay' | 'personality';
  section: LiterarySectionType;
  status: ContentStatus;
  isFeatured: boolean;
  primaryLanguage: LanguageCode;
  urduFirst?: boolean;
  publishedDate: string;
  readTimeMinutes: number;
  writerName: LocalizedText;
  authorRole?: LocalizedText;
  authorBio?: LocalizedText;
  eraOrContext: LocalizedText;
  literaryForm?: LocalizedText;
  featuredCoupletUrdu?: string[];
  featuredCoupletEnglish?: string[];
  verseStanzasUrdu?: string[][];
  verseStanzasEnglish?: string[][];
  resourceHighlights?: LocalizedText[];
  relatedPieceIds: string[];
}

export interface LiteratureQueryParams {
  page?: number;
  pageSize?: number;
  section?: 'all' | LiterarySectionType;
  categorySlug?: string;
  search?: string;
  language?: LanguageCode | 'all';
  featuredOnly?: boolean;
}

export interface LiteratureDetailPayload {
  piece: LiteraryPiece;
  relatedPieces: LiteraryPiece[];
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

export interface AboutObjective {
  id: string;
  indexNumber: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface AboutTimelinePlaceholder {
  id: string;
  sequenceNumber: string;
  periodPlaceholder: LocalizedText;
  titlePlaceholder: LocalizedText;
  descriptionPlaceholder: LocalizedText;
  sourceNote: LocalizedText;
}

export interface AdministrationPlaceholder {
  id: string;
  designation: LocalizedText;
  department: LocalizedText;
  incumbentPlaceholder: LocalizedText;
  responsibility: LocalizedText;
}

export interface InstitutionalProfileField {
  id: string;
  label: LocalizedText;
  value: LocalizedText;
}

export interface AboutPageData {
  introduction: {
    kicker: LocalizedText;
    title: LocalizedText;
    lead: LocalizedText;
    bilingualMotto: LocalizedText;
    governanceNotice: LocalizedText;
  };
  overview: {
    heading: LocalizedText;
    paragraphs: LocalizedText[];
    featuredMedia: MediaAsset;
    profileFacts: InstitutionalProfileField[];
  };
  vision: {
    title: LocalizedText;
    statement: LocalizedText;
    elaboration: LocalizedText;
  };
  mission: {
    title: LocalizedText;
    statement: LocalizedText;
    elaboration: LocalizedText;
  };
  objectives: AboutObjective[];
  historicalTimeline: {
    notice: LocalizedText;
    milestones: AboutTimelinePlaceholder[];
  };
  institutionalActivities: AcademyActivity[];
  administration: {
    notice: LocalizedText;
    secondaryMedia: MediaAsset;
    offices: AdministrationPlaceholder[];
  };
  relatedLinks: Array<{
    id: string;
    label: LocalizedText;
    category: LocalizedText;
    description: LocalizedText;
    path: string;
  }>;
}

