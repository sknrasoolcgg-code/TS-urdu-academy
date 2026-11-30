import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { CalendarDays, Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { resolvePublishedTranslation } from '../i18n/formatters';
import { portalService } from '../services/portalService';
import type {
  Category,
  EventItem,
  LanguageCode,
  MediaAsset,
  PaginatedResponse,
} from '../types';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { LanguageSwitcher } from '../components/common/LanguageSwitcher';
import { LightboxModal } from '../components/common/LightboxModal';
import { Pagination } from '../components/common/Pagination';
import { SectionHeader } from '../components/common/SectionHeader';
import { EventCard } from '../components/events/EventCard';
import { EventFilterBar, type EventFilterState } from '../components/events/EventFilterBar';
import { FeaturedEventSection } from '../components/events/FeaturedEventSection';

const PAGE_SIZE = 6;

interface LightboxSession {
  images: MediaAsset[];
  title: string;
  index: number;
}

export function EventsListPage() {
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [categories, setCategories] = useState<Category[]>([]);
  const [featuredEvent, setFeaturedEvent] = useState<EventItem | null>(null);
  const [upcomingEvents, setUpcomingEvents] = useState<EventItem[]>([]);
  const [pastEvents, setPastEvents] = useState<EventItem[]>([]);
  const [pagedResult, setPagedResult] = useState<PaginatedResponse<EventItem>>({
    items: [],
    total: 0,
    page: 1,
    pageSize: PAGE_SIZE,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxSession | null>(null);

  // Redirect legacy ?item=<slug> URLs to canonical /events/:slug detail routes
  const legacyItemSlug = searchParams.get('item');
  useEffect(() => {
    if (legacyItemSlug) {
      navigate(`/events/${encodeURIComponent(legacyItemSlug)}`, { replace: true });
    }
  }, [legacyItemSlug, navigate]);

  const rawTimeframe = searchParams.get('timeframe');
  const parsedTimeframe: 'all' | 'upcoming' | 'past' =
    rawTimeframe === 'upcoming' || rawTimeframe === 'past' ? rawTimeframe : 'all';

  const filters: EventFilterState = {
    search: searchParams.get('q') ?? '',
    categorySlug: searchParams.get('category') ?? 'all',
    timeframe: parsedTimeframe,
    dateFrom: searchParams.get('from') ?? '',
    dateTo: searchParams.get('to') ?? '',
    editionLanguage:
      searchParams.get('lang') === 'en' || searchParams.get('lang') === 'ur'
        ? (searchParams.get('lang') as LanguageCode)
        : 'all',
  };

  const currentPage = Math.max(1, Number(searchParams.get('page') ?? '1') || 1);

  const hasActiveFilters =
    filters.search.trim().length > 0 ||
    filters.categorySlug !== 'all' ||
    filters.timeframe !== 'all' ||
    filters.dateFrom.length > 0 ||
    filters.dateTo.length > 0 ||
    filters.editionLanguage !== 'all';

  const showSplitOverview = !hasActiveFilters && currentPage === 1;

  // Load categories, featured event, and default upcoming/past groupings
  useEffect(() => {
    let active = true;
    Promise.all([
      portalService.getEventCategories(),
      portalService.getFeaturedEvent(),
      portalService.getEventsList({ timeframe: 'upcoming', page: 1, pageSize: 12 }),
      portalService.getEventsList({ timeframe: 'past', page: 1, pageSize: 12 }),
    ])
      .then(([cats, featured, upcomingRes, pastRes]) => {
        if (!active) return;
        setCategories(cats);
        setFeaturedEvent(featured);
        setUpcomingEvents(upcomingRes.items);
        setPastEvents(pastRes.items);
      })
      .catch(() => {
        if (active) setError(true);
      });

    return () => {
      active = false;
    };
  }, []);

  // Query paginated, filtered events directory via REST-ready portalService
  const loadEventsList = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const response = await portalService.getEventsList({
        page: currentPage,
        pageSize: PAGE_SIZE,
        categorySlug: filters.categorySlug,
        search: filters.search,
        timeframe: filters.timeframe,
        dateFrom: filters.dateFrom,
        dateTo: filters.dateTo,
        language: filters.editionLanguage,
      });
      setPagedResult(response);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [
    currentPage,
    filters.categorySlug,
    filters.dateFrom,
    filters.dateTo,
    filters.editionLanguage,
    filters.search,
    filters.timeframe,
  ]);

  useEffect(() => {
    void loadEventsList();
  }, [loadEventsList]);

  const updateFilters = (patch: Partial<EventFilterState>) => {
    const merged: EventFilterState = { ...filters, ...patch };
    const next = new URLSearchParams();
    if (merged.search.trim()) next.set('q', merged.search);
    if (merged.categorySlug && merged.categorySlug !== 'all') {
      next.set('category', merged.categorySlug);
    }
    if (merged.timeframe !== 'all') next.set('timeframe', merged.timeframe);
    if (merged.dateFrom) next.set('from', merged.dateFrom);
    if (merged.dateTo) next.set('to', merged.dateTo);
    if (merged.editionLanguage !== 'all') next.set('lang', merged.editionLanguage);
    setSearchParams(next, { replace: true });
  };

  const handleResetFilters = () => {
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  const handlePageChange = (nextPage: number) => {
    const next = new URLSearchParams(searchParams);
    if (nextPage <= 1) {
      next.delete('page');
    } else {
      next.set('page', String(nextPage));
    }
    setSearchParams(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInspectPoster = (eventItem: EventItem) => {
    const posterMedia = eventItem.poster ?? eventItem.featuredImage;
    if (!posterMedia) return;
    const resolved = resolvePublishedTranslation(eventItem, language);
    const title = resolved?.translation.title ?? eventItem.slug;
    const images: MediaAsset[] = [posterMedia];
    for (const img of eventItem.gallery) {
      if (!images.some((existing) => existing.id === img.id)) {
        images.push(img);
      }
    }
    setLightbox({ images, title, index: 0 });
  };

  return (
    <div className="bg-[#FAF8F3] min-h-[70vh]">
      {/* Dark Institutional Masthead */}
      <header className="bg-[#0B3B2E] text-[#FAF8F3] border-b border-[#C5A46D]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-10 sm:pb-12">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
            <Breadcrumbs
              ariaLabel={t.news.breadcrumbLabel}
              variant="dark"
              items={[
                { label: t.nav.home, to: '/' },
                { label: t.nav.events },
              ]}
            />
            <div className="mb-5">
              <LanguageSwitcher surface="dark" />
            </div>
          </div>

          <div className="max-w-4xl space-y-3.5">
            <p className="text-xs sm:text-sm font-medium text-[#C5A46D] tracking-wide">
              {t.events.pageKicker}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#FAF8F3]">
              {t.events.pageTitle}
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-[#FAF8F3]/85 max-w-[66ch]">
              {t.events.pageLead}
            </p>
          </div>
        </div>
      </header>

      {/* Configurable Sample Schedule Disclaimer Bar */}
      <div className="bg-[#F2EEE4] border-b border-[#E4DFD3]">
        <div
          role="note"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-start gap-3 text-xs sm:text-sm text-[#52606D]"
        >
          <Info
            className="h-4 w-4 text-[#8A6B38] shrink-0 mt-0.5"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <p>{t.events.scheduleDisclaimer}</p>
        </div>
      </div>

      {/* Featured Event Spotlight (visible on default calendar view) */}
      {showSplitOverview && featuredEvent && (
        <FeaturedEventSection
          event={featuredEvent}
          onInspectPoster={handleInspectPoster}
        />
      )}

      {/* Searchable & Filterable Events Calendar */}
      <section aria-labelledby="events-directory-heading" className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <SectionHeader
            kicker={t.events.directoryKicker}
            title={t.events.directoryHeading}
            headingId="events-directory-heading"
          />

          <EventFilterBar
            categories={categories}
            filters={filters}
            totalResults={pagedResult.total}
            onChange={updateFilters}
            onReset={handleResetFilters}
          />

          {loading ? (
            <div className="py-20 text-center">
              <div className="inline-block h-8 w-8 border-2 border-[#14532D] border-t-transparent rounded-full animate-spin mb-4" />
              <p className="text-sm text-[#52606D]">{t.states.loading}</p>
            </div>
          ) : error ? (
            <div className="bg-[#FFFFFF] border border-[#E4DFD3] p-10 text-center space-y-4">
              <p className="text-base font-semibold text-[#202A25]">
                {t.states.errorTitle}
              </p>
              <button
                type="button"
                onClick={() => void loadEventsList()}
                className="px-5 py-2.5 bg-[#14532D] text-[#FAF8F3] text-sm font-medium hover:bg-[#0B3B2E] transition-colors cursor-pointer"
              >
                {t.states.retry}
              </button>
            </div>
          ) : showSplitOverview ? (
            <div className="space-y-14">
              {/* Dedicated Upcoming Events Section */}
              {upcomingEvents.length > 0 && (
                <div aria-labelledby="upcoming-events-heading" className="space-y-6">
                  <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-[#E4DFD3]">
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium text-[#8A6B38] tracking-wide">
                        {t.events.upcomingKicker}
                      </p>
                      <h3
                        id="upcoming-events-heading"
                        className="text-2xl sm:text-[1.75rem] font-semibold text-[#202A25]"
                      >
                        {t.events.upcomingHeading}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => updateFilters({ timeframe: 'upcoming' })}
                      className="text-xs sm:text-sm font-medium text-[#14532D] hover:text-[#0B3B2E] transition-colors cursor-pointer"
                    >
                      {t.events.timeframeUpcoming}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {upcomingEvents.map((item) => (
                      <EventCard
                        key={item.id}
                        item={item}
                        onInspectPoster={handleInspectPoster}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Dedicated Past Events Archive Section */}
              {pastEvents.length > 0 && (
                <div aria-labelledby="past-events-heading" className="space-y-6">
                  <div className="flex flex-wrap items-end justify-between gap-4 pb-4 border-b border-[#E4DFD3]">
                    <div className="space-y-1.5">
                      <p className="text-xs font-medium text-[#8A6B38] tracking-wide">
                        {t.events.pastKicker}
                      </p>
                      <h3
                        id="past-events-heading"
                        className="text-2xl sm:text-[1.75rem] font-semibold text-[#202A25]"
                      >
                        {t.events.pastHeading}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() => updateFilters({ timeframe: 'past' })}
                      className="text-xs sm:text-sm font-medium text-[#14532D] hover:text-[#0B3B2E] transition-colors cursor-pointer"
                    >
                      {t.events.timeframePast}
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {pastEvents.map((item) => (
                      <EventCard
                        key={item.id}
                        item={item}
                        onInspectPoster={handleInspectPoster}
                      />
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : pagedResult.items.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#E4DFD3] p-10 sm:p-14 text-center space-y-4">
              <CalendarDays
                className="h-9 w-9 text-[#8A6B38] mx-auto"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <h3 className="text-lg font-semibold text-[#202A25]">
                {t.events.noResultsTitle}
              </h3>
              <p className="text-sm text-[#52606D] max-w-md mx-auto">
                {t.events.noResultsDesc}
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-5 py-2.5 bg-[#14532D] text-[#FAF8F3] text-sm font-medium hover:bg-[#0B3B2E] transition-colors cursor-pointer"
                >
                  {t.events.clearFilters}
                </button>
              )}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pagedResult.items.map((item) => (
                  <EventCard
                    key={item.id}
                    item={item}
                    onInspectPoster={handleInspectPoster}
                  />
                ))}
              </div>

              <Pagination
                currentPage={pagedResult.page}
                totalPages={pagedResult.totalPages}
                totalItems={pagedResult.total}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </div>
      </section>

      {/* Poster & Event Photograph Lightbox */}
      <LightboxModal
        images={lightbox?.images ?? []}
        currentIndex={lightbox ? lightbox.index : null}
        albumTitle={lightbox?.title}
        onClose={() => setLightbox(null)}
        onNavigate={(nextIndex) =>
          setLightbox((prev) => (prev ? { ...prev, index: nextIndex } : null))
        }
      />
    </div>
  );
}
