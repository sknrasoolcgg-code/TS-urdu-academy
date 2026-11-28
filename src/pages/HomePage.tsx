import { useCallback, useEffect, useState } from 'react';
import type {
  AnnouncementItem,
  EventItem,
  GalleryAlbum,
  HomePagePayload,
  LiteraryPiece,
  MediaAsset,
  NewsItem,
  PublicationItem,
} from '../types';
import { useLanguage } from '../context/LanguageContext';
import { portalService } from '../services/portalService';
import {
  formatDisplayDate,
  getLocalizedText,
  resolvePublishedTranslation,
} from '../i18n/formatters';
import { HeroSection } from '../components/home/HeroSection';
import { AnnouncementsNewsSection } from '../components/home/AnnouncementsNewsSection';
import { UpcomingEventsSection } from '../components/home/UpcomingEventsSection';
import { PublicationsSection } from '../components/home/PublicationsSection';
import { UrduLiteratureSection } from '../components/home/UrduLiteratureSection';
import { ActivitiesAwardsSection } from '../components/home/ActivitiesAwardsSection';
import { GalleryPreviewSection } from '../components/home/GalleryPreviewSection';
import {
  ContentDetailModal,
  type DetailModalPayload,
} from '../components/common/ContentDetailModal';
import { LightboxModal } from '../components/common/LightboxModal';

