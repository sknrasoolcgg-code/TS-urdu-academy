import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  onPageChange: (page: number) => void;
}

/**
 * RTL/LTR-aware accessible pagination control using logical spacing and
 * mirrored directional icons (`rtl:rotate-180`).
 */
export function Pagination({
  currentPage,
  totalPages,
  totalItems,
  onPageChange,
}: PaginationProps) {
  const { t } = useLanguage();

  if (totalPages <= 1) {
    return (
      <div className="pt-4 text-xs text-[#52606D] tabular-nums">
        <bdi dir="ltr">{totalItems}</bdi> {t.pagination.showingLabel}
      </div>
    );
  }

  const pages = Array.from({ length: totalPages }, (_, idx) => idx + 1);

  return (
    <nav
      aria-label={t.pagination.navLabel}
      className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E4DFD3]"
    >
      <p className="text-xs text-[#52606D] tabular-nums">
        {t.pagination.pageLabel} <bdi dir="ltr">{currentPage}</bdi> {t.pagination.ofLabel}{' '}
        <bdi dir="ltr">{totalPages}</bdi> · <bdi dir="ltr">{totalItems}</bdi>{' '}
        {t.pagination.showingLabel}
      </p>

      <div className="flex items-center gap-1.5">
        <button
          type="button"
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage <= 1}
          className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium bg-white border border-[#E4DFD3] text-[#202A25] hover:bg-[#F2EEE4] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0 rounded-xs"
        >
          <ChevronLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          <span>{t.pagination.previous}</span>
        </button>

        {pages.map((page) => {
          const isCurrent = page === currentPage;
          return (
            <button
              key={page}
              type="button"
              onClick={() => onPageChange(page)}
              aria-current={isCurrent ? 'page' : undefined}
              className={`min-w-[40px] min-h-[40px] px-3 py-2 text-xs font-medium tabular-nums transition-colors cursor-pointer rounded-xs ${
                isCurrent
                  ? 'bg-[#14532D] text-[#FAF8F3]'
                  : 'bg-white border border-[#E4DFD3] text-[#202A25] hover:bg-[#F2EEE4]'
              }`}
            >
              <bdi dir="ltr">{page}</bdi>
            </button>
          );
        })}

        <button
          type="button"
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage >= totalPages}
          className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] text-xs font-medium bg-white border border-[#E4DFD3] text-[#202A25] hover:bg-[#F2EEE4] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0 rounded-xs"
        >
          <span>{t.pagination.next}</span>
          <ChevronRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
        </button>
      </div>
    </nav>
  );
}
