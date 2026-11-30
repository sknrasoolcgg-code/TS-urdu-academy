import { RotateCcw, Search, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedText } from '../../i18n/formatters';
import type { Category, LanguageCode, PublicationLanguageCode } from '../../types';
import { BiDiText } from '../common/BiDiText';

export interface PublicationFilterState {
  search: string;
  categorySlug: string;
  bookLanguage: 'all' | PublicationLanguageCode;
  publicationYear: string;
  editionLanguage: 'all' | LanguageCode;
  pdfOnly: boolean;
}

interface PublicationFilterBarProps {
  categories: Category[];
  years: number[];
  filters: PublicationFilterState;
  totalResults: number;
  onChange: (next: Partial<PublicationFilterState>) => void;
  onReset: () => void;
}

/**
 * Institutional book catalogue filter bar providing search, category tabs,
 * book language filter, publication year filter, catalogue edition filter,
 * and authorized PDF availability toggle with CSS logical properties.
 */
export function PublicationFilterBar({
  categories,
  years,
  filters,
  totalResults,
  onChange,
  onReset,
}: PublicationFilterBarProps) {
  const { language, t } = useLanguage();

  const hasActiveFilters =
    filters.search.trim().length > 0 ||
    filters.categorySlug !== 'all' ||
    filters.bookLanguage !== 'all' ||
    filters.publicationYear !== 'all' ||
    filters.editionLanguage !== 'all' ||
    filters.pdfOnly;

  return (
    <div className="bg-[#FFFFFF] border border-[#E4DFD3] p-5 sm:p-6 space-y-5">
      {/* Category Tab Strip */}
      <div
        role="group"
        aria-label={t.publications.categoryLabel}
        className="flex flex-wrap items-center gap-2 pb-4 border-b border-[#E4DFD3]"
      >
        <button
          type="button"
          onClick={() => onChange({ categorySlug: 'all' })}
          aria-pressed={filters.categorySlug === 'all'}
          className={`px-3.5 py-2 text-xs sm:text-sm font-medium border transition-colors cursor-pointer rounded-xs whitespace-nowrap ${
            filters.categorySlug === 'all'
              ? 'bg-[#14532D] text-[#FAF8F3] border-[#14532D]'
              : 'bg-[#FAF8F3] text-[#202A25] border-[#E4DFD3] hover:border-[#14532D]'
          }`}
        >
          {t.publications.allCategories}
        </button>

        {categories.map((cat) => {
          const active = filters.categorySlug === cat.slug;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => onChange({ categorySlug: cat.slug })}
              aria-pressed={active}
              className={`px-3.5 py-2 text-xs sm:text-sm font-medium border transition-colors cursor-pointer rounded-xs whitespace-nowrap ${
                active
                  ? 'bg-[#14532D] text-[#FAF8F3] border-[#14532D]'
                  : 'bg-[#FAF8F3] text-[#202A25] border-[#E4DFD3] hover:border-[#14532D]'
              }`}
            >
              {getLocalizedText(cat.name, language)}
            </button>
          );
        })}
      </div>

      {/* Search, Book Language, Publication Year & Catalogue Edition Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
        {/* Search Input */}
        <div className="sm:col-span-2 lg:col-span-5">
          <label
            htmlFor="publications-search-input"
            className="block text-xs font-medium text-[#52606D] mb-1.5"
          >
            {t.publications.searchLabel}
          </label>
          <div className="relative">
            <Search
              className="h-4 w-4 text-[#52606D] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="publications-search-input"
              type="search"
              dir="auto"
              value={filters.search}
              onChange={(e) => onChange({ search: e.target.value })}
              placeholder={t.publications.searchPlaceholder}
              className="w-full min-h-[42px] ps-10 pe-9 py-2 text-sm bg-[#FAF8F3] border border-[#E4DFD3] text-[#202A25] placeholder:text-[#52606D]/70 focus:outline-none focus:border-[#14532D] rounded-xs"
            />
            {filters.search && (
              <button
                type="button"
                onClick={() => onChange({ search: '' })}
                aria-label={t.publications.clearFilters}
                className="absolute top-1/2 -translate-y-1/2 end-2.5 p-1 text-[#52606D] hover:text-[#202A25] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Book Language Filter */}
        <div className="lg:col-span-3">
          <label
            htmlFor="publications-book-language"
            className="block text-xs font-medium text-[#52606D] mb-1.5"
          >
            {t.publications.bookLanguageLabel}
          </label>
          <select
            id="publications-book-language"
            value={filters.bookLanguage}
            onChange={(e) =>
              onChange({
                bookLanguage: e.target.value as 'all' | PublicationLanguageCode,
              })
            }
            className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#FAF8F3] border border-[#E4DFD3] text-[#202A25] focus:outline-none focus:border-[#14532D] rounded-xs"
          >
            <option value="all">{t.publications.allBookLanguages}</option>
            <option value="ur">{t.publications.langUrdu}</option>
            <option value="en">{t.publications.langEnglish}</option>
            <option value="bilingual">{t.publications.langBilingual}</option>
            <option value="trilingual">{t.publications.langTrilingual}</option>
          </select>
        </div>

        {/* Publication Year Filter */}
        <div className="lg:col-span-2">
          <label
            htmlFor="publications-year-filter"
            className="block text-xs font-medium text-[#52606D] mb-1.5"
          >
            {t.publications.yearLabel}
          </label>
          <select
            id="publications-year-filter"
            value={filters.publicationYear}
            onChange={(e) => onChange({ publicationYear: e.target.value })}
            className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#FAF8F3] border border-[#E4DFD3] text-[#202A25] focus:outline-none focus:border-[#14532D] rounded-xs tabular-nums"
          >
            <option value="all">{t.publications.allYears}</option>
            {years.map((year) => (
              <option key={year} value={String(year)}>
                {year}
              </option>
            ))}
          </select>
        </div>

        {/* Catalogue Entry Language Filter */}
        <div className="lg:col-span-2">
          <label
            htmlFor="publications-edition-filter"
            className="block text-xs font-medium text-[#52606D] mb-1.5"
          >
            {t.news.languageFilterLabel}
          </label>
          <select
            id="publications-edition-filter"
            value={filters.editionLanguage}
            onChange={(e) =>
              onChange({ editionLanguage: e.target.value as 'all' | LanguageCode })
            }
            className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#FAF8F3] border border-[#E4DFD3] text-[#202A25] focus:outline-none focus:border-[#14532D] rounded-xs"
          >
            <option value="all">{t.news.allLanguages}</option>
            <option value="en">{t.language.english}</option>
            <option value="ur">{t.language.urdu}</option>
          </select>
        </div>
      </div>

      {/* Results Summary, Authorized PDF Toggle & Clear Filters */}
      <div className="pt-3 border-t border-[#E4DFD3] flex flex-wrap items-center justify-between gap-4 text-xs text-[#52606D]">
        <div className="flex flex-wrap items-center gap-4">
          <p className="tabular-nums">
            <BiDiText dir="ltr" className="font-semibold text-[#202A25]">
              {totalResults}
            </BiDiText>{' '}
            {t.publications.resultsSummary}
          </p>

          <label className="inline-flex items-center gap-2 cursor-pointer select-none text-[#202A25]">
            <input
              type="checkbox"
              checked={filters.pdfOnly}
              onChange={(e) => onChange({ pdfOnly: e.target.checked })}
              className="h-4 w-4 accent-[#14532D] cursor-pointer"
            />
            <span>{t.publications.pdfFilterLabel}</span>
          </label>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 font-medium text-[#14532D] hover:text-[#0B3B2E] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.publications.clearFilters}</span>
          </button>
        )}
      </div>
    </div>
  );
}
