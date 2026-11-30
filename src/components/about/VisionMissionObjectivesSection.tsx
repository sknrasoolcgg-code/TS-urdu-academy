import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedText } from '../../i18n/formatters';
import type { AboutObjective, AboutPageData } from '../../types';
import { BiDiText } from '../common/BiDiText';
import { SectionHeader } from '../common/SectionHeader';

interface VisionMissionObjectivesSectionProps {
  vision: AboutPageData['vision'];
  mission: AboutPageData['mission'];
  objectives: AboutObjective[];
}

export function VisionMissionObjectivesSection({
  vision,
  mission,
  objectives,
}: VisionMissionObjectivesSectionProps) {
  const { language, t } = useLanguage();

  return (
    <div className="bg-[#FFFFFF] border-y border-[#E4DFD3]">
      {/* Sections 3 & 4: Vision and Mission */}
      <section
        id="vision-mission"
        aria-labelledby="about-vision-mission-heading"
        className="py-14 sm:py-20 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker={t.about.visionMissionKicker}
            title={t.about.visionMissionHeading}
            headingId="about-vision-mission-heading"
          />

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
            {/* Vision Card */}
            <article className="bg-[#FAF8F3] border border-[#E4DFD3] p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="w-10 h-px bg-[#8A6B38] mb-5" aria-hidden="true" />
                <h3 className="text-2xl font-semibold text-[#14532D] mb-4">
                  {getLocalizedText(vision.title, language)}
                </h3>
                <p className="text-base sm:text-lg font-medium text-[#202A25]">
                  {getLocalizedText(vision.statement, language)}
                </p>
              </div>
              <p className="text-sm text-[#52606D] mt-6 pt-5 border-t border-[#E4DFD3]">
                {getLocalizedText(vision.elaboration, language)}
              </p>
            </article>

            {/* Mission Card */}
            <article className="bg-[#0B3B2E] text-[#FAF8F3] border border-[#0B3B2E] p-7 sm:p-9 flex flex-col justify-between">
              <div>
                <div className="w-10 h-px bg-[#C5A46D] mb-5" aria-hidden="true" />
                <h3 className="text-2xl font-semibold text-[#C5A46D] mb-4">
                  {getLocalizedText(mission.title, language)}
                </h3>
                <p className="text-base sm:text-lg font-medium text-[#FAF8F3]">
                  {getLocalizedText(mission.statement, language)}
                </p>
              </div>
              <p className="text-sm text-[#FAF8F3]/80 mt-6 pt-5 border-t border-[#FAF8F3]/15">
                {getLocalizedText(mission.elaboration, language)}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Section 5: Core Objectives */}
      <section
        id="objectives"
        aria-labelledby="about-objectives-heading"
        className="pb-14 sm:pb-20 pt-2 scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            kicker={t.about.objectivesKicker}
            title={t.about.objectivesHeading}
            headingId="about-objectives-heading"
          />

          <ol className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-s border-[#E4DFD3]">
            {objectives.map((objective) => (
              <li
                key={objective.id}
                className="border-e border-b border-[#E4DFD3] bg-[#FFFFFF] p-6 sm:p-7 hover:bg-[#FAF8F3] transition-colors flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <BiDiText dir="ltr" className="inline-block text-xs font-semibold text-[#8A6B38]">
                    {objective.indexNumber}.
                  </BiDiText>
                  <h3 className="text-lg font-semibold text-[#202A25]">
                    {getLocalizedText(objective.title, language)}
                  </h3>
                  <p className="text-sm text-[#52606D]">
                    {getLocalizedText(objective.description, language)}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
