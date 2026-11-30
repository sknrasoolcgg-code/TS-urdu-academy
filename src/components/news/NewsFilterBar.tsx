import { RotateCcw, Search, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedText } from '../../i18n/formatters';
import type { Category, LanguageCode } from '../../types';
import { BiDiText } from '../common/BiDiText';

export interface NewsFilterState {
  search: string;
  categorySlug: string;
  dateFrom: string;
  dateTo: string;
  editionLanguage: 'all' | LanguageCode;
}

interface NewsFilterBarProps {
  categories: Category[];
  filters: NewsFilterState;
  totalResults: number;
  onChange: (next: Partial<NewsFilterState>) => void;
  onReset: () => void;
}

/**
 * Institutional search, category, date-range, and language-edition filter bar
 * built strictly with CSS logical properties for RTL and LTR parity.
 */
export function NewsFilterBar({
  categories,
  filters,
  totalResults,
  onChange,
  onReset,
}: NewsFilterBarProps) {
  const { language, t } = useLanguage();

  const hasActiveFilters =
    filters.search.trim().length > 0 ||
    filters.categorySlug !== 'all' ||
    filters.dateFrom.length > 0 ||
    filters.dateTo.length > 0 ||
    filters.editionLanguage !== 'all';

  return (
    <div className="bg-[#FFFFFF] border border-[#E4DFD3] p-5 sm:p-6 space-y-5">
      {/* Category Tab Strip */}
      <div
        role="group"
        aria-label={t.news.categoryLabel}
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
          {t.news.allCategories}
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

      {/* Search, Date Range, and Edition Language Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
        {/* Search Input */}
        <div className="sm:col-span-2 lg:col-span-5">
          <label
            htmlFor="news-search-input"
            className="block text-xs font-medium text-[#52606D] mb-1.5"
          >
            {t.news.searchLabel}
          </label>
          <div className="relative">
            <Search
              className="h-4 w-4 text-[#52606D] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="news-search-input"
              type="search"
              dir="auto"
              value={filters.search}
              onChange={(e) => onChange({ search: e.target.value })}
              placeholder={t.news.searchPlaceholder}
              className="w-full min-h-[42px] ps-10 pe-9 py-2 text-sm bg-[#FAF8F3] border border-[#E4DFD3] text-[#202A25] placeholder:text-[#52606D]/70 focus:outline-none focus:border-[#14532D] rounded-xs"
            />
            {filters.search && (
              <button
                type="button"
                onClick={() => onChange({ search: '' })}
                aria-label={t.news.clearFilters}
                className="absolute top-1/2 -translate-y-1/2 end-2.5 p-1 text-[#52606D] hover:text-[#202A25] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Date From */}
        <div className="lg:col-span-2">
          <label
            htmlFor="news-date-from"
            className="block text-xs font-medium text-[#52606D] mb-1.5"
          >
            {t.news.dateFromLabel}
          </label>
          <input
            id="news-date-from"
            type="date"
            dir="ltr"
            value={filters.dateFrom}
            max={filters.dateTo || undefined}
            onChange={(e) => onChange({ dateFrom: e.target.value })}
            className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#FAF8F3] border border-[#E4DFD3] text-[#202A25] focus:outline-none focus:border-[#14532D] rounded-xs latin-script"
          />
        </div>

        {/* Date To */}
        <div className="lg:col-span-2">
          <label
            htmlFor="news-date-to"
            className="block text-xs font-medium text-[#52606D] mb-1.5"
          >
            {t.news.dateToLabel}
          </label>
          <input
            id="news-date-to"
            type="date"
            dir="ltr"
            value={filters.dateTo}
            min={filters.dateFrom || undefined}
            onChange={(e) => onChange({ dateTo: e.target.value })}
            className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#FAF8F3] border border-[#E4DFD3] text-[#202A25] focus:outline-none focus:border-[#14532D] rounded-xs latin-script"
          />
        </div>

        {/* Edition Language Filter */}
        <div className="sm:col-span-2 lg:col-span-3">
          <label
            htmlFor="news-language-filter"
            className="block text-xs font-medium text-[#52606D] mb-1.5"
          >
            {t.news.languageFilterLabel}
          </label>
          <select
            id="news-language-filter"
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

      {/* Results Count & Reset Bar */}
      <div className="pt-3 border-t border-[#E4DFD3] flex flex-wrap items-center justify-between gap-3 text-xs text-[#52606D]">
        <p className="tabular-nums">
          <BiDiText dir="ltr" className="font-semibold text-[#202A25]">
            {totalResults}
          </BiDiText>{' '}
          {t.news.resultsSummary}
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 font-medium text-[#14532D] hover:text-[#0B3B2E] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.news.clearFilters}</span>
          </button>
        )}
      </div>
    </div>
  );
}
