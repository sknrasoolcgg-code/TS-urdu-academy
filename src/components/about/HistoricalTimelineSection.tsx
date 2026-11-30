import { CalendarClock } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedText } from '../../i18n/formatters';
import type { AboutPageData } from '../../types';
import { BiDiText } from '../common/BiDiText';
import { SectionHeader } from '../common/SectionHeader';

interface HistoricalTimelineSectionProps {
  timeline: AboutPageData['historicalTimeline'];
}

export function HistoricalTimelineSection({
  timeline,
}: HistoricalTimelineSectionProps) {
  const { language, t } = useLanguage();

  return (
    <section
      id="timeline"
      aria-labelledby="about-timeline-heading"
      className="bg-[#FAF8F3] py-14 sm:py-20 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker={t.about.timelineKicker}
          title={t.about.timelineHeading}
          headingId="about-timeline-heading"
        />

        {/* Prominent Configurable Placeholder Notice */}
        <div
          role="note"
          className="mt-8 bg-[#FFFFFF] border border-[#E4DFD3] p-5 sm:p-6 flex items-start gap-3.5"
        >
          <CalendarClock
            className="h-5 w-5 text-[#8A6B38] shrink-0 mt-0.5"
            strokeWidth={1.75}
            aria-hidden="true"
          />
          <p className="text-xs sm:text-sm text-[#52606D]">
            {getLocalizedText(timeline.notice, language)}
          </p>
        </div>

        {/* Chronological Editorial List */}
        <ol className="mt-8 border-t border-[#E4DFD3]">
          {timeline.milestones.map((milestone) => (
            <li
              key={milestone.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-7 sm:py-8 border-b border-[#E4DFD3] items-start"
            >
              <div className="md:col-span-4 space-y-2">
                <div className="flex items-baseline gap-3">
                  <BiDiText
                    dir="ltr"
                    className="text-xl sm:text-2xl font-semibold text-[#14532D]"
                  >
                    {milestone.sequenceNumber}
                  </BiDiText>
                  <span className="text-xs sm:text-sm font-medium text-[#8A6B38]">
                    {getLocalizedText(milestone.periodPlaceholder, language)}
                  </span>
                </div>
                <p className="text-xs text-[#52606D]">
                  <BiDiText dir={language === 'en' ? 'ltr' : 'auto'}>
                    {getLocalizedText(milestone.sourceNote, language)}
                  </BiDiText>
                </p>
              </div>

              <div className="md:col-span-8 space-y-2.5">
                <h3 className="text-lg sm:text-xl font-semibold text-[#202A25]">
                  {getLocalizedText(milestone.titlePlaceholder, language)}
                </h3>
                <p className="text-sm sm:text-base text-[#52606D] max-w-[64ch]">
                  {getLocalizedText(milestone.descriptionPlaceholder, language)}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
