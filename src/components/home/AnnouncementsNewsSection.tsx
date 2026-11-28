import { FileText, ArrowRight } from 'lucide-react';
import type { AnnouncementItem, NewsItem } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import {
  formatDisplayDate,
  getLocalizedText,
  resolvePublishedTranslation,
} from '../../i18n/formatters';
import { SectionHeader } from '../common/SectionHeader';
import { SafeImage } from '../common/SafeImage';

interface AnnouncementsNewsSectionProps {
  news: NewsItem[];
  announcements: AnnouncementItem[];
  onSelectNews: (item: NewsItem) => void;
  onSelectAnnouncement: (item: AnnouncementItem) => void;
}

export function AnnouncementsNewsSection({
  news,
  announcements,
  onSelectNews,
  onSelectAnnouncement,
}: AnnouncementsNewsSectionProps) {
  const { language, t } = useLanguage();

  const leadStory = news[0];
  const secondaryStories = news.slice(1, 4);

  const leadResolved = leadStory ? resolvePublishedTranslation(leadStory, language) : null;

  return (
    <section className="py-14 sm:py-16 lg:py-20 bg-[#FAF8F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Primary Column (7 cols): 3-Tier Editorial Latest News */}
          <div className="lg:col-span-7 space-y-8">
            <SectionHeader
              kicker={t.home.newsKicker}
              title={t.home.newsTitle}
              actionLabel={t.home.newsAction}
              actionTo="/news"
            />

            {/* Tier 1: Lead Story */}
            {leadStory && leadResolved && (
              <article className="bg-white border border-[#E4DFD3] group">
                {leadStory.featuredImage && (
                  <button
                    type="button"
                    onClick={() => onSelectNews(leadStory)}
                    className="block w-full aspect-[16/9] overflow-hidden bg-[#F2EEE4] cursor-pointer text-start"
                  >
                    <SafeImage
                      src={leadStory.featuredImage.url}
                      alt={getLocalizedText(leadStory.featuredImage.alt, language)}
                      fallbackTitle={leadResolved.translation.title}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </button>
                )}

                <div className="p-6 sm:p-7 space-y-3">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#52606D] tabular-nums">
                    <span className="font-medium text-[#8A6B38]">{t.home.leadStoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{getLocalizedText(leadStory.category.name, language)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{formatDisplayDate(leadStory.publishedDate, language)}</span>
                    <span aria-hidden="true">·</span>
                    <span>
                      {leadStory.readTimeMinutes} {t.home.minRead}
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-semibold text-[#202A25]">
                    <button
                      type="button"
                      onClick={() => onSelectNews(leadStory)}
                      className="text-start hover:text-[#14532D] transition-colors cursor-pointer"
                    >
                      {leadResolved.translation.title}
                    </button>
                  </h3>

                  <p className="text-sm sm:text-[15px] text-[#202A25]/80 leading-relaxed">
                    {leadResolved.translation.summary}
                  </p>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectNews(leadStory)}
                      className="inline-flex items-center gap-2 text-sm font-medium text-[#14532D] hover:text-[#0B3B2E] transition-colors cursor-pointer"
                    >
                      <span>{t.home.readArticle}</span>
                      <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            )}

            {/* Tier 2 & 3: Compact Secondary News Archive List */}
            <div className="divide-y divide-[#E4DFD3] border-y border-[#E4DFD3] bg-white">
              {secondaryStories.map((story) => {
                const resolved = resolvePublishedTranslation(story, language);
                if (!resolved) return null;
                return (
                  <article key={story.id} className="p-5 sm:p-6 hover:bg-[#FAF8F3]/70 transition-colors">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#52606D] tabular-nums">
                        <span className="font-medium text-[#14532D]">
                          {getLocalizedText(story.category.name, language)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{formatDisplayDate(story.publishedDate, language)}</span>
                        {resolved.isFallback && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#8A6B38]">
                              {resolved.resolvedLanguage === 'en'
                                ? t.language.englishOnlyNotice
                                : t.language.urduOnlyNotice}
                            </span>
                          </>
                        )}
                      </div>

                      <h3
                        className={`text-base sm:text-lg font-semibold text-[#202A25] ${
                          resolved.resolvedLanguage === 'ur' ? 'urdu-script' : 'latin-script'
                        }`}
                        dir={resolved.resolvedLanguage === 'ur' ? 'rtl' : 'ltr'}
                      >
                        <button
                          type="button"
                          onClick={() => onSelectNews(story)}
                          className="text-start hover:text-[#14532D] transition-colors cursor-pointer"
                        >
                          {resolved.translation.title}
                        </button>
                      </h3>

                      <p
                        className={`text-sm text-[#52606D] line-clamp-2 ${
                          resolved.resolvedLanguage === 'ur' ? 'urdu-script' : 'latin-script'
                        }`}
                        dir={resolved.resolvedLanguage === 'ur' ? 'rtl' : 'ltr'}
                      >
                        {resolved.translation.summary}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Secondary Column (5 cols): Official Digital Notice Board */}
          <div className="lg:col-span-5 space-y-6">
            <SectionHeader
              kicker={t.home.announcementsKicker}
              title={t.home.announcementsTitle}
              actionLabel={t.home.announcementsAction}
              actionTo="/announcements"
            />

            <div className="bg-white border border-[#E4DFD3] divide-y divide-[#E4DFD3]">
              {announcements.map((notice) => {
                const resolved = resolvePublishedTranslation(notice, language);
                if (!resolved) return null;
                return (
                  <article
                    key={notice.id}
                    className="p-5 sm:p-6 hover:bg-[#FAF8F3]/75 transition-colors space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#52606D] tabular-nums">
                      <span className="font-medium text-[#8A6B38]">
                        {getLocalizedText(notice.category.name, language)}
                      </span>
                      <bdi dir="ltr" className="text-[#52606D]">
                        {notice.referenceNumber}
                      </bdi>
                    </div>

                    <h3 className="text-base font-semibold text-[#202A25]">
                      <button
                        type="button"
                        onClick={() => onSelectAnnouncement(notice)}
                        className="text-start hover:text-[#14532D] transition-colors cursor-pointer"
                      >
                        {resolved.translation.title}
                      </button>
                    </h3>

                    <p className="text-xs sm:text-sm text-[#52606D] line-clamp-2">
                      {resolved.translation.summary}
                    </p>

                    <div className="pt-1 flex flex-wrap items-center justify-between gap-3 text-xs tabular-nums">
                      <span className="text-[#52606D]">
                        {formatDisplayDate(notice.announcementDate, language)}
                        {notice.expiryDate && (
                          <>
                            {' '}
                            · {t.home.expiresPrefix}{' '}
                            {formatDisplayDate(notice.expiryDate, language)}
                          </>
                        )}
                      </span>

                      <button
                        type="button"
                        onClick={() => onSelectAnnouncement(notice)}
                        className="inline-flex items-center gap-1.5 font-medium text-[#14532D] hover:text-[#0B3B2E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                      >
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.home.viewNotice}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
