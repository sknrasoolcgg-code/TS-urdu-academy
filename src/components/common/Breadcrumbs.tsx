import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { LanguageCode } from '../../types';

export interface BreadcrumbItem {
  label: string;
  to?: string;
  lang?: LanguageCode;
  dir?: 'ltr' | 'rtl';
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  ariaLabel: string;
  variant?: 'dark' | 'light';
}

/**
 * Reusable accessible RTL/LTR breadcrumb navigation using logical alignment
 * and RTL-mirrored chevron separators.
 */
export function Breadcrumbs({
  items,
  ariaLabel,
  variant = 'dark',
}: BreadcrumbsProps) {
  const isDark = variant === 'dark';

  return (
    <nav aria-label={ariaLabel} className="mb-5">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1.5 text-xs sm:text-sm">
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          const scriptClass =
            item.lang === 'ur'
              ? 'urdu-script'
              : item.lang === 'en'
              ? 'latin-script'
              : '';

          return (
            <li key={`${item.label}-${index}`} className="inline-flex items-center gap-2 min-w-0">
              {index > 0 && (
                <ChevronRight
                  className={`h-3.5 w-3.5 shrink-0 rtl:rotate-180 ${
                    isDark ? 'text-[#FAF8F3]/45' : 'text-[#52606D]/60'
                  }`}
                  aria-hidden="true"
                />
              )}
              {isLast || !item.to ? (
                <span
                  aria-current={isLast ? 'page' : undefined}
                  lang={item.lang}
                  dir={item.dir}
                  className={`truncate max-w-[38ch] sm:max-w-[54ch] ${scriptClass} ${
                    isDark ? 'text-[#C5A46D] font-medium' : 'text-[#202A25] font-medium'
                  }`}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  to={item.to}
                  lang={item.lang}
                  dir={item.dir}
                  className={`transition-colors whitespace-nowrap ${scriptClass} ${
                    isDark
                      ? 'text-[#FAF8F3]/80 hover:text-[#C5A46D]'
                      : 'text-[#52606D] hover:text-[#14532D]'
                  }`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
