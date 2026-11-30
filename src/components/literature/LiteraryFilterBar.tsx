import { RotateCcw, Search, X } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import type { LanguageCode, LiterarySectionType } from '../../types';
import { BiDiText } from '../common/BiDiText';

export interface LiteratureFilterState {
  search: string;
  section: 'all' | LiterarySectionType;
  editionLanguage: 'all' | LanguageCode;
}

interface LiteraryFilterBarProps {
  filters: LiteratureFilterState;
  totalResults: number;
  onChange: (next: Partial<LiteratureFilterState>) => void;
  onReset: () => void;
}

/**
 * Editorial literary navigation strip and search bar covering all 7 literary
 * sections plus edition language filtering, built with CSS logical properties.
 */
export function LiteraryFilterBar({
  filters,
  totalResults,
  onChange,
  onReset,
}: LiteraryFilterBarProps) {
  const { t } = useLanguage();

  const sectionTabs: Array<{ value: 'all' | LiterarySectionType; label: string }> = [
    { value: 'all', label: t.literature.sectionAll },
    { value: 'poetry', label: t.literature.sectionPoetry },
    { value: 'articles', label: t.literature.sectionArticles },
    { value: 'essays', label: t.literature.sectionEssays },
    { value: 'writers', label: t.literature.sectionWriters },
    { value: 'poets', label: t.literature.sectionPoets },
    { value: 'personalities', label: t.literature.sectionPersonalities },
    { value: 'resources', label: t.literature.sectionResources },
  ];

  const hasActiveFilters =
    filters.search.trim().length > 0 ||
    filters.section !== 'all' ||
    filters.editionLanguage !== 'all';

  return (
    <div className="bg-[#FFFFFF] border-b border-[#E4DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 space-y-5">
        {/* Editorial Section Index Tabs */}
        <div
          role="group"
          aria-label={t.literature.browseSectionLabel}
          className="flex flex-wrap items-center gap-x-1 gap-y-2 border-b border-[#E4DFD3] pb-3.5"
        >
          {sectionTabs.map((tab) => {
            const active = filters.section === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                onClick={() => onChange({ section: tab.value })}
                aria-pressed={active}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap border-b-2 ${
                  active
                    ? 'border-[#14532D] text-[#14532D] bg-[#FAF8F3]'
                    : 'border-transparent text-[#52606D] hover:text-[#202A25] hover:border-[#C5A46D]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Search & Language Edition Row */}
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
          <div className="sm:col-span-8 lg:col-span-7">
            <label
              htmlFor="literature-search-input"
              className="block text-xs font-medium text-[#52606D] mb-1.5"
            >
              {t.literature.searchLabel}
            </label>
            <div className="relative">
              <Search
                className="h-4 w-4 text-[#52606D] absolute top-1/2 -translate-y-1/2 start-3.5 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="literature-search-input"
                type="search"
                dir="auto"
                value={filters.search}
                onChange={(e) => onChange({ search: e.target.value })}
                placeholder={t.literature.searchPlaceholder}
                className="w-full min-h-[42px] ps-10 pe-9 py-2 text-sm bg-[#FAF8F3] border border-[#E4DFD3] text-[#202A25] placeholder:text-[#52606D]/70 focus:outline-none focus:border-[#14532D] rounded-xs"
              />
              {filters.search && (
                <button
                  type="button"
                  onClick={() => onChange({ search: '' })}
                  aria-label={t.literature.clearFilters}
                  className="absolute top-1/2 -translate-y-1/2 end-2.5 p-1 text-[#52606D] hover:text-[#202A25] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          <div className="sm:col-span-4 lg:col-span-3">
            <label
              htmlFor="literature-language-filter"
              className="block text-xs font-medium text-[#52606D] mb-1.5"
            >
              {t.news.languageFilterLabel}
            </label>
            <select
              id="literature-language-filter"
              value={filters.editionLanguage}
              onChange={(e) =>
                onChange({ editionLanguage: e.target.value as 'all' | LanguageCode })
              }
              className="w-full min-h-[42px] px-3 py-2 text-sm bg-[#FAF8F3] border border-[#E4DFD3] text-[#202A25] focus:outline-none focus:border-[#14532D] rounded-xs"
            >
              <option value="all">{t.news.allLanguages}</option>
              <option value="ur">{t.language.urdu}</option>
              <option value="en">{t.language.english}</option>
            </select>
          </div>

          <div className="sm:col-span-12 lg:col-span-2 flex items-center justify-between lg:justify-end gap-3 pb-2 text-xs text-[#52606D]">
            <span className="tabular-nums">
              <BiDiText dir="ltr" className="font-semibold text-[#202A25]">
                {totalResults}
              </BiDiText>{' '}
              {t.literature.resultsSummary}
            </span>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center gap-1 font-medium text-[#14532D] hover:text-[#0B3B2E] transition-colors cursor-pointer shrink-0"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.literature.clearFilters}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
