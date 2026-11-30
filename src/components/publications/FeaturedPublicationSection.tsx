import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Download, Maximize2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  getLocalizedText,
  resolvePublishedTranslation,
} from '../../i18n/formatters';
import type { PublicationItem } from '../../types';
import { triggerPublicationPrototypePdfDownload } from '../../utils/prototypePdf';
import { BiDiText } from '../common/BiDiText';
import { BookCoverArt } from '../common/BookCoverArt';
import { SectionHeader } from '../common/SectionHeader';

interface FeaturedPublicationSectionProps {
  publication: PublicationItem;
  onInspectCover?: (publication: PublicationItem) => void;
}

/**
 * Editorial spotlight for a featured publication volume on the Publications catalogue page.
 */
export function FeaturedPublicationSection({
  publication,
  onInspectCover,
}: FeaturedPublicationSectionProps) {
  const { language, t } = useLanguage();
  const [downloaded, setDownloaded] = useState(false);

  const resolved = resolvePublishedTranslation(publication, language);
  if (!resolved) return null;

  const articleDir = resolved.resolvedLanguage === 'ur' ? 'rtl' : 'ltr';
  const articleScriptClass =
    resolved.resolvedLanguage === 'ur' ? 'urdu-script' : 'latin-script';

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
    setDownloaded(true);
    window.setTimeout(() => setDownloaded(false), 4500);
  };

  return (
    <section
      aria-labelledby="featured-publication-heading"
      className="bg-[#FFFFFF] border-b border-[#E4DFD3] py-12 sm:py-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <SectionHeader
          kicker={t.publications.featuredKicker}
          title={t.publications.featuredHeading}
          headingId="featured-publication-heading"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Book Cover Showcase Frame */}
          <div className="lg:col-span-4 bg-[#FAF8F3] border border-[#E4DFD3] border-t-2 border-t-[#C5A46D] p-5 sm:p-6 space-y-4">
            <div className="max-w-[240px] mx-auto shadow-sm">
              <BookCoverArt publication={publication} />
            </div>

            <div className="pt-3 border-t border-[#E4DFD3] flex items-center justify-between gap-2 text-xs text-[#52606D] tabular-nums">
              <BiDiText dir="ltr" className="latin-script font-medium text-[#202A25]">
                {publication.isbnOrCatalogNo}
              </BiDiText>
              <span>
                <BiDiText dir="ltr">{publication.pagesCount}</BiDiText>{' '}
                {t.publications.pagesUnit}
              </span>
            </div>

            {publication.featuredImage && onInspectCover && (
              <button
                type="button"
                onClick={() => onInspectCover(publication)}
                className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-medium bg-[#FFFFFF] border border-[#E4DFD3] text-[#202A25] hover:border-[#14532D] hover:text-[#14532D] transition-colors cursor-pointer rounded-xs"
              >
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.publications.inspectCover}</span>
              </button>
            )}
          </div>

          {/* Editorial Volume Overview */}
          <div className="lg:col-span-8 bg-[#FAF8F3] border border-[#E4DFD3] p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#52606D] tabular-nums pb-4 border-b border-[#E4DFD3]">
              <span className="font-semibold text-[#8A6B38]">
                {getLocalizedText(publication.category.name, language)}
              </span>
              <span aria-hidden="true">·</span>
              <BiDiText dir="ltr" className="font-medium text-[#202A25]">
                {publication.publicationYear}
              </BiDiText>
              <span aria-hidden="true">·</span>
              <span>{getLocalizedText(publication.bookLanguage, language)}</span>
              {publication.editionLabel && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{getLocalizedText(publication.editionLabel, language)}</span>
                </>
              )}
            </div>

            <div className="space-y-3">
              <h3
                lang={resolved.resolvedLanguage}
                dir={articleDir}
                className={`text-2xl sm:text-3xl font-semibold text-[#202A25] text-start ${articleScriptClass}`}
              >
                <Link
                  to={`/publications/${publication.slug}`}
                  className="hover:text-[#14532D] transition-colors"
                >
                  {resolved.translation.title}
                </Link>
              </h3>

              <p
                lang={resolved.resolvedLanguage}
                dir={articleDir}
                className={`text-sm sm:text-base text-[#52606D] max-w-[66ch] text-start ${articleScriptClass}`}
              >
                {resolved.translation.summary}
              </p>
            </div>

            {/* Structured Bibliographic Summary Grid */}
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#E4DFD3] text-sm">
              <div className="bg-[#FFFFFF] border border-[#E4DFD3] p-4 space-y-1">
                <dt className="text-xs text-[#52606D]">{t.publications.authorLabel}</dt>
                <dd className="font-medium text-[#202A25]">
                  {getLocalizedText(publication.author, language)}
                </dd>
              </div>

              <div className="bg-[#FFFFFF] border border-[#E4DFD3] p-4 space-y-1">
                <dt className="text-xs text-[#52606D]">{t.publications.publisherLabel}</dt>
                <dd className="font-medium text-[#202A25]">
                  {getLocalizedText(publication.publisher, language)}
                </dd>
              </div>
            </dl>

            {/* Primary Actions (No Bookstore / Cart UI) */}
            <div className="space-y-3 pt-1">
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  to={`/publications/${publication.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#14532D] text-[#FAF8F3] text-sm font-medium hover:bg-[#0B3B2E] transition-colors rounded-xs"
                >
                  <span>{t.publications.viewBookDetails}</span>
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                </Link>

                {publication.pdfAttachment && (
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FFFFFF] border border-[#14532D]/40 text-sm font-medium text-[#14532D] hover:bg-[#14532D] hover:text-[#FAF8F3] transition-colors cursor-pointer rounded-xs"
                  >
                    {downloaded ? (
                      <Check className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Download className="h-4 w-4" aria-hidden="true" />
                    )}
                    <span>{t.publications.downloadAuthorizedPdf}</span>
                    <BiDiText dir="ltr" className="text-xs opacity-80">
                      ({publication.pdfAttachment.fileSizeLabel})
                    </BiDiText>
                  </button>
                )}
              </div>

              {downloaded && (
                <p className="text-xs text-[#14532D]" role="status">
                  {t.publications.pdfDownloadedNote}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
