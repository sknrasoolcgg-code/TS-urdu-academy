import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Info, UserRound } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  formatDisplayDate,
  getLocalizedText,
  resolvePublishedTranslation,
} from '../i18n/formatters';
import { portalService } from '../services/portalService';
import type {
  LanguageCode,
  LiteraryPiece,
  LiterarySectionType,
  PaginatedResponse,
} from '../types';
import { BiDiText } from '../components/common/BiDiText';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { LanguageSwitcher } from '../components/common/LanguageSwitcher';
import { Pagination } from '../components/common/Pagination';
import { SectionHeader } from '../components/common/SectionHeader';
import { FeaturedLiteratureSpread } from '../components/literature/FeaturedLiteratureSpread';
import {
  LiteraryFilterBar,
  type LiteratureFilterState,
} from '../components/literature/LiteraryFilterBar';
import { LiteraryIndexRow } from '../components/literature/LiteraryIndexRow';

const PAGE_SIZE = 8;

const VALID_SECTIONS: LiterarySectionType[] = [
  'poetry',
  'articles',
  'essays',
  'writers',
  'poets',
  'personalities',
  'resources',
];

function parseSectionParam(raw: string | null): 'all' | LiterarySectionType {
  if (raw && (VALID_SECTIONS as string[]).includes(raw)) {
    return raw as LiterarySectionType;
  }
  return 'all';
}

function parseLanguageParam(raw: string | null): 'all' | LanguageCode {
  if (raw === 'en' || raw === 'ur') return raw;
  return 'all';
}

