import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import type { LanguageCode } from '../../types';

export interface PageJumpLink {
  id: string;
  label: string;
}

interface PageIntroBannerProps {
  kicker: string;
  title: string;
  lead: string;
  backLabel: string;
  backTo?: string;
  parallelMotto?: string;
  language: LanguageCode;
  jumpLinks?: PageJumpLink[];
  jumpNavLabel?: string;
}

/**
 * Reusable institutional page masthead for public portal pages.
 * Uses CSS logical properties and supports bilingual parallel motto and section jump links.
 */
export function PageIntroBanner({
  kicker,
  title,
  lead,
  backLabel,
  backTo = '/',
  parallelMotto,
  language,
  jumpLinks,
  jumpNavLabel,
}: PageIntroBannerProps) {
  const oppositeLang: LanguageCode = language === 'en' ? 'ur' : 'en';
  const oppositeDir = oppositeLang === 'ur' ? 'rtl' : 'ltr';

  return (
    <header className="bg-[#0B3B2E] text-[#FAF8F3] border-b border-[#C5A46D]/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-10 sm:pb-14">
        <Link
          to={backTo}
          className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#FAF8F3]/80 hover:text-[#C5A46D] transition-colors mb-6 group"
        >
          <ArrowLeft
            className="h-4 w-4 transition-transform duration-150 group-hover:-translate-x-0.5 rtl:rotate-180 rtl:group-hover:translate-x-0.5"
            aria-hidden="true"
          />
          <span>{backLabel}</span>
        </Link>

        <div className="max-w-4xl space-y-4">
          <p className="text-xs sm:text-sm font-medium text-[#C5A46D] tracking-wide">
            {kicker}
          </p>

          <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#FAF8F3]">
            {title}
          </h1>

          <p className="text-sm sm:text-base lg:text-lg text-[#FAF8F3]/85 max-w-[66ch]">
            {lead}
          </p>

          {parallelMotto && (
            <div className="pt-4 mt-2 border-t border-[#FAF8F3]/15 max-w-2xl">
              <p
                lang={oppositeLang}
                dir={oppositeDir}
                className={`text-sm sm:text-base text-[#C5A46D] text-start ${
                  oppositeLang === 'ur' ? 'urdu-script' : 'latin-script'
                }`}
              >
                {parallelMotto}
              </p>
            </div>
          )}
        </div>
      </div>

      {jumpLinks && jumpLinks.length > 0 && (
        <div className="border-t border-[#FAF8F3]/15 bg-[#082C22]/55">
          <nav
            aria-label={jumpNavLabel}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 overflow-x-auto"
          >
            <ul className="flex items-center gap-6 sm:gap-8 py-3.5 text-xs sm:text-sm">
              {jumpLinks.map((item) => (
                <li key={item.id} className="shrink-0">
                  <a
                    href={`#${item.id}`}
                    className="whitespace-nowrap text-[#FAF8F3]/80 hover:text-[#C5A46D] transition-colors py-1 inline-block"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
