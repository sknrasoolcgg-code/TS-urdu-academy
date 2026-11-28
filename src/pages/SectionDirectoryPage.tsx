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
            referenceNumber: `${t.home.refPrefix} ${match.referenceNumber}`,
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
                {language === 'en'
                  ? 'Telangana State Urdu Academy serves as an institutional platform dedicated to the preservation, study, publication, and public promotion of Urdu language, classical and contemporary literature, and Deccani cultural heritage across Telangana.'
                  : 'تلنگانہ اسٹیٹ اردو اکیڈمی تلنگانہ بھر میں اردو زبان، کلاسیکی و معاصر ادب اور دکنی تہذیبی ورثے کے تحفظ، مطالعے، اشاعت اور عوامی فروغ کے لیے وقف ایک ریاستی ادبی و ثقافتی ادارہ ہے۔'}
              </p>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-6 bg-white border border-[#E4DFD3] space-y-2.5">
                <h3 className="text-lg font-semibold text-[#14532D]">{t.directory.visionTitle}</h3>
                <p className="text-sm text-[#202A25]/85 leading-relaxed">
                  {language === 'en'
                    ? 'To nurture a vibrant, accessible, and enduring ecosystem for Urdu letters, research, and bilingual scholarship for future generations.'
                    : 'آنے والی نسلوں کے لیے اردو ادب، تحقیق اور دو لسانی علمی مکالمے کا ایک پائیدار اور ہمہ گیر ماحول استوار کرنا۔'}
                </p>
              </div>
              <div className="p-6 bg-white border border-[#E4DFD3] space-y-2.5">
                <h3 className="text-lg font-semibold text-[#14532D]">{t.directory.missionTitle}</h3>
                <p className="text-sm text-[#202A25]/85 leading-relaxed">
                  {language === 'en'
                    ? 'To support writers, libraries, educators, and cultural forums through transparent academic schemes, quality publications, and modern digital outreach.'
                    : 'شفاف تعلیمی اسکیموں، معیاری مطبوعات اور جدید ڈیجیٹل ذرائع کے توسط سے مصنفین، کتب خانوں، اساتذہ اور ادبی انجمنوں کی سرپرستی کرنا۔'}
                </p>
              </div>
            </div>

            <section className="space-y-4">
              <h2 className="text-2xl font-semibold text-[#0B3B2E]">{t.directory.administrationTitle}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                {[
                  {
                    role: { en: 'Chairperson', ur: 'صدر / چیئرپرسن' },
                    name: { en: '[Configurable in CMS]', ur: '[سی ایم ایس سے قابلِ اندراج]' },
                  },
                  {
                    role: { en: 'Director / Secretary', ur: 'ڈائریکٹر / سکریٹری' },
                    name: { en: '[Configurable in CMS]', ur: '[سی ایم ایس سے قابلِ اندراج]' },
                  },
                  {
                    role: { en: 'Editorial & Research Committee', ur: 'مجلسِ ادارت و تحقیق' },
                    name: { en: '[Configurable in CMS]', ur: '[سی ایم ایس سے قابلِ اندراج]' },
                  },
                ].map((office, idx) => (
                  <div key={idx} className="p-5 bg-white border border-[#E4DFD3] space-y-1">
                    <p className="text-xs font-medium text-[#8A6B38]">
                      {getLocalizedText(office.role, language)}
                    </p>
                    <p className="text-sm font-semibold text-[#202A25]">
                      {getLocalizedText(office.name, language)}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {section === 'news' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <input
                type="search"
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
                placeholder={t.directory.searchWithin}
                className="w-full sm:w-80 px-4 py-2.5 bg-white border border-[#E4DFD3] text-sm text-[#202A25] focus:outline-none focus:border-[#14532D]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {news
                .filter((item) => {
                  const res = resolvePublishedTranslation(item, language);
                  if (!res) return false;
                  if (!queryText.trim()) return true;
                  const q = queryText.toLowerCase();
                  return (
                    res.translation.title.toLowerCase().includes(q) ||
                    res.translation.summary.toLowerCase().includes(q)
                  );
                })
                .map((story) => {
                  const resolved = resolvePublishedTranslation(story, language);
                  if (!resolved) return null;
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
                        </div>
                        <h2 className="text-lg font-semibold text-[#202A25]">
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
                        <p className="text-sm text-[#52606D]">{resolved.translation.summary}</p>
                      </div>
                    </article>
                  );
                })}
            </div>
          </div>
        )}

        {section === 'announcements' && (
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
                        onClick={() => setCategoryFilter(slug)}
                        className={`px-3.5 py-2 text-xs font-medium rounded-xs cursor-pointer transition-colors ${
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
                value={queryText}
                onChange={(e) => setQueryText(e.target.value)}
                placeholder={t.directory.searchWithin}
                className="w-full sm:w-72 px-4 py-2 bg-white border border-[#E4DFD3] text-sm text-[#202A25] focus:outline-none focus:border-[#14532D]"
              />
            </div>

            <div className="bg-white border border-[#E4DFD3] divide-y divide-[#E4DFD3]">
              {announcements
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
                })
                .map((notice) => {
                  const resolved = resolvePublishedTranslation(notice, language);
                  if (!resolved) return null;
                  return (
                    <article
                      key={notice.id}
                      className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-[#FAF8F3]/60 transition-colors"
                    >
                      <div className="space-y-1.5 max-w-3xl">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#52606D] tabular-nums">
                          <span className="font-medium text-[#8A6B38]">
                            {getLocalizedText(notice.category.name, language)}
                          </span>
                          <span aria-hidden="true">·</span>
                          <bdi dir="ltr">{notice.referenceNumber}</bdi>
                          <span aria-hidden="true">·</span>
                          <span>{formatDisplayDate(notice.announcementDate, language)}</span>
                        </div>
                        <h2 className="text-base sm:text-lg font-semibold text-[#202A25]">
                          {resolved.translation.title}
                        </h2>
                        <p className="text-sm text-[#52606D]">{resolved.translation.summary}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setDetailItem({
                            kicker: getLocalizedText(notice.category.name, language),
                            title: resolved.translation.title,
                            summary: resolved.translation.summary,
                            body: resolved.translation.body,
                            metadataLine: [formatDisplayDate(notice.announcementDate, language)],
                            referenceNumber: `${t.home.refPrefix} ${notice.referenceNumber}`,
                            resolvedLanguage: resolved.resolvedLanguage,
                            isFallback: resolved.isFallback,
                            attachments: notice.attachments,
                          })
                        }
                        className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#14532D] text-[#FAF8F3] text-xs font-medium hover:bg-[#0B3B2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer rounded-xs self-start md:self-center"
                      >
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.home.viewNotice}</span>
                      </button>
                    </article>
                  );
                })}
            </div>
          </div>
        )}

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
                  <dd className="mt-1 text-[#202A25] latin-script tabular-nums">
                    {settings.phonePlaceholder}
                  </dd>
                </div>
                <div className="p-4">
                  <dt className="text-xs text-[#8A6B38] font-medium">{t.directory.emailLabel}</dt>
                  <dd className="mt-1 text-[#202A25] latin-script">{settings.emailPlaceholder}</dd>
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
                        required
                        value={contactForm.email}
                        onChange={(e) => setContactForm((p) => ({ ...p, email: e.target.value }))}
                        className="w-full px-3.5 py-2.5 bg-[#FAF8F3] border border-[#E4DFD3] text-sm focus:outline-none focus:border-[#14532D]"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="contact-subject" className="block text-xs font-medium text-[#202A25]">
                      {t.directory.formSubject}
                    </label>
                    <input
                      id="contact-subject"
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
                <p className="font-semibold text-[#14532D]">Phase 3 Planned Modules</p>
                <p className="text-[#52606D]">
                  Admin Dashboard, Bilingual Rich Text Editor (EN/UR), Pages, News, Announcements, Events & Publications CRUD.
                </p>
              </div>
              <div className="p-4 bg-[#FAF8F3] border border-[#E4DFD3] space-y-1">
                <p className="font-semibold text-[#14532D]">Phase 4 Planned Modules</p>
                <p className="text-[#52606D]">
                  Editorial Workflow (Draft → Review → Publish), Media Library Picker, Dynamic Menu Builder & Role-Based UI.
                </p>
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
