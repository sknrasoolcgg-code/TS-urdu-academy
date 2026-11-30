import { Info } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedText } from '../../i18n/formatters';
import type { AboutPageData } from '../../types';
import { SafeImage } from '../common/SafeImage';
import { SectionHeader } from '../common/SectionHeader';

interface AboutOverviewSectionProps {
  overview: AboutPageData['overview'];
  governanceNotice: AboutPageData['introduction']['governanceNotice'];
}

export function AboutOverviewSection({
  overview,
  governanceNotice,
}: AboutOverviewSectionProps) {
  const { language, t } = useLanguage();

  return (
    <section
      id="overview"
      aria-labelledby="about-overview-heading"
      className="bg-[#FAF8F3] py-14 sm:py-20 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker={t.about.overviewKicker}
          title={getLocalizedText(overview.heading, language)}
          headingId="about-overview-heading"
        />

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Editorial narrative & profile summary */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-5">
              {overview.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base sm:text-[1.0625rem] text-[#202A25] max-w-[66ch]"
                >
                  {getLocalizedText(paragraph, language)}
                </p>
              ))}
            </div>

            {/* Editorial Governance & Placeholder Notice */}
            <div
              role="note"
              className="bg-[#FFFFFF] border border-[#E4DFD3] p-5 sm:p-6 flex items-start gap-3.5"
            >
              <Info
                className="h-5 w-5 text-[#8A6B38] shrink-0 mt-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <p className="text-xs sm:text-sm text-[#52606D]">
                {getLocalizedText(governanceNotice, language)}
              </p>
            </div>

            {/* Institutional Profile Summary Table */}
            <div className="bg-[#FFFFFF] border border-[#E4DFD3]">
              <div className="px-5 sm:px-6 py-4 bg-[#F2EEE4]/65 border-b border-[#E4DFD3]">
                <h3 className="text-base sm:text-lg font-semibold text-[#202A25]">
                  {t.about.profileTableHeading}
                </h3>
              </div>
              <dl className="divide-y divide-[#E4DFD3]">
                {overview.profileFacts.map((fact) => {
                  const valueText = getLocalizedText(fact.value, language);
                  const isPlaceholder = valueText.trim().startsWith('[');
                  return (
                    <div
                      key={fact.id}
                      className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-4 px-5 sm:px-6 py-3.5"
                    >
                      <dt className="sm:col-span-5 text-xs sm:text-sm font-medium text-[#52606D]">
                        {getLocalizedText(fact.label, language)}
                      </dt>
                      <dd
                        className={`sm:col-span-7 text-sm ${
                          isPlaceholder
                            ? 'text-[#8A6B38] font-medium'
                            : 'text-[#202A25] font-medium'
                        }`}
                      >
                        {valueText}
                      </dd>
                    </div>
                  );
                })}
              </dl>
            </div>
          </div>

          {/* Archival Editorial Media */}
          <figure className="lg:col-span-5 bg-[#FFFFFF] border border-[#E4DFD3] p-3">
            <div className="aspect-[4/3] overflow-hidden bg-[#0B3B2E]">
              <SafeImage
                src={overview.featuredMedia.url}
                alt={getLocalizedText(overview.featuredMedia.alt, language)}
                fallbackTitle={getLocalizedText(overview.heading, language)}
                priority
              />
            </div>
            {overview.featuredMedia.caption && (
              <figcaption className="pt-3.5 px-2 pb-1 text-xs sm:text-sm text-[#52606D] border-t border-[#E4DFD3] mt-3">
                {getLocalizedText(overview.featuredMedia.caption, language)}
              </figcaption>
            )}
          </figure>
        </div>
      </div>
    </section>
  );
}
