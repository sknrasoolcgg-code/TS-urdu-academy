import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { AcademyActivity, AwardItem } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedText } from '../../i18n/formatters';
import { SectionHeader } from '../common/SectionHeader';
import { SafeImage } from '../common/SafeImage';

interface ActivitiesAwardsSectionProps {
  activities: AcademyActivity[];
  awards: AwardItem[];
}

export function ActivitiesAwardsSection({
  activities,
  awards,
}: ActivitiesAwardsSectionProps) {
  const { language, t } = useLanguage();
  const featuredAward = awards[0];

  return (
    <section className="py-14 sm:py-16 lg:py-20 bg-white border-b border-[#E4DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Part 1: Academy Programs & Activities */}
        <div className="space-y-8">
          <SectionHeader
            kicker={t.home.activitiesKicker}
            title={t.home.activitiesTitle}
            actionLabel={t.nav.about}
            actionTo="/about"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-s border-[#E4DFD3]">
            {activities.map((activity) => (
              <div
                key={activity.id}
                className="p-6 bg-[#FAF8F3]/60 hover:bg-[#FAF8F3] transition-colors border-e border-b border-[#E4DFD3] flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs tabular-nums">
                    <span className="font-display text-lg font-semibold text-[#14532D]">
                      {activity.indexNumber}.
                    </span>
                    <span className="text-[#8A6B38] font-medium">
                      {getLocalizedText(activity.scopeLabel, language)}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-[#202A25]">
                    {getLocalizedText(activity.title, language)}
                  </h3>
                  <p className="text-sm text-[#52606D] leading-relaxed">
                    {getLocalizedText(activity.summary, language)}
                  </p>
                </div>

                <Link
                  to={activity.targetRoute}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14532D] hover:text-[#0B3B2E] transition-colors"
                >
                  <span>{t.home.viewPublication}</span>
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Awards & Literary Recognitions */}
        <div className="space-y-8">
          <SectionHeader
            kicker={t.home.awardsKicker}
            title={t.home.awardsTitle}
            actionLabel={t.home.awardsAction}
            actionTo="/awards"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {featuredAward?.image && (
              <div className="lg:col-span-5 flex flex-col">
                <figure className="flex-1 flex flex-col bg-[#FAF8F3] border border-[#E4DFD3] p-2.5">
                  <div className="relative flex-1 min-h-[240px] overflow-hidden bg-[#0B3B2E]">
                    <SafeImage
                      src={featuredAward.image.url}
                      alt={getLocalizedText(featuredAward.image.alt, language)}
                      fallbackTitle={getLocalizedText(featuredAward.awardName, language)}
                      className="w-full h-full lg:absolute lg:inset-0 object-cover"
                    />
                  </div>
                  {featuredAward.image.caption && (
                    <figcaption className="pt-2.5 px-1 text-xs text-[#52606D] italic">
                      {getLocalizedText(featuredAward.image.caption, language)}
                    </figcaption>
                  )}
                </figure>
              </div>
            )}

            <div className="lg:col-span-7 divide-y divide-[#E4DFD3] border-y border-[#E4DFD3] flex flex-col justify-center">
              {awards.map((award) => (
                <article key={award.id} className="py-5 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-x-2.5 text-xs text-[#52606D] tabular-nums">
                    <span className="font-semibold text-[#14532D]">{award.year}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[#8A6B38] font-medium">
                      {getLocalizedText(award.categoryLabel, language)}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-semibold text-[#202A25]">
                    {getLocalizedText(award.awardName, language)}
                  </h3>

                  <p className="text-xs font-medium text-[#202A25]/80">
                    {getLocalizedText(award.recipientLabel, language)}
                  </p>

                  <p className="text-sm text-[#52606D]">
                    {getLocalizedText(award.citation, language)}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
