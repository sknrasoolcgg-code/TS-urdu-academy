import type {
  AboutPageData,
  AnnouncementDetailPayload,
  AnnouncementItem,
  AnnouncementQueryParams,
  AwardItem,
  Category,
  EventDetailPayload,
  EventItem,
  EventQueryParams,
  GalleryAlbum,
  HomePagePayload,
  LanguageCode,
  LiteraryPiece,
  LiteratureDetailPayload,
  LiteratureQueryParams,
  NavigationMenuItem,
  NewsDetailPayload,
  NewsItem,
  NewsQueryParams,
  PaginatedResponse,
  PublicationDetailPayload,
  PublicationItem,
  PublicationQueryParams,
  SearchResultItem,
  SiteSettings,
} from '../types';
import {
  MOCK_ABOUT_PAGE_DATA,
  MOCK_ANNOUNCEMENTS,
  MOCK_AWARDS,
  MOCK_CATEGORIES,
  MOCK_EVENTS,
  MOCK_GALLERY_ALBUMS,
  MOCK_HOME_PAYLOAD,
  MOCK_LITERATURE,
  MOCK_NAVIGATION,
  MOCK_NEWS,
  MOCK_PUBLICATIONS,
  MOCK_SITE_SETTINGS,
} from '../data/mockPortalData';
import {
  formatDisplayDate,
  getLocalizedText,
  getPublishedLanguages,
  resolvePublishedTranslation,
} from '../i18n/formatters';

export interface PortalService {
  getHomePageData(): Promise<HomePagePayload>;
  getAboutPageData(): Promise<AboutPageData>;
  getNavigation(): Promise<NavigationMenuItem[]>;
  getSiteSettings(): Promise<SiteSettings>;
  getNews(): Promise<NewsItem[]>;
  getNewsCategories(): Promise<Category[]>;
  getFeaturedNews(): Promise<NewsItem[]>;
  getNewsList(params?: NewsQueryParams): Promise<PaginatedResponse<NewsItem>>;
  getNewsBySlug(slug: string): Promise<NewsDetailPayload | null>;
  getAnnouncements(): Promise<AnnouncementItem[]>;
  getAnnouncementCategories(): Promise<Category[]>;
  getFeaturedAnnouncements(): Promise<AnnouncementItem[]>;
  getAnnouncementsList(
    params?: AnnouncementQueryParams
  ): Promise<PaginatedResponse<AnnouncementItem>>;
  getAnnouncementBySlug(slug: string): Promise<AnnouncementDetailPayload | null>;
  getEvents(): Promise<EventItem[]>;
  getEventCategories(): Promise<Category[]>;
  getFeaturedEvent(): Promise<EventItem | null>;
  getEventsList(params?: EventQueryParams): Promise<PaginatedResponse<EventItem>>;
  getEventBySlug(slug: string): Promise<EventDetailPayload | null>;
  getPublications(): Promise<PublicationItem[]>;
  getPublicationCategories(): Promise<Category[]>;
  getPublicationYears(): Promise<number[]>;
  getFeaturedPublication(): Promise<PublicationItem | null>;
  getPublicationsList(
    params?: PublicationQueryParams
  ): Promise<PaginatedResponse<PublicationItem>>;
  getPublicationBySlug(slug: string): Promise<PublicationDetailPayload | null>;
  getLiterature(): Promise<LiteraryPiece[]>;
  getLiteratureCategories(): Promise<Category[]>;
  getFeaturedLiterature(): Promise<LiteraryPiece[]>;
  getLiteratureList(
    params?: LiteratureQueryParams
  ): Promise<PaginatedResponse<LiteraryPiece>>;
  getLiteratureBySlug(slug: string): Promise<LiteratureDetailPayload | null>;
  getAwards(): Promise<AwardItem[]>;
  getGalleryAlbums(): Promise<GalleryAlbum[]>;
  searchPortal(params: {
    query: string;
    module?: 'all' | 'news' | 'announcements' | 'events' | 'publications' | 'literature';
    languageFilter?: 'all' | LanguageCode;
    activeLanguage: LanguageCode;
  }): Promise<SearchResultItem[]>;
}

/**
 * Mock implementation backed by structured relational-style data.
 * Swap with HttpPortalService calling `API_ENDPOINTS` without modifying UI components.
 */
