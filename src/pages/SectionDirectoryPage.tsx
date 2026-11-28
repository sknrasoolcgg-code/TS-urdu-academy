import { useEffect, useState, type FormEvent } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Calendar, FileText, MapPin, Expand, CheckCircle2 } from 'lucide-react';
import type {
  AnnouncementItem,
  AwardItem,
  EventItem,
  GalleryAlbum,
  LiteraryPiece,
  MediaAsset,
  NewsItem,
  PublicationItem,
  SiteSettings,
} from '../types';
import { useLanguage } from '../context/LanguageContext';
import { portalService } from '../services/portalService';
import {
  formatDisplayDate,
  getLocalizedText,
  resolvePublishedTranslation,
} from '../i18n/formatters';
import { BookCoverArt } from '../components/common/BookCoverArt';
import { SafeImage } from '../components/common/SafeImage';
import {
  ContentDetailModal,
  type DetailModalPayload,
} from '../components/common/ContentDetailModal';
import { LightboxModal } from '../components/common/LightboxModal';
import { Pagination } from '../components/common/Pagination';
import { BiDiText } from '../components/common/BiDiText';

export type DirectorySectionType =
  | 'about'
  | 'news'
  | 'announcements'
  | 'events'
  | 'publications'
  | 'literature'
  | 'awards'
  | 'gallery'
  | 'contact'
  | 'cms';

interface SectionDirectoryPageProps {
  section: DirectorySectionType;
}

