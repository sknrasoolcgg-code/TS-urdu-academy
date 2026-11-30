import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  Check,
  Copy,
  Download,
  FileText,
  Info,
  Maximize2,
  ShieldCheck,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  getLocalizedText,
  getPublishedLanguages,
  resolvePublishedTranslation,
} from '../i18n/formatters';
import { portalService } from '../services/portalService';
import type { MediaAsset, PublicationDetailPayload } from '../types';
import { triggerPublicationPrototypePdfDownload } from '../utils/prototypePdf';
import { BiDiText } from '../components/common/BiDiText';
import { BookCoverArt } from '../components/common/BookCoverArt';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { LanguageSwitcher } from '../components/common/LanguageSwitcher';
import { LightboxModal } from '../components/common/LightboxModal';
import { RelatedPublicationsSection } from '../components/publications/RelatedPublicationsSection';

export function PublicationDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { language, t } = useLanguage();

  const [payload, setPayload] = useState<PublicationDetailPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState(false);
  const [copiedCatalogNo, setCopiedCatalogNo] = useState(false);
  const [pdfDownloaded, setPdfDownloaded] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<MediaAsset | null>(null);

  const loadPublication = useCallback(async () => {
    if (!slug) {
      setNotFound(true);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(false);
    setNotFound(false);
    setPdfDownloaded(false);
    setLightboxImage(null);
    try {
      const result = await portalService.getPublicationBySlug(slug);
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
    void loadPublication();
  }, [loadPublication]);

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
          onClick={() => void loadPublication()}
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
          {t.publications.notFoundTitle}
        </h1>
        <p className="text-sm sm:text-base text-[#52606D]">
          {t.publications.notFoundDesc}
        </p>
        <Link
          to="/publications"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#14532D] text-[#FAF8F3] text-sm font-medium hover:bg-[#0B3B2E] transition-colors"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          <span>{t.publications.backToCatalogue}</span>
        </Link>
      </div>
    );
  }

  const { publication, relatedPublications } = payload;
  const resolved = resolvePublishedTranslation(publication, language);
  if (!resolved) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center space-y-5">
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#202A25]">
          {t.publications.notFoundTitle}
        </h1>
        <Link
          to="/publications"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#14532D] text-[#FAF8F3] text-sm font-medium hover:bg-[#0B3B2E] transition-colors"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          <span>{t.publications.backToCatalogue}</span>
        </Link>
      </div>
    );
  }

  const articleDir = resolved.resolvedLanguage === 'ur' ? 'rtl' : 'ltr';
  const articleScriptClass =
    resolved.resolvedLanguage === 'ur' ? 'urdu-script' : 'latin-script';
  const categoryName = getLocalizedText(publication.category.name, language);
  const publishedLangs = getPublishedLanguages(publication);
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

  const handleCopyCatalogNumber = async () => {
    try {
      await navigator.clipboard.writeText(publication.isbnOrCatalogNo);
      setCopiedCatalogNo(true);
      window.setTimeout(() => setCopiedCatalogNo(false), 2500);
    } catch {
      setCopiedCatalogNo(false);
    }
  };

  const handleDownloadPdf = () => {
    if (!publication.pdfAttachment) return;
    triggerPublicationPrototypePdfDownload({
      fileName: publication.pdfAttachment.fileName,
      catalogNumber: publication.isbnOrCatalogNo,
      title: publication.translations.en?.title ?? resolved.translation.title,
      author: publication.author.en,
      publisher: publication.publisher.en,
      publicationYear: publication.publicationYear,
      category: publication.category.name.en,
      bookLanguage: publication.bookLanguage.en,
      pagesCount: publication.pagesCount,
      summary: publication.translations.en?.summary ?? resolved.translation.summary,
    });
    setPdfDownloaded(true);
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
                { label: t.nav.publications, to: '/publications' },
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
            {/* Inline Bibliographic Metadata */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#FAF8F3]/80 tabular-nums">
              <Link
                to={`/publications?category=${encodeURIComponent(publication.category.slug)}`}
                className="font-medium text-[#C5A46D] hover:underline"
              >
                {categoryName}
              </Link>
              <span aria-hidden="true">·</span>
              <BiDiText dir="ltr">{publication.publicationYear}</BiDiText>
              <span aria-hidden="true">·</span>
              <span>{getLocalizedText(publication.bookLanguage, language)}</span>
              <span aria-hidden="true">·</span>
              <BiDiText dir="ltr" className="latin-script">
                {publication.isbnOrCatalogNo}
              </BiDiText>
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

      {/* Main Content + Book Cover & Bibliographic Record Rail */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Primary Reading & Authorized PDF Column */}
          <div className="lg:col-span-8 space-y-8">
            {/* Configurable Sample Catalogue Note */}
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
                {t.publications.catalogueDisclaimer}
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

            {/* Full Book Description / Synopsis */}
            <section aria-labelledby="publication-synopsis-heading" className="space-y-5">
              <h2
                id="publication-synopsis-heading"
                className="text-xl sm:text-2xl font-semibold text-[#202A25] pb-3 border-b border-[#E4DFD3]"
              >
                {t.publications.synopsisHeading}
              </h2>

              <div
                lang={resolved.resolvedLanguage}
                dir={articleDir}
                className={`space-y-5 text-base sm:text-[1.0625rem] text-[#202A25] max-w-[66ch] text-start ${articleScriptClass}`}
              >
                {paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>

            {/* Authorized PDF Download Section OR Library Reference Notice */}
            {publication.pdfAttachment ? (
              <section
                aria-labelledby="authorized-pdf-heading"
                className="bg-[#FAF8F3] border border-[#E4DFD3] border-t-2 border-t-[#14532D] p-6 sm:p-7 space-y-5"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#14532D]">
                    <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t.publications.authorizedPdfBadge}</span>
                  </div>
                  <h2
                    id="authorized-pdf-heading"
                    className="text-lg sm:text-xl font-semibold text-[#202A25]"
                  >
                    {t.publications.authorizedPdfHeading}
                  </h2>
                </div>

                {publication.pdfAuthorizationNote && (
                  <p className="text-sm text-[#52606D]">
                    {getLocalizedText(publication.pdfAuthorizationNote, language)}
                  </p>
                )}

                <div className="bg-[#FFFFFF] border border-[#E4DFD3] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  <div className="flex items-start gap-3 min-w-0">
                    <FileText
                      className="h-5 w-5 text-[#14532D] shrink-0 mt-0.5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <div className="min-w-0 space-y-0.5">
                      <p className="text-sm font-semibold text-[#202A25]">
                        {getLocalizedText(publication.pdfAttachment.label, language)}
                      </p>
                      <p className="text-xs text-[#52606D] tabular-nums">
                        <BiDiText dir="ltr" className="latin-script">
                          {publication.pdfAttachment.fileName}
                        </BiDiText>{' '}
                        ·{' '}
                        <BiDiText dir="ltr" className="latin-script">
                          {publication.pdfAttachment.fileSizeLabel}
                        </BiDiText>
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-[#14532D] text-[#FAF8F3] text-sm font-medium hover:bg-[#0B3B2E] transition-colors cursor-pointer whitespace-nowrap shrink-0 rounded-xs"
                  >
                    {pdfDownloaded ? (
                      <Check className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Download className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>{t.publications.downloadAuthorizedPdf}</span>
                  </button>
                </div>

                {pdfDownloaded && (
                  <p
                    role="status"
                    className="text-xs sm:text-sm text-[#14532D] pt-1"
                  >
                    {t.publications.pdfDownloadedNote}
                  </p>
                )}

                <p className="text-xs text-[#52606D] pt-3 border-t border-[#E4DFD3]">
                  {t.publications.nonCommercialPolicyNote}
                </p>
              </section>
            ) : (
              <section
                aria-labelledby="reference-volume-heading"
                className="bg-[#FAF8F3] border border-[#E4DFD3] p-6 sm:p-7 space-y-3"
              >
                <div className="flex items-center gap-2 text-[#202A25]">
                  <BookOpen
                    className="h-5 w-5 text-[#8A6B38] shrink-0"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <h2
                    id="reference-volume-heading"
                    className="text-lg font-semibold"
                  >
                    {t.publications.referenceOnlyHeading}
                  </h2>
                </div>
                <p className="text-sm text-[#52606D]">
                  {t.publications.referenceOnlyNote}
                </p>
                <p className="text-xs text-[#52606D] pt-3 border-t border-[#E4DFD3]">
                  {t.publications.nonCommercialPolicyNote}
                </p>
              </section>
            )}
          </div>

          {/* End Sidebar: Book Cover Art & Complete Bibliographic Record */}
          <aside className="lg:col-span-4 space-y-6">
            {/* Book Cover Presentation */}
            <div className="bg-[#FAF8F3] border border-[#E4DFD3] border-t-2 border-t-[#C5A46D] p-5 sm:p-6 space-y-4">
              <div className="max-w-[240px] mx-auto shadow-sm">
                <BookCoverArt publication={publication} />
              </div>

              {publication.featuredImage && (
                <button
                  type="button"
                  onClick={() => setLightboxImage(publication.featuredImage ?? null)}
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#FFFFFF] border border-[#E4DFD3] text-[#202A25] hover:border-[#14532D] hover:text-[#14532D] transition-colors cursor-pointer rounded-xs"
                >
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.publications.inspectCover}</span>
                </button>
              )}
            </div>

            {/* Structured Bibliographic Record */}
            <div className="bg-[#FAF8F3] border border-[#E4DFD3]">
              <div className="px-5 py-4 border-b border-[#E4DFD3] bg-[#F2EEE4]/70">
                <h2 className="text-base font-semibold text-[#202A25]">
                  {t.publications.recordHeading}
                </h2>
              </div>

              <dl className="divide-y divide-[#E4DFD3] text-sm">
                <div className="px-5 py-3.5 space-y-1">
                  <dt className="text-xs text-[#52606D]">
                    {t.publications.authorLabel}
                  </dt>
                  <dd className="font-medium text-[#202A25]">
                    {getLocalizedText(publication.author, language)}
                  </dd>
                </div>

                <div className="px-5 py-3.5 space-y-1">
                  <dt className="text-xs text-[#52606D]">
                    {t.publications.publisherLabel}
                  </dt>
                  <dd className="font-medium text-[#202A25]">
                    {getLocalizedText(publication.publisher, language)}
                  </dd>
                </div>

                <div className="px-5 py-3.5 space-y-1">
                  <dt className="text-xs text-[#52606D]">
                    {t.publications.publicationYearLabel}
                  </dt>
                  <dd className="font-medium text-[#202A25] tabular-nums">
                    <Link
                      to={`/publications?year=${publication.publicationYear}`}
                      className="text-[#14532D] hover:underline"
                    >
                      <BiDiText dir="ltr">{publication.publicationYear}</BiDiText>
                    </Link>
                  </dd>
                </div>

                <div className="px-5 py-3.5 space-y-1">
                  <dt className="text-xs text-[#52606D]">
                    {t.news.categoryMetaLabel}
                  </dt>
                  <dd className="font-medium text-[#14532D]">
                    <Link
                      to={`/publications?category=${encodeURIComponent(publication.category.slug)}`}
                      className="hover:underline"
                    >
                      {categoryName}
                    </Link>
                  </dd>
                </div>

                <div className="px-5 py-3.5 space-y-1">
                  <dt className="text-xs text-[#52606D]">
                    {t.publications.languageLabel}
                  </dt>
                  <dd className="font-medium text-[#202A25]">
                    {getLocalizedText(publication.bookLanguage, language)}
                  </dd>
                </div>

                <div className="px-5 py-3.5 space-y-1">
                  <dt className="text-xs text-[#52606D]">
                    {t.publications.catalogNumberLabel}
                  </dt>
                  <dd className="font-medium text-[#202A25] tabular-nums">
                    <BiDiText dir="ltr" className="latin-script">
                      {publication.isbnOrCatalogNo}
                    </BiDiText>
                  </dd>
                </div>

                <div className="px-5 py-3.5 space-y-1">
                  <dt className="text-xs text-[#52606D]">
                    {t.publications.pagesLabel}
                  </dt>
                  <dd className="font-medium text-[#202A25] tabular-nums">
                    <BiDiText dir="ltr">{publication.pagesCount}</BiDiText>{' '}
                    {t.publications.pagesUnit}
                  </dd>
                </div>

                {publication.editionLabel && (
                  <div className="px-5 py-3.5 space-y-1">
                    <dt className="text-xs text-[#52606D]">
                      {t.publications.editionLabel}
                    </dt>
                    <dd className="font-medium text-[#202A25]">
                      {getLocalizedText(publication.editionLabel, language)}
                    </dd>
                  </div>
                )}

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
                onClick={() => void handleCopyCatalogNumber()}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#FFFFFF] border border-[#E4DFD3] text-[#202A25] hover:border-[#14532D] hover:text-[#14532D] transition-colors cursor-pointer rounded-xs"
              >
                {copiedCatalogNo ? (
                  <>
                    <Check className="h-4 w-4 text-[#14532D]" aria-hidden="true" />
                    <span>{t.publications.catalogNoCopied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>{t.publications.copyCatalogNo}</span>
                  </>
                )}
              </button>

              <Link
                to="/publications"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#14532D] text-[#FAF8F3] hover:bg-[#0B3B2E] transition-colors rounded-xs"
              >
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                <span>{t.publications.backToCatalogue}</span>
              </Link>
            </div>
          </aside>
        </div>
      </div>

      {/* Related Publications */}
      <RelatedPublicationsSection items={relatedPublications} />

      {/* Cover Image Lightbox */}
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
