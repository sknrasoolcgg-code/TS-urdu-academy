import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  formatDisplayDate,
  getLocalizedText,
  resolvePublishedTranslation,
} from '../../i18n/formatters';
import type { LiteraryPiece } from '../../types';
import { SectionHeader } from '../common/SectionHeader';

interface RelatedLiteratureStripProps {
  items: LiteraryPiece[];
}

/**
 * Ruled 3-column further-reading editorial strip for Urdu Literature detail
 * pages. Uses crisp logical hairline dividers rather than boxed cards.
 */
export function RelatedLiteratureStrip({ items }: RelatedLiteratureStripProps) {
  const { language, t } = useLanguage();

  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby="related-literature-heading"
      className="bg-[#FAF8F3] border-t border-[#E4DFD3] py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <SectionHeader
          kicker={t.literature.relatedKicker}
          title={t.literature.relatedHeading}
          actionLabel={t.literature.backToLiterature}
          actionTo="/literature"
          headingId="related-literature-heading"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 border-y border-[#E4DFD3]">
          {items.slice(0, 3).map((piece, idx) => {
            const resolved = resolvePublishedTranslation(piece, language);
            if (!resolved) return null;

            const dir = resolved.resolvedLanguage === 'ur' ? 'rtl' : 'ltr';
            const scriptClass =
              resolved.resolvedLanguage === 'ur' ? 'urdu-script' : 'latin-script';
            const isProfile =
              piece.section === 'writers' ||
              piece.section === 'poets' ||
              piece.section === 'personalities';
            const isResource = piece.section === 'resources';
            const actionLabel = isProfile
              ? t.literature.viewProfile
              : isResource
              ? t.literature.openResource
              : t.literature.readPiece;

            return (
              <article
                key={piece.id}
                className={`py-6 lg:py-8 space-y-3 flex flex-col justify-between ${
                  idx > 0
                    ? 'border-t lg:border-t-0 lg:border-s border-[#E4DFD3] lg:ps-7'
                    : ''
                } ${idx < 2 ? 'lg:pe-7' : ''}`}
              >
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#52606D] tabular-nums">
                    <span className="font-semibold text-[#14532D]">
                      {getLocalizedText(piece.category.name, language)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <time dateTime={piece.publishedDate}>
                      {formatDisplayDate(piece.publishedDate, language)}
                    </time>
                  </div>

                  <h3
                    lang={resolved.resolvedLanguage}
                    dir={dir}
                    className={`text-lg font-semibold text-[#202A25] text-start ${scriptClass}`}
                  >
                    <Link
                      to={`/literature/${piece.slug}`}
                      className="hover:text-[#14532D] transition-colors"
                    >
                      {resolved.translation.title}
                    </Link>
                  </h3>

                  <p className="text-xs font-medium text-[#8A6B38]">
                    {getLocalizedText(piece.writerName, language)}
                  </p>

                  {piece.featuredCoupletUrdu ? (
                    <p
                      lang="ur"
                      dir="rtl"
                      className="urdu-script text-base text-[#0B3B2E] pt-1 text-start"
                    >
                      {piece.featuredCoupletUrdu[0]}
                    </p>
                  ) : (
                    <p
                      lang={resolved.resolvedLanguage}
                      dir={dir}
                      className={`text-sm text-[#52606D] line-clamp-3 text-start ${scriptClass}`}
                    >
                      {resolved.translation.summary}
                    </p>
                  )}
                </div>

                <div className="pt-2">
                  <Link
                    to={`/literature/${piece.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14532D] hover:text-[#0B3B2E] transition-colors"
                  >
                    <span>{actionLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