class MockPortalService implements PortalService {
  async getHomePageData(): Promise<HomePagePayload> {
    return MOCK_HOME_PAYLOAD;
  }

  async getAboutPageData(): Promise<AboutPageData> {
    return MOCK_ABOUT_PAGE_DATA;
  }

  async getNavigation(): Promise<NavigationMenuItem[]> {
    return MOCK_NAVIGATION.filter((item) => item.visible).sort((a, b) => a.sortOrder - b.sortOrder);
  }

  async getSiteSettings(): Promise<SiteSettings> {
    return MOCK_SITE_SETTINGS;
  }

  private getPublishedNewsSorted(): NewsItem[] {
    return MOCK_NEWS.filter((item) => item.status === 'PUBLISHED').sort((a, b) =>
      b.publishedDate.localeCompare(a.publishedDate)
    );
  }

  async getNews(): Promise<NewsItem[]> {
    return this.getPublishedNewsSorted();
  }

  async getNewsCategories(): Promise<Category[]> {
    return Object.values(MOCK_CATEGORIES).filter((cat) => cat.module === 'news');
  }

  async getFeaturedNews(): Promise<NewsItem[]> {
    return this.getPublishedNewsSorted().filter((item) => item.isFeatured);
  }

  async getNewsList(params: NewsQueryParams = {}): Promise<PaginatedResponse<NewsItem>> {
    const {
      page = 1,
      pageSize = 6,
      categorySlug = 'all',
      search = '',
      dateFrom = '',
      dateTo = '',
      language = 'all',
      featuredOnly = false,
    } = params;

    const normalizedSearch = search.trim().toLowerCase();

    const filtered = this.getPublishedNewsSorted().filter((item) => {
      if (featuredOnly && !item.isFeatured) return false;
      if (categorySlug && categorySlug !== 'all' && item.category.slug !== categorySlug) {
        return false;
      }

      if (language !== 'all') {
        const publishedLangs = getPublishedLanguages(item);
        if (!publishedLangs.includes(language)) return false;
      }

      if (dateFrom && item.publishedDate < dateFrom) return false;
      if (dateTo && item.publishedDate > dateTo) return false;

      if (normalizedSearch) {
        const haystacks = [
          item.slug,
          item.category.name.en,
          item.category.name.ur,
          item.authorLabel.en,
          item.authorLabel.ur,
          item.translations.en?.status === 'PUBLISHED' ? item.translations.en.title : undefined,
          item.translations.en?.status === 'PUBLISHED' ? item.translations.en.summary : undefined,
          item.translations.en?.status === 'PUBLISHED' ? item.translations.en.body : undefined,
          item.translations.ur?.status === 'PUBLISHED' ? item.translations.ur.title : undefined,
          item.translations.ur?.status === 'PUBLISHED' ? item.translations.ur.summary : undefined,
          item.translations.ur?.status === 'PUBLISHED' ? item.translations.ur.body : undefined,
        ];
        const matches = haystacks.some(
          (text) => text && text.toLowerCase().includes(normalizedSearch)
        );
        if (!matches) return false;
      }

      return true;
    });

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const safePage = Math.min(Math.max(1, page), totalPages);
    const start = (safePage - 1) * pageSize;

    return {
      items: filtered.slice(start, start + pageSize),
      total,
      page: safePage,
      pageSize,
      totalPages,
    };
  }

  async getNewsBySlug(slug: string): Promise<NewsDetailPayload | null> {
    const published = this.getPublishedNewsSorted();
    const article = published.find(
      (item) =>
        item.slug === slug ||
        item.translations.en?.slug === slug ||
        item.translations.ur?.slug === slug
    );
    if (!article) return null;

    const explicitRelated = (article.relatedNewsIds ?? [])
      .map((id) => published.find((candidate) => candidate.id === id))
      .filter((candidate): candidate is NewsItem => Boolean(candidate && candidate.id !== article.id));

    const relatedNews: NewsItem[] = [...explicitRelated];

    if (relatedNews.length < 3) {
      const fallbackCandidates = published.filter(
        (candidate) =>
          candidate.id !== article.id &&
          !relatedNews.some((existing) => existing.id === candidate.id)
      );
      const sameCategoryFirst = [
        ...fallbackCandidates.filter((c) => c.category.id === article.category.id),
        ...fallbackCandidates.filter((c) => c.category.id !== article.category.id),
      ];
      for (const candidate of sameCategoryFirst) {
        if (relatedNews.length >= 3) break;
        relatedNews.push(candidate);
      }
    }

    return {
      article,
      relatedNews: relatedNews.slice(0, 3),
    };
  }

