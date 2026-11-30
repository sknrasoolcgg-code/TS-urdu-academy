import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, FileText } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  getLocalizedText,
  resolvePublishedTranslation,
} from '../../i18n/formatters';
import type { PublicationItem } from '../../types';
import { BiDiText } from '../common/BiDiText';
import { BookCoverArt } from '../common/BookCoverArt';

interface PublicationCardProps {
  item: PublicationItem;
}

/**
 * Reusable museum-grade book catalogue card for Telangana State Urdu Academy Publications.
 * Supports photographic and linen-bound archival covers, independent EN/UR publishing,
 * structured bibliographic metadata, and authorized PDF availability cues (zero bookstore UI).
 */
export function PublicationCard({ item }: PublicationCardProps) {
  const { language, t } = useLanguage();
  const resolved = resolvePublishedTranslation(item, language);
  if (!resolved) return null;

  const articleDir = resolved.resolvedLanguage === 'ur' ? 'rtl' : 'ltr';
  const articleScriptClass =
    resolved.resolvedLanguage === 'ur' ? 'urdu-script' : 'latin-script';

  return (
    <article className="bg-[#FFFFFF] border border-[#E4DFD3] flex flex-col justify-between group hover:border-[#14532D]/60 transition-colors h-full">
      <div>
        {/* Book Cover Pedestal */}
        <Link
          to={`/publications/${item.slug}`}
          className="block bg-[#FAF8F3] p-5 sm:p-6 border-b border-[#E4DFD3]"
        >
          <div className="max-w-[205px] mx-auto shadow-sm transition-transform duration-300 group-hover:-translate-y-0.5">
            <BookCoverArt publication={item} />
          </div>
        </Link>

        {/* Bibliographic Details */}
        <div className="p-5 sm:p-6 space-y-3">
          {/* Zero-pill inline metadata */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#52606D] tabular-nums">
            <span className="font-medium text-[#8A6B38]">
              {getLocalizedText(item.category.name, language)}
            </span>
            <span aria-hidden="true">·</span>
            <BiDiText dir="ltr" className="font-medium text-[#202A25]">
              {item.publicationYear}
            </BiDiText>
            <span aria-hidden="true">·</span>
            <span>{getLocalizedText(item.bookLanguage, language)}</span>
          </div>

          <h3
            lang={resolved.resolvedLanguage}
            dir={articleDir}
            className={`text-base sm:text-lg font-semibold text-[#202A25] text-start ${articleScriptClass}`}
          >
            <Link
              to={`/publications/${item.slug}`}
              className="hover:text-[#14532D] transition-colors"
            >
              {resolved.translation.title}
            </Link>
          </h3>

          <dl className="space-y-1 text-xs text-[#52606D] pt-1">
            <div className="flex items-baseline gap-1.5">
              <dt className="shrink-0 text-[#52606D]/85">{t.publications.authorLabel}:</dt>
              <dd className="font-medium text-[#202A25] line-clamp-1">
                {getLocalizedText(item.author, language)}
              </dd>
            </div>
            <div className="flex items-baseline gap-1.5">
              <dt className="shrink-0 text-[#52606D]/85">{t.publications.publisherLabel}:</dt>
              <dd className="line-clamp-1">
                {getLocalizedText(item.publisher, language)}
              </dd>
            </div>
          </dl>

          <p
            lang={resolved.resolvedLanguage}
            dir={articleDir}
            className={`text-xs sm:text-sm text-[#52606D] line-clamp-2 text-start ${articleScriptClass}`}
          >
            {resolved.translation.summary}
          </p>

          {resolved.isFallback && (
            <p className="text-xs text-[#8A6B38]">
              {resolved.resolvedLanguage === 'en'
                ? t.language.fallbackToEnglish
                : t.language.fallbackToUrdu}
            </p>
          )}
        </div>
      </div>

      {/* Catalogue Card Footer */}
      <div className="px-5 sm:px-6 py-3.5 border-t border-[#E4DFD3] bg-[#FAF8F3]/60 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2 min-w-0">
          {item.pdfAttachment ? (
            <span className="inline-flex items-center gap-1 font-medium text-[#14532D] shrink-0">
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              <span>PDF</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 text-[#52606D] shrink-0">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <BiDiText dir="ltr" className="tabular-nums">
                {item.pagesCount}
              </BiDiText>
            </span>
          )}
          <span className="text-[#E4DFD3]" aria-hidden="true">
            |
          </span>
          <BiDiText dir="ltr" className="text-[#52606D] truncate latin-script tabular-nums">
            {item.isbnOrCatalogNo}
          </BiDiText>
        </div>

        <Link
          to={`/publications/${item.slug}`}
          className="inline-flex items-center gap-1.5 font-medium text-[#14532D] hover:text-[#0B3B2E] transition-colors whitespace-nowrap shrink-0"
        >
          <span>{t.publications.viewBookDetails}</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
