import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { PublicLayout } from './components/layout/PublicLayout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { NewsListPage } from './pages/NewsListPage';
import { NewsDetailPage } from './pages/NewsDetailPage';
import { AnnouncementsListPage } from './pages/AnnouncementsListPage';
import { AnnouncementDetailPage } from './pages/AnnouncementDetailPage';
import { EventsListPage } from './pages/EventsListPage';
import { EventDetailPage } from './pages/EventDetailPage';
import { PublicationsListPage } from './pages/PublicationsListPage';
import { PublicationDetailPage } from './pages/PublicationDetailPage';
import { LiteratureListPage } from './pages/LiteratureListPage';
import { LiteratureDetailPage } from './pages/LiteratureDetailPage';
import { SectionDirectoryPage } from './pages/SectionDirectoryPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<PublicLayout />}>
            <Route index element={<HomePage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/news" element={<NewsListPage />} />
            <Route path="/news/:slug" element={<NewsDetailPage />} />
            <Route path="/announcements" element={<AnnouncementsListPage />} />
            <Route path="/announcements/:slug" element={<AnnouncementDetailPage />} />
            <Route path="/events" element={<EventsListPage />} />
            <Route path="/events/:slug" element={<EventDetailPage />} />
            <Route path="/publications" element={<PublicationsListPage />} />
            <Route path="/publications/:slug" element={<PublicationDetailPage />} />
            <Route path="/literature" element={<LiteratureListPage />} />
            <Route path="/literature/:slug" element={<LiteratureDetailPage />} />
            <Route path="/awards" element={<SectionDirectoryPage section="awards" />} />
            <Route path="/gallery" element={<SectionDirectoryPage section="gallery" />} />
            <Route path="/contact" element={<SectionDirectoryPage section="contact" />} />
            <Route path="/cms" element={<SectionDirectoryPage section="cms" />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
