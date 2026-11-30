import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, Pin } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  formatDisplayDate,
  getLocalizedText,
  resolvePublishedTranslation,
} from '../../i18n/formatters';
import type { AnnouncementItem } from '../../types';
import { triggerPrototypePdfDownload } from '../../utils/prototypePdf';
import { BiDiText } from '../common/BiDiText';
import { SectionHeader } from '../common/SectionHeader';

interface FeaturedAnnouncementsSectionProps {
  items: AnnouncementItem[];
}

/**
 * Priority / Pinned institutional announcements spotlight rendered above the
 * main public notice board register.
 */
export function FeaturedAnnouncementsSection({
  items,
}: FeaturedAnnouncementsSectionProps) {
  const { language, t } = useLanguage();
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  if (items.length === 0) return null;

  const handleDownload = (item: AnnouncementItem) => {
    const primaryAttachment = item.attachments[0];
    if (!primaryAttachment) return;
    const enTranslation = item.translations.en;
    const resolved = resolvePublishedTranslation(item, language);
    triggerPrototypePdfDownload({
      fileName: primaryAttachment.fileName,
      referenceNumber: item.referenceNumber,
      title: enTranslation?.title ?? resolved?.translation.title ?? item.slug,
      category: item.category.name.en,
      announcementDate: item.announcementDate,
      expiryDate: item.expiryDate,
      issuingOffice: item.issuingOffice.en,
      summary: enTranslation?.summary ?? resolved?.translation.summary ?? '',
    });
    setDownloadedId(item.id);
    window.setTimeout(() => setDownloadedId((prev) => (prev === item.id ? null : prev)), 4000);
  };

  return (
    <section
      aria-labelledby="announcements-featured-heading"
      className="bg-[#FFFFFF] border-b border-[#E4DFD3] py-12 sm:py-14"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          kicker={t.announcements.featuredKicker}
          title={t.announcements.featuredHeading}
          headingId="announcements-featured-heading"
        />

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {items.map((item) => {
            const resolved = resolvePublishedTranslation(item, language);
            if (!resolved) return null;

            const noticeDir = resolved.resolvedLanguage === 'ur' ? 'rtl' : 'ltr';
            const noticeScriptClass =
              resolved.resolvedLanguage === 'ur' ? 'urdu-script' : 'latin-script';
            const primaryAttachment = item.attachments[0];

            return (
              <article
                key={item.id}
                className="flex flex-col border border-[#E4DFD3] bg-[#FAF8F3]"
              >
                {/* Institutional Notice Gazette Header */}
                <div className="bg-[#0B3B2E] text-[#FAF8F3] px-5 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#C5A46D]">
                    <Pin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.announcements.pinnedLabel}</span>
                    <span aria-hidden="true" className="text-[#FAF8F3]/40">
                      ·
                    </span>
                    <span className="text-[#FAF8F3]/90">
                      {getLocalizedText(item.category.name, language)}
                    </span>
                  </span>

                  <BiDiText dir="ltr" className="text-[#FAF8F3]/90 font-medium tabular-nums">
                    {item.referenceNumber}
                  </BiDiText>
                </div>

                {/* Notice Body */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <h3
                      lang={resolved.resolvedLanguage}
                      dir={noticeDir}
                      className={`text-lg sm:text-xl font-semibold text-[#202A25] text-start ${noticeScriptClass}`}
                    >
                      <Link
                        to={`/announcements/${item.slug}`}
                        className="hover:text-[#14532D] transition-colors"
                      >
                        {resolved.translation.title}
                      </Link>
                    </h3>

                    <p
                      lang={resolved.resolvedLanguage}
                      dir={noticeDir}
                      className={`text-sm text-[#52606D] text-start line-clamp-3 ${noticeScriptClass}`}
                    >
                      {resolved.translation.summary}
                    </p>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-[#E4DFD3]">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#52606D] tabular-nums">
                      <span>
                        {t.table.date}:{' '}
                        <time dateTime={item.announcementDate} className="text-[#202A25] font-medium">
                          {formatDisplayDate(item.announcementDate, language)}
                        </time>
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {t.table.expiry}:{' '}
                        <span className="text-[#14532D] font-medium">
                          {item.expiryDate
                            ? formatDisplayDate(item.expiryDate, language)
                            : t.announcements.statusStanding}
                        </span>
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <Link
                        to={`/announcements/${item.slug}`}
                        className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#14532D] hover:text-[#0B3B2E] transition-colors group"
                      >
                        <span>{t.announcements.viewDetails}</span>
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                          aria-hidden="true"
                        />
                      </Link>

                      {primaryAttachment && (
                        <button
                          type="button"
                          onClick={() => handleDownload(item)}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium bg-[#FFFFFF] border border-[#E4DFD3] text-[#202A25] hover:border-[#14532D] hover:text-[#14532D] transition-colors cursor-pointer rounded-xs whitespace-nowrap"
                        >
                          <Download className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{t.announcements.downloadSamplePdf}</span>
                          <span className="text-[#52606D]">
                            (<BiDiText dir="ltr">{primaryAttachment.fileSizeLabel}</BiDiText>)
                          </span>
                        </button>
                      )}
                    </div>

                    {downloadedId === item.id && (
                      <p role="status" className="text-xs text-[#14532D] pt-1">
                        {t.announcements.pdfDownloadedNote}
                      </p>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