  private getPublishedAnnouncementsSorted(): AnnouncementItem[] {
    return MOCK_ANNOUNCEMENTS.filter((item) => item.status === 'PUBLISHED').sort((a, b) => {
      if (a.isPinned !== b.isPinned) return a.isPinned ? -1 : 1;
      return b.announcementDate.localeCompare(a.announcementDate);
    });
  }

  private isAnnouncementExpired(item: AnnouncementItem): boolean {
    if (!item.expiryDate) return false;
    const todayIso = new Date().toISOString().slice(0, 10);
    return item.expiryDate < todayIso;
  }

  async getAnnouncements(): Promise<AnnouncementItem[]> {
    return this.getPublishedAnnouncementsSorted();
  }

  async getAnnouncementCategories(): Promise<Category[]> {
    return Object.values(MOCK_CATEGORIES).filter((cat) => cat.module === 'announcements');
  }

  async getFeaturedAnnouncements(): Promise<AnnouncementItem[]> {
    return this.getPublishedAnnouncementsSorted().filter((item) => item.isPinned);
  }

  async getAnnouncementsList(
    params: AnnouncementQueryParams = {}
  ): Promise<PaginatedResponse<AnnouncementItem>> {
    const {
      page = 1,
      pageSize = 6,
      categorySlug = 'all',
      search = '',
      dateFrom = '',
      dateTo = '',
      validity = 'all',
      language = 'all',
    } = params;

    const normalizedSearch = search.trim().toLowerCase();

    const filtered = this.getPublishedAnnouncementsSorted().filter((item) => {
      if (categorySlug && categorySlug !== 'all' && item.category.slug !== categorySlug) {
        return false;
      }

      if (language !== 'all') {
        const publishedLangs = getPublishedLanguages(item);
        if (!publishedLangs.includes(language)) return false;
      }

      if (validity === 'active' && this.isAnnouncementExpired(item)) return false;
      if (validity === 'expired' && !this.isAnnouncementExpired(item)) return false;

      if (dateFrom && item.announcementDate < dateFrom) return false;
      if (dateTo && item.announcementDate > dateTo) return false;

      if (normalizedSearch) {
        const haystacks = [
          item.referenceNumber,
          item.slug,
          item.category.name.en,
          item.category.name.ur,
          item.issuingOffice.en,
          item.issuingOffice.ur,
          item.translations.en?.status === 'PUBLISHED' ? item.translations.en.title : undefined,
          item.translations.en?.status === 'PUBLISHED' ? item.translations.en.summary : undefined,
          item.translations.en?.status === 'PUBLISHED' ? item.translations.en.body : undefined,
          item.translations.ur?.status === 'PUBLISHED' ? item.translations.ur.title : undefined,
          item.translations.ur?.status === 'PUBLISHED' ? item.translations.ur.summary : undefined,
          item.translations.ur?.status === 'PUBLISHED' ? item.translations.ur.body : undefined,
        ];
        const matches = haystacks.some(
          (text) => text && text.toLowerCase().includes(normalizedSearch)
        );
        if (!matches) return false;
      }

      return true;
    });

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const safePage = Math.min(Math.max(1, page), totalPages);
    const start = (safePage - 1) * pageSize;

    return {
      items: filtered.slice(start, start + pageSize),
      total,
      page: safePage,
      pageSize,
      totalPages,
    };
  }

  async getAnnouncementBySlug(slug: string): Promise<AnnouncementDetailPayload | null> {
    const published = this.getPublishedAnnouncementsSorted();
    const announcement = published.find(
      (item) =>
        item.slug === slug ||
        item.translations.en?.slug === slug ||
        item.translations.ur?.slug === slug
    );
    if (!announcement) return null;

    const others = published.filter((candidate) => candidate.id !== announcement.id);
    const relatedAnnouncements = [
      ...others.filter((c) => c.category.id === announcement.category.id),
      ...others.filter((c) => c.category.id !== announcement.category.id),
    ].slice(0, 3);

    return {
      announcement,
      relatedAnnouncements,
    };
  }