export function HomePage() {
  const { language, t } = useLanguage();
  const [data, setData] = useState<HomePagePayload | null>(null);
  const [error, setError] = useState(false);
  const [detailItem, setDetailItem] = useState<DetailModalPayload | null>(null);
  const [lightboxState, setLightboxState] = useState<{
    images: MediaAsset[];
    index: number;
    albumTitle: string;
  } | null>(null);

  const loadData = useCallback(() => {
    setError(false);
    portalService
      .getHomePageData()
      .then((payload) => setData(payload))
      .catch(() => setError(true));
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const openNews = (item: NewsItem) => {
    const resolved = resolvePublishedTranslation(item, language);
    if (!resolved) return;
    setDetailItem({
      kicker: getLocalizedText(item.category.name, language),
      title: resolved.translation.title,
      summary: resolved.translation.summary,
      body: resolved.translation.body,
      metadataLine: [
        getLocalizedText(item.authorLabel, language),
        formatDisplayDate(item.publishedDate, language),
        `${item.readTimeMinutes} ${t.home.minRead}`,
      ],
      imageUrl: item.featuredImage?.url,
      imageAlt: item.featuredImage ? getLocalizedText(item.featuredImage.alt, language) : undefined,
      resolvedLanguage: resolved.resolvedLanguage,
      isFallback: resolved.isFallback,
      attachments: item.attachments,
    });
  };

  const openAnnouncement = (item: AnnouncementItem) => {
    const resolved = resolvePublishedTranslation(item, language);
    if (!resolved) return;
    const meta = [formatDisplayDate(item.announcementDate, language)];
    if (item.expiryDate) {
      meta.push(`${t.home.expiresPrefix} ${formatDisplayDate(item.expiryDate, language)}`);
    }
    setDetailItem({
      kicker: getLocalizedText(item.category.name, language),
      title: resolved.translation.title,
      summary: resolved.translation.summary,
      body: resolved.translation.body,
      metadataLine: meta,
      referenceLabel: t.home.refPrefix,
      referenceNumber: item.referenceNumber,
      resolvedLanguage: resolved.resolvedLanguage,
      isFallback: resolved.isFallback,
      attachments: item.attachments,
    });
  };

  const openEvent = (item: EventItem) => {
    const resolved = resolvePublishedTranslation(item, language);
    if (!resolved) return;
    setDetailItem({
      kicker: getLocalizedText(item.category.name, language),
      title: resolved.translation.title,
      summary: resolved.translation.summary,
      body: item.registrationNote
        ? `${resolved.translation.body}\n\n${getLocalizedText(item.registrationNote, language)}`
        : resolved.translation.body,
      metadataLine: [
        formatDisplayDate(item.eventDate, language),
        item.isUpcoming ? t.home.upcomingLabel : t.home.pastLabel,
      ],
      schedule: `${formatDisplayDate(item.eventDate, language)} · ${getLocalizedText(
        item.eventTime,
        language
      )}`,
      venue: getLocalizedText(item.venue, language),
      imageUrl: item.featuredImage?.url,
      imageAlt: item.featuredImage ? getLocalizedText(item.featuredImage.alt, language) : undefined,
      resolvedLanguage: resolved.resolvedLanguage,
      isFallback: resolved.isFallback,
    });
  };

  const openPublication = (item: PublicationItem) => {
    const resolved = resolvePublishedTranslation(item, language);
    if (!resolved) return;
    setDetailItem({
      kicker: getLocalizedText(item.category.name, language),
      title: resolved.translation.title,
      summary: resolved.translation.summary,
      body: resolved.translation.body,
      metadataLine: [
        `${t.home.authorLabel}: ${getLocalizedText(item.author, language)}`,
        `${t.home.yearLabel}: ${item.publicationYear}`,
        `${item.pagesCount} ${t.home.pagesLabel}`,
        getLocalizedText(item.bookLanguage, language),
      ],
      referenceLabel: t.home.catalogNoLabel,
      referenceNumber: item.isbnOrCatalogNo,
      imageUrl: item.featuredImage?.url,
      imageAlt: item.featuredImage ? getLocalizedText(item.featuredImage.alt, language) : undefined,
      resolvedLanguage: resolved.resolvedLanguage,
      isFallback: resolved.isFallback,
      attachments: item.pdfAttachment ? [item.pdfAttachment] : undefined,
    });
  };

  const openLiteraryPiece = (item: LiteraryPiece) => {
    const resolved = resolvePublishedTranslation(item, language);
    if (!resolved) return;
    setDetailItem({
      kicker: getLocalizedText(item.category.name, language),
      title: resolved.translation.title,
      summary: resolved.translation.summary,
      body: resolved.translation.body,
      metadataLine: [
        getLocalizedText(item.writerName, language),
        getLocalizedText(item.eraOrContext, language),
      ],
      coupletUrdu: item.featuredCoupletUrdu,
      coupletEnglish: item.featuredCoupletEnglish,
      resolvedLanguage: resolved.resolvedLanguage,
      isFallback: resolved.isFallback,
    });
  };

  const openAlbumLightbox = (album: GalleryAlbum) => {
    setLightboxState({
      images: album.images.map((img) => img.media),
      index: 0,
      albumTitle: getLocalizedText(album.title, language),
    });
  };

  if (error) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-4">
        <p className="font-display text-xl text-[#202A25]">{t.states.errorTitle}</p>
        <button
          type="button"
          onClick={loadData}
          className="px-5 py-2.5 bg-[#14532D] text-[#FAF8F3] text-sm font-medium rounded-xs cursor-pointer"
        >
          {t.states.retry}
        </button>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center text-sm text-[#52606D]">
        {t.states.loading}
      </div>
    );
  }

  return (
    <>
      <HeroSection hero={data.heroFeature} />

      <AnnouncementsNewsSection
        news={data.latestNews}
        announcements={data.featuredAnnouncements}
        onSelectNews={openNews}
        onSelectAnnouncement={openAnnouncement}
      />

      <UpcomingEventsSection events={data.upcomingEvents} onSelectEvent={openEvent} />

      <PublicationsSection
        publications={data.featuredPublications}
        onSelectPublication={openPublication}
      />

      <UrduLiteratureSection
        pieces={data.featuredLiterature}
        onSelectPiece={openLiteraryPiece}
      />

      <ActivitiesAwardsSection activities={data.activities} awards={data.awards} />

      <GalleryPreviewSection
        albums={data.galleryAlbums}
        importantLinks={data.siteSettings.importantLinks}
        onOpenAlbumLightbox={openAlbumLightbox}
      />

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
    </>
  );
}
