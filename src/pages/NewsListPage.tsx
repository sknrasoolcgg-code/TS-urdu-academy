import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Newspaper } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { portalService } from '../services/portalService';
import type { Category, LanguageCode, NewsItem, PaginatedResponse } from '../types';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { LanguageSwitcher } from '../components/common/LanguageSwitcher';
import { Pagination } from '../components/common/Pagination';
import { SectionHeader } from '../components/common/SectionHeader';
import { FeaturedNewsSection } from '../components/news/FeaturedNewsSection';
import { NewsCard } from '../components/news/NewsCard';
import { NewsFilterBar, type NewsFilterState } from '../components/news/NewsFilterBar';

const PAGE_SIZE = 6;

export function NewsListPage() {
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [categories, setCategories] = useState<Category[]>([]);
  const [featuredItems, setFeaturedItems] = useState<NewsItem[]>([]);
  const [pagedResult, setPagedResult] = useState<PaginatedResponse<NewsItem>>({
    items: [],
    total: 0,
    page: 1,
    pageSize: PAGE_SIZE,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // Redirect legacy ?item=<slug> URLs to canonical /news/:slug detail routes
  const legacyItemSlug = searchParams.get('item');
  useEffect(() => {
    if (legacyItemSlug) {
      navigate(`/news/${encodeURIComponent(legacyItemSlug)}`, { replace: true });
    }
  }, [legacyItemSlug, navigate]);

  const filters: NewsFilterState = {
    search: searchParams.get('q') ?? '',
    categorySlug: searchParams.get('category') ?? 'all',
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
    filters.dateFrom.length > 0 ||
    filters.dateTo.length > 0 ||
    filters.editionLanguage !== 'all';

  // Load static module metadata (categories + featured dispatches)
  useEffect(() => {
    let active = true;
    Promise.all([portalService.getNewsCategories(), portalService.getFeaturedNews()])
      .then(([cats, featured]) => {
        if (!active) return;
        setCategories(cats);
        setFeaturedItems(featured);
      })
      .catch(() => {
        if (active) setError(true);
      });
    return () => {
      active = false;
    };
  }, []);

  // Query paginated, filtered news list via REST-ready portalService
  const loadNewsList = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const response = await portalService.getNewsList({
        page: currentPage,
        pageSize: PAGE_SIZE,
        categorySlug: filters.categorySlug,
        search: filters.search,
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
  ]);

  useEffect(() => {
    void loadNewsList();
  }, [loadNewsList]);

  const updateFilters = (patch: Partial<NewsFilterState>) => {
    const merged: NewsFilterState = { ...filters, ...patch };
    const next = new URLSearchParams();
    if (merged.search.trim()) next.set('q', merged.search);
    if (merged.categorySlug && merged.categorySlug !== 'all') {
      next.set('category', merged.categorySlug);
    }
    if (merged.dateFrom) next.set('from', merged.dateFrom);
    if (merged.dateTo) next.set('to', merged.dateTo);
    if (merged.editionLanguage !== 'all') next.set('lang', merged.editionLanguage);
    // Reset to page 1 whenever filters change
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

  return (
    <div className="bg-[#FAF8F3] min-h-[70vh]">
      {/* Institutional News Masthead */}
      <header className="bg-[#0B3B2E] text-[#FAF8F3] border-b border-[#C5A46D]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-10 sm:pb-12">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-2">
            <Breadcrumbs
              ariaLabel={t.news.breadcrumbLabel}
              variant="dark"
              items={[
                { label: t.nav.home, to: '/' },
                { label: t.nav.news },
              ]}
            />
            <div className="mb-5">
              <LanguageSwitcher surface="dark" />
            </div>
          </div>

          <div className="max-w-4xl space-y-3.5">
            <p className="text-xs sm:text-sm font-medium text-[#C5A46D] tracking-wide">
              {t.news.pageKicker}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#FAF8F3]">
              {t.news.pageTitle}
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-[#FAF8F3]/85 max-w-[66ch]">
              {t.news.pageLead}
            </p>
          </div>
        </div>
      </header>

      {/* Featured Dispatches Section (visible on default archive view) */}
      {!hasActiveFilters && currentPage === 1 && featuredItems.length > 0 && (
        <FeaturedNewsSection items={featuredItems} />
      )}

      {/* Searchable, Filterable & Paginated News Archive */}
      <section
        aria-labelledby="news-archive-heading"
        className="py-12 sm:py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeader
            kicker={t.news.archiveKicker}
            title={t.news.archiveHeading}
            headingId="news-archive-heading"
          />

          <NewsFilterBar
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
              <p className="text-base font-semibold text-[#202A25]">{t.states.errorTitle}</p>
              <button
                type="button"
                onClick={() => void loadNewsList()}
                className="px-5 py-2.5 bg-[#14532D] text-[#FAF8F3] text-sm font-medium hover:bg-[#0B3B2E] transition-colors cursor-pointer"
              >
                {t.states.retry}
              </button>
            </div>
          ) : pagedResult.items.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#E4DFD3] p-10 sm:p-14 text-center space-y-4">
              <Newspaper
                className="h-9 w-9 text-[#8A6B38] mx-auto"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <h3 className="text-lg font-semibold text-[#202A25]">
                {t.news.noResultsTitle}
              </h3>
              <p className="text-sm text-[#52606D] max-w-md mx-auto">
                {t.news.noResultsDesc}
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-5 py-2.5 bg-[#14532D] text-[#FAF8F3] text-sm font-medium hover:bg-[#0B3B2E] transition-colors cursor-pointer"
                >
                  {t.news.clearFilters}
                </button>
              )}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pagedResult.items.map((item) => (
                  <NewsCard key={item.id} item={item} variant="standard" />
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
    </div>
  );
}
