import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedText } from '../../i18n/formatters';
import type { AboutPageData } from '../../types';
import { SectionHeader } from '../common/SectionHeader';

interface RelatedLinksSectionProps {
  links: AboutPageData['relatedLinks'];
}

export function RelatedLinksSection({ links }: RelatedLinksSectionProps) {
  const { language, t } = useLanguage();

  return (
    <section
      id="related-links"
      aria-labelledby="about-related-links-heading"
      className="bg-[#FAF8F3] py-14 sm:py-20 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker={t.about.relatedLinksKicker}
          title={t.about.relatedLinksHeading}
          headingId="about-related-links-heading"
        />

        <ul className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {links.map((item) => (
            <li key={item.id} className="flex">
              <Link
                to={item.path}
                className="w-full bg-[#FFFFFF] border border-[#E4DFD3] p-6 flex flex-col justify-between gap-5 hover:border-[#14532D] transition-colors group"
              >
                <div className="space-y-2">
                  <p className="text-xs font-medium text-[#8A6B38]">
                    {getLocalizedText(item.category, language)}
                  </p>
                  <h3 className="text-lg font-semibold text-[#202A25] group-hover:text-[#14532D] transition-colors">
                    {getLocalizedText(item.label, language)}
                  </h3>
                  <p className="text-sm text-[#52606D]">
                    {getLocalizedText(item.description, language)}
                  </p>
                </div>

                <span className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#14532D] pt-3 border-t border-[#E4DFD3]">
                  <span>{t.about.exploreLink}</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
