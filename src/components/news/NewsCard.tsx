import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  formatDisplayDate,
  getLocalizedText,
  getPublishedLanguages,
  resolvePublishedTranslation,
} from '../../i18n/formatters';
import type { NewsItem } from '../../types';
import { BiDiText } from '../common/BiDiText';
import { SafeImage } from '../common/SafeImage';

interface NewsCardProps {
  item: NewsItem;
  variant?: 'lead' | 'secondary' | 'standard';
}

/**
 * Reusable editorial News Card supporting lead spotlight, secondary featured,
 * and standard archive grid layouts with independent English/Urdu publishing support.
 */
export function NewsCard({ item, variant = 'standard' }: NewsCardProps) {
  const { language, t } = useLanguage();
  const resolved = resolvePublishedTranslation(item, language);
  if (!resolved) return null;

  const publishedLanguages = getPublishedLanguages(item);
  const articleDir = resolved.resolvedLanguage === 'ur' ? 'rtl' : 'ltr';
  const articleScriptClass =
    resolved.resolvedLanguage === 'ur' ? 'urdu-script' : 'latin-script';

  const editionLabel =
    publishedLanguages.length === 2
      ? t.news.bilingualAvailable
      : publishedLanguages[0] === 'ur'
      ? t.news.urduEditionOnly
      : t.news.englishEditionOnly;

  const isLead = variant === 'lead';
  const isSecondary = variant === 'secondary';

  return (
    <article className="bg-[#FFFFFF] border border-[#E4DFD3] flex flex-col justify-between group hover:border-[#14532D]/60 transition-colors h-full">
      <div>
        {item.featuredImage && (
          <Link
            to={`/news/${item.slug}`}
            className={`block overflow-hidden bg-[#F2EEE4] border-b border-[#E4DFD3] ${
              isLead ? 'aspect-[16/9]' : isSecondary ? 'aspect-[16/10]' : 'aspect-[16/10]'
            }`}
          >
            <SafeImage
              src={item.featuredImage.url}
              alt={getLocalizedText(item.featuredImage.alt, language)}
              fallbackTitle={resolved.translation.title}
              priority={isLead}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>
        )}

        <div className={isLead ? 'p-6 sm:p-8 space-y-3.5' : 'p-5 sm:p-6 space-y-3'}>
          {/* Zero-pill inline editorial metadata */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#52606D] tabular-nums">
            {item.isFeatured && (
              <>
                <span className="font-semibold text-[#8A6B38]">{t.home.leadStoryLabel}</span>
                <span aria-hidden="true">·</span>
              </>
            )}
            <span className="font-medium text-[#14532D]">
              {getLocalizedText(item.category.name, language)}
            </span>
            <span aria-hidden="true">·</span>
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
            className={`font-semibold text-[#202A25] text-start ${articleScriptClass} ${
              isLead ? 'text-xl sm:text-2xl lg:text-[1.65rem]' : 'text-lg sm:text-xl'
            }`}
          >
            <Link
              to={`/news/${item.slug}`}
              className="hover:text-[#14532D] transition-colors"
            >
              {resolved.translation.title}
            </Link>
          </h3>

          <p
            lang={resolved.resolvedLanguage}
            dir={articleDir}
            className={`text-sm text-[#52606D] text-start ${articleScriptClass} ${
              isLead ? 'sm:text-[15px] line-clamp-3' : 'line-clamp-3'
            }`}
          >
            {resolved.translation.summary}
          </p>

          {resolved.isFallback && (
            <p className="text-xs text-[#8A6B38] pt-1">
              {resolved.resolvedLanguage === 'en'
                ? t.language.fallbackToEnglish
                : t.language.fallbackToUrdu}
            </p>
          )}
        </div>
      </div>

      {/* Editorial card footer */}
      <div
        className={`border-t border-[#E4DFD3] flex items-center justify-between gap-3 text-xs ${
          isLead ? 'px-6 sm:px-8 py-4' : 'px-5 sm:px-6 py-3.5'
        }`}
      >
        <span className="text-[#52606D] truncate">
          {getLocalizedText(item.authorLabel, language)} · {editionLabel}
        </span>

        <Link
          to={`/news/${item.slug}`}
          className="inline-flex items-center gap-1.5 font-medium text-[#14532D] hover:text-[#0B3B2E] transition-colors whitespace-nowrap shrink-0"
        >
          <span>{t.news.readDispatch}</span>
          <ArrowRight
            className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </div>
    </article>
  );
}
