import type {
  AnnouncementItem,
  AwardItem,
  EventItem,
  GalleryAlbum,
  HomePagePayload,
  LanguageCode,
  LiteraryPiece,
  NavigationMenuItem,
  NewsItem,
  PublicationItem,
  SearchResultItem,
  SiteSettings,
} from '../types';
import {
  MOCK_ANNOUNCEMENTS,
  MOCK_AWARDS,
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
  getNavigation(): Promise<NavigationMenuItem[]>;
  getSiteSettings(): Promise<SiteSettings>;
  getNews(): Promise<NewsItem[]>;
  getAnnouncements(): Promise<AnnouncementItem[]>;
  getEvents(): Promise<EventItem[]>;
  getPublications(): Promise<PublicationItem[]>;
  getLiterature(): Promise<LiteraryPiece[]>;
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

  async getNavigation(): Promise<NavigationMenuItem[]> {
    return MOCK_NAVIGATION.filter((item) => item.visible).sort((a, b) => a.sortOrder - b.sortOrder);
  }

  async getSiteSettings(): Promise<SiteSettings> {
    return MOCK_SITE_SETTINGS;
  }

  async getNews(): Promise<NewsItem[]> {
    return MOCK_NEWS;
  }

  async getAnnouncements(): Promise<AnnouncementItem[]> {
    return MOCK_ANNOUNCEMENTS;
  }

  async getEvents(): Promise<EventItem[]> {
    return MOCK_EVENTS;
  }

  async getPublications(): Promise<PublicationItem[]> {
    return MOCK_PUBLICATIONS;
  }

  async getLiterature(): Promise<LiteraryPiece[]> {
    return MOCK_LITERATURE;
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
      for (const item of MOCK_NEWS) {
        const resolved = resolvePublishedTranslation(item, activeLanguage);
        const langs = getPublishedLanguages(item);
        if (!resolved || !matchesLanguage(langs)) continue;
        if (
          matchesQuery([
            item.translations.en?.title,
            item.translations.en?.summary,
            item.translations.ur?.title,
            item.translations.ur?.summary,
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
            route: `/news?item=${item.slug}`,
          });
        }
      }
    }

    if (module === 'all' || module === 'announcements') {
      for (const item of MOCK_ANNOUNCEMENTS) {
        const resolved = resolvePublishedTranslation(item, activeLanguage);
        const langs = getPublishedLanguages(item);
        if (!resolved || !matchesLanguage(langs)) continue;
        if (
          matchesQuery([
            item.referenceNumber,
            item.translations.en?.title,
            item.translations.en?.summary,
            item.translations.ur?.title,
            item.translations.ur?.summary,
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
            route: `/announcements?item=${item.slug}`,
            referenceNumber: item.referenceNumber,
          });
        }
      }
    }

    if (module === 'all' || module === 'events') {
      for (const item of MOCK_EVENTS) {
        const resolved = resolvePublishedTranslation(item, activeLanguage);
        const langs = getPublishedLanguages(item);
        if (!resolved || !matchesLanguage(langs)) continue;
        if (
          matchesQuery([
            item.translations.en?.title,
            item.translations.en?.summary,
            item.translations.ur?.title,
            item.translations.ur?.summary,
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
            route: `/events?item=${item.slug}`,
          });
        }
      }
    }

    if (module === 'all' || module === 'publications') {
      for (const item of MOCK_PUBLICATIONS) {
        const resolved = resolvePublishedTranslation(item, activeLanguage);
        const langs = getPublishedLanguages(item);
        if (!resolved || !matchesLanguage(langs)) continue;
        if (
          matchesQuery([
            item.isbnOrCatalogNo,
            item.author.en,
            item.author.ur,
            item.translations.en?.title,
            item.translations.en?.summary,
            item.translations.ur?.title,
            item.translations.ur?.summary,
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
            route: `/publications?item=${item.slug}`,
            referenceNumber: item.isbnOrCatalogNo,
          });
        }
      }
    }

    if (module === 'all' || module === 'literature') {
      for (const item of MOCK_LITERATURE) {
        const resolved = resolvePublishedTranslation(item, activeLanguage);
        const langs = getPublishedLanguages(item);
        if (!resolved || !matchesLanguage(langs)) continue;
        if (
          matchesQuery([
            item.writerName.en,
            item.writerName.ur,
            item.translations.en?.title,
            item.translations.en?.summary,
            item.translations.ur?.title,
            item.translations.ur?.summary,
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
            route: `/literature?item=${item.slug}`,
          });
        }
      }
    }

    return results;
  }
}

export const portalService: PortalService = new MockPortalService();
