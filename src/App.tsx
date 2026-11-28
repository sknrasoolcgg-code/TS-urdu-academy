import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { PublicLayout } from './components/layout/PublicLayout';
import { HomePage } from './pages/HomePage';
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
            <Route path="/about" element={<SectionDirectoryPage section="about" />} />
            <Route path="/news" element={<SectionDirectoryPage section="news" />} />
            <Route path="/announcements" element={<SectionDirectoryPage section="announcements" />} />
            <Route path="/events" element={<SectionDirectoryPage section="events" />} />
            <Route path="/publications" element={<SectionDirectoryPage section="publications" />} />
            <Route path="/literature" element={<SectionDirectoryPage section="literature" />} />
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
