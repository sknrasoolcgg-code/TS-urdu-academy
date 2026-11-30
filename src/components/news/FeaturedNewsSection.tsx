import { useLanguage } from '../../context/LanguageContext';
import type { NewsItem } from '../../types';
import { SectionHeader } from '../common/SectionHeader';
import { NewsCard } from './NewsCard';

interface FeaturedNewsSectionProps {
  items: NewsItem[];
}

/**
 * Editorial spotlight section displaying featured Academy dispatches
 * in an asymmetric 12-column broadsheet grid.
 */
export function FeaturedNewsSection({ items }: FeaturedNewsSectionProps) {
  const { t } = useLanguage();

  if (items.length === 0) return null;

  const primaryLead = items[0];
  const secondaryLead = items[1];

  return (
    <section
      aria-labelledby="news-featured-heading"
      className="bg-[#FFFFFF] border-b border-[#E4DFD3] py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker={t.news.featuredKicker}
          title={t.news.featuredHeading}
          headingId="news-featured-heading"
        />

        {secondaryLead ? (
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <div className="lg:col-span-7">
              <NewsCard item={primaryLead} variant="lead" />
            </div>
            <div className="lg:col-span-5">
              <NewsCard item={secondaryLead} variant="secondary" />
            </div>
          </div>
        ) : (
          <div className="mt-8">
            <NewsCard item={primaryLead} variant="lead" />
          </div>
        )}
      </div>
    </section>
  );
}