  private getPublishedEventsSorted(): EventItem[] {
    return MOCK_EVENTS.filter((item) => item.status === 'PUBLISHED').sort((a, b) => {
      if (a.isUpcoming !== b.isUpcoming) return a.isUpcoming ? -1 : 1;
      // Upcoming events sorted soonest-first; past events sorted newest-first
      return a.isUpcoming
        ? a.eventDate.localeCompare(b.eventDate)
        : b.eventDate.localeCompare(a.eventDate);
    });
  }

  async getEvents(): Promise<EventItem[]> {
    return this.getPublishedEventsSorted();
  }

  async getEventCategories(): Promise<Category[]> {
    return Object.values(MOCK_CATEGORIES).filter((cat) => cat.module === 'events');
  }

  async getFeaturedEvent(): Promise<EventItem | null> {
    const published = this.getPublishedEventsSorted();
    return published.find((item) => item.isFeatured) ?? published[0] ?? null;
  }

  async getEventsList(params: EventQueryParams = {}): Promise<PaginatedResponse<EventItem>> {
    const {
      page = 1,
      pageSize = 6,
      categorySlug = 'all',
      search = '',
      timeframe = 'all',
      dateFrom = '',
      dateTo = '',
      language = 'all',
    } = params;

    const normalizedSearch = search.trim().toLowerCase();

    const filtered = this.getPublishedEventsSorted().filter((item) => {
      if (categorySlug && categorySlug !== 'all' && item.category.slug !== categorySlug) {
        return false;
      }

      if (timeframe === 'upcoming' && !item.isUpcoming) return false;
      if (timeframe === 'past' && item.isUpcoming) return false;

      if (language !== 'all') {
        const publishedLangs = getPublishedLanguages(item);
        if (!publishedLangs.includes(language)) return false;
      }

      if (dateFrom && item.eventDate < dateFrom) return false;
      if (dateTo && item.eventDate > dateTo) return false;

      if (normalizedSearch) {
        const haystacks = [
          item.slug,
          item.category.name.en,
          item.category.name.ur,
          item.venue.en,
          item.venue.ur,
          item.eventTime.en,
          item.eventTime.ur,
          item.translations.en?.status === 'PUBLISHED' ? item.translations.en.title : undefined,
          item.translations.en?.status === 'PUBLISHED' ? item.translations.en.summary : undefined,
          item.translations.en?.status === 'PUBLISHED' ? item.translations.en.body : undefined,
          item.translations.ur?.status === 'PUBLISHED' ? item.translations.ur.title : undefined,
          item.translations.ur?.status === 'PUBLISHED' ? item.translations.ur.summary : undefined,
          item.translations.ur?.status === 'PUBLISHED' ? item.translations.ur.body : undefined,
        ];
        const matches = haystacks.some(
          (text) => text && text.toLowerCase().includes(normalizedSearch)
        );
        if (!matches) return false;
      }

      return true;
    });

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const safePage = Math.min(Math.max(1, page), totalPages);
    const start = (safePage - 1) * pageSize;

    return {
      items: filtered.slice(start, start + pageSize),
      total,
      page: safePage,
      pageSize,
      totalPages,
    };
  }

  async getEventBySlug(slug: string): Promise<EventDetailPayload | null> {
    const published = this.getPublishedEventsSorted();
    const event = published.find(
      (item) =>
        item.slug === slug ||
        item.translations.en?.slug === slug ||
        item.translations.ur?.slug === slug
    );
    if (!event) return null;

    const explicitRelated = (event.relatedEventIds ?? [])
      .map((id) => published.find((candidate) => candidate.id === id))
      .filter((candidate): candidate is EventItem => Boolean(candidate && candidate.id !== event.id));

    const relatedEvents: EventItem[] = [...explicitRelated];
    if (relatedEvents.length < 3) {
      const remaining = published.filter(
        (candidate) =>
          candidate.id !== event.id &&
          !relatedEvents.some((existing) => existing.id === candidate.id)
      );
      const sameCategoryFirst = [
        ...remaining.filter((c) => c.category.id === event.category.id),
        ...remaining.filter((c) => c.category.id !== event.category.id),
      ];
      for (const candidate of sameCategoryFirst) {
        if (relatedEvents.length >= 3) break;
        relatedEvents.push(candidate);
      }
    }

    return {
      event,
      relatedEvents: relatedEvents.slice(0, 3),
    };
  }

