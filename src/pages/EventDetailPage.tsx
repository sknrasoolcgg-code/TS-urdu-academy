import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Camera,
  Check,
  Clock,
  Info,
  Link2,
  MapPin,
  Maximize2,
  Ticket,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  formatDisplayDate,
  getLocalizedText,
  getPublishedLanguages,
  resolvePublishedTranslation,
} from '../i18n/formatters';
import { portalService } from '../services/portalService';
import type { EventDetailPayload, EventItem, MediaAsset } from '../types';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { LanguageSwitcher } from '../components/common/LanguageSwitcher';
import { LightboxModal } from '../components/common/LightboxModal';
import { SafeImage } from '../components/common/SafeImage';
import { EventPosterFrame } from '../components/events/EventPosterFrame';
import { RelatedEventsSection } from '../components/events/RelatedEventsSection';

interface LightboxSession {
  images: MediaAsset[];
  title: string;
  index: number;
}

export function EventDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { language, t } = useLanguage();

  const [payload, setPayload] = useState<EventDetailPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [lightbox, setLightbox] = useState<LightboxSession | null>(null);

  const loadEvent = useCallback(async () => {
    if (!slug) {
      setNotFound(true);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(false);
    setNotFound(false);
    setLightbox(null);
    try {
      const result = await portalService.getEventBySlug(slug);
      if (!result) {
        setNotFound(true);
        setPayload(null);
      } else {
        setPayload(result);
      }
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    void loadEvent();
  }, [loadEvent]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleInspectRelatedPoster = (eventItem: EventItem) => {
    const posterMedia = eventItem.poster ?? eventItem.featuredImage;
    if (!posterMedia) return;
    const resolvedItem = resolvePublishedTranslation(eventItem, language);
    setLightbox({
      images: [posterMedia],
      title: resolvedItem?.translation.title ?? eventItem.slug,
      index: 0,
    });
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div className="inline-block h-8 w-8 border-2 border-[#14532D] border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-sm text-[#52606D]">{t.states.loading}</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-4">
        <p className="text-lg font-semibold text-[#202A25]">{t.states.errorTitle}</p>
        <button
          type="button"
          onClick={() => void loadEvent()}
          className="px-5 py-2.5 bg-[#14532D] text-[#FAF8F3] text-sm font-medium hover:bg-[#0B3B2E] transition-colors cursor-pointer"
        >
          {t.states.retry}
        </button>
      </div>
    );
  }

  if (notFound || !payload) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center space-y-5">
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#202A25]">
          {t.events.notFoundTitle}
        </h1>
        <p className="text-sm sm:text-base text-[#52606D]">{t.events.notFoundDesc}</p>
        <Link
          to="/events"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#14532D] text-[#FAF8F3] text-sm font-medium hover:bg-[#0B3B2E] transition-colors"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          <span>{t.events.backToCalendar}</span>
        </Link>
      </div>
    );
  }

  const { event, relatedEvents } = payload;
  const resolved = resolvePublishedTranslation(event, language);
  if (!resolved) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center space-y-5">
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#202A25]">
          {t.events.notFoundTitle}
        </h1>
        <Link
          to="/events"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#14532D] text-[#FAF8F3] text-sm font-medium hover:bg-[#0B3B2E] transition-colors"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          <span>{t.events.backToCalendar}</span>
        </Link>
      </div>
    );
  }

  const articleDir = resolved.resolvedLanguage === 'ur' ? 'rtl' : 'ltr';
  const articleScriptClass =
    resolved.resolvedLanguage === 'ur' ? 'urdu-script' : 'latin-script';
  const formattedDate = formatDisplayDate(event.eventDate, language);
  const categoryName = getLocalizedText(event.category.name, language);
  const statusText = event.isUpcoming ? t.home.upcomingLabel : t.home.pastLabel;

  const publishedLangs = getPublishedLanguages(event);
  const editionsSummary =
    publishedLangs.length === 2
      ? t.news.bilingualAvailable
      : publishedLangs[0] === 'ur'
      ? t.news.urduEditionOnly
      : t.news.englishEditionOnly;

  const paragraphs = resolved.translation.body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  const posterMedia = event.poster ?? event.featuredImage;

  const openLightbox = (images: MediaAsset[], startIndex = 0) => {
    if (images.length === 0) return;
    setLightbox({
      images,
      title: resolved.translation.title,
      index: startIndex,
    });
  };

  return (
    <article className="bg-[#FFFFFF]">
      {/* Dark Institutional Event Masthead */}
      <header className="bg-[#0B3B2E] text-[#FAF8F3] border-b border-[#C5A46D]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-10 sm:pb-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Breadcrumbs
              ariaLabel={t.news.breadcrumbLabel}
              variant="dark"
              items={[
                { label: t.nav.home, to: '/' },
                { label: t.nav.events, to: '/events' },
                {
                  label: resolved.translation.title,
                  lang: resolved.resolvedLanguage,
                  dir: articleDir,
                },
              ]}
            />
            <div className="mb-5">
              <LanguageSwitcher surface="dark" />
            </div>
          </div>

          <div className="max-w-4xl space-y-4">
            {/* Inline Programme Metadata */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#FAF8F3]/80 tabular-nums">
              <Link
                to={`/events?category=${encodeURIComponent(event.category.slug)}`}
                className="font-medium text-[#C5A46D] hover:underline"
              >
                {categoryName}
              </Link>
              <span aria-hidden="true">·</span>
              <time dateTime={event.eventDate}>{formattedDate}</time>
              <span aria-hidden="true">·</span>
              <span>{statusText}</span>
            </div>

            <h1
              lang={resolved.resolvedLanguage}
              dir={articleDir}
              className={`text-2xl sm:text-4xl lg:text-[2.5rem] font-semibold text-[#FAF8F3] text-start ${articleScriptClass}`}
            >
              {resolved.translation.title}
            </h1>

            <p
              lang={resolved.resolvedLanguage}
              dir={articleDir}
              className={`text-sm sm:text-base lg:text-lg text-[#FAF8F3]/85 max-w-[66ch] text-start ${articleScriptClass}`}
            >
              {resolved.translation.summary}
            </p>
          </div>
        </div>
      </header>

      {/* Main Content + Poster & Event Record Rail */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Primary Reading & Gallery Column */}
          <div className="lg:col-span-8 space-y-8">
            {/* Configurable Sample Schedule Note */}
            <div
              role="note"
              className="bg-[#FAF8F3] border border-[#E4DFD3] p-4 sm:p-5 flex items-start gap-3"
            >
              <Info
                className="h-5 w-5 text-[#8A6B38] shrink-0 mt-0.5"
                strokeWidth={1.75}
                aria-hidden="true"
              />
              <p className="text-xs sm:text-sm text-[#52606D]">
                {t.events.scheduleDisclaimer}
              </p>
            </div>

            {/* Fallback Language Notice when independent translation is in DRAFT */}
            {resolved.isFallback && (
              <div
                role="note"
                className="bg-[#FAF8F3] border border-[#E4DFD3] p-4 sm:p-5 flex items-start gap-3"
              >
                <Info
                  className="h-5 w-5 text-[#8A6B38] shrink-0 mt-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <p className="text-xs sm:text-sm text-[#52606D]">
                  {resolved.resolvedLanguage === 'en'
                    ? t.language.fallbackToEnglish
                    : t.language.fallbackToUrdu}
                </p>
              </div>
            )}

            {/* Featured Event Photograph */}
            {event.featuredImage && (
              <figure className="bg-[#FAF8F3] border border-[#E4DFD3] p-2.5 sm:p-3">
                <button
                  type="button"
                  onClick={() => openLightbox([event.featuredImage!], 0)}
                  aria-label={`${t.events.inspectPoster}: ${resolved.translation.title}`}
                  className="block w-full aspect-[16/9] overflow-hidden bg-[#0B3B2E] group cursor-pointer"
                >
                  <SafeImage
                    src={event.featuredImage.url}
                    alt={getLocalizedText(event.featuredImage.alt, language)}
                    fallbackTitle={resolved.translation.title}
                    priority
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </button>
                {event.featuredImage.caption && (
                  <figcaption className="pt-3 px-2 pb-1 text-xs sm:text-sm text-[#52606D] border-t border-[#E4DFD3] mt-3">
                    {getLocalizedText(event.featuredImage.caption, language)}
                  </figcaption>
                )}
              </figure>
            )}

            {/* Full Event Programme Description */}
            <div
              lang={resolved.resolvedLanguage}
              dir={articleDir}
              className={`space-y-6 text-base sm:text-[1.0625rem] text-[#202A25] max-w-[66ch] text-start ${articleScriptClass}`}
            >
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Participation / Registration Note */}
            {event.registrationNote && (
              <div className="bg-[#FAF8F3] border border-[#E4DFD3] p-5 sm:p-6 space-y-2">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#202A25]">
                  <Ticket
                    className="h-4 w-4 text-[#14532D] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{t.events.registrationLabel}</span>
                </div>
                <p className="text-sm text-[#52606D]">
                  {getLocalizedText(event.registrationNote, language)}
                </p>
              </div>
            )}

            {/* Event Photographs Gallery */}
            {event.gallery.length > 0 && (
              <section
                aria-labelledby="event-gallery-heading"
                className="pt-8 border-t border-[#E4DFD3] space-y-6"
              >
                <div className="flex flex-wrap items-end justify-between gap-3">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-[#8A6B38] tracking-wide">
                      {t.events.galleryKicker}
                    </p>
                    <h2
                      id="event-gallery-heading"
                      className="text-xl sm:text-2xl font-semibold text-[#202A25]"
                    >
                      {t.events.galleryHeading}
                    </h2>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-xs text-[#52606D] tabular-nums">
                    <Camera className="h-4 w-4 text-[#8A6B38]" aria-hidden="true" />
                    <bdi dir="ltr">{event.gallery.length}</bdi> {t.home.photosCount}
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {event.gallery.map((media, idx) => (
                    <figure
                      key={media.id}
                      className="bg-[#FAF8F3] border border-[#E4DFD3] group overflow-hidden flex flex-col"
                    >
                      <button
                        type="button"
                        onClick={() => openLightbox(event.gallery, idx)}
                        aria-label={getLocalizedText(media.alt, language)}
                        className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B3B2E] cursor-pointer text-start"
                      >
                        <SafeImage
                          src={media.url}
                          alt={getLocalizedText(media.alt, language)}
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                        <span className="absolute bottom-2.5 end-2.5 h-8 w-8 inline-flex items-center justify-center bg-[#0B3B2E]/85 text-[#FAF8F3] border border-[#FAF8F3]/20 opacity-90 group-hover:opacity-100 transition-opacity">
                          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </button>
                      {media.caption && (
                        <figcaption className="p-3 text-xs text-[#52606D] border-t border-[#E4DFD3]">
                          {getLocalizedText(media.caption, language)}
                        </figcaption>
                      )}
                    </figure>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Right/End Sidebar: Official Event Poster & Structured Event Information */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Official Event Poster */}
            {posterMedia && (
              <div className="space-y-2.5">
                <h2 className="text-base font-semibold text-[#202A25]">
                  {t.events.posterHeading}
                </h2>
                <EventPosterFrame
                  poster={posterMedia}
                  eventTitle={resolved.translation.title}
                  dateLabel={formattedDate}
                  categoryLabel={categoryName}
                  onInspect={() => openLightbox([posterMedia], 0)}
                />
              </div>
            )}

            {/* Structured Event Record Table */}
            <div className="bg-[#FAF8F3] border border-[#E4DFD3]">
              <div className="px-5 py-4 border-b border-[#E4DFD3] bg-[#F2EEE4]/70">
                <h2 className="text-base font-semibold text-[#202A25]">
                  {t.events.eventRecordHeading}
                </h2>
              </div>

              <dl className="divide-y divide-[#E4DFD3] text-sm">
                <div className="px-5 py-3.5 space-y-1">
                  <dt className="flex items-center gap-1.5 text-xs text-[#52606D]">
                    <Calendar className="h-3.5 w-3.5 text-[#14532D]" aria-hidden="true" />
                    <span>{t.events.dateLabel}</span>
                  </dt>
                  <dd className="font-medium text-[#202A25] tabular-nums">
                    <time dateTime={event.eventDate}>{formattedDate}</time>
                  </dd>
                </div>

                <div className="px-5 py-3.5 space-y-1">
                  <dt className="flex items-center gap-1.5 text-xs text-[#52606D]">
                    <Clock className="h-3.5 w-3.5 text-[#14532D]" aria-hidden="true" />
                    <span>{t.events.timeLabel}</span>
                  </dt>
                  <dd className="font-medium text-[#202A25]">
                    {getLocalizedText(event.eventTime, language)}
                  </dd>
                </div>

                <div className="px-5 py-3.5 space-y-1">
                  <dt className="flex items-center gap-1.5 text-xs text-[#52606D]">
                    <MapPin className="h-3.5 w-3.5 text-[#14532D]" aria-hidden="true" />
                    <span>{t.events.venueLabel}</span>
                  </dt>
                  <dd className="font-medium text-[#202A25]">
                    {getLocalizedText(event.venue, language)}
                  </dd>
                </div>

                <div className="px-5 py-3.5 space-y-1">
                  <dt className="text-xs text-[#52606D]">{t.news.categoryMetaLabel}</dt>
                  <dd className="font-medium text-[#14532D]">
                    <Link
                      to={`/events?category=${encodeURIComponent(event.category.slug)}`}
                      className="hover:underline"
                    >
                      {categoryName}
                    </Link>
                  </dd>
                </div>

                <div className="px-5 py-3.5 space-y-1">
                  <dt className="text-xs text-[#52606D]">{t.events.statusLabel}</dt>
                  <dd
                    className={
                      event.isUpcoming
                        ? 'font-medium text-[#14532D]'
                        : 'font-medium text-[#52606D]'
                    }
                  >
                    {statusText}
                  </dd>
                </div>

                <div className="px-5 py-3.5 space-y-1">
                  <dt className="text-xs text-[#52606D]">{t.news.editionsLabel}</dt>
                  <dd className="font-medium text-[#202A25]">{editionsSummary}</dd>
                </div>
              </dl>
            </div>

            {/* Utility Actions */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => void handleCopyLink()}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#FFFFFF] border border-[#E4DFD3] text-[#202A25] hover:border-[#14532D] hover:text-[#14532D] transition-colors cursor-pointer rounded-xs"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#14532D]" aria-hidden="true" />
                    <span>{t.news.linkCopied}</span>
                  </>
                ) : (
                  <>
                    <Link2 className="h-4 w-4" aria-hidden="true" />
                    <span>{t.news.copyLink}</span>
                  </>
                )}
              </button>

              <Link
                to="/events"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#14532D] text-[#FAF8F3] hover:bg-[#0B3B2E] transition-colors rounded-xs"
              >
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                <span>{t.events.backToCalendar}</span>
              </Link>
            </div>
          </aside>
        </div>
      </div>

      {/* Related Cultural Programmes */}
      <RelatedEventsSection
        items={relatedEvents}
        onInspectPoster={handleInspectRelatedPoster}
      />

      {/* Full-Screen Poster & Event Photograph Lightbox */}
      <LightboxModal
        images={lightbox?.images ?? []}
        currentIndex={lightbox ? lightbox.index : null}
        albumTitle={lightbox?.title}
        onClose={() => setLightbox(null)}
        onNavigate={(nextIndex) =>
          setLightbox((prev) => (prev ? { ...prev, index: nextIndex } : null))
        }
      />
    </article>
  );
}
