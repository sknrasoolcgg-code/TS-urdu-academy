import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { BookOpen, Info } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { resolvePublishedTranslation } from '../i18n/formatters';
import { portalService } from '../services/portalService';
import type {
  Category,
  LanguageCode,
  MediaAsset,
  PaginatedResponse,
  PublicationItem,
  PublicationLanguageCode,
} from '../types';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { LanguageSwitcher } from '../components/common/LanguageSwitcher';
import { LightboxModal } from '../components/common/LightboxModal';
import { Pagination } from '../components/common/Pagination';
import { SectionHeader } from '../components/common/SectionHeader';
import { FeaturedPublicationSection } from '../components/publications/FeaturedPublicationSection';
import { PublicationCard } from '../components/publications/PublicationCard';
import {
  PublicationFilterBar,
  type PublicationFilterState,
} from '../components/publications/PublicationFilterBar';

const PAGE_SIZE = 6;

const VALID_BOOK_LANGS: PublicationLanguageCode[] = [
  'ur',
  'en',
  'bilingual',
  'trilingual',
];

interface CoverLightboxSession {
  images: MediaAsset[];
  title: string;
}

export function PublicationsListPage() {
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const [categories, setCategories] = useState<Category[]>([]);
  const [years, setYears] = useState<number[]>([]);
  const [featuredPublication, setFeaturedPublication] =
    useState<PublicationItem | null>(null);
  const [pagedResult, setPagedResult] = useState<PaginatedResponse<PublicationItem>>({
    items: [],
    total: 0,
    page: 1,
    pageSize: PAGE_SIZE,
    totalPages: 1,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [coverLightbox, setCoverLightbox] = useState<CoverLightboxSession | null>(null);

  // Redirect legacy ?item=<slug> URLs to canonical /publications/:slug detail routes
  const legacyItemSlug = searchParams.get('item');
  useEffect(() => {
    if (legacyItemSlug) {
      navigate(`/publications/${encodeURIComponent(legacyItemSlug)}`, {
        replace: true,
      });
    }
  }, [legacyItemSlug, navigate]);

  const rawBookLang = searchParams.get('bookLang') ?? 'all';
  const parsedBookLang: 'all' | PublicationLanguageCode = VALID_BOOK_LANGS.includes(
    rawBookLang as PublicationLanguageCode
  )
    ? (rawBookLang as PublicationLanguageCode)
    : 'all';

  const rawYear = searchParams.get('year') ?? 'all';
  const parsedYearNum = rawYear !== 'all' && /^\d{4}$/.test(rawYear) ? Number(rawYear) : 'all';

  const filters: PublicationFilterState = {
    search: searchParams.get('q') ?? '',
    categorySlug: searchParams.get('category') ?? 'all',
    bookLanguage: parsedBookLang,
    publicationYear: parsedYearNum === 'all' ? 'all' : String(parsedYearNum),
    editionLanguage:
      searchParams.get('lang') === 'en' || searchParams.get('lang') === 'ur'
        ? (searchParams.get('lang') as LanguageCode)
        : 'all',
    pdfOnly: searchParams.get('pdf') === '1',
  };

  const currentPage = Math.max(1, Number(searchParams.get('page') ?? '1') || 1);

  const hasActiveFilters =
    filters.search.trim().length > 0 ||
    filters.categorySlug !== 'all' ||
    filters.bookLanguage !== 'all' ||
    filters.publicationYear !== 'all' ||
    filters.editionLanguage !== 'all' ||
    filters.pdfOnly;

  // Load categories, distinct publication years, and featured catalogue volume
  useEffect(() => {
    let active = true;
    Promise.all([
      portalService.getPublicationCategories(),
      portalService.getPublicationYears(),
      portalService.getFeaturedPublication(),
    ])
      .then(([cats, availableYears, featured]) => {
        if (!active) return;
        setCategories(cats);
        setYears(availableYears);
        setFeaturedPublication(featured);
      })
      .catch(() => {
        if (active) setError(true);
      });

    return () => {
      active = false;
    };
  }, []);

  // Query paginated, filtered book catalogue via REST-ready portalService
  const loadCatalogue = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const response = await portalService.getPublicationsList({
        page: currentPage,
        pageSize: PAGE_SIZE,
        categorySlug: filters.categorySlug,
        search: filters.search,
        bookLanguage: filters.bookLanguage,
        publicationYear: parsedYearNum,
        editionLanguage: filters.editionLanguage,
        pdfOnly: filters.pdfOnly,
      });
      setPagedResult(response);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [
    currentPage,
    filters.bookLanguage,
    filters.categorySlug,
    filters.editionLanguage,
    filters.pdfOnly,
    filters.search,
    parsedYearNum,
  ]);

  useEffect(() => {
    void loadCatalogue();
  }, [loadCatalogue]);

  const updateFilters = (patch: Partial<PublicationFilterState>) => {
    const merged: PublicationFilterState = { ...filters, ...patch };
    const next = new URLSearchParams();
    if (merged.search.trim()) next.set('q', merged.search);
    if (merged.categorySlug && merged.categorySlug !== 'all') {
      next.set('category', merged.categorySlug);
    }
    if (merged.bookLanguage !== 'all') next.set('bookLang', merged.bookLanguage);
    if (merged.publicationYear !== 'all') next.set('year', merged.publicationYear);
    if (merged.editionLanguage !== 'all') next.set('lang', merged.editionLanguage);
    if (merged.pdfOnly) next.set('pdf', '1');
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

  const handleInspectCover = (pub: PublicationItem) => {
    if (!pub.featuredImage) return;
    const resolved = resolvePublishedTranslation(pub, language);
    setCoverLightbox({
      images: [pub.featuredImage],
      title: resolved?.translation.title ?? pub.slug,
    });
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
                { label: t.nav.publications },
              ]}
            />
            <div className="mb-5">
              <LanguageSwitcher surface="dark" />
            </div>
          </div>

          <div className="max-w-4xl space-y-3.5">
            <p className="text-xs sm:text-sm font-medium text-[#C5A46D] tracking-wide">
              {t.publications.pageKicker}
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#FAF8F3]">
              {t.publications.pageTitle}
            </h1>
            <p className="text-sm sm:text-base lg:text-lg text-[#FAF8F3]/85 max-w-[66ch]">
              {t.publications.pageLead}
            </p>
          </div>
        </div>
      </header>

      {/* Configurable Sample Catalogue & Non-Commercial Policy Disclaimer */}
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
          <p>{t.publications.catalogueDisclaimer}</p>
        </div>
      </div>

      {/* Featured Volume Spotlight (visible on default catalogue view) */}
      {!hasActiveFilters && currentPage === 1 && featuredPublication && (
        <FeaturedPublicationSection
          publication={featuredPublication}
          onInspectCover={handleInspectCover}
        />
      )}

      {/* Searchable, Filterable & Paginated Publications Catalogue */}
      <section aria-labelledby="publications-catalogue-heading" className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <SectionHeader
            kicker={t.publications.catalogueKicker}
            title={t.publications.catalogueHeading}
            headingId="publications-catalogue-heading"
          />

          <PublicationFilterBar
            categories={categories}
            years={years}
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
                onClick={() => void loadCatalogue()}
                className="px-5 py-2.5 bg-[#14532D] text-[#FAF8F3] text-sm font-medium hover:bg-[#0B3B2E] transition-colors cursor-pointer"
              >
                {t.states.retry}
              </button>
            </div>
          ) : pagedResult.items.length === 0 ? (
            <div className="bg-[#FFFFFF] border border-[#E4DFD3] p-10 sm:p-14 text-center space-y-4">
              <BookOpen
                className="h-9 w-9 text-[#8A6B38] mx-auto"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <h3 className="text-lg font-semibold text-[#202A25]">
                {t.publications.noResultsTitle}
              </h3>
              <p className="text-sm text-[#52606D] max-w-md mx-auto">
                {t.publications.noResultsDesc}
              </p>
              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-5 py-2.5 bg-[#14532D] text-[#FAF8F3] text-sm font-medium hover:bg-[#0B3B2E] transition-colors cursor-pointer"
                >
                  {t.publications.clearFilters}
                </button>
              )}
            </div>
          ) : (
            <>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {pagedResult.items.map((item) => (
                  <PublicationCard key={item.id} item={item} />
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

      {/* Cover Image Lightbox */}
      <LightboxModal
        images={coverLightbox?.images ?? []}
        currentIndex={coverLightbox ? 0 : null}
        albumTitle={coverLightbox?.title}
        onClose={() => setCoverLightbox(null)}
        onNavigate={() => undefined}
      />
    </div>
  );
}