  private getPublishedPublicationsSorted(): PublicationItem[] {
    return MOCK_PUBLICATIONS.filter((item) => item.status === 'PUBLISHED').sort((a, b) => {
      if (a.publicationYear !== b.publicationYear) {
        return b.publicationYear - a.publicationYear;
      }
      return b.createdAt.localeCompare(a.createdAt);
    });
  }

  async getPublications(): Promise<PublicationItem[]> {
    return this.getPublishedPublicationsSorted();
  }

  async getPublicationCategories(): Promise<Category[]> {
    return Object.values(MOCK_CATEGORIES).filter((cat) => cat.module === 'publications');
  }

  async getPublicationYears(): Promise<number[]> {
    const years = Array.from(
      new Set(this.getPublishedPublicationsSorted().map((item) => item.publicationYear))
    );
    return years.sort((a, b) => b - a);
  }

  async getFeaturedPublication(): Promise<PublicationItem | null> {
    const published = this.getPublishedPublicationsSorted();
    return published.find((item) => item.isFeatured) ?? published[0] ?? null;
  }

  async getPublicationsList(
    params: PublicationQueryParams = {}
  ): Promise<PaginatedResponse<PublicationItem>> {
    const {
      page = 1,
      pageSize = 6,
      categorySlug = 'all',
      search = '',
      bookLanguage = 'all',
      publicationYear = 'all',
      editionLanguage = 'all',
      pdfOnly = false,
    } = params;

    const normalizedSearch = search.trim().toLowerCase();

    const filtered = this.getPublishedPublicationsSorted().filter((item) => {
      if (categorySlug && categorySlug !== 'all' && item.category.slug !== categorySlug) {
        return false;
      }

      if (bookLanguage !== 'all' && item.bookLanguageCode !== bookLanguage) {
        return false;
      }

      if (publicationYear !== 'all' && item.publicationYear !== publicationYear) {
        return false;
      }

      if (editionLanguage !== 'all') {
        const publishedLangs = getPublishedLanguages(item);
        if (!publishedLangs.includes(editionLanguage)) return false;
      }

      if (pdfOnly && !item.pdfAttachment) {
        return false;
      }

      if (normalizedSearch) {
        const haystacks = [
          item.slug,
          item.isbnOrCatalogNo,
          String(item.publicationYear),
          item.category.name.en,
          item.category.name.ur,
          item.author.en,
          item.author.ur,
          item.publisher.en,
          item.publisher.ur,
          item.bookLanguage.en,
          item.bookLanguage.ur,
          item.translations.en?.status === 'PUBLISHED' ? item.translations.en.title : undefined,
          item.translations.en?.status === 'PUBLISHED' ? item.translations.en.summary : undefined,
          item.translations.en?.status === 'PUBLISHED' ? item.translations.en.body : undefined,
          item.translations.ur?.status === 'PUBLISHED' ? item.translations.ur.title : undefined,
          item.translations.ur?.status === 'PUBLISHED' ? item.translations.ur.summary : undefined,
          item.translations.ur?.status === 'PUBLISHED' ? item.translations.ur.body : undefined,
        ];
        const matches = haystacks.some(
          (text) => text && text.toLowerCase().includes(normalizedSearch)
        );
        if (!matches) return false;
      }

      return true;
    });

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const safePage = Math.min(Math.max(1, page), totalPages);
    const start = (safePage - 1) * pageSize;

    return {
      items: filtered.slice(start, start + pageSize),
      total,
      page: safePage,
      pageSize,
      totalPages,
    };
  }