export function SectionDirectoryPage({ section }: SectionDirectoryPageProps) {
  const { language, t } = useLanguage();
  const [searchParams] = useSearchParams();
  const selectedSlug = searchParams.get('item');

  const [news, setNews] = useState<NewsItem[]>([]);
  const [announcements, setAnnouncements] = useState<AnnouncementItem[]>([]);
  const [events, setEvents] = useState<EventItem[]>([]);
  const [publications, setPublications] = useState<PublicationItem[]>([]);
  const [literature, setLiterature] = useState<LiteraryPiece[]>([]);
  const [awards, setAwards] = useState<AwardItem[]>([]);
  const [albums, setAlbums] = useState<GalleryAlbum[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);

  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [queryText, setQueryText] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [detailItem, setDetailItem] = useState<DetailModalPayload | null>(null);
  const [lightboxState, setLightboxState] = useState<{
    images: MediaAsset[];
    index: number;
    albumTitle: string;
  } | null>(null);

  // Contact form state
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  useEffect(() => {
    setCategoryFilter('all');
    setQueryText('');
    setCurrentPage(1);
    setContactSubmitted(false);
    let active = true;

    if (section === 'news') {
      portalService.getNews().then((res) => active && setNews(res));
    } else if (section === 'announcements') {
      portalService.getAnnouncements().then((res) => active && setAnnouncements(res));
    } else if (section === 'events') {
      portalService.getEvents().then((res) => active && setEvents(res));
    } else if (section === 'publications') {
      portalService.getPublications().then((res) => active && setPublications(res));
    } else if (section === 'literature') {
      portalService.getLiterature().then((res) => active && setLiterature(res));
    } else if (section === 'awards') {
      portalService.getAwards().then((res) => active && setAwards(res));
    } else if (section === 'gallery') {
      portalService.getGalleryAlbums().then((res) => active && setAlbums(res));
    } else if (section === 'contact' || section === 'about') {
      portalService.getSiteSettings().then((res) => active && setSettings(res));
    }

    return () => {
      active = false;
    };
  }, [section]);

  // Auto-open item if navigated from SearchModal (`?item=slug`)
  useEffect(() => {
    if (!selectedSlug) return;
    if (section === 'news' && news.length > 0) {
      const match = news.find((n) => n.slug === selectedSlug);
      if (match) {
        const resolved = resolvePublishedTranslation(match, language);
        if (resolved) {
          setDetailItem({
            kicker: getLocalizedText(match.category.name, language),
            title: resolved.translation.title,
            summary: resolved.translation.summary,
            body: resolved.translation.body,
            metadataLine: [
              getLocalizedText(match.authorLabel, language),
              formatDisplayDate(match.publishedDate, language),
            ],
            imageUrl: match.featuredImage?.url,
            resolvedLanguage: resolved.resolvedLanguage,
            isFallback: resolved.isFallback,
          });
        }
      }
    } else if (section === 'announcements' && announcements.length > 0) {
      const match = announcements.find((a) => a.slug === selectedSlug);
      if (match) {
        const resolved = resolvePublishedTranslation(match, language);
        if (resolved) {
          setDetailItem({
            kicker: getLocalizedText(match.category.name, language),
            title: resolved.translation.title,
            summary: resolved.translation.summary,
            body: resolved.translation.body,
            metadataLine: [formatDisplayDate(match.announcementDate, language)],
            referenceLabel: t.home.refPrefix,
            referenceNumber: match.referenceNumber,
            resolvedLanguage: resolved.resolvedLanguage,
            isFallback: resolved.isFallback,
            attachments: match.attachments,
          });
        }
      }
    } else if (section === 'events' && events.length > 0) {
      const match = events.find((e) => e.slug === selectedSlug);
      if (match) {
        const resolved = resolvePublishedTranslation(match, language);
        if (resolved) {
          setDetailItem({
            kicker: getLocalizedText(match.category.name, language),
            title: resolved.translation.title,
            summary: resolved.translation.summary,
            body: resolved.translation.body,
            metadataLine: [formatDisplayDate(match.eventDate, language)],
            schedule: getLocalizedText(match.eventTime, language),
            venue: getLocalizedText(match.venue, language),
            imageUrl: match.featuredImage?.url,
            resolvedLanguage: resolved.resolvedLanguage,
            isFallback: resolved.isFallback,
          });
        }
      }
    } else if (section === 'publications' && publications.length > 0) {
      const match = publications.find((p) => p.slug === selectedSlug);
      if (match) {
        const resolved = resolvePublishedTranslation(match, language);
        if (resolved) {
          setDetailItem({
            kicker: getLocalizedText(match.category.name, language),
            title: resolved.translation.title,
            summary: resolved.translation.summary,
            body: resolved.translation.body,
            metadataLine: [
              getLocalizedText(match.author, language),
              String(match.publicationYear),
            ],
            referenceNumber: match.isbnOrCatalogNo,
            imageUrl: match.featuredImage?.url,
            resolvedLanguage: resolved.resolvedLanguage,
            isFallback: resolved.isFallback,
            attachments: match.pdfAttachment ? [match.pdfAttachment] : undefined,
          });
        }
      }
    } else if (section === 'literature' && literature.length > 0) {
      const match = literature.find((l) => l.slug === selectedSlug);
      if (match) {
        const resolved = resolvePublishedTranslation(match, language);
        if (resolved) {
          setDetailItem({
            kicker: getLocalizedText(match.category.name, language),
            title: resolved.translation.title,
            summary: resolved.translation.summary,
            body: resolved.translation.body,
            metadataLine: [getLocalizedText(match.writerName, language)],
            coupletUrdu: match.featuredCoupletUrdu,
            coupletEnglish: match.featuredCoupletEnglish,
            resolvedLanguage: resolved.resolvedLanguage,
            isFallback: resolved.isFallback,
          });
        }
      }
    }
  }, [selectedSlug, section, news, announcements, events, publications, literature, language, t.home.refPrefix]);

  const headerMap: Record<DirectorySectionType, { kicker: string; title: string }> = {
    about: { kicker: t.brand.name, title: t.directory.aboutHeading },
    news: { kicker: t.home.newsKicker, title: t.home.newsTitle },
    announcements: { kicker: t.home.announcementsKicker, title: t.home.announcementsTitle },
    events: { kicker: t.home.eventsKicker, title: t.home.eventsTitle },
    publications: { kicker: t.home.publicationsKicker, title: t.home.publicationsTitle },
    literature: { kicker: t.home.literatureKicker, title: t.home.literatureTitle },
    awards: { kicker: t.home.awardsKicker, title: t.home.awardsTitle },
    gallery: { kicker: t.home.galleryKicker, title: t.home.galleryTitle },
    contact: { kicker: t.brand.name, title: t.directory.contactHeading },
    cms: { kicker: t.nav.cmsPortal, title: t.directory.cmsHeading },
  };

  const handleContactSubmit = (e: FormEvent) => {
    e.preventDefault();
    setContactSubmitted(true);
  };

  return (
    <div className="bg-[#FAF8F3] min-h-[70vh]">
      {/* Section Masthead */}
      <div className="bg-[#0B3B2E] text-[#FAF8F3] border-b border-[#C5A46D]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-12 space-y-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs text-[#C5A46D] hover:text-[#FAF8F3] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
            <span>{t.directory.backToHome}</span>
          </Link>
          <p className="text-xs font-medium text-[#C5A46D]">{headerMap[section].kicker}</p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF8F3]">
            {headerMap[section].title}
          </h1>
        </div>
      </div>

      {/* Section Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        {section === 'about' && (
          <div className="max-w-4xl space-y-10">
            <div className="p-5 bg-[#F2EEE4] border border-[#E4DFD3] text-xs text-[#202A25]">
              {t.directory.placeholderNotice}
            </div>

            <section className="space-y-3">
              <h2 className="text-2xl font-semibold text-[#0B3B2E]">{t.directory.aboutIntroTitle}</h2>
              <p className="text-[15px] text-[#202A25]/85 leading-relaxed">
                {t.directory.aboutIntroBody}
              </p>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-white border border-[#E4DFD3] space-y-2.5">
                <h3 className="text-lg font-semibold text-[#14532D]">{t.directory.visionTitle}</h3>
                <p className="text-sm text-[#202A25]/85 leading-relaxed">
                  {t.directory.visionBody}
                </p>
              </div>
              <div className="p-6 bg-white border border-[#E4DFD3] space-y-2.5">
                <h3 className="text-lg font-semibold text-[#14532D]">{t.directory.missionTitle}</h3>
                <p className="text-sm text-[#202A25]/85 leading-relaxed">
                  {t.directory.missionBody}
                </p>
              </div>
            </div>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-[#0B3B2E]">{t.directory.administrationTitle}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {[
                  t.directory.adminChairRole,
                  t.directory.adminDirectorRole,
                  t.directory.adminCommitteeRole,
                ].map((roleLabel, idx) => (
                  <div key={idx} className="p-5 bg-white border border-[#E4DFD3] space-y-1">
                    <p className="text-xs font-medium text-[#8A6B38]">{roleLabel}</p>
                    <p className="text-sm font-semibold text-[#202A25]">
                      {t.directory.configurableInCms}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {section === 'news' && (() => {
          const filteredNews = news.filter((item) => {
            const res = resolvePublishedTranslation(item, language);
            if (!res) return false;
            if (!queryText.trim()) return true;
            const q = queryText.toLowerCase();
            return (
              res.translation.title.toLowerCase().includes(q) ||
              res.translation.summary.toLowerCase().includes(q)
            );
          });
          const pageSize = 4;
          const totalPages = Math.max(1, Math.ceil(filteredNews.length / pageSize));
          const safePage = Math.min(currentPage, totalPages);
          const paginatedNews = filteredNews.slice((safePage - 1) * pageSize, safePage * pageSize);

          return (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <input
                  type="search"
                  dir="auto"
                  value={queryText}
                  onChange={(e) => {
                    setQueryText(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder={t.directory.searchWithin}
                  className="w-full sm:w-80 px-4 py-2.5 bg-white border border-[#E4DFD3] text-sm text-[#202A25] focus:outline-none focus:border-[#14532D]"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {paginatedNews.map((story) => {
                  const resolved = resolvePublishedTranslation(story, language);
                  if (!resolved) return null;
                  const itemDir = resolved.resolvedLanguage === 'ur' ? 'rtl' : 'ltr';
                  return (
                    <article key={story.id} className="bg-white border border-[#E4DFD3] flex flex-col">
                      {story.featuredImage && (
                        <button
                          type="button"
                          onClick={() =>
                            setDetailItem({
                              kicker: getLocalizedText(story.category.name, language),
                              title: resolved.translation.title,
                              summary: resolved.translation.summary,
                              body: resolved.translation.body,
                              metadataLine: [
                                getLocalizedText(story.authorLabel, language),
                                formatDisplayDate(story.publishedDate, language),
                              ],
                              imageUrl: story.featuredImage?.url,
                              resolvedLanguage: resolved.resolvedLanguage,
                              isFallback: resolved.isFallback,
                            })
                          }
                          className="aspect-[16/9] w-full overflow-hidden bg-[#F2EEE4] cursor-pointer"
                        >
                          <SafeImage
                            src={story.featuredImage.url}
                            alt={getLocalizedText(story.featuredImage.alt, language)}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      )}
                      <div className="p-6 space-y-2.5 flex-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#52606D] tabular-nums">
                          <span className="text-[#8A6B38] font-medium">
                            {getLocalizedText(story.category.name, language)}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{formatDisplayDate(story.publishedDate, language)}</span>
                          {resolved.isFallback && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#8A6B38]">
                                {resolved.resolvedLanguage === 'en'
                                  ? t.language.englishOnlyNotice
                                  : t.language.urduOnlyNotice}
                              </span>
                            </>
                          )}
                        </div>
                        <h2
                          dir={itemDir}
                          className={`text-lg font-semibold text-[#202A25] ${
                            itemDir === 'rtl' ? 'urdu-script' : 'latin-script'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setDetailItem({
                                kicker: getLocalizedText(story.category.name, language),
                                title: resolved.translation.title,
                                summary: resolved.translation.summary,
                                body: resolved.translation.body,
                                metadataLine: [
                                  getLocalizedText(story.authorLabel, language),
                                  formatDisplayDate(story.publishedDate, language),
                                ],
                                imageUrl: story.featuredImage?.url,
                                resolvedLanguage: resolved.resolvedLanguage,
                                isFallback: resolved.isFallback,
                              })
                            }
                            className="text-start hover:text-[#14532D] cursor-pointer"
                          >
                            {resolved.translation.title}
                          </button>
                        </h2>
                        <p
                          dir={itemDir}
                          className={`text-sm text-[#52606D] ${
                            itemDir === 'rtl' ? 'urdu-script' : 'latin-script'
                          }`}
                        >
                          {resolved.translation.summary}
                        </p>
                      </div>
                    </article>
                  );
                })}
              </div>

              <Pagination
                currentPage={safePage}
                totalPages={totalPages}
                totalItems={filteredNews.length}
                onPageChange={setCurrentPage}
              />
            </div>
          );
        })()}

        {section === 'announcements' && (() => {
          const filteredNotices = announcements
            .filter((a) => categoryFilter === 'all' || a.category.slug === categoryFilter)
            .filter((a) => {
              const res = resolvePublishedTranslation(a, language);
              if (!res) return false;
              if (!queryText.trim()) return true;
              const q = queryText.toLowerCase();
              return (
                a.referenceNumber.toLowerCase().includes(q) ||
                res.translation.title.toLowerCase().includes(q)
              );
            });
          const pageSize = 3;
          const totalPages = Math.max(1, Math.ceil(filteredNotices.length / pageSize));
          const safePage = Math.min(currentPage, totalPages);
          const paginatedNotices = filteredNotices.slice(
            (safePage - 1) * pageSize,
            safePage * pageSize
          );

          const openNoticeDetail = (notice: AnnouncementItem) => {
            const resolved = resolvePublishedTranslation(notice, language);
            if (!resolved) return;
            setDetailItem({
              kicker: getLocalizedText(notice.category.name, language),
              title: resolved.translation.title,
              summary: resolved.translation.summary,
              body: resolved.translation.body,
              metadataLine: [formatDisplayDate(notice.announcementDate, language)],
              referenceLabel: t.home.refPrefix,
              referenceNumber: notice.referenceNumber,
              resolvedLanguage: resolved.resolvedLanguage,
              isFallback: resolved.isFallback,
              attachments: notice.attachments,
            });
          };

          return (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1">
                  {['all', 'academic-schemes', 'publication-grants', 'official-circulars'].map(
                    (slug) => {
                      const label =
                        slug === 'all'
                          ? t.directory.allFilter
                          : announcements.find((a) => a.category.slug === slug)?.category.name[
                              language
                            ] ?? slug;
                      return (
                        <button
                          key={slug}
                          type="button"
                          onClick={() => {
                            setCategoryFilter(slug);
                            setCurrentPage(1);
                          }}
                          className={`px-3.5 py-2 text-xs font-medium rounded-xs cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                            categoryFilter === slug
                              ? 'bg-[#14532D] text-[#FAF8F3]'
                              : 'bg-white border border-[#E4DFD3] text-[#202A25] hover:bg-[#F2EEE4]'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    }
                  )}
                </div>

                <input
                  type="search"
                  dir="auto"
                  value={queryText}
                  onChange={(e) => {
                    setQueryText(e.target.value);
                    setCurrentPage(1);
                  }}
                  placeholder={t.directory.searchWithin}
                  className="w-full sm:w-72 px-4 py-2 bg-white border border-[#E4DFD3] text-sm text-[#202A25] focus:outline-none focus:border-[#14532D]"
                />
              </div>

              {/* Desktop RTL-Native Data Table */}
              <div className="hidden md:block bg-white border border-[#E4DFD3] overflow-x-auto">
                <table className="w-full border-collapse text-start">
                  <thead>
                    <tr className="bg-[#F2EEE4] border-b border-[#E4DFD3] text-xs font-semibold text-[#0B3B2E]">
                      <th scope="col" className="py-3.5 ps-5 pe-4 whitespace-nowrap">
                        {t.table.referenceNo}
                      </th>
                      <th scope="col" className="py-3.5 px-4">
                        {t.table.subjectTitle}
                      </th>
                      <th scope="col" className="py-3.5 px-4 whitespace-nowrap">
                        {t.table.category}
                      </th>
                      <th scope="col" className="py-3.5 px-4 whitespace-nowrap">
                        {t.table.date}
                      </th>
                      <th scope="col" className="py-3.5 ps-4 pe-5 text-end whitespace-nowrap">
                        {t.table.action}
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E4DFD3] text-sm">
                    {paginatedNotices.map((notice) => {
                      const resolved = resolvePublishedTranslation(notice, language);
                      if (!resolved) return null;
                      return (
                        <tr
                          key={notice.id}
                          className="hover:bg-[#FAF8F3]/75 transition-colors align-top"
                        >
                          <td className="py-4 ps-5 pe-4 text-xs text-[#52606D] whitespace-nowrap tabular-nums">
                            <BiDiText dir="ltr">{notice.referenceNumber}</BiDiText>
                          </td>
                          <td className="py-4 px-4 space-y-1 max-w-md">
                            <button
                              type="button"
                              onClick={() => openNoticeDetail(notice)}
                              className="text-start font-semibold text-[#202A25] hover:text-[#14532D] transition-colors cursor-pointer"
                            >
                              {resolved.translation.title}
                            </button>
                            <p className="text-xs text-[#52606D] line-clamp-2">
                              {resolved.translation.summary}
                            </p>
                          </td>
                          <td className="py-4 px-4 text-xs text-[#8A6B38] font-medium whitespace-nowrap">
                            {getLocalizedText(notice.category.name, language)}
                          </td>
                          <td className="py-4 px-4 text-xs text-[#52606D] whitespace-nowrap tabular-nums">
                            <div>{formatDisplayDate(notice.announcementDate, language)}</div>
                            {notice.expiryDate && (
                              <div className="text-[11px] text-[#52606D]/80 mt-0.5">
                                {t.home.expiresPrefix}{' '}
                                {formatDisplayDate(notice.expiryDate, language)}
                              </div>
                            )}
                          </td>
                          <td className="py-4 ps-4 pe-5 text-end whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => openNoticeDetail(notice)}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#14532D] text-[#FAF8F3] text-xs font-medium hover:bg-[#0B3B2E] transition-colors cursor-pointer rounded-xs"
                            >
                              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>{t.home.viewNotice}</span>
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile Stacked Cards */}
              <div className="md:hidden bg-white border border-[#E4DFD3] divide-y divide-[#E4DFD3]">
                {paginatedNotices.map((notice) => {
                  const resolved = resolvePublishedTranslation(notice, language);
                  if (!resolved) return null;
                  return (
                    <article key={notice.id} className="p-5 space-y-3">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#52606D] tabular-nums">
                        <span className="font-medium text-[#8A6B38]">
                          {getLocalizedText(notice.category.name, language)}
                        </span>
                        <span aria-hidden="true">·</span>
                        <BiDiText dir="ltr">{notice.referenceNumber}</BiDiText>
                        <span aria-hidden="true">·</span>
                        <span>{formatDisplayDate(notice.announcementDate, language)}</span>
                      </div>
                      <h2 className="text-base font-semibold text-[#202A25]">
                        {resolved.translation.title}
                      </h2>
                      <p className="text-sm text-[#52606D]">{resolved.translation.summary}</p>
                      <button
                        type="button"
                        onClick={() => openNoticeDetail(notice)}
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#14532D] text-[#FAF8F3] text-xs font-medium hover:bg-[#0B3B2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer rounded-xs"
                      >
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.home.viewNotice}</span>
                      </button>
                    </article>
                  );
                })}
              </div>

              <Pagination
                currentPage={safePage}
                totalPages={totalPages}
                totalItems={filteredNotices.length}
                onPageChange={setCurrentPage}
              />
            </div>
          );
        })()}

        {section === 'events' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {events.map((ev) => {
              const resolved = resolvePublishedTranslation(ev, language);
              if (!resolved) return null;
              return (
                <article key={ev.id} className="bg-white border border-[#E4DFD3] flex flex-col">
                  {ev.featuredImage && (
                    <div className="aspect-[4/3] overflow-hidden bg-[#0B3B2E]">
                      <SafeImage
                        src={ev.featuredImage.url}
                        alt={getLocalizedText(ev.featuredImage.alt, language)}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <p className="text-xs font-medium text-[#8A6B38] tabular-nums">
                        {formatDisplayDate(ev.eventDate, language)} ·{' '}
                        {getLocalizedText(ev.category.name, language)}
                      </p>
                      <h2 className="text-lg font-semibold text-[#202A25]">
                        {resolved.translation.title}
                      </h2>
                      <p className="text-sm text-[#52606D]">{resolved.translation.summary}</p>
                    </div>
                    <div className="pt-3 border-t border-[#E4DFD3] space-y-2 text-xs text-[#202A25]/85">
                      <div className="flex items-center gap-2">
                        <Calendar className="h-3.5 w-3.5 text-[#14532D]" />
                        <span>{getLocalizedText(ev.eventTime, language)}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="h-3.5 w-3.5 text-[#14532D]" />
                        <span>{getLocalizedText(ev.venue, language)}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setDetailItem({
                            kicker: getLocalizedText(ev.category.name, language),
                            title: resolved.translation.title,
                            summary: resolved.translation.summary,
                            body: resolved.translation.body,
                            metadataLine: [formatDisplayDate(ev.eventDate, language)],
                            schedule: getLocalizedText(ev.eventTime, language),
                            venue: getLocalizedText(ev.venue, language),
                            imageUrl: ev.featuredImage?.url,
                            resolvedLanguage: resolved.resolvedLanguage,
                            isFallback: resolved.isFallback,
                          })
                        }
                        className="pt-1 text-sm font-medium text-[#14532D] hover:underline cursor-pointer"
                      >
                        {t.home.viewEvent}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {section === 'publications' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {publications.map((pub) => {
              const resolved = resolvePublishedTranslation(pub, language);
              if (!resolved) return null;
              return (
                <article key={pub.id} className="space-y-3">
                  <button
                    type="button"
                    onClick={() =>
                      setDetailItem({
                        kicker: getLocalizedText(pub.category.name, language),
                        title: resolved.translation.title,
                        summary: resolved.translation.summary,
                        body: resolved.translation.body,
                        metadataLine: [
                          getLocalizedText(pub.author, language),
                          String(pub.publicationYear),
                          `${pub.pagesCount} ${t.home.pagesLabel}`,
                        ],
                        referenceNumber: pub.isbnOrCatalogNo,
                        imageUrl: pub.featuredImage?.url,
                        resolvedLanguage: resolved.resolvedLanguage,
                        isFallback: resolved.isFallback,
                        attachments: pub.pdfAttachment ? [pub.pdfAttachment] : undefined,
                      })
                    }
                    className="block w-full text-start cursor-pointer"
                  >
                    <BookCoverArt publication={pub} />
                  </button>
                  <h2 className="text-base font-semibold text-[#202A25]">
                    {resolved.translation.title}
                  </h2>
                  <p className="text-xs text-[#52606D]">{getLocalizedText(pub.author, language)}</p>
                </article>
              );
            })}
          </div>
        )}

        {section === 'literature' && (
          <div className="space-y-6">
            {literature.map((piece) => {
              const resolved = resolvePublishedTranslation(piece, language);
              if (!resolved) return null;
              return (
                <article
                  key={piece.id}
                  className="p-6 sm:p-8 bg-white border border-[#E4DFD3] space-y-4"
                >
                  <div className="text-xs text-[#8A6B38] font-medium">
                    {getLocalizedText(piece.category.name, language)} ·{' '}
                    {getLocalizedText(piece.writerName, language)}
                  </div>
                  <h2 className="text-2xl font-semibold text-[#0B3B2E]">
                    {resolved.translation.title}
                  </h2>
                  {piece.featuredCoupletUrdu && (
                    <div className="py-4 border-y border-[#E4DFD3] text-center space-y-2">
                      <div className="urdu-script text-xl text-[#0B3B2E]" dir="rtl">
                        {piece.featuredCoupletUrdu.map((line, i) => (
                          <p key={i}>{line}</p>
                        ))}
                      </div>
                    </div>
                  )}
                  <p className="text-[15px] text-[#202A25]/85 leading-relaxed max-w-prose">
                    {resolved.translation.body}
                  </p>
                </article>
              );
            })}
          </div>
        )}

        {section === 'awards' && (
          <div className="bg-white border border-[#E4DFD3] divide-y divide-[#E4DFD3]">
            {awards.map((award) => (
              <article key={award.id} className="p-6 sm:p-8 space-y-2">
                <div className="text-xs text-[#8A6B38] font-medium tabular-nums">
                  {award.year} · {getLocalizedText(award.categoryLabel, language)}
                </div>
                <h2 className="text-xl font-semibold text-[#0B3B2E]">
                  {getLocalizedText(award.awardName, language)}
                </h2>
                <p className="text-sm font-medium text-[#202A25]">
                  {getLocalizedText(award.recipientLabel, language)}
                </p>
                <p className="text-sm text-[#52606D] max-w-prose">
                  {getLocalizedText(award.citation, language)}
                </p>
              </article>
            ))}
          </div>
        )}

        {section === 'gallery' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {albums.map((album) => (
              <article key={album.id} className="bg-white border border-[#E4DFD3]">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxState({
                      images: album.images.map((i) => i.media),
                      index: 0,
                      albumTitle: getLocalizedText(album.title, language),
                    })
                  }
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B3B2E] cursor-pointer"
                >
                  <SafeImage
                    src={album.coverImage.url}
                    alt={getLocalizedText(album.coverImage.alt, language)}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-3 end-3 inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#0B3B2E]/85 text-[#FAF8F3] text-xs">
                    <Expand className="h-3.5 w-3.5 text-[#C5A46D]" />
                    <span>
                      {album.images.length} {t.home.photosCount}
                    </span>
                  </span>
                </button>
                <div className="p-5 space-y-1.5">
                  <p className="text-xs text-[#52606D] tabular-nums">
                    {formatDisplayDate(album.eventDate, language)}
                  </p>
                  <h2 className="text-base font-semibold text-[#202A25]">
                    {getLocalizedText(album.title, language)}
                  </h2>
                  <p className="text-xs text-[#52606D]">
                    {getLocalizedText(album.description, language)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}

        {section === 'contact' && settings && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-6">
              <p className="text-sm text-[#52606D] leading-relaxed">{t.directory.contactSubtitle}</p>
              <dl className="bg-white border border-[#E4DFD3] divide-y divide-[#E4DFD3] text-sm">
                <div className="p-4">
                  <dt className="text-xs text-[#8A6B38] font-medium">{t.directory.addressLabel}</dt>
                  <dd className="mt-1 text-[#202A25]">
                    {getLocalizedText(settings.addressPlaceholder, language)}
                  </dd>
                </div>
                <div className="p-4">
                  <dt className="text-xs text-[#8A6B38] font-medium">{t.directory.phoneLabel}</dt>
                  <dd className="mt-1 text-[#202A25] tabular-nums">
                    <BiDiText dir="ltr">{settings.phonePlaceholder}</BiDiText>
                  </dd>
                </div>
                <div className="p-4">
                  <dt className="text-xs text-[#8A6B38] font-medium">{t.directory.emailLabel}</dt>
                  <dd className="mt-1 text-[#202A25]">
                    <BiDiText dir="ltr">{settings.emailPlaceholder}</BiDiText>
                  </dd>
                </div>
                <div className="p-4">
                  <dt className="text-xs text-[#8A6B38] font-medium">{t.directory.hoursLabel}</dt>
                  <dd className="mt-1 text-[#202A25]">
                    {getLocalizedText(settings.officeHoursPlaceholder, language)}
                  </dd>
                </div>
              </dl>

              <div className="p-6 bg-[#F2EEE4] border border-[#E4DFD3] space-y-1.5">
                <p className="text-sm font-semibold text-[#0B3B2E]">
                  {t.directory.mapPlaceholderTitle}
                </p>
                <p className="text-xs text-[#52606D]">{t.directory.mapPlaceholderDesc}</p>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white border border-[#E4DFD3] p-6 sm:p-8">
              {contactSubmitted ? (
                <div className="py-10 text-center space-y-3">
                  <CheckCircle2 className="h-10 w-10 text-[#14532D] mx-auto" />
                  <h2 className="text-xl font-semibold text-[#0B3B2E]">
                    {t.directory.formSubmittedTitle}
                  </h2>
                  <p className="text-sm text-[#52606D] max-w-md mx-auto">
                    {t.directory.formSubmittedBody}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="block text-xs font-medium text-[#202A25]">
                        {t.directory.formName}
                      </label>
                      <input
                        id="contact-name"
                        dir="auto"
                        required
                        value={contactForm.name}
                        onChange={(e) => setContactForm((p) => ({ ...p, name: e.target.value }))}
                        className="w-full px-3.5 py-2.5 bg-[#FAF8F3] border border-[#E4DFD3] text-sm focus:outline-none focus:border-[#14532D]"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="block text-xs font-medium text-[#202A25]">
                        {t.directory.formEmail}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        dir="ltr"
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm((p) => ({ ...p, email: e.target.value }))}
                        className="w-full px-3.5 py-2.5 bg-[#FAF8F3] border border-[#E4DFD3] text-sm latin-script focus:outline-none focus:border-[#14532D]"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="contact-subject" className="block text-xs font-medium text-[#202A25]">
                      {t.directory.formSubject}
                    </label>
                    <input
                      id="contact-subject"
                      dir="auto"
                      required
                      value={contactForm.subject}
                      onChange={(e) => setContactForm((p) => ({ ...p, subject: e.target.value }))}
                      className="w-full px-3.5 py-2.5 bg-[#FAF8F3] border border-[#E4DFD3] text-sm focus:outline-none focus:border-[#14532D]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="block text-xs font-medium text-[#202A25]">
                      {t.directory.formMessage}
                    </label>
                    <textarea
                      id="contact-message"
                      dir="auto"
                      rows={5}
                      required
                      value={contactForm.message}
                      onChange={(e) => setContactForm((p) => ({ ...p, message: e.target.value }))}
                      className="w-full px-3.5 py-2.5 bg-[#FAF8F3] border border-[#E4DFD3] text-sm focus:outline-none focus:border-[#14532D]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-6 py-3 bg-[#14532D] text-[#FAF8F3] text-sm font-medium hover:bg-[#0B3B2E] transition-colors cursor-pointer rounded-xs"
                  >
                    {t.directory.formSubmit}
                  </button>
                </form>
              )}
            </div>
          </div>
        )}

        {section === 'cms' && (
          <div className="max-w-4xl bg-white border border-[#E4DFD3] p-8 space-y-6">
            <p className="text-base font-medium text-[#0B3B2E]">{t.directory.cmsSubtitle}</p>
            <p className="text-sm text-[#52606D] leading-relaxed">{t.directory.cmsPhaseNotice}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 text-xs text-[#202A25]">
              <div className="p-4 bg-[#FAF8F3] border border-[#E4DFD3] space-y-1">
                <p className="font-semibold text-[#14532D]">{t.directory.cmsPhase3Title}</p>
                <p className="text-[#52606D]">{t.directory.cmsPhase3Desc}</p>
              </div>
              <div className="p-4 bg-[#FAF8F3] border border-[#E4DFD3] space-y-1">
                <p className="font-semibold text-[#14532D]">{t.directory.cmsPhase4Title}</p>
                <p className="text-[#52606D]">{t.directory.cmsPhase4Desc}</p>
              </div>
            </div>
            <Link
              to="/"
              className="inline-block px-5 py-2.5 bg-[#14532D] text-[#FAF8F3] text-sm font-medium hover:bg-[#0B3B2E] transition-colors rounded-xs"
            >
              {t.directory.cmsReturnPublic}
            </Link>
          </div>
        )}
      </div>

      <ContentDetailModal item={detailItem} onClose={() => setDetailItem(null)} />

      <LightboxModal
        images={lightboxState?.images ?? []}
        currentIndex={lightboxState?.index ?? null}
        albumTitle={lightboxState?.albumTitle}
        onClose={() => setLightboxState(null)}
        onNavigate={(nextIndex) =>
          setLightboxState((prev) => (prev ? { ...prev, index: nextIndex } : null))
        }
      />
    </div>
  );
}
