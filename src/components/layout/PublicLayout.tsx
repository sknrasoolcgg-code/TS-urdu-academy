import { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import type { NavigationMenuItem, SiteSettings } from '../../types';
import { portalService } from '../../services/portalService';
import { MOCK_NAVIGATION, MOCK_SITE_SETTINGS } from '../../data/mockPortalData';
import { Header } from './Header';
import { Footer } from './Footer';
import { SearchModal } from '../common/SearchModal';

export function PublicLayout() {
  const [navigation, setNavigation] = useState<NavigationMenuItem[]>(MOCK_NAVIGATION);
  const [settings, setSettings] = useState<SiteSettings>(MOCK_SITE_SETTINGS);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.all([portalService.getNavigation(), portalService.getSiteSettings()]).then(
      ([navItems, siteSettings]) => {
        if (!active) return;
        setNavigation(navItems);
        setSettings(siteSettings);
      }
    );
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#202A25]">
      <Header navigation={navigation} onOpenSearch={() => setSearchOpen(true)} />

      <main id="main-content" className="flex-1">
        <Outlet />
      </main>

      <Footer settings={settings} />

      <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}