  async getPublicationBySlug(slug: string): Promise<PublicationDetailPayload | null> {
    const published = this.getPublishedPublicationsSorted();
    const publication = published.find(
      (item) =>
        item.slug === slug ||
        item.translations.en?.slug === slug ||
        item.translations.ur?.slug === slug
    );
    if (!publication) return null;

    const explicitRelated = (publication.relatedPublicationIds ?? [])
      .map((id) => published.find((candidate) => candidate.id === id))
      .filter((candidate): candidate is PublicationItem =>
        Boolean(candidate && candidate.id !== publication.id)
      );

    const relatedPublications: PublicationItem[] = [...explicitRelated];
    if (relatedPublications.length < 3) {
      const remaining = published.filter(
        (candidate) =>
          candidate.id !== publication.id &&
          !relatedPublications.some((existing) => existing.id === candidate.id)
      );
      const sameCategoryFirst = [
        ...remaining.filter((c) => c.category.id === publication.category.id),
        ...remaining.filter((c) => c.category.id !== publication.category.id),
      ];
      for (const candidate of sameCategoryFirst) {
        if (relatedPublications.length >= 3) break;
        relatedPublications.push(candidate);
      }
    }

    return {
      publication,
      relatedPublications: relatedPublications.slice(0, 3),
    };
  }

  private getPublishedLiteratureSorted(): LiteraryPiece[] {
    return MOCK_LITERATURE.filter((item) => item.status === 'PUBLISHED').sort((a, b) =>
      b.publishedDate.localeCompare(a.publishedDate)
    );
  }

  async getLiterature(): Promise<LiteraryPiece[]> {
    return this.getPublishedLiteratureSorted();
  }

  async getLiteratureCategories(): Promise<Category[]> {
    return Object.values(MOCK_CATEGORIES).filter((cat) => cat.module === 'literature');
  }

  async getFeaturedLiterature(): Promise<LiteraryPiece[]> {
    return this.getPublishedLiteratureSorted().filter((item) => item.isFeatured);
  }

