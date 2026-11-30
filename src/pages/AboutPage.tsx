import { useCallback, useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { getLocalizedText } from '../i18n/formatters';
import { portalService } from '../services/portalService';
import type { AboutPageData } from '../types';
import { PageIntroBanner, type PageJumpLink } from '../components/common/PageIntroBanner';
import { AboutOverviewSection } from '../components/about/AboutOverviewSection';
import { VisionMissionObjectivesSection } from '../components/about/VisionMissionObjectivesSection';
import { HistoricalTimelineSection } from '../components/about/HistoricalTimelineSection';
import { InstitutionalActivitiesSection } from '../components/about/InstitutionalActivitiesSection';
import { AdministrationSection } from '../components/about/AdministrationSection';
import { RelatedLinksSection } from '../components/about/RelatedLinksSection';

export function AboutPage() {
  const { language, t } = useLanguage();
  const [data, setData] = useState<AboutPageData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  const loadAboutData = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const payload = await portalService.getAboutPageData();
      setData(payload);
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadAboutData();
  }, [loadAboutData]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div className="inline-block h-8 w-8 border-2 border-[#14532D] border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-sm text-[#52606D]">{t.states.loading}</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-4">
        <p className="text-lg font-semibold text-[#202A25]">{t.states.errorTitle}</p>
        <button
          type="button"
          onClick={() => void loadAboutData()}
          className="px-5 py-2.5 bg-[#14532D] text-[#FAF8F3] text-sm font-medium hover:bg-[#0B3B2E] transition-colors cursor-pointer"
        >
          {t.states.retry}
        </button>
      </div>
    );
  }

  const jumpLinks: PageJumpLink[] = [
    { id: 'overview', label: t.about.jumpOverview },
    { id: 'vision-mission', label: t.about.jumpVisionMission },
    { id: 'objectives', label: t.about.jumpObjectives },
    { id: 'timeline', label: t.about.jumpTimeline },
    { id: 'activities', label: t.about.jumpActivities },
    { id: 'administration', label: t.about.jumpAdministration },
    { id: 'related-links', label: t.about.jumpRelatedLinks },
  ];

  return (
    <article className="bg-[#FAF8F3]">
      {/* Section 1: Page Introduction */}
      <PageIntroBanner
        kicker={getLocalizedText(data.introduction.kicker, language)}
        title={getLocalizedText(data.introduction.title, language)}
        lead={getLocalizedText(data.introduction.lead, language)}
        backLabel={t.directory.backToHome}
        backTo="/"
        parallelMotto={getLocalizedText(data.introduction.bilingualMotto, language)}
        language={language}
        jumpLinks={jumpLinks}
        jumpNavLabel={t.about.sectionNavLabel}
      />

      {/* Section 2: Academy Overview */}
      <AboutOverviewSection
        overview={data.overview}
        governanceNotice={data.introduction.governanceNotice}
      />

      {/* Sections 3, 4 & 5: Vision, Mission & Objectives */}
      <VisionMissionObjectivesSection
        vision={data.vision}
        mission={data.mission}
        objectives={data.objectives}
      />

      {/* Section 6: Historical Timeline Placeholder */}
      <HistoricalTimelineSection timeline={data.historicalTimeline} />

      {/* Section 7: Institutional Activities */}
      <InstitutionalActivitiesSection activities={data.institutionalActivities} />

      {/* Section 8: Administration Placeholder */}
      <AdministrationSection administration={data.administration} />

      {/* Section 9: Related Links */}
      <RelatedLinksSection links={data.relatedLinks} />
    </article>
  );
}
