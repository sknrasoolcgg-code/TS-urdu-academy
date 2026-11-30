import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Check,
  Copy,
  Feather,
  Info,
  Maximize2,
  UserRound,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  formatDisplayDate,
  getLocalizedText,
  getPublishedLanguages,
  resolvePublishedTranslation,
} from '../i18n/formatters';
import { portalService } from '../services/portalService';
import type { LiteratureDetailPayload, MediaAsset } from '../types';
import { BiDiText } from '../components/common/BiDiText';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { LanguageSwitcher } from '../components/common/LanguageSwitcher';
import { LightboxModal } from '../components/common/LightboxModal';
import { SafeImage } from '../components/common/SafeImage';
import { RelatedLiteratureStrip } from '../components/literature/RelatedLiteratureStrip';
import { UrduVerseShowcase } from '../components/literature/UrduVerseShowcase';

export function LiteratureDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { language, t } = useLanguage();

  const [payload, setPayload] = useState<LiteratureDetailPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<MediaAsset | null>(null);

  const loadPiece = useCallback(async () => {
    if (!slug) {
      setNotFound(true);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(false);
    setNotFound(false);
    setLightboxImage(null);
    try {
      const result = await portalService.getLiteratureBySlug(slug);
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
    void loadPiece();
  }, [loadPiece]);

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
          onClick={() => void loadPiece()}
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
          {t.literature.notFoundTitle}
        </h1>
        <p className="text-sm sm:text-base text-[#52606D]">
          {t.literature.notFoundDesc}
        </p>
        <Link
          to="/literature"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#14532D] text-[#FAF8F3] text-sm font-medium hover:bg-[#0B3B2E] transition-colors"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          <span>{t.literature.backToLiterature}</span>
        </Link>
      </div>
    );
  }

  const { piece, relatedPieces } = payload;
  const resolved = resolvePublishedTranslation(piece, language);
  if (!resolved) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center space-y-5">
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#202A25]">
          {t.literature.notFoundTitle}
        </h1>
        <Link
          to="/literature"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#14532D] text-[#FAF8F3] text-sm font-medium hover:bg-[#0B3B2E] transition-colors"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          <span>{t.literature.backToLiterature}</span>
        </Link>
      </div>
    );
  }

  const articleDir = resolved.resolvedLanguage === 'ur' ? 'rtl' : 'ltr';
  const articleScriptClass =
    resolved.resolvedLanguage === 'ur' ? 'urdu-script' : 'latin-script';
  const categoryName = getLocalizedText(piece.category.name, language);
  const publishedLangs = getPublishedLanguages(piece);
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

  const showUrduCompanionHeading =
    Boolean(piece.urduFirst) &&
    resolved.resolvedLanguage === 'en' &&
    Boolean(piece.translations.ur?.title);

  const isProfile =
    piece.section === 'writers' ||
    piece.section === 'poets' ||
    piece.section === 'personalities';
  const isResource = piece.section === 'resources';

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(false);
    }
  };

  return (
    <article className="bg-[#FFFFFF]">
      {/* Dark Institutional Masthead */}
      <header className="bg-[#0B3B2E] text-[#FAF8F3] border-b border-[#C5A46D]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-10 sm:pb-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Breadcrumbs
              ariaLabel={t.news.breadcrumbLabel}
              variant="dark"
              items={[
                { label: t.nav.home, to: '/' },
                { label: t.nav.literature, to: '/literature' },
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
            {/* Inline Literary Metadata */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#FAF8F3]/80 tabular-nums">
              <Link
                to={`/literature?section=${encodeURIComponent(piece.section)}`}
                className="font-medium text-[#C5A46D] hover:underline"
              >
                {categoryName}
              </Link>
              {piece.literaryForm && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{getLocalizedText(piece.literaryForm, language)}</span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <time dateTime={piece.publishedDate}>
                {formatDisplayDate(piece.publishedDate, language)}
              </time>
              <span aria-hidden="true">·</span>
              <span>
                <BiDiText dir="ltr">{piece.readTimeMinutes}</BiDiText> {t.home.minRead}
              </span>
            </div>

            {showUrduCompanionHeading && piece.translations.ur?.title && (
              <p
                lang="ur"
                dir="rtl"
                className="urdu-script text-xl sm:text-2xl text-[#C5A46D] text-start"
              >
                {piece.translations.ur.title}
              </p>
            )}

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

      {/* Main Reading Column + Author & Editorial Record Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Primary Reading Column */}
          <div className="lg:col-span-8 space-y-8">
            {/* Editorial Sample Disclaimer */}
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
                {t.literature.editorialDisclaimer}
              </p>
            </div>

            {/* Fallback Language Notice */}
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

            {/* Urdu-First Verse Presentation when couplets/stanzas exist */}
            <UrduVerseShowcase
              stanzasUrdu={piece.verseStanzasUrdu}
              stanzasEnglish={piece.verseStanzasEnglish}
              featuredCoupletUrdu={piece.featuredCoupletUrdu}
              featuredCoupletEnglish={piece.featuredCoupletEnglish}
              literaryForm={
                piece.literaryForm
                  ? getLocalizedText(piece.literaryForm, language)
                  : undefined
              }
            />

            {/* Archival Literary Image where appropriate */}
            {piece.featuredImage && (
              <figure className="space-y-2.5">
                <div className="relative aspect-[16/10] bg-[#F2EEE4] border border-[#E4DFD3] overflow-hidden">
                  <SafeImage
                    src={piece.featuredImage.url}
                    alt={getLocalizedText(piece.featuredImage.alt, language)}
                    fallbackTitle={resolved.translation.title}
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxImage(piece.featuredImage ?? null)}
                    aria-label={t.publications.inspectCover}
                    className="absolute bottom-3 end-3 p-2 bg-[#0B3B2E]/85 text-[#FAF8F3] hover:bg-[#0B3B2E] transition-colors cursor-pointer rounded-xs"
                  >
                    <Maximize2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
                {piece.featuredImage.caption && (
                  <figcaption className="text-xs text-[#52606D] border-b border-[#E4DFD3] pb-2.5">
                    {getLocalizedText(piece.featuredImage.caption, language)}
                  </figcaption>
                )}
              </figure>
            )}

            {/* Editorial Prose Body */}
            <div
              lang={resolved.resolvedLanguage}
              dir={articleDir}
              className={`space-y-5 text-base sm:text-[1.0625rem] text-[#202A25] max-w-[66ch] text-start ${articleScriptClass}`}
            >
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Key Study Highlights for Literary Resources */}
            {piece.resourceHighlights && piece.resourceHighlights.length > 0 && (
              <section
                aria-labelledby="resource-highlights-heading"
                className="bg-[#FAF8F3] border border-[#E4DFD3] border-t-2 border-t-[#14532D] p-6 sm:p-7 space-y-4"
              >
                <div className="flex items-center gap-2 text-[#14532D]">
                  <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <h2
                    id="resource-highlights-heading"
                    className="text-base sm:text-lg font-semibold text-[#202A25]"
                  >
                    {t.literature.highlightsHeading}
                  </h2>
                </div>

                <ul className="divide-y divide-[#E4DFD3]">
                  {piece.resourceHighlights.map((highlight, idx) => (
                    <li
                      key={idx}
                      className="py-3 first:pt-1 last:pb-0 flex items-start gap-3 text-sm sm:text-[15px] text-[#202A25]"
                    >
                      <span
                        className="text-[#8A6B38] font-semibold tabular-nums shrink-0"
                        aria-hidden="true"
                      >
                        <BiDiText dir="ltr">0{idx + 1}.</BiDiText>
                      </span>
                      <span>{getLocalizedText(highlight, language)}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* End Sidebar: Author & Attribution Note + Editorial Record */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Author & Attribution Panel */}
            <section
              aria-labelledby="author-info-heading"
              className="bg-[#FAF8F3] border border-[#E4DFD3] border-t-2 border-t-[#C5A46D] p-5 sm:p-6 space-y-3"
            >
              <div className="flex items-center gap-2 text-xs font-semibold text-[#8A6B38]">
                {isProfile ? (
                  <UserRound className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : isResource ? (
                  <BookOpen className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <Feather className="h-4 w-4 shrink-0" aria-hidden="true" />
                )}
                <h2 id="author-info-heading">{t.literature.authorInfoHeading}</h2>
              </div>

              <div className="space-y-1">
                <p className="text-base font-semibold text-[#202A25]">
                  {getLocalizedText(piece.writerName, language)}
                </p>
                {piece.authorRole && (
                  <p className="text-xs font-medium text-[#14532D]">
                    {getLocalizedText(piece.authorRole, language)}
                  </p>
                )}
              </div>

              {piece.authorBio && (
                <p className="text-xs sm:text-sm text-[#52606D] pt-2 border-t border-[#E4DFD3]">
                  {getLocalizedText(piece.authorBio, language)}
                </p>
              )}
            </section>

            {/* Structured Editorial Record */}
            <div className="bg-[#FAF8F3] border border-[#E4DFD3]">
              <div className="px-5 py-4 border-b border-[#E4DFD3] bg-[#F2EEE4]/70">
                <h2 className="text-base font-semibold text-[#202A25]">
                  {t.literature.recordHeading}
                </h2>
              </div>

              <dl className="divide-y divide-[#E4DFD3] text-sm">
                <div className="px-5 py-3.5 space-y-1">
                  <dt className="text-xs text-[#52606D]">
                    {t.literature.sectionLabel}
                  </dt>
                  <dd className="font-medium text-[#14532D]">
                    <Link
                      to={`/literature?section=${encodeURIComponent(piece.section)}`}
                      className="hover:underline"
                    >
                      {categoryName}
                    </Link>
                  </dd>
                </div>

                <div className="px-5 py-3.5 space-y-1">
                  <dt className="text-xs text-[#52606D]">
                    {t.literature.authorLabel}
                  </dt>
                  <dd className="font-medium text-[#202A25]">
                    {getLocalizedText(piece.writerName, language)}
                  </dd>
                </div>

                {piece.literaryForm && (
                  <div className="px-5 py-3.5 space-y-1">
                    <dt className="text-xs text-[#52606D]">
                      {t.literature.formLabel}
                    </dt>
                    <dd className="font-medium text-[#202A25]">
                      {getLocalizedText(piece.literaryForm, language)}
                    </dd>
                  </div>
                )}

                <div className="px-5 py-3.5 space-y-1">
                  <dt className="text-xs text-[#52606D]">
                    {t.literature.contextLabel}
                  </dt>
                  <dd className="font-medium text-[#202A25]">
                    {getLocalizedText(piece.eraOrContext, language)}
                  </dd>
                </div>

                <div className="px-5 py-3.5 space-y-1">
                  <dt className="text-xs text-[#52606D]">
                    {t.news.publishedDateLabel}
                  </dt>
                  <dd className="font-medium text-[#202A25] tabular-nums">
                    <time dateTime={piece.publishedDate}>
                      {formatDisplayDate(piece.publishedDate, language)}
                    </time>
                  </dd>
                </div>

                <div className="px-5 py-3.5 space-y-1">
                  <dt className="text-xs text-[#52606D]">
                    {t.news.readTimeLabel}
                  </dt>
                  <dd className="font-medium text-[#202A25] tabular-nums">
                    <BiDiText dir="ltr">{piece.readTimeMinutes}</BiDiText>{' '}
                    {t.home.minRead}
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
                {copiedLink ? (
                  <>
                    <Check className="h-4 w-4 text-[#14532D]" aria-hidden="true" />
                    <span>{t.news.linkCopied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>{t.news.copyLink}</span>
                  </>
                )}
              </button>

              <Link
                to="/literature"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#14532D] text-[#FAF8F3] hover:bg-[#0B3B2E] transition-colors rounded-xs"
              >
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                <span>{t.literature.backToLiterature}</span>
              </Link>
            </div>
          </aside>
        </div>
      </div>

      {/* Further Reading in Urdu Literature */}
      <RelatedLiteratureStrip items={relatedPieces} />

      {/* Literary Image Lightbox */}
      <LightboxModal
        images={lightboxImage ? [lightboxImage] : []}
        currentIndex={lightboxImage ? 0 : null}
        albumTitle={resolved.translation.title}
        onClose={() => setLightboxImage(null)}
        onNavigate={() => undefined}
      />
    </article>
  );
}
