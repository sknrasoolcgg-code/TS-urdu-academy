import { Building2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedText } from '../../i18n/formatters';
import type { AboutPageData } from '../../types';
import { SafeImage } from '../common/SafeImage';
import { SectionHeader } from '../common/SectionHeader';

interface AdministrationSectionProps {
  administration: AboutPageData['administration'];
}

export function AdministrationSection({
  administration,
}: AdministrationSectionProps) {
  const { language, t } = useLanguage();

  return (
    <section
      id="administration"
      aria-labelledby="about-administration-heading"
      className="bg-[#FFFFFF] border-b border-[#E4DFD3] py-14 sm:py-20 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker={t.about.administrationKicker}
          title={t.about.administrationHeading}
          headingId="about-administration-heading"
        />

        {/* Editorial Notice & Institutional Hall Photograph */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div
              role="note"
              className="bg-[#FAF8F3] border border-[#E4DFD3] p-5 sm:p-6 flex items-start gap-3.5"
            >
              <Building2
                className="h-5 w-5 text-[#8A6B38] shrink-0 mt-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <p className="text-xs sm:text-sm text-[#52606D]">
                {getLocalizedText(administration.notice, language)}
              </p>
            </div>

            {/* Desktop RTL-aware Governance Table */}
            <div className="hidden md:block overflow-x-auto border border-[#E4DFD3]">
              <table className="w-full border-collapse text-start">
                <thead>
                  <tr className="bg-[#FAF8F3] border-b border-[#E4DFD3] text-xs font-semibold text-[#52606D]">
                    <th scope="col" className="py-3.5 ps-5 pe-4 text-start w-[30%]">
                      {t.about.administrationDesignation}
                    </th>
                    <th scope="col" className="py-3.5 px-4 text-start w-[28%]">
                      {t.about.administrationOfficeHolder}
                    </th>
                    <th scope="col" className="py-3.5 ps-4 pe-5 text-start w-[42%]">
                      {t.about.administrationMandate}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4DFD3] bg-[#FFFFFF]">
                  {administration.offices.map((office) => (
                    <tr
                      key={office.id}
                      className="hover:bg-[#FAF8F3]/65 transition-colors align-top"
                    >
                      <th scope="row" className="py-4 ps-5 pe-4 text-start font-normal">
                        <div className="text-sm font-semibold text-[#202A25]">
                          {getLocalizedText(office.designation, language)}
                        </div>
                        <div className="text-xs text-[#52606D] mt-1">
                          {getLocalizedText(office.department, language)}
                        </div>
                      </th>
                      <td className="py-4 px-4 text-xs sm:text-sm font-medium text-[#8A6B38]">
                        {getLocalizedText(office.incumbentPlaceholder, language)}
                      </td>
                      <td className="py-4 ps-4 pe-5 text-xs sm:text-sm text-[#52606D]">
                        {getLocalizedText(office.responsibility, language)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked Cards (zero horizontal overflow) */}
            <div className="md:hidden space-y-4">
              {administration.offices.map((office) => (
                <article
                  key={office.id}
                  className="bg-[#FAF8F3] border border-[#E4DFD3] p-5 space-y-3"
                >
                  <div>
                    <h3 className="text-base font-semibold text-[#202A25]">
                      {getLocalizedText(office.designation, language)}
                    </h3>
                    <p className="text-xs text-[#52606D] mt-0.5">
                      {getLocalizedText(office.department, language)}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-[#E4DFD3]">
                    <p className="text-xs text-[#52606D]">
                      {t.about.administrationOfficeHolder}
                    </p>
                    <p className="text-sm font-medium text-[#8A6B38] mt-0.5">
                      {getLocalizedText(office.incumbentPlaceholder, language)}
                    </p>
                  </div>

                  <div className="pt-2.5 border-t border-[#E4DFD3]">
                    <p className="text-xs text-[#52606D]">
                      {t.about.administrationMandate}
                    </p>
                    <p className="text-sm text-[#202A25] mt-0.5">
                      {getLocalizedText(office.responsibility, language)}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* Institutional Seminar Hall Photography */}
          <figure className="lg:col-span-5 bg-[#FAF8F3] border border-[#E4DFD3] p-3">
            <div className="aspect-[16/10] overflow-hidden bg-[#0B3B2E]">
              <SafeImage
                src={administration.secondaryMedia.url}
                alt={getLocalizedText(administration.secondaryMedia.alt, language)}
                fallbackTitle={t.about.administrationHeading}
              />
            </div>
            {administration.secondaryMedia.caption && (
              <figcaption className="pt-3.5 px-2 pb-1 text-xs sm:text-sm text-[#52606D] border-t border-[#E4DFD3] mt-3">
                {getLocalizedText(administration.secondaryMedia.caption, language)}
              </figcaption>
            )}
          </figure>
        </div>
      </div>
    </section>
  );
}
