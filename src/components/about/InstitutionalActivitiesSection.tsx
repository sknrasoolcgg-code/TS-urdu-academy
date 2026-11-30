import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedText } from '../../i18n/formatters';
import type { AcademyActivity } from '../../types';
import { BiDiText } from '../common/BiDiText';
import { SectionHeader } from '../common/SectionHeader';

interface InstitutionalActivitiesSectionProps {
  activities: AcademyActivity[];
}

export function InstitutionalActivitiesSection({
  activities,
}: InstitutionalActivitiesSectionProps) {
  const { language, t } = useLanguage();

  return (
    <section
      id="activities"
      aria-labelledby="about-activities-heading"
      className="bg-[#0B3B2E] text-[#FAF8F3] py-14 sm:py-20 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker={t.about.activitiesKicker}
          title={t.about.activitiesHeading}
          variant="dark"
          headingId="about-activities-heading"
        />

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-s border-[#FAF8F3]/15">
          {activities.map((activity) => {
            // Avoid circular link back to /about when already on the About page
            const destination =
              activity.targetRoute === '/about' ? '/gallery' : activity.targetRoute;

            return (
              <article
                key={activity.id}
                className="border-e border-b border-[#FAF8F3]/15 p-6 sm:p-7 flex flex-col justify-between gap-6 hover:bg-[#14532D]/45 transition-colors"
              >
                <div className="space-y-3.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <BiDiText dir="ltr" className="text-xs font-semibold text-[#C5A46D]">
                      {activity.indexNumber}.
                    </BiDiText>
                    <span className="text-xs text-[#FAF8F3]/70 text-end">
                      {getLocalizedText(activity.scopeLabel, language)}
                    </span>
                  </div>

                  <h3 className="text-lg font-semibold text-[#FAF8F3]">
                    {getLocalizedText(activity.title, language)}
                  </h3>

                  <p className="text-sm text-[#FAF8F3]/80">
                    {getLocalizedText(activity.summary, language)}
                  </p>
                </div>

                <Link
                  to={destination}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#C5A46D] hover:text-[#FAF8F3] transition-colors group pt-2 border-t border-[#FAF8F3]/10"
                >
                  <span>{t.about.exploreLink}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
