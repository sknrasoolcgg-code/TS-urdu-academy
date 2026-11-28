import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, Search, X } from 'lucide-react';
import type { NavigationMenuItem } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedText } from '../../i18n/formatters';
import { AcademyEmblem } from '../common/AcademyEmblem';
import { LanguageSwitcher } from '../common/LanguageSwitcher';

interface HeaderProps {
  navigation: NavigationMenuItem[];
  onOpenSearch: () => void;
}

export function Header({ navigation, onOpenSearch }: HeaderProps) {
  const { language, t } = useLanguage();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname, location.search]);

  // Keep primary bar concise and single-line (top 6 editorial links)
  const primaryLinks = navigation.slice(0, 6);

  return (
    <>
      {/* Accessible Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-[#0B3B2E] focus:text-[#FAF8F3] focus:text-sm"
      >
        {t.brand.skipToContent}
      </a>

      {/* Institutional Operational Utility Ribbon (non-sticky so mobile sticky cap stays <= 15%) */}
      <div className="bg-[#0B3B2E] text-[#FAF8F3] border-b border-[#C5A46D]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-10 flex items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2 min-w-0">
            <span className="truncate text-[#FAF8F3]/90">{t.brand.affiliation}</span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <Link
              to="/cms"
              className="hidden sm:inline-block text-[#FAF8F3]/80 hover:text-[#C5A46D] transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.cmsPortal}
            </Link>
            <span className="hidden sm:inline text-[#FAF8F3]/25" aria-hidden="true">
              |
            </span>
            <LanguageSwitcher surface="dark" />
          </div>
        </div>
      </div>

      {/* Primary Three-Zone Navigation Header (sticky, 64px height) */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-[#E4DFD3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 sm:gap-6 lg:gap-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            className="inline-flex items-center gap-2.5 sm:gap-3 text-[#0B3B2E] min-w-0 lg:shrink-0 group"
          >
            <AcademyEmblem className="h-9 w-9 shrink-0" />
            <span
              className={`font-display font-semibold tracking-tight text-[#0B3B2E] group-hover:text-[#14532D] transition-colors truncate sm:overflow-visible sm:whitespace-nowrap ${
                language === 'ur' ? 'text-base sm:text-xl' : 'text-sm sm:text-lg'
              }`}
            >
              {t.brand.name}
            </span>
          </Link>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav
            aria-label={t.nav.primaryNavLabel}
            className="hidden lg:flex items-center gap-6 xl:gap-7"
          >
            {primaryLinks.map((item) => (
              <NavLink
                key={item.id}
                to={item.path}
                className={({ isActive }) =>
                  `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#14532D] after:absolute after:inset-x-0 after:-bottom-0.5 after:h-[2px] after:bg-[#14532D]'
                      : 'text-[#202A25]/80 hover:text-[#14532D]'
                  }`
                }
              >
                {getLocalizedText(item.label, language)}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action (Search on desktop; Search + Drawer on mobile) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label={t.nav.search}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs sm:text-sm font-medium bg-[#14532D] text-[#FAF8F3] hover:bg-[#0B3B2E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer rounded-xs min-h-[40px]"
            >
              <Search className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="hidden sm:inline">{t.nav.search}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.menuToggle}
              className="lg:hidden inline-flex items-center justify-center h-11 w-11 text-[#202A25] hover:bg-[#F2EEE4] border border-[#E4DFD3] rounded-xs transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Responsive Mobile Drawer */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation-drawer"
            className="lg:hidden border-t border-[#E4DFD3] bg-[#FAF8F3]"
          >
            <nav aria-label={t.nav.mobileNavLabel} className="max-w-7xl mx-auto px-4 py-4 space-y-1">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `block px-3 py-2.5 text-sm font-medium rounded-xs ${
                    isActive
                      ? 'bg-[#14532D] text-[#FAF8F3]'
                      : 'text-[#202A25] hover:bg-[#F2EEE4]'
                  }`
                }
              >
                {t.nav.home}
              </NavLink>
              {navigation.map((item) => (
                <NavLink
                  key={item.id}
                  to={item.path}
                  className={({ isActive }) =>
                    `block px-3 py-2.5 text-sm font-medium rounded-xs ${
                      isActive
                        ? 'bg-[#14532D] text-[#FAF8F3]'
                        : 'text-[#202A25] hover:bg-[#F2EEE4]'
                    }`
                  }
                >
                  {getLocalizedText(item.label, language)}
                </NavLink>
              ))}
              <NavLink
                to="/awards"
                className={({ isActive }) =>
                  `block px-3 py-2.5 text-sm font-medium rounded-xs ${
                    isActive
                      ? 'bg-[#14532D] text-[#FAF8F3]'
                      : 'text-[#202A25] hover:bg-[#F2EEE4]'
                  }`
                }
              >
                {t.nav.awards}
              </NavLink>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `block px-3 py-2.5 text-sm font-medium rounded-xs ${
                    isActive
                      ? 'bg-[#14532D] text-[#FAF8F3]'
                      : 'text-[#202A25] hover:bg-[#F2EEE4]'
                  }`
                }
              >
                {t.nav.contact}
              </NavLink>

              <div className="pt-3 mt-3 border-t border-[#E4DFD3] flex items-center justify-between px-3">
                <Link
                  to="/cms"
                  className="text-xs font-medium text-[#14532D] hover:underline"
                >
                  {t.nav.cmsPortal}
                </Link>
                <LanguageSwitcher surface="light" />
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
