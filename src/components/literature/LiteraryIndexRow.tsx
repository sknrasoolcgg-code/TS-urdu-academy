import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Feather, UserRound } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  formatDisplayDate,
  getLocalizedText,
  getPublishedLanguages,
  resolvePublishedTranslation,
} from '../../i18n/formatters';
import type { LiteraryPiece } from '../../types';
import { BiDiText } from '../common/BiDiText';
import { SafeImage } from '../common/SafeImage';

interface LiteraryIndexRowProps {
  item: LiteraryPiece;
  showSectionBadge?: boolean;
}

/**
 * Editorial ruled list row used across Urdu Poetry, Literary Articles,
 * Essays, Biographical Directories, Resources, and filtered archive results.
 * Avoids heavy boxy card grids in favor of calm literary-journal typography.
 */
export function LiteraryIndexRow({
  item,
  showSectionBadge = true,
}: LiteraryIndexRowProps) {
  const { language, t } = useLanguage();
  const resolved = resolvePublishedTranslation(item, language);
  if (!resolved) return null;

  const articleDir = resolved.resolvedLanguage === 'ur' ? 'rtl' : 'ltr';
  const articleScriptClass =
    resolved.resolvedLanguage === 'ur' ? 'urdu-script' : 'latin-script';
  const publishedLangs = getPublishedLanguages(item);
  const editionLabel =
    publishedLangs.length === 2
      ? t.news.bilingualAvailable
      : publishedLangs[0] === 'ur'
      ? t.news.urduEditionOnly
      : t.news.englishEditionOnly;

  const isProfile =
    item.section === 'writers' ||
    item.section === 'poets' ||
    item.section === 'personalities';
  const isResource = item.section === 'resources';
  const hasUrduCouplet = Boolean(item.featuredCoupletUrdu?.length);

  const actionText = isProfile
    ? t.literature.viewProfile
    : isResource
    ? t.literature.openResource
    : t.literature.readPiece;

  return (
    <article className="py-6 sm:py-7 border-b border-[#E4DFD3] first:border-t group">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Primary Editorial Text Column */}
        <div
          className={
            hasUrduCouplet || item.featuredImage
              ? 'lg:col-span-7 space-y-3'
              : 'lg:col-span-12 space-y-3'
          }
        >
          {/* Zero-pill inline editorial metadata */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#52606D] tabular-nums">
            {showSectionBadge && (
              <>
                <span className="font-semibold text-[#14532D]">
                  {getLocalizedText(item.category.name, language)}
                </span>
                <span aria-hidden="true">·</span>
              </>
            )}
            {item.literaryForm && (
              <>
                <span className="text-[#8A6B38] font-medium">
                  {getLocalizedText(item.literaryForm, language)}
                </span>
                <span aria-hidden="true">·</span>
              </>
            )}
            <time dateTime={item.publishedDate}>
              {formatDisplayDate(item.publishedDate, language)}
            </time>
            <span aria-hidden="true">·</span>
            <span>
              <BiDiText dir="ltr">{item.readTimeMinutes}</BiDiText> {t.home.minRead}
            </span>
          </div>

          <h3
            lang={resolved.resolvedLanguage}
            dir={articleDir}
            className={`text-xl sm:text-[1.4rem] font-semibold text-[#202A25] text-start ${articleScriptClass}`}
          >
            <Link
              to={`/literature/${item.slug}`}
              className="hover:text-[#14532D] transition-colors"
            >
              {resolved.translation.title}
            </Link>
          </h3>

          {/* Author / Subject Attribution Line */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-[#202A25]/85">
            {isProfile ? (
              <UserRound
                className="h-3.5 w-3.5 text-[#8A6B38] shrink-0"
                aria-hidden="true"
              />
            ) : isResource ? (
              <BookOpen
                className="h-3.5 w-3.5 text-[#14532D] shrink-0"
                aria-hidden="true"
              />
            ) : (
              <Feather
                className="h-3.5 w-3.5 text-[#14532D] shrink-0"
                aria-hidden="true"
              />
            )}
            <span className="font-medium">
              {getLocalizedText(item.writerName, language)}
            </span>
            <span className="text-[#52606D]" aria-hidden="true">
              —
            </span>
            <span className="text-[#52606D]">
              {getLocalizedText(item.eraOrContext, language)}
            </span>
          </div>

          <p
            lang={resolved.resolvedLanguage}
            dir={articleDir}
            className={`text-sm sm:text-[15px] text-[#52606D] max-w-[66ch] text-start ${articleScriptClass}`}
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

          <div className="pt-1 flex flex-wrap items-center justify-between gap-3 text-xs">
            <span className="text-[#52606D]">{editionLabel}</span>

            <Link
              to={`/literature/${item.slug}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14532D] hover:text-[#0B3B2E] transition-colors whitespace-nowrap"
            >
              <span>{actionText}</span>
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        {/* Complementary Urdu-First Verse Plate OR Archival Image */}
        {hasUrduCouplet ? (
          <div className="lg:col-span-5">
            <Link
              to={`/literature/${item.slug}`}
              className="block bg-[#FAF8F3] border border-[#E4DFD3] border-t-2 border-t-[#C5A46D] p-5 sm:p-6 text-center space-y-2.5 hover:border-[#14532D]/50 transition-colors"
            >
              <div
                lang="ur"
                dir="rtl"
                className="urdu-script text-lg sm:text-xl text-[#0B3B2E] space-y-1.5"
              >
                {item.featuredCoupletUrdu!.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
              {item.featuredCoupletEnglish && (
                <div
                  lang="en"
                  dir="ltr"
                  className="latin-script text-xs italic text-[#52606D] pt-2 border-t border-[#E4DFD3] space-y-0.5"
                >
                  {item.featuredCoupletEnglish.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              )}
            </Link>
          </div>
        ) : item.featuredImage ? (
          <div className="lg:col-span-5">
            <Link
              to={`/literature/${item.slug}`}
              className="block aspect-[16/10] overflow-hidden bg-[#F2EEE4] border border-[#E4DFD3]"
            >
              <SafeImage
                src={item.featuredImage.url}
                alt={getLocalizedText(item.featuredImage.alt, language)}
                fallbackTitle={resolved.translation.title}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </Link>
          </div>
        ) : null}
      </div>
    </article>
  );
}
