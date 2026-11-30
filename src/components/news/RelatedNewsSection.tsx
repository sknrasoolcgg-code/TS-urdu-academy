import { useLanguage } from '../../context/LanguageContext';
import type { NewsItem } from '../../types';
import { SectionHeader } from '../common/SectionHeader';
import { NewsCard } from './NewsCard';

interface RelatedNewsSectionProps {
  items: NewsItem[];
}

/**
 * Displays up to three related Academy dispatches beneath a News Details article.
 */
export function RelatedNewsSection({ items }: RelatedNewsSectionProps) {
  const { t } = useLanguage();

  if (items.length === 0) return null;

  return (
    <section
      aria-labelledby="news-related-heading"
      className="bg-[#FAF8F3] border-t border-[#E4DFD3] py-14 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker={t.news.relatedKicker}
          title={t.news.relatedHeading}
          actionLabel={t.news.backToNews}
          actionTo="/news"
          headingId="news-related-heading"
        />

        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <NewsCard key={item.id} item={item} variant="standard" />
          ))}
        </div>
      </div>
    </section>
  );
}
