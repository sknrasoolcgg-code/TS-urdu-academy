import { useLanguage } from '../../context/LanguageContext';
import type { PublicationItem } from '../../types';
import { SectionHeader } from '../common/SectionHeader';
import { PublicationCard } from './PublicationCard';

interface RelatedPublicationsSectionProps {
  items: PublicationItem[];
}

/**
 * Displays up to 3 related catalogue volumes beneath a Publication Details page.
 */
export function RelatedPublicationsSection({
  items,
}: RelatedPublicationsSectionProps) {
  const { t } = useLanguage();

  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby="related-publications-heading"
      className="bg-[#FAF8F3] border-t border-[#E4DFD3] py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <SectionHeader
          kicker={t.publications.relatedKicker}
          title={t.publications.relatedHeading}
          actionLabel={t.publications.backToCatalogue}
          actionTo="/publications"
          headingId="related-publications-heading"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <PublicationCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
