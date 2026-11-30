import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface SectionHeaderProps {
  kicker?: string;
  title: string;
  actionLabel?: string;
  actionTo?: string;
  variant?: 'light' | 'dark';
  headingId?: string;
}

export function SectionHeader({
  kicker,
  title,
  actionLabel,
  actionTo,
  variant = 'light',
  headingId,
}: SectionHeaderProps) {
  const isDark = variant === 'dark';

  return (
    <div
      className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b ${
        isDark ? 'border-[#FAF8F3]/15' : 'border-[#E4DFD3]'
      }`}
    >
      <div className="space-y-1.5">
        {kicker && (
          <p
            className={`text-xs font-medium tracking-wider ${
              isDark ? 'text-[#C5A46D]' : 'text-[#8A6B38]'
            }`}
          >
            {kicker}
          </p>
        )}
        <h2
          id={headingId}
          className={`text-2xl sm:text-3xl font-semibold ${
            isDark ? 'text-[#FAF8F3]' : 'text-[#202A25]'
          }`}
        >
          {title}
        </h2>
      </div>

      {actionLabel && actionTo && (
        <Link
          to={actionTo}
          className={`inline-flex items-center gap-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 group ${
            isDark
              ? 'text-[#FAF8F3]/90 hover:text-[#C5A46D]'
              : 'text-[#14532D] hover:text-[#0B3B2E]'
          }`}
        >
          <span className="border-b border-transparent group-hover:border-current pb-0.5">
            {actionLabel}
          </span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      )}
    </div>
  );
}
