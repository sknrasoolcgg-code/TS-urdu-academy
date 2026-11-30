import { Link } from 'react-router-dom';
import { ArrowRight, Camera, Clock, Eye, MapPin } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  extractDateParts,
  getLocalizedText,
  getPublishedLanguages,
  resolvePublishedTranslation,
} from '../../i18n/formatters';
import type { EventItem } from '../../types';
import { BiDiText } from '../common/BiDiText';
import { SafeImage } from '../common/SafeImage';

interface EventCardProps {
  item: EventItem;
  onInspectPoster?: (item: EventItem) => void;
}

/**
 * Reusable cultural programme card for Telangana State Urdu Academy Events.
 * Supports independent English/Urdu publishing, CSS logical properties,
 * architectural date plate, venue/schedule metadata, and poster inspection.
 */
export function EventCard({ item, onInspectPoster }: EventCardProps) {
  const { language, t } = useLanguage();
  const resolved = resolvePublishedTranslation(item, language);
  if (!resolved) return null;

  const dateParts = extractDateParts(item.eventDate, language);
  const articleDir = resolved.resolvedLanguage === 'ur' ? 'rtl' : 'ltr';
  const articleScriptClass =
    resolved.resolvedLanguage === 'ur' ? 'urdu-script' : 'latin-script';
  const publishedLanguages = getPublishedLanguages(item);
  const editionLabel =
    publishedLanguages.length === 2
      ? t.news.bilingualAvailable
      : publishedLanguages[0] === 'ur'
      ? t.news.urduEditionOnly
      : t.news.englishEditionOnly;

  const cardImage = item.featuredImage ?? item.poster;

  return (
    <article className="bg-[#FFFFFF] border border-[#E4DFD3] flex flex-col justify-between group hover:border-[#14532D]/60 transition-colors h-full">
      <div>
        {cardImage && (
          <Link
            to={`/events/${item.slug}`}
            className="block aspect-[4/3] overflow-hidden bg-[#0B3B2E] border-b border-[#E4DFD3]"
          >
            <SafeImage
              src={cardImage.url}
              alt={getLocalizedText(cardImage.alt, language)}
              fallbackTitle={resolved.translation.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />
          </Link>
        )}

        <div className="p-5 sm:p-6 space-y-3.5">
          {/* Architectural Date Plate + Inline Status & Category */}
          <div className="flex items-start justify-between gap-3 pb-3 border-b border-[#E4DFD3]">
            <div className="flex items-baseline gap-2 tabular-nums shrink-0">
              <span className="font-display text-2xl font-semibold text-[#0B3B2E] leading-none">
                <BiDiText dir="ltr">{dateParts.day}</BiDiText>
              </span>
              <span className="text-xs font-medium text-[#8A6B38]">
                {dateParts.month}{' '}
                <BiDiText dir="ltr">{dateParts.year}</BiDiText>
              </span>
            </div>

            <div className="text-xs text-end leading-relaxed">
              <span
                className={
                  item.isUpcoming
                    ? 'font-semibold text-[#14532D]'
                    : 'font-medium text-[#52606D]'
                }
              >
                {item.isUpcoming ? t.home.upcomingLabel : t.home.pastLabel}
              </span>
              <span className="text-[#52606D] mx-1.5" aria-hidden="true">
                ·
              </span>
              <span className="text-[#52606D]">
                {getLocalizedText(item.category.name, language)}
              </span>
            </div>
          </div>

          {/* Bilingual Title */}
          <h3
            lang={resolved.resolvedLanguage}
            dir={articleDir}
            className={`text-lg sm:text-xl font-semibold text-[#202A25] text-start ${articleScriptClass}`}
          >
            <Link
              to={`/events/${item.slug}`}
              className="hover:text-[#14532D] transition-colors"
            >
              {resolved.translation.title}
            </Link>
          </h3>

          {/* Summary */}
          <p
            lang={resolved.resolvedLanguage}
            dir={articleDir}
            className={`text-sm text-[#52606D] line-clamp-2 text-start ${articleScriptClass}`}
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

          {/* Schedule & Venue Metadata */}
          <div className="space-y-2 pt-3 border-t border-[#E4DFD3] text-xs text-[#202A25]/85">
            <div className="flex items-start gap-2">
              <Clock
                className="h-3.5 w-3.5 text-[#14532D] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <span>{getLocalizedText(item.eventTime, language)}</span>
            </div>

            <div className="flex items-start gap-2">
              <MapPin
                className="h-3.5 w-3.5 text-[#14532D] mt-0.5 shrink-0"
                aria-hidden="true"
              />
              <span className="line-clamp-2">
                {getLocalizedText(item.venue, language)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Editorial Footer */}
      <div className="px-5 sm:px-6 py-3.5 border-t border-[#E4DFD3] bg-[#FAF8F3]/60 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-3 text-[#52606D] min-w-0">
          {item.gallery.length > 0 && (
            <span className="inline-flex items-center gap-1 tabular-nums shrink-0">
              <Camera className="h-3.5 w-3.5 text-[#8A6B38]" aria-hidden="true" />
              <BiDiText dir="ltr">{item.gallery.length}</BiDiText>{' '}
              {t.home.photosCount}
            </span>
          )}
          <span className="truncate hidden sm:inline">{editionLabel}</span>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          {item.poster && onInspectPoster && (
            <button
              type="button"
              onClick={() => onInspectPoster(item)}
              className="inline-flex items-center gap-1 font-medium text-[#52606D] hover:text-[#14532D] transition-colors cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.events.posterLabel}</span>
            </button>
          )}

          <Link
            to={`/events/${item.slug}`}
            className="inline-flex items-center gap-1.5 font-medium text-[#14532D] hover:text-[#0B3B2E] transition-colors whitespace-nowrap"
          >
            <span>{t.events.viewEventDetails}</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
