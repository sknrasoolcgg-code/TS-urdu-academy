import { useLanguage } from '../../context/LanguageContext';
import type { EventItem } from '../../types';
import { SectionHeader } from '../common/SectionHeader';
import { EventCard } from './EventCard';

interface RelatedEventsSectionProps {
  items: EventItem[];
  onInspectPoster?: (item: EventItem) => void;
}

/**
 * Displays up to 3 related cultural programmes beneath an Event Details page.
 */
export function RelatedEventsSection({
  items,
  onInspectPoster,
}: RelatedEventsSectionProps) {
  const { t } = useLanguage();

  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby="related-events-heading"
      className="bg-[#FAF8F3] border-t border-[#E4DFD3] py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <SectionHeader
          kicker={t.events.relatedKicker}
          title={t.events.relatedHeading}
          actionLabel={t.events.backToCalendar}
          actionTo="/events"
          headingId="related-events-heading"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <EventCard
              key={item.id}
              item={item}
              onInspectPoster={onInspectPoster}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
