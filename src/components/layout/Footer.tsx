import { Link } from 'react-router-dom';
import type { SiteSettings } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedText } from '../../i18n/formatters';
import { AcademyEmblem } from '../common/AcademyEmblem';
import { LanguageSwitcher } from '../common/LanguageSwitcher';

interface FooterProps {
  settings: SiteSettings;
}

export function Footer({ settings }: FooterProps) {
  const { language, t } = useLanguage();

  return (
    <footer className="bg-[#0B3B2E] text-[#FAF8F3] border-t border-[#C5A46D]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Column 1: Institutional Identity */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-start gap-3.5">
              <AcademyEmblem className="h-11 w-11 shrink-0" variant="light" />
              <div className="space-y-1">
                <p className="font-display text-lg font-semibold text-[#FAF8F3]">
                  {getLocalizedText(settings.academyName, language)}
                </p>
                <p className="text-xs text-[#C5A46D]">
                  {getLocalizedText(settings.governmentAffiliation, language)}
                </p>
              </div>
            </div>
            <p className="text-sm text-[#FAF8F3]/80 max-w-sm leading-relaxed">
              {getLocalizedText(settings.tagline, language)}
            </p>
            <div className="pt-2">
              <LanguageSwitcher surface="dark" />
            </div>
          </div>

          {/* Column 2: Explore */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#C5A46D]">
              {t.footer.exploreHeading}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F3]/85">
              <li>
                <Link to="/about" className="hover:text-[#C5A46D] transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/news" className="hover:text-[#C5A46D] transition-colors">
                  {t.nav.news}
                </Link>
              </li>
              <li>
                <Link to="/announcements" className="hover:text-[#C5A46D] transition-colors">
                  {t.nav.announcements}
                </Link>
              </li>
              <li>
                <Link to="/events" className="hover:text-[#C5A46D] transition-colors">
                  {t.nav.events}
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-[#C5A46D] transition-colors">
                  {t.nav.gallery}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Literary & Academic */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#C5A46D]">
              {t.footer.resourcesHeading}
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF8F3]/85">
              <li>
                <Link to="/publications" className="hover:text-[#C5A46D] transition-colors">
                  {t.nav.publications}
                </Link>
              </li>
              <li>
                <Link to="/literature" className="hover:text-[#C5A46D] transition-colors">
                  {t.nav.literature}
                </Link>
              </li>
              <li>
                <Link to="/awards" className="hover:text-[#C5A46D] transition-colors">
                  {t.nav.awards}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#C5A46D] transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
              <li>
                <Link to="/cms" className="hover:text-[#C5A46D] transition-colors">
                  {t.footer.staffPortalLink}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Configurable Office Details */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#C5A46D]">
              {t.footer.contactHeading}
            </h3>
            <dl className="space-y-3 text-sm text-[#FAF8F3]/80">
              <div>
                <dt className="text-xs text-[#C5A46D]/90">{t.directory.addressLabel}</dt>
                <dd className="mt-0.5">{getLocalizedText(settings.addressPlaceholder, language)}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#C5A46D]/90">{t.directory.phoneLabel}</dt>
                <dd className="mt-0.5 tabular-nums">
                  <bdi dir="ltr" className="latin-script">
                    {settings.phonePlaceholder}
                  </bdi>
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#C5A46D]/90">{t.directory.emailLabel}</dt>
                <dd className="mt-0.5 break-all">
                  <bdi dir="ltr" className="latin-script">
                    {settings.emailPlaceholder}
                  </bdi>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* Bottom Legal & Accessibility Bar */}
        <div className="mt-12 pt-6 border-t border-[#FAF8F3]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#FAF8F3]/70">
          <p>
            <bdi dir="ltr" className="tabular-nums">
              © {new Date().getFullYear()}
            </bdi>{' '}
            {t.footer.copyright}
          </p>
          <p className="max-w-md sm:text-end">{t.footer.accessibilityNote}</p>
        </div>
      </div>
    </footer>
  );
}
