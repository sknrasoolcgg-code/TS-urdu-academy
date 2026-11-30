import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, MapPin, Maximize2, Ticket } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  extractDateParts,
  formatDisplayDate,
  getLocalizedText,
  getPublishedLanguages,
  resolvePublishedTranslation,
} from '../../i18n/formatters';
import type { EventItem } from '../../types';
import { BiDiText } from '../common/BiDiText';
import { SectionHeader } from '../common/SectionHeader';
import { EventPosterFrame } from './EventPosterFrame';

interface FeaturedEventSectionProps {
  event: EventItem;
  onInspectPoster: (event: EventItem) => void;
}

/**
 * Editorial Featured Event spotlight positioned beneath the Events masthead.
 * Pairs a framed cultural event poster with full schedule, venue, and registration details.
 */
export function FeaturedEventSection({
  event,
  onInspectPoster,
}: FeaturedEventSectionProps) {
  const { language, t } = useLanguage();
  const resolved = resolvePublishedTranslation(event, language);
  if (!resolved) return null;

  const dateParts = extractDateParts(event.eventDate, language);
  const formattedDate = formatDisplayDate(event.eventDate, language);
  const categoryName = getLocalizedText(event.category.name, language);
  const articleDir = resolved.resolvedLanguage === 'ur' ? 'rtl' : 'ltr';
  const articleScriptClass =
    resolved.resolvedLanguage === 'ur' ? 'urdu-script' : 'latin-script';

  const publishedLangs = getPublishedLanguages(event);
  const editionsLabel =
    publishedLangs.length === 2
      ? t.news.bilingualAvailable
      : publishedLangs[0] === 'ur'
      ? t.news.urduEditionOnly
      : t.news.englishEditionOnly;

  const posterMedia = event.poster ?? event.featuredImage;

  return (
    <section
      aria-labelledby="featured-event-heading"
      className="bg-[#FFFFFF] border-b border-[#E4DFD3] py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <SectionHeader
          kicker={t.events.featuredKicker}
          title={t.events.featuredHeading}
          headingId="featured-event-heading"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Framed Official Event Poster */}
          {posterMedia && (
            <div className="lg:col-span-4">
              <EventPosterFrame
                poster={posterMedia}
                eventTitle={resolved.translation.title}
                dateLabel={formattedDate}
                categoryLabel={categoryName}
                onInspect={() => onInspectPoster(event)}
              />
            </div>
          )}

          {/* Editorial Event Brief & Structured Schedule Record */}
          <div
            className={`${
              posterMedia ? 'lg:col-span-8' : 'lg:col-span-12'
            } bg-[#FAF8F3] border border-[#E4DFD3] p-6 sm:p-8 space-y-6`}
          >
            {/* Top metadata strip */}
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-[#E4DFD3]">
              <div className="flex items-baseline gap-2.5 tabular-nums">
                <span className="font-display text-3xl sm:text-4xl font-semibold text-[#0B3B2E] leading-none">
                  <BiDiText dir="ltr">{dateParts.day}</BiDiText>
                </span>
                <span className="text-sm font-medium text-[#8A6B38]">
                  {dateParts.month}{' '}
                  <BiDiText dir="ltr">{dateParts.year}</BiDiText>
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#52606D]">
                <span
                  className={
                    event.isUpcoming
                      ? 'font-semibold text-[#14532D]'
                      : 'font-medium text-[#52606D]'
                  }
                >
                  {event.isUpcoming ? t.home.upcomingLabel : t.home.pastLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#202A25]">{categoryName}</span>
                <span aria-hidden="true">·</span>
                <span>{editionsLabel}</span>
              </div>
            </div>

            {/* Title & Summary */}
            <div className="space-y-3">
              <h3
                lang={resolved.resolvedLanguage}
                dir={articleDir}
                className={`text-2xl sm:text-3xl font-semibold text-[#202A25] text-start ${articleScriptClass}`}
              >
                <Link
                  to={`/events/${event.slug}`}
                  className="hover:text-[#14532D] transition-colors"
                >
                  {resolved.translation.title}
                </Link>
              </h3>

              <p
                lang={resolved.resolvedLanguage}
                dir={articleDir}
                className={`text-sm sm:text-base text-[#52606D] max-w-[66ch] text-start ${articleScriptClass}`}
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

            {/* Structured Programme Logistics Grid */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E4DFD3] text-sm">
              <div className="bg-[#FFFFFF] border border-[#E4DFD3] p-4 space-y-1">
                <dt className="flex items-center gap-2 text-xs text-[#52606D]">
                  <Calendar className="h-3.5 w-3.5 text-[#14532D]" aria-hidden="true" />
                  <span>{t.events.dateLabel}</span>
                </dt>
                <dd className="font-medium text-[#202A25] tabular-nums">
                  <time dateTime={event.eventDate}>{formattedDate}</time>
                </dd>
              </div>

              <div className="bg-[#FFFFFF] border border-[#E4DFD3] p-4 space-y-1">
                <dt className="flex items-center gap-2 text-xs text-[#52606D]">
                  <Clock className="h-3.5 w-3.5 text-[#14532D]" aria-hidden="true" />
                  <span>{t.events.timeLabel}</span>
                </dt>
                <dd className="font-medium text-[#202A25]">
                  {getLocalizedText(event.eventTime, language)}
                </dd>
              </div>

              <div className="bg-[#FFFFFF] border border-[#E4DFD3] p-4 space-y-1 sm:col-span-2">
                <dt className="flex items-center gap-2 text-xs text-[#52606D]">
                  <MapPin className="h-3.5 w-3.5 text-[#14532D]" aria-hidden="true" />
                  <span>{t.events.venueLabel}</span>
                </dt>
                <dd className="font-medium text-[#202A25]">
                  {getLocalizedText(event.venue, language)}
                </dd>
              </div>

              {event.registrationNote && (
                <div className="bg-[#FFFFFF] border border-[#E4DFD3] p-4 space-y-1 sm:col-span-2">
                  <dt className="flex items-center gap-2 text-xs text-[#52606D]">
                    <Ticket className="h-3.5 w-3.5 text-[#8A6B38]" aria-hidden="true" />
                    <span>{t.events.registrationLabel}</span>
                  </dt>
                  <dd className="text-xs sm:text-sm text-[#52606D]">
                    {getLocalizedText(event.registrationNote, language)}
                  </dd>
                </div>
              )}
            </dl>

            {/* Primary & Secondary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                to={`/events/${event.slug}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#14532D] text-[#FAF8F3] text-sm font-medium hover:bg-[#0B3B2E] transition-colors rounded-xs"
              >
                <span>{t.events.viewEventDetails}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>

              {posterMedia && (
                <button
                  type="button"
                  onClick={() => onInspectPoster(event)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FFFFFF] border border-[#E4DFD3] text-sm font-medium text-[#202A25] hover:border-[#14532D] hover:text-[#14532D] transition-colors cursor-pointer rounded-xs"
                >
                  <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  <span>{t.events.inspectPoster}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