function parsePageParam(raw: string | null): number {
  const parsed = Number.parseInt(raw ?? '1', 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}

export function LiteratureListPage() {
  const { language, t } = useLanguage();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  // Redirect legacy ?item=<slug> links directly to the literature detail route
  const legacyItemSlug = searchParams.get('item');
  useEffect(() => {
    if (legacyItemSlug) {
      navigate(`/literature/${encodeURIComponent(legacyItemSlug)}`, { replace: true });
    }
  }, [legacyItemSlug, navigate]);

  const filters: LiteratureFilterState = useMemo(
    () => ({
      section: parseSectionParam(searchParams.get('section')),
      search: searchParams.get('q') ?? '',
      editionLanguage: parseLanguageParam(searchParams.get('lang')),
    }),
    [searchParams]
  );

  const currentPage = useMemo(
    () => parsePageParam(searchParams.get('page')),
    [searchParams]
  );

  const [featuredItems, setFeaturedItems] = useState<LiteraryPiece[]>([]);
  const [allPublished, setAllPublished] = useState<LiteraryPiece[]>([]);
  const [listData, setListData] = useState<PaginatedResponse<LiteraryPiece> | null>(
    null
  );
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const hasActiveFilters =
    filters.section !== 'all' ||
    filters.search.trim().length > 0 ||
    filters.editionLanguage !== 'all';

  const showCuratedJournal = !hasActiveFilters && currentPage === 1;

  // Load curated literature collections once for the unfiltered editorial view
  useEffect(() => {
    let active = true;
    Promise.all([
      portalService.getFeaturedLiterature(),
      portalService.getLiterature(),
    ])
      .then(([featured, published]) => {
        if (!active) return;
        setFeaturedItems(featured);
        setAllPublished(published);
      })
      .catch(() => {
        if (active) setError(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const loadFilteredList = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const response = await portalService.getLiteratureList({
        page: currentPage,
        pageSize: PAGE_SIZE,
        section: filters.section,
        search: filters.search,
        language: filters.editionLanguage,
      });
      setListData(response);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [currentPage, filters]);

  useEffect(() => {
    void loadFilteredList();
  }, [loadFilteredList]);

  const updateFilters = useCallback(
    (next: Partial<LiteratureFilterState>) => {
      const merged: LiteratureFilterState = {
        ...filters,
        ...next,
      };
      const params = new URLSearchParams();
      if (merged.section !== 'all') params.set('section', merged.section);
      if (merged.search.trim()) params.set('q', merged.search);
      if (merged.editionLanguage !== 'all') params.set('lang', merged.editionLanguage);
      setSearchParams(params, { replace: true });
    },
    [filters, setSearchParams]
  );

  const resetFilters = useCallback(() => {
    setSearchParams(new URLSearchParams(), { replace: true });
  }, [setSearchParams]);

  const handlePageChange = useCallback(
    (page: number) => {
      const params = new URLSearchParams(searchParams);
      if (page <= 1) {
        params.delete('page');
      } else {
        params.set('page', String(page));
      }
      setSearchParams(params);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [searchParams, setSearchParams]
  );

  const jumpToSection = useCallback(
    (section: LiterarySectionType) => {
      updateFilters({ section });
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [updateFilters]
  );

  // Curated section slices for the literary quarterly overview
  const poetryItems = useMemo(
    () => allPublished.filter((item) => item.section === 'poetry'),
    [allPublished]
  );
  const articleItems = useMemo(
    () => allPublished.filter((item) => item.section === 'articles'),
    [allPublished]
  );
  const essayItems = useMemo(
    () => allPublished.filter((item) => item.section === 'essays'),
    [allPublished]
  );
  const directoryItems = useMemo(
    () =>
      allPublished.filter(
        (item) =>
          item.section === 'writers' ||
          item.section === 'poets' ||
          item.section === 'personalities'
      ),
    [allPublished]
  );
  const resourceItems = useMemo(
    () => allPublished.filter((item) => item.section === 'resources'),
    [allPublished]
  );

  const activeSectionTitle = useMemo(() => {
    switch (filters.section) {
      case 'poetry':
        return t.literature.sectionPoetry;
      case 'articles':
        return t.literature.sectionArticles;
      case 'essays':
        return t.literature.sectionEssays;
      case 'writers':
        return t.literature.sectionWriters;
      case 'poets':
        return t.literature.sectionPoets;
      case 'personalities':
        return t.literature.sectionPersonalities;
      case 'resources':
        return t.literature.sectionResources;
      default:
        return t.literature.pageTitle;
    }
  }, [filters.section, t.literature]);

  return (
    <div className="bg-[#FFFFFF]">
      {/* Dark Institutional Literary Masthead */}
      <header className="bg-[#0B3B2E] text-[#FAF8F3] border-b border-[#C5A46D]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-10 sm:pb-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Breadcrumbs
              ariaLabel={t.news.breadcrumbLabel}
              variant="dark"
              items={[
                { label: t.nav.home, to: '/' },
                { label: t.nav.literature },
              ]}
            />
            <div className="mb-5">
              <LanguageSwitcher surface="dark" />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-3.5">
              <p className="text-xs font-medium text-[#C5A46D]">
                {t.literature.pageKicker}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#FAF8F3]">
                {t.literature.pageTitle}
              </h1>
              <p className="text-sm sm:text-base text-[#FAF8F3]/80 max-w-[66ch]">
                {t.literature.pageLead}
              </p>
            </div>

            {/* Urdu-First Nastaliq Literary Masthead Motto */}
            <div className="lg:col-span-4 lg:text-end">
              <p
                lang="ur"
                dir="rtl"
                className="urdu-script text-xl sm:text-2xl text-[#C5A46D] border-t border-[#C5A46D]/30 pt-3 lg:border-t-0 lg:pt-0 lg:border-s lg:ps-6"
              >
                {t.literature.bilingualBannerMotto}
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* Editorial Prototype Notice */}
      <div className="bg-[#FAF8F3] border-b border-[#E4DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5">
          <div role="note" className="flex items-start gap-2.5 text-xs sm:text-sm text-[#52606D]">
            <Info
              className="h-4 w-4 text-[#8A6B38] shrink-0 mt-0.5"
              strokeWidth={1.75}
              aria-hidden="true"
            />
            <p>{t.literature.editorialDisclaimer}</p>
          </div>
        </div>
      </div>

      {/* Section Navigation Tabs, Search & Edition Language Filter */}
      <LiteraryFilterBar
        filters={filters}
        totalResults={listData?.total ?? allPublished.length}
        onChange={updateFilters}
        onReset={resetFilters}
      />

      {error ? (
        <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
          <p className="text-lg font-semibold text-[#202A25]">{t.states.errorTitle}</p>
          <button
            type="button"
            onClick={() => void loadFilteredList()}
            className="px-5 py-2.5 bg-[#14532D] text-[#FAF8F3] text-sm font-medium hover:bg-[#0B3B2E] transition-colors cursor-pointer"
          >
            {t.states.retry}
          </button>
        </div>
      ) : showCuratedJournal ? (
        /* Curated Literary Journal View covering all 8 requested sections */
        <div>
          {/* 1. Featured Literary Content Spread */}
          <FeaturedLiteratureSpread items={featuredItems} />

          {/* 2. Urdu Poetry — Anthology Band */}
          <section
            aria-labelledby="poetry-anthology-heading"
            className="bg-[#FFFFFF] py-12 sm:py-16"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <SectionHeader
                  kicker={t.literature.poetryKicker}
                  title={t.literature.poetryHeading}
                  headingId="poetry-anthology-heading"
                />
                <button
                  type="button"
                  onClick={() => jumpToSection('poetry')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14532D] hover:text-[#0B3B2E] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-end"
                >
                  <span>{t.literature.viewAllInSection}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </button>
              </div>

              <div>
                {poetryItems.map((piece) => (
                  <LiteraryIndexRow
                    key={piece.id}
                    item={piece}
                    showSectionBadge={false}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* 3 & 4. Literary Articles & Essays — Asymmetric 7/5 Editorial Two-Column Review */}
          <section
            aria-labelledby="articles-essays-heading"
            className="bg-[#FAF8F3] border-y border-[#E4DFD3] py-12 sm:py-16"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
                {/* Primary Column: Literary Articles */}
                <div className="lg:col-span-7 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                    <SectionHeader
                      kicker={t.literature.articlesKicker}
                      title={t.literature.articlesHeading}
                      headingId="articles-essays-heading"
                    />
                    <button
                      type="button"
                      onClick={() => jumpToSection('articles')}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14532D] hover:text-[#0B3B2E] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-end"
                    >
                      <span>{t.literature.viewAllInSection}</span>
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </button>
                  </div>

                  <div>
                    {articleItems.map((piece) => (
                      <LiteraryIndexRow
                        key={piece.id}
                        item={piece}
                        showSectionBadge={false}
                      />
                    ))}
                  </div>
                </div>

                {/* Companion Column: Literary Essays */}
                <div className="lg:col-span-5 lg:border-s lg:border-[#E4DFD3] lg:ps-10 space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                    <SectionHeader
                      kicker={t.literature.essaysKicker}
                      title={t.literature.essaysHeading}
                      headingId="essays-column-heading"
                    />
                    <button
                      type="button"
                      onClick={() => jumpToSection('essays')}
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14532D] hover:text-[#0B3B2E] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-end"
                    >
                      <span>{t.literature.viewAllInSection}</span>
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="divide-y divide-[#E4DFD3] border-y border-[#E4DFD3]">
                    {essayItems.map((piece) => {
                      const resolved = resolvePublishedTranslation(piece, language);
                      if (!resolved) return null;
                      const dir = resolved.resolvedLanguage === 'ur' ? 'rtl' : 'ltr';
                      const scriptClass =
                        resolved.resolvedLanguage === 'ur' ? 'urdu-script' : 'latin-script';

                      return (
                        <article key={piece.id} className="py-6 space-y-2.5">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#52606D] tabular-nums">
                            {piece.literaryForm && (
                              <>
                                <span className="font-medium text-[#8A6B38]">
                                  {getLocalizedText(piece.literaryForm, language)}
                                </span>
                                <span aria-hidden="true">·</span>
                              </>
                            )}
                            <time dateTime={piece.publishedDate}>
                              {formatDisplayDate(piece.publishedDate, language)}
                            </time>
                            <span aria-hidden="true">·</span>
                            <span>
                              <BiDiText dir="ltr">{piece.readTimeMinutes}</BiDiText>{' '}
                              {t.home.minRead}
                            </span>
                          </div>

                          <h3
                            lang={resolved.resolvedLanguage}
                            dir={dir}
                            className={`text-lg sm:text-xl font-semibold text-[#202A25] text-start ${scriptClass}`}
                          >
                            <Link
                              to={`/literature/${piece.slug}`}
                              className="hover:text-[#14532D] transition-colors"
                            >
                              {resolved.translation.title}
                            </Link>
                          </h3>

                          <p className="text-xs font-medium text-[#202A25]/80">
                            {getLocalizedText(piece.writerName, language)}
                          </p>

                          <p
                            lang={resolved.resolvedLanguage}
                            dir={dir}
                            className={`text-sm text-[#52606D] line-clamp-3 text-start ${scriptClass}`}
                          >
                            {resolved.translation.summary}
                          </p>

                          <div className="pt-1">
                            <Link
                              to={`/literature/${piece.slug}`}
                              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14532D] hover:text-[#0B3B2E] transition-colors"
                            >
                              <span>{t.literature.readPiece}</span>
                              <ArrowRight
                                className="h-3.5 w-3.5 rtl:rotate-180"
                                aria-hidden="true"
                              />
                            </Link>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 5, 6 & 7. Writers, Poets & Literary Personalities — Ruled Biographical Ledger */}
          <section
            aria-labelledby="literary-directory-heading"
            className="bg-[#FFFFFF] py-12 sm:py-16"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
                <div className="space-y-3 max-w-3xl">
                  <SectionHeader
                    kicker={t.literature.directoryKicker}
                    title={t.literature.directoryHeading}
                    headingId="literary-directory-heading"
                  />
                  <p className="text-xs sm:text-sm text-[#52606D]">
                    {t.literature.directoryNote}
                  </p>
                </div>

                {/* Direct Sub-Directory Triggers for Writers, Poets & Personalities */}
                <div className="flex flex-wrap items-center gap-4 text-sm">
                  {(['writers', 'poets', 'personalities'] as const).map((sec) => {
                    const label =
                      sec === 'writers'
                        ? t.literature.sectionWriters
                        : sec === 'poets'
                        ? t.literature.sectionPoets
                        : t.literature.sectionPersonalities;
                    return (
                      <button
                        key={sec}
                        type="button"
                        onClick={() => jumpToSection(sec)}
                        className="inline-flex items-center gap-1 font-medium text-[#14532D] hover:text-[#0B3B2E] border-b border-[#C5A46D]/60 pb-0.5 transition-colors cursor-pointer"
                      >
                        <span>{label}</span>
                        <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="divide-y divide-[#E4DFD3] border-y border-[#E4DFD3]">
                {directoryItems.map((profile) => {
                  const resolved = resolvePublishedTranslation(profile, language);
                  if (!resolved) return null;
                  const dir = resolved.resolvedLanguage === 'ur' ? 'rtl' : 'ltr';
                  const scriptClass =
                    resolved.resolvedLanguage === 'ur' ? 'urdu-script' : 'latin-script';

                  return (
                    <article
                      key={profile.id}
                      className="py-5 sm:py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
                    >
                      <div className="lg:col-span-4 space-y-1">
                        <div className="flex items-center gap-2 text-xs">
                          <UserRound
                            className="h-3.5 w-3.5 text-[#8A6B38] shrink-0"
                            aria-hidden="true"
                          />
                          <span className="font-semibold text-[#14532D]">
                            {getLocalizedText(profile.category.name, language)}
                          </span>
                        </div>
                        <p className="text-base font-semibold text-[#202A25]">
                          {getLocalizedText(profile.writerName, language)}
                        </p>
                        <p className="text-xs text-[#52606D]">
                          {getLocalizedText(profile.eraOrContext, language)}
                        </p>
                      </div>

                      <div className="lg:col-span-6 space-y-2">
                        <h3
                          lang={resolved.resolvedLanguage}
                          dir={dir}
                          className={`text-base sm:text-lg font-semibold text-[#202A25] text-start ${scriptClass}`}
                        >
                          <Link
                            to={`/literature/${profile.slug}`}
                            className="hover:text-[#14532D] transition-colors"
                          >
                            {resolved.translation.title}
                          </Link>
                        </h3>
                        <p
                          lang={resolved.resolvedLanguage}
                          dir={dir}
                          className={`text-sm text-[#52606D] line-clamp-2 text-start ${scriptClass}`}
                        >
                          {resolved.translation.summary}
                        </p>
                      </div>

                      <div className="lg:col-span-2 lg:text-end pt-1">
                        <Link
                          to={`/literature/${profile.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14532D] hover:text-[#0B3B2E] transition-colors whitespace-nowrap"
                        >
                          <span>{t.literature.viewProfile}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 rtl:rotate-180"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>

          {/* 8. Literary Resources — Editorial Reference Shelf */}
          <section
            aria-labelledby="literary-resources-heading"
            className="bg-[#FAF8F3] border-t border-[#E4DFD3] py-12 sm:py-16"
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <SectionHeader
                  kicker={t.literature.resourcesKicker}
                  title={t.literature.resourcesHeading}
                  headingId="literary-resources-heading"
                />
                <button
                  type="button"
                  onClick={() => jumpToSection('resources')}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14532D] hover:text-[#0B3B2E] transition-colors cursor-pointer whitespace-nowrap self-start sm:self-end"
                >
                  <span>{t.literature.viewAllInSection}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </button>
              </div>

              <div className="divide-y divide-[#E4DFD3] border-y border-[#E4DFD3]">
                {resourceItems.map((resource) => {
                  const resolved = resolvePublishedTranslation(resource, language);
                  if (!resolved) return null;
                  const dir = resolved.resolvedLanguage === 'ur' ? 'rtl' : 'ltr';
                  const scriptClass =
                    resolved.resolvedLanguage === 'ur' ? 'urdu-script' : 'latin-script';

                  return (
                    <article
                      key={resource.id}
                      className="py-7 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
                    >
                      <div className="lg:col-span-7 space-y-3">
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#52606D] tabular-nums">
                          <BookOpen
                            className="h-3.5 w-3.5 text-[#14532D] shrink-0"
                            aria-hidden="true"
                          />
                          {resource.literaryForm && (
                            <>
                              <span className="font-semibold text-[#14532D]">
                                {getLocalizedText(resource.literaryForm, language)}
                              </span>
                              <span aria-hidden="true">·</span>
                            </>
                          )}
                          <time dateTime={resource.publishedDate}>
                            {formatDisplayDate(resource.publishedDate, language)}
                          </time>
                          <span aria-hidden="true">·</span>
                          <span>
                            <BiDiText dir="ltr">{resource.readTimeMinutes}</BiDiText>{' '}
                            {t.home.minRead}
                          </span>
                        </div>

                        <h3
                          lang={resolved.resolvedLanguage}
                          dir={dir}
                          className={`text-xl font-semibold text-[#202A25] text-start ${scriptClass}`}
                        >
                          <Link
                            to={`/literature/${resource.slug}`}
                            className="hover:text-[#14532D] transition-colors"
                          >
                            {resolved.translation.title}
                          </Link>
                        </h3>

                        <p
                          lang={resolved.resolvedLanguage}
                          dir={dir}
                          className={`text-sm sm:text-[15px] text-[#52606D] max-w-[66ch] text-start ${scriptClass}`}
                        >
                          {resolved.translation.summary}
                        </p>

                        <Link
                          to={`/literature/${resource.slug}`}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14532D] hover:text-[#0B3B2E] transition-colors pt-1"
                        >
                          <span>{t.literature.openResource}</span>
                          <ArrowRight
                            className="h-3.5 w-3.5 rtl:rotate-180"
                            aria-hidden="true"
                          />
                        </Link>
                      </div>

                      {resource.resourceHighlights && resource.resourceHighlights.length > 0 && (
                        <div className="lg:col-span-5 lg:border-s lg:border-[#E4DFD3] lg:ps-8 space-y-2.5">
                          <p className="text-xs font-semibold text-[#8A6B38]">
                            {t.literature.highlightsHeading}
                          </p>
                          <ul className="space-y-2 text-xs sm:text-sm text-[#202A25]">
                            {resource.resourceHighlights.map((highlight, idx) => (
                              <li key={idx} className="flex items-start gap-2.5">
                                <span
                                  className="text-[#8A6B38] font-semibold tabular-nums shrink-0"
                                  aria-hidden="true"
                                >
                                  <BiDiText dir="ltr">0{idx + 1}.</BiDiText>
                                </span>
                                <span>{getLocalizedText(highlight, language)}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        </div>
      ) : (
        /* Filtered / Searched / Section-Specific Editorial Index */
        <section
          aria-labelledby="filtered-literature-heading"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8"
        >
          <SectionHeader
            kicker={t.literature.pageKicker}
            title={activeSectionTitle}
            headingId="filtered-literature-heading"
          />

          {loading ? (
            <div className="py-16 text-center">
              <div className="inline-block h-7 w-7 border-2 border-[#14532D] border-t-transparent rounded-full animate-spin mb-3" />
              <p className="text-sm text-[#52606D]">{t.states.loading}</p>
            </div>
          ) : !listData || listData.items.length === 0 ? (
            <div className="bg-[#FAF8F3] border border-[#E4DFD3] p-10 text-center space-y-4">
              <h3 className="text-lg font-semibold text-[#202A25]">
                {t.literature.noResultsTitle}
              </h3>
              <p className="text-sm text-[#52606D] max-w-md mx-auto">
                {t.literature.noResultsDesc}
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-5 py-2.5 bg-[#14532D] text-[#FAF8F3] text-sm font-medium hover:bg-[#0B3B2E] transition-colors cursor-pointer rounded-xs"
              >
                {t.literature.clearFilters}
              </button>
            </div>
          ) : (
            <>
              <div>
                {listData.items.map((piece) => (
                  <LiteraryIndexRow
                    key={piece.id}
                    item={piece}
                    showSectionBadge={filters.section === 'all'}
                  />
                ))}
              </div>

              <Pagination
                currentPage={listData.page}
                totalPages={listData.totalPages}
                totalItems={listData.total}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </section>
      )}
    </div>
  );
}
