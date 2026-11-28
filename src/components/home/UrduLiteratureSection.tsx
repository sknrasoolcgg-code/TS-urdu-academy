import { ArrowRight } from 'lucide-react';
import type { LiteraryPiece } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedText, resolvePublishedTranslation } from '../../i18n/formatters';
import { SectionHeader } from '../common/SectionHeader';

interface UrduLiteratureSectionProps {
  pieces: LiteraryPiece[];
  onSelectPiece: (piece: LiteraryPiece) => void;
}

export function UrduLiteratureSection({ pieces, onSelectPiece }: UrduLiteratureSectionProps) {
  const { language, t } = useLanguage();

  const featuredPoetry = pieces.find((p) => p.genre === 'poetry') ?? pieces[0];
  const secondaryPieces = pieces.filter((p) => p.id !== featuredPoetry?.id);

  const featuredResolved = featuredPoetry
    ? resolvePublishedTranslation(featuredPoetry, language)
    : null;

  return (
    <section className="py-14 sm:py-16 lg:py-20 bg-[#0B3B2E] text-[#FAF8F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeader
          kicker={t.home.literatureKicker}
          title={t.home.literatureTitle}
          actionLabel={t.home.literatureAction}
          actionTo="/literature"
          variant="dark"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Featured Poetry & Editorial Reflection */}
          {featuredPoetry && featuredResolved && (
            <article className="lg:col-span-7 border border-[#C5A46D]/30 bg-[#093126] p-6 sm:p-9 space-y-6">
              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#C5A46D]">
                <span>{getLocalizedText(featuredPoetry.category.name, language)}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#FAF8F3]/75">
                  {getLocalizedText(featuredPoetry.writerName, language)}
                </span>
              </div>

              {featuredPoetry.featuredCoupletUrdu && (
                <blockquote className="py-6 border-y border-[#C5A46D]/30 text-center space-y-3">
                  <div
                    className="urdu-script text-xl sm:text-2xl lg:text-[1.75rem] text-[#FAF8F3] space-y-2"
                    dir="rtl"
                  >
                    {featuredPoetry.featuredCoupletUrdu.map((line, i) => (
                      <p key={i}>{line}</p>
                    ))}
                  </div>
                  {featuredPoetry.featuredCoupletEnglish && (
                    <div
                      className="latin-script text-xs sm:text-sm italic text-[#FAF8F3]/75 space-y-1 pt-2"
                      dir="ltr"
                    >
                      {featuredPoetry.featuredCoupletEnglish.map((line, i) => (
                        <p key={i}>{line}</p>
                      ))}
                    </div>
                  )}
                </blockquote>
              )}

              <div className="space-y-3">
                <h3 className="text-xl sm:text-2xl font-semibold text-[#FAF8F3]">
                  <button
                    type="button"
                    onClick={() => onSelectPiece(featuredPoetry)}
                    className="text-start hover:text-[#C5A46D] transition-colors cursor-pointer"
                  >
                    {featuredResolved.translation.title}
                  </button>
                </h3>
                <p className="text-sm sm:text-[15px] text-[#FAF8F3]/80 leading-relaxed">
                  {featuredResolved.translation.summary}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onSelectPiece(featuredPoetry)}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#C5A46D] hover:text-[#FAF8F3] transition-colors cursor-pointer"
              >
                <span>{t.home.readArticle}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </button>
            </article>
          )}

          {/* Literary Essays & Biographical Personalities Column */}
          <div className="lg:col-span-5 divide-y divide-[#FAF8F3]/15 border-y border-[#FAF8F3]/15">
            {secondaryPieces.map((piece) => {
              const resolved = resolvePublishedTranslation(piece, language);
              if (!resolved) return null;
              return (
                <article key={piece.id} className="py-6 first:pt-2 last:pb-2 space-y-2.5">
                  <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#C5A46D]">
                    <span>{getLocalizedText(piece.category.name, language)}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#FAF8F3]/70">
                      {getLocalizedText(piece.eraOrContext, language)}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-[#FAF8F3]">
                    <button
                      type="button"
                      onClick={() => onSelectPiece(piece)}
                      className="text-start hover:text-[#C5A46D] transition-colors cursor-pointer"
                    >
                      {resolved.translation.title}
                    </button>
                  </h3>

                  <p className="text-sm text-[#FAF8F3]/75 line-clamp-3">
                    {resolved.translation.summary}
                  </p>

                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => onSelectPiece(piece)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#C5A46D] hover:text-[#FAF8F3] transition-colors cursor-pointer"
                    >
                      <span>{t.home.readArticle}</span>
                      <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
