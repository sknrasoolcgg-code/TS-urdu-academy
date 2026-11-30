import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  getLocalizedText,
  resolvePublishedTranslation,
} from '../../i18n/formatters';
import type { LiteraryPiece } from '../../types';
import { BiDiText } from '../common/BiDiText';
import { SectionHeader } from '../common/SectionHeader';

interface FeaturedLiteratureSpreadProps {
  items: LiteraryPiece[];
}

/**
 * Magazine-style featured literary spread combining an Urdu-first Nastaliq
 * poetry centerpiece with a ruled editorial prose and personality column.
 */
export function FeaturedLiteratureSpread({ items }: FeaturedLiteratureSpreadProps) {
  const { language, t } = useLanguage();

  if (items.length === 0) return null;

  const leadPiece =
    items.find((item) => item.section === 'poetry' && item.featuredCoupletUrdu) ??
    items[0];
  const companionPieces = items.filter((item) => item.id !== leadPiece.id).slice(0, 2);

  const leadResolved = resolvePublishedTranslation(leadPiece, language);
  if (!leadResolved) return null;

  const leadDir = leadResolved.resolvedLanguage === 'ur' ? 'rtl' : 'ltr';
  const leadScript = leadResolved.resolvedLanguage === 'ur' ? 'urdu-script' : 'latin-script';

  return (
    <section
      aria-labelledby="featured-literature-heading"
      className="bg-[#0B3B2E] text-[#FAF8F3] border-b border-[#C5A46D]/25 py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeader
          kicker={t.literature.featuredKicker}
          title={t.literature.featuredHeading}
          variant="dark"
          headingId="featured-literature-heading"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Lead Urdu-First Literary Anthology Piece */}
          <article className="lg:col-span-7 border-y border-[#C5A46D]/35 py-7 sm:py-8 space-y-6">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#C5A46D]">
              <span className="font-medium">
                {getLocalizedText(leadPiece.category.name, language)}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-[#FAF8F3]/80">
                {getLocalizedText(leadPiece.writerName, language)}
              </span>
              <span aria-hidden="true">·</span>
              <span className="text-[#FAF8F3]/75 tabular-nums">
                <BiDiText dir="ltr">{leadPiece.readTimeMinutes}</BiDiText>{' '}
                {t.home.minRead}
              </span>
            </div>

            {leadPiece.featuredCoupletUrdu && (
              <blockquote className="py-6 px-4 sm:px-6 bg-[#093126] border border-[#C5A46D]/25 text-center space-y-3">
                <div
                  lang="ur"
                  dir="rtl"
                  className="urdu-script text-xl sm:text-2xl lg:text-[1.85rem] text-[#FAF8F3] space-y-2.5"
                >
                  {leadPiece.featuredCoupletUrdu.map((line, index) => (
                    <p key={index}>{line}</p>
                  ))}
                </div>
                {leadPiece.featuredCoupletEnglish && (
                  <div
                    lang="en"
                    dir="ltr"
                    className="latin-script text-xs sm:text-sm italic text-[#FAF8F3]/75 space-y-1 pt-2 border-t border-[#C5A46D]/20"
                  >
                    {leadPiece.featuredCoupletEnglish.map((line, index) => (
                      <p key={index}>{line}</p>
                    ))}
                  </div>
                )}
              </blockquote>
            )}

            <div className="space-y-3">
              <h3
                lang={leadResolved.resolvedLanguage}
                dir={leadDir}
                className={`text-2xl sm:text-3xl font-semibold text-[#FAF8F3] text-start ${leadScript}`}
              >
                <Link
                  to={`/literature/${leadPiece.slug}`}
                  className="hover:text-[#C5A46D] transition-colors"
                >
                  {leadResolved.translation.title}
                </Link>
              </h3>

              <p
                lang={leadResolved.resolvedLanguage}
                dir={leadDir}
                className={`text-sm sm:text-base text-[#FAF8F3]/80 max-w-[66ch] text-start ${leadScript}`}
              >
                {leadResolved.translation.summary}
              </p>
            </div>

            <Link
              to={`/literature/${leadPiece.slug}`}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#C5A46D] hover:text-[#FAF8F3] transition-colors"
            >
              <span>{t.literature.readPiece}</span>
              <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
            </Link>
          </article>

          {/* Ruled Companion Editorial Column */}
          {companionPieces.length > 0 && (
            <div className="lg:col-span-5 divide-y divide-[#FAF8F3]/15 border-y border-[#FAF8F3]/15">
              {companionPieces.map((piece) => {
                const resolved = resolvePublishedTranslation(piece, language);
                if (!resolved) return null;
                const dir = resolved.resolvedLanguage === 'ur' ? 'rtl' : 'ltr';
                const scriptClass =
                  resolved.resolvedLanguage === 'ur' ? 'urdu-script' : 'latin-script';

                return (
                  <article key={piece.id} className="py-7 first:pt-5 last:pb-5 space-y-3">
                    <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#C5A46D]">
                      <span className="font-medium">
                        {getLocalizedText(piece.category.name, language)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#FAF8F3]/75">
                        {getLocalizedText(piece.eraOrContext, language)}
                      </span>
                    </div>

                    <h3
                      lang={resolved.resolvedLanguage}
                      dir={dir}
                      className={`text-lg sm:text-xl font-semibold text-[#FAF8F3] text-start ${scriptClass}`}
                    >
                      <Link
                        to={`/literature/${piece.slug}`}
                        className="hover:text-[#C5A46D] transition-colors"
                      >
                        {resolved.translation.title}
                      </Link>
                    </h3>

                    <p
                      lang={resolved.resolvedLanguage}
                      dir={dir}
                      className={`text-sm text-[#FAF8F3]/75 line-clamp-3 text-start ${scriptClass}`}
                    >
                      {resolved.translation.summary}
                    </p>

                    <div className="pt-1 flex items-center justify-between gap-3 text-xs">
                      <span className="text-[#FAF8F3]/65 truncate">
                        {getLocalizedText(piece.writerName, language)}
                      </span>
                      <Link
                        to={`/literature/${piece.slug}`}
                        className="inline-flex items-center gap-1.5 font-medium text-[#C5A46D] hover:text-[#FAF8F3] transition-colors whitespace-nowrap shrink-0"
                      >
                        <span>
                          {piece.section === 'personalities' ||
                          piece.section === 'writers' ||
                          piece.section === 'poets'
                            ? t.literature.viewProfile
                            : t.literature.readPiece}
                        </span>
                        <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
