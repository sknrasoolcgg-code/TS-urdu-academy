import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import type { EventItem } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import {
  extractDateParts,
  getLocalizedText,
  resolvePublishedTranslation,
} from '../../i18n/formatters';
import { SectionHeader } from '../common/SectionHeader';
import { SafeImage } from '../common/SafeImage';

interface UpcomingEventsSectionProps {
  events: EventItem[];
  onSelectEvent: (event: EventItem) => void;
}

export function UpcomingEventsSection({ events, onSelectEvent }: UpcomingEventsSectionProps) {
  const { language, t } = useLanguage();

  return (
    <section className="py-14 sm:py-16 lg:py-20 bg-white border-y border-[#E4DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeader
          kicker={t.home.eventsKicker}
          title={t.home.eventsTitle}
          actionLabel={t.home.eventsAction}
          actionTo="/events"
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {events.map((eventItem) => {
            const resolved = resolvePublishedTranslation(eventItem, language);
            if (!resolved) return null;
            const dateParts = extractDateParts(eventItem.eventDate, language);

            return (
              <article
                key={eventItem.id}
                className="flex flex-col bg-[#FAF8F3] border border-[#E4DFD3] group"
              >
                {eventItem.featuredImage && (
                  <button
                    type="button"
                    onClick={() => onSelectEvent(eventItem)}
                    className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B3B2E] cursor-pointer text-start"
                  >
                    <SafeImage
                      src={eventItem.featuredImage.url}
                      alt={getLocalizedText(eventItem.featuredImage.alt, language)}
                      fallbackTitle={resolved.translation.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>
                )}

                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#E4DFD3]">
                      <div className="flex items-baseline gap-2 tabular-nums">
                        <span className="font-display text-2xl font-semibold text-[#0B3B2E]">
                          {dateParts.day}
                        </span>
                        <span className="text-xs font-medium text-[#8A6B38]">
                          {dateParts.month} {dateParts.year}
                        </span>
                      </div>
                      <span className="text-xs text-[#52606D]">
                        {getLocalizedText(eventItem.category.name, language)}
                      </span>
                    </div>

                    <h3 className="text-lg font-semibold text-[#202A25]">
                      <button
                        type="button"
                        onClick={() => onSelectEvent(eventItem)}
                        className="text-start hover:text-[#14532D] transition-colors cursor-pointer"
                      >
                        {resolved.translation.title}
                      </button>
                    </h3>

                    <p className="text-sm text-[#52606D] line-clamp-2">
                      {resolved.translation.summary}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-3 border-t border-[#E4DFD3] text-xs text-[#202A25]/85">
                    <div className="flex items-start gap-2">
                      <Calendar className="h-3.5 w-3.5 text-[#14532D] mt-0.5 shrink-0" aria-hidden="true" />
                      <span>{getLocalizedText(eventItem.eventTime, language)}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="h-3.5 w-3.5 text-[#14532D] mt-0.5 shrink-0" aria-hidden="true" />
                      <span className="line-clamp-1">{getLocalizedText(eventItem.venue, language)}</span>
                    </div>
                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => onSelectEvent(eventItem)}
                        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#14532D] hover:text-[#0B3B2E] transition-colors cursor-pointer"
                      >
                        <span>{t.home.viewEvent}</span>
                        <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