  async getLiteratureList(
    params: LiteratureQueryParams = {}
  ): Promise<PaginatedResponse<LiteraryPiece>> {
    const {
      page = 1,
      pageSize = 8,
      section = 'all',
      categorySlug = 'all',
      search = '',
      language = 'all',
      featuredOnly = false,
    } = params;

    const normalizedSearch = search.trim().toLowerCase();

    const filtered = this.getPublishedLiteratureSorted().filter((item) => {
      if (featuredOnly && !item.isFeatured) return false;
      if (section && section !== 'all' && item.section !== section) return false;
      if (categorySlug && categorySlug !== 'all' && item.category.slug !== categorySlug) {
        return false;
      }

      if (language !== 'all') {
        const publishedLangs = getPublishedLanguages(item);
        if (!publishedLangs.includes(language)) return false;
      }

      if (normalizedSearch) {
        const haystacks = [
          item.slug,
          item.section,
          item.category.name.en,
          item.category.name.ur,
          item.writerName.en,
          item.writerName.ur,
          item.authorRole?.en,
          item.authorRole?.ur,
          item.eraOrContext.en,
          item.eraOrContext.ur,
          item.literaryForm?.en,
          item.literaryForm?.ur,
          ...(item.featuredCoupletUrdu ?? []),
          ...(item.featuredCoupletEnglish ?? []),
          item.translations.en?.status === 'PUBLISHED' ? item.translations.en.title : undefined,
          item.translations.en?.status === 'PUBLISHED' ? item.translations.en.summary : undefined,
          item.translations.en?.status === 'PUBLISHED' ? item.translations.en.body : undefined,
          item.translations.ur?.status === 'PUBLISHED' ? item.translations.ur.title : undefined,
          item.translations.ur?.status === 'PUBLISHED' ? item.translations.ur.summary : undefined,
          item.translations.ur?.status === 'PUBLISHED' ? item.translations.ur.body : undefined,
        ];
        const matches = haystacks.some(
          (text) => text && text.toLowerCase().includes(normalizedSearch)
        );
        if (!matches) return false;
      }

      return true;
    });

    const total = filtered.length;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));
    const safePage = Math.min(Math.max(1, page), totalPages);
    const start = (safePage - 1) * pageSize;

    return {
      items: filtered.slice(start, start + pageSize),
      total,
      page: safePage,
      pageSize,
      totalPages,
    };
  }

  async getLiteratureBySlug(slug: string): Promise<LiteratureDetailPayload | null> {
    const published = this.getPublishedLiteratureSorted();
    const piece = published.find(
      (item) =>
        item.slug === slug ||
        item.translations.en?.slug === slug ||
        item.translations.ur?.slug === slug
    );
    if (!piece) return null;

    const explicitRelated = (piece.relatedPieceIds ?? [])
      .map((id) => published.find((candidate) => candidate.id === id))
      .filter((candidate): candidate is LiteraryPiece =>
        Boolean(candidate && candidate.id !== piece.id)
      );

    const relatedPieces: LiteraryPiece[] = [...explicitRelated];
    if (relatedPieces.length < 3) {
      const remaining = published.filter(
        (candidate) =>
          candidate.id !== piece.id &&
          !relatedPieces.some((existing) => existing.id === candidate.id)
      );
      const sameSectionFirst = [
        ...remaining.filter((c) => c.section === piece.section),
        ...remaining.filter((c) => c.section !== piece.section),
      ];
      for (const candidate of sameSectionFirst) {
        if (relatedPieces.length >= 3) break;
        relatedPieces.push(candidate);
      }
    }

    return {
      piece,
      relatedPieces: relatedPieces.slice(0, 3),
    };
  }

  async getAwards(): Promise<AwardItem[]> {
    return MOCK_AWARDS;
  }

  async getGalleryAlbums(): Promise<GalleryAlbum[]> {
    return MOCK_GALLERY_ALBUMS;
  }

  async searchPortal({
    query,
    module = 'all',
    languageFilter = 'all',
    activeLanguage,
  }: {
    query: string;
    module?: 'all' | 'news' | 'announcements' | 'events' | 'publications' | 'literature';
    languageFilter?: 'all' | LanguageCode;
    activeLanguage: LanguageCode;
  }): Promise<SearchResultItem[]> {
    const normalized = query.trim().toLowerCase();
    const results: SearchResultItem[] = [];

    const matchesQuery = (haystacks: Array<string | undefined>): boolean => {
      if (!normalized) return true;
      return haystacks.some((text) => text && text.toLowerCase().includes(normalized));
    };

    const matchesLanguage = (langs: LanguageCode[]): boolean => {
      if (languageFilter === 'all') return true;
      return langs.includes(languageFilter);
    };

    if (module === 'all' || module === 'news') {
      for (const item of this.getPublishedNewsSorted()) {
        const resolved = resolvePublishedTranslation(item, activeLanguage);
        const langs = getPublishedLanguages(item);
        if (!resolved || !matchesLanguage(langs)) continue;
        if (
          matchesQuery([
            item.translations.en?.status === 'PUBLISHED' ? item.translations.en.title : undefined,
            item.translations.en?.status === 'PUBLISHED' ? item.translations.en.summary : undefined,
            item.translations.ur?.status === 'PUBLISHED' ? item.translations.ur.title : undefined,
            item.translations.ur?.status === 'PUBLISHED' ? item.translations.ur.summary : undefined,
            item.category.name.en,
            item.category.name.ur,
          ])
        ) {
          results.push({
            id: item.id,
            module: 'news',
            title: resolved.translation.title,
            summary: resolved.translation.summary,
            dateLabel: formatDisplayDate(item.publishedDate, activeLanguage),
            categoryLabel: getLocalizedText(item.category.name, activeLanguage),
            languageAvailable: langs,
            route: `/news/${item.slug}`,
          });
        }
      }
    }

    if (module === 'all' || module === 'announcements') {
      for (const item of this.getPublishedAnnouncementsSorted()) {
        const resolved = resolvePublishedTranslation(item, activeLanguage);
        const langs = getPublishedLanguages(item);
        if (!resolved || !matchesLanguage(langs)) continue;
        if (
          matchesQuery([
            item.referenceNumber,
            item.translations.en?.status === 'PUBLISHED' ? item.translations.en.title : undefined,
            item.translations.en?.status === 'PUBLISHED' ? item.translations.en.summary : undefined,
            item.translations.ur?.status === 'PUBLISHED' ? item.translations.ur.title : undefined,
            item.translations.ur?.status === 'PUBLISHED' ? item.translations.ur.summary : undefined,
            item.category.name.en,
            item.category.name.ur,
          ])
        ) {
          results.push({
            id: item.id,
            module: 'announcements',
            title: resolved.translation.title,
            summary: resolved.translation.summary,
            dateLabel: formatDisplayDate(item.announcementDate, activeLanguage),
            categoryLabel: getLocalizedText(item.category.name, activeLanguage),
            languageAvailable: langs,
            route: `/announcements/${item.slug}`,
            referenceNumber: item.referenceNumber,
          });
        }
      }
    }

    if (module === 'all' || module === 'events') {
      for (const item of this.getPublishedEventsSorted()) {
        const resolved = resolvePublishedTranslation(item, activeLanguage);
        const langs = getPublishedLanguages(item);
        if (!resolved || !matchesLanguage(langs)) continue;
        if (
          matchesQuery([
            item.translations.en?.status === 'PUBLISHED' ? item.translations.en.title : undefined,
            item.translations.en?.status === 'PUBLISHED' ? item.translations.en.summary : undefined,
            item.translations.ur?.status === 'PUBLISHED' ? item.translations.ur.title : undefined,
            item.translations.ur?.status === 'PUBLISHED' ? item.translations.ur.summary : undefined,
            item.venue.en,
            item.venue.ur,
          ])
        ) {
          results.push({
            id: item.id,
            module: 'events',
            title: resolved.translation.title,
            summary: resolved.translation.summary,
            dateLabel: formatDisplayDate(item.eventDate, activeLanguage),
            categoryLabel: getLocalizedText(item.category.name, activeLanguage),
            languageAvailable: langs,
            route: `/events/${item.slug}`,
          });
        }
      }
    }

    if (module === 'all' || module === 'publications') {
      for (const item of this.getPublishedPublicationsSorted()) {
        const resolved = resolvePublishedTranslation(item, activeLanguage);
        const langs = getPublishedLanguages(item);
        if (!resolved || !matchesLanguage(langs)) continue;
        if (
          matchesQuery([
            item.isbnOrCatalogNo,
            item.author.en,
            item.author.ur,
            item.publisher.en,
            item.publisher.ur,
            item.translations.en?.status === 'PUBLISHED' ? item.translations.en.title : undefined,
            item.translations.en?.status === 'PUBLISHED' ? item.translations.en.summary : undefined,
            item.translations.ur?.status === 'PUBLISHED' ? item.translations.ur.title : undefined,
            item.translations.ur?.status === 'PUBLISHED' ? item.translations.ur.summary : undefined,
          ])
        ) {
          results.push({
            id: item.id,
            module: 'publications',
            title: resolved.translation.title,
            summary: resolved.translation.summary,
            dateLabel: String(item.publicationYear),
            categoryLabel: getLocalizedText(item.category.name, activeLanguage),
            languageAvailable: langs,
            route: `/publications/${item.slug}`,
            referenceNumber: item.isbnOrCatalogNo,
          });
        }
      }
    }

    if (module === 'all' || module === 'literature') {
      for (const item of this.getPublishedLiteratureSorted()) {
        const resolved = resolvePublishedTranslation(item, activeLanguage);
        const langs = getPublishedLanguages(item);
        if (!resolved || !matchesLanguage(langs)) continue;
        if (
          matchesQuery([
            item.writerName.en,
            item.writerName.ur,
            item.eraOrContext.en,
            item.eraOrContext.ur,
            item.category.name.en,
            item.category.name.ur,
            item.translations.en?.status === 'PUBLISHED' ? item.translations.en.title : undefined,
            item.translations.en?.status === 'PUBLISHED' ? item.translations.en.summary : undefined,
            item.translations.ur?.status === 'PUBLISHED' ? item.translations.ur.title : undefined,
            item.translations.ur?.status === 'PUBLISHED' ? item.translations.ur.summary : undefined,
          ])
        ) {
          results.push({
            id: item.id,
            module: 'literature',
            title: resolved.translation.title,
            summary: resolved.translation.summary,
            dateLabel: getLocalizedText(item.eraOrContext, activeLanguage),
            categoryLabel: getLocalizedText(item.category.name, activeLanguage),
            languageAvailable: langs,
            route: `/literature/${item.slug}`,
          });
        }
      }
    }

    return results;
  }
}

export const portalService: PortalService = new MockPortalService();
