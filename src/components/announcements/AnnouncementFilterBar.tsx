import { RotateCcw, Search, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedText } from '../../i18n/formatters';
import type { Category } from '../../types';
import { BiDiText } from '../common/BiDiText';

export interface AnnouncementFilterState {
  search: string;
  categorySlug: string;
  dateFrom: string;
  dateTo: string;
  validity: 'all' | 'active' | 'expired';
}

interface AnnouncementFilterBarProps {
  categories: Category[];
  filters: AnnouncementFilterState;
  totalResults: number;
  onChange: (patch: Partial<AnnouncementFilterState>) => void;
  onReset: () => void;
}

/**
 * Notice-board search, category, issued date-range, and validity filter bar
 * built with CSS logical properties for RTL/LTR responsiveness.
 */
export function AnnouncementFilterBar({
  categories,
  filters,
  totalResults,
  onChange,
  onReset,
}: AnnouncementFilterBarProps) {
  const { language, t } = useLanguage();

  const hasActiveFilters =
    filters.search.trim().length > 0 ||
    filters.categorySlug !== 'all' ||
    filters.dateFrom.length > 0 ||
    filters.dateTo.length > 0 ||
    filters.validity !== 'all';

  return (
    <div className="bg-[#FFFFFF] border border-[#E4DFD3] p-5 sm:p-6 space-y-5">
      {/* Category Selector Strip */}
      <div
        role="group"
        aria-label={t.announcements.categoryLabel}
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
          {t.announcements.allCategories}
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

      {/* Search, Issued Date Range & Validity Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
        <div className="sm:col-span-2 lg:col-span-5">
          <label
            htmlFor="announcements-search-input"
            className="block text-xs font-medium text-[#52606D] mb-1.5"
          >
            {t.announcements.searchLabel}
          </label>
          <div className="relative">
            <Search
              className="h-4 w-4 text-[#52606D] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="announcements-search-input"
              type="search"
              dir="auto"
              value={filters.search}
              onChange={(e) => onChange({ search: e.target.value })}
              placeholder={t.announcements.searchPlaceholder}
              className="w-full min-h-[42px] ps-10 pe-9 py-2 text-sm bg-[#FAF8F3] border border-[#E4DFD3] text-[#202A25] placeholder:text-[#52606D]/70 focus:outline-none focus:border-[#14532D] rounded-xs"
            />
            {filters.search && (
              <button
                type="button"
                onClick={() => onChange({ search: '' })}
                aria-label={t.announcements.clearFilters}
                className="absolute top-1/2 -translate-y-1/2 end-2.5 p-1 text-[#52606D] hover:text-[#202A25] cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="lg:col-span-2">
          <label
            htmlFor="announcements-date-from"
            className="block text-xs font-medium text-[#52606D] mb-1.5"
          >
            {t.announcements.dateFromLabel}
          </label>
          <input
            id="announcements-date-from"
            type="date"
            dir="ltr"
            value={filters.dateFrom}
            max={filters.dateTo || undefined}
            onChange={(e) => onChange({ dateFrom: e.target.value })}
            className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#FAF8F3] border border-[#E4DFD3] text-[#202A25] focus:outline-none focus:border-[#14532D] rounded-xs latin-script"
          />
        </div>

        <div className="lg:col-span-2">
          <label
            htmlFor="announcements-date-to"
            className="block text-xs font-medium text-[#52606D] mb-1.5"
          >
            {t.announcements.dateToLabel}
          </label>
          <input
            id="announcements-date-to"
            type="date"
            dir="ltr"
            value={filters.dateTo}
            min={filters.dateFrom || undefined}
            onChange={(e) => onChange({ dateTo: e.target.value })}
            className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#FAF8F3] border border-[#E4DFD3] text-[#202A25] focus:outline-none focus:border-[#14532D] rounded-xs latin-script"
          />
        </div>

        <div className="sm:col-span-2 lg:col-span-3">
          <label
            htmlFor="announcements-validity-filter"
            className="block text-xs font-medium text-[#52606D] mb-1.5"
          >
            {t.announcements.validityFilterLabel}
          </label>
          <select
            id="announcements-validity-filter"
            value={filters.validity}
            onChange={(e) =>
              onChange({
                validity: e.target.value as 'all' | 'active' | 'expired',
              })
            }
            className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#FAF8F3] border border-[#E4DFD3] text-[#202A25] focus:outline-none focus:border-[#14532D] rounded-xs"
          >
            <option value="all">{t.announcements.validityAll}</option>
            <option value="active">{t.announcements.validityActive}</option>
            <option value="expired">{t.announcements.validityExpired}</option>
          </select>
        </div>
      </div>

      {/* Results Count & Reset */}
      <div className="pt-3 border-t border-[#E4DFD3] flex flex-wrap items-center justify-between gap-3 text-xs text-[#52606D]">
        <p className="tabular-nums">
          <BiDiText dir="ltr" className="font-semibold text-[#202A25]">
            {totalResults}
          </BiDiText>{' '}
          {t.announcements.resultsSummary}
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 font-medium text-[#14532D] hover:text-[#0B3B2E] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t.announcements.clearFilters}</span>
          </button>
        )}
      </div>
    </div>
  );
}
