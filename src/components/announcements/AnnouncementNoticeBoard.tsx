import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Download, FileText } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import {
  formatDisplayDate,
  getLocalizedText,
  resolvePublishedTranslation,
} from '../../i18n/formatters';
import type { AnnouncementItem } from '../../types';
import { triggerPrototypePdfDownload } from '../../utils/prototypePdf';
import { BiDiText } from '../common/BiDiText';

interface AnnouncementNoticeBoardProps {
  items: AnnouncementItem[];
}

function isExpiredDate(expiryDate?: string): boolean {
  if (!expiryDate) return false;
  const todayIso = new Date().toISOString().slice(0, 10);
  return expiryDate < todayIso;
}

/**
 * Authoritative government notice board register:
 * - Structured RTL-aware semantic table on desktop (`lg+`)
 * - Stacked hairline-bordered notice cards on mobile/tablet (zero horizontal overflow)
 */
export function AnnouncementNoticeBoard({ items }: AnnouncementNoticeBoardProps) {
  const { language, t } = useLanguage();
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const handleDownloadPdf = (item: AnnouncementItem) => {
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
    <div className="space-y-4">
      {downloadedId && (
        <div
          role="status"
          className="bg-[#FFFFFF] border border-[#14532D]/40 px-4 py-3 text-xs sm:text-sm text-[#14532D]"
        >
          {t.announcements.pdfDownloadedNote}
        </div>
      )}

      {/* Desktop Institutional Notice Register Table */}
      <div className="hidden lg:block overflow-x-auto bg-[#FFFFFF] border border-[#E4DFD3]">
        <table className="w-full border-collapse text-start">
          <thead>
            <tr className="bg-[#F2EEE4]/80 border-b border-[#E4DFD3] text-xs font-semibold text-[#202A25]">
              <th scope="col" className="py-3.5 ps-5 pe-4 text-start w-[16%]">
                {t.table.referenceNo}
              </th>
              <th scope="col" className="py-3.5 px-4 text-start w-[37%]">
                {t.table.subjectTitle}
              </th>
              <th scope="col" className="py-3.5 px-4 text-start w-[14%]">
                {t.table.category}
              </th>
              <th scope="col" className="py-3.5 px-4 text-start w-[11%]">
                {t.table.date}
              </th>
              <th scope="col" className="py-3.5 px-4 text-start w-[11%]">
                {t.table.expiry}
              </th>
              <th scope="col" className="py-3.5 ps-4 pe-5 text-end w-[11%]">
                {t.table.action}
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#E4DFD3]">
            {items.map((item) => {
              const resolved = resolvePublishedTranslation(item, language);
              if (!resolved) return null;

              const expired = isExpiredDate(item.expiryDate);
              const primaryAttachment = item.attachments[0];
              const noticeDir = resolved.resolvedLanguage === 'ur' ? 'rtl' : 'ltr';
              const noticeScriptClass =
                resolved.resolvedLanguage === 'ur' ? 'urdu-script' : 'latin-script';

              return (
                <tr
                  key={item.id}
                  className="hover:bg-[#FAF8F3]/80 transition-colors align-top"
                >
                  <th scope="row" className="py-4 ps-5 pe-4 text-start font-normal">
                    <div className="text-xs font-semibold text-[#202A25] tabular-nums">
                      <BiDiText dir="ltr">{item.referenceNumber}</BiDiText>
                    </div>
                    {item.isPinned && (
                      <div className="text-[11px] font-medium text-[#8A6B38] mt-1">
                        {t.announcements.pinnedLabel}
                      </div>
                    )}
                  </th>

                  <td className="py-4 px-4">
                    <Link
                      to={`/announcements/${item.slug}`}
                      lang={resolved.resolvedLanguage}
                      dir={noticeDir}
                      className={`block text-sm font-semibold text-[#202A25] hover:text-[#14532D] transition-colors text-start ${noticeScriptClass}`}
                    >
                      {resolved.translation.title}
                    </Link>
                    <p
                      lang={resolved.resolvedLanguage}
                      dir={noticeDir}
                      className={`text-xs text-[#52606D] mt-1.5 line-clamp-2 text-start ${noticeScriptClass}`}
                    >
                      {resolved.translation.summary}
                    </p>
                    {resolved.isFallback && (
                      <p className="text-[11px] text-[#8A6B38] mt-1.5">
                        {resolved.resolvedLanguage === 'en'
                          ? t.language.fallbackToEnglish
                          : t.language.fallbackToUrdu}
                      </p>
                    )}
                  </td>

                  <td className="py-4 px-4 text-xs font-medium text-[#14532D]">
                    {getLocalizedText(item.category.name, language)}
                  </td>

                  <td className="py-4 px-4 text-xs text-[#202A25] tabular-nums whitespace-nowrap">
                    <time dateTime={item.announcementDate}>
                      {formatDisplayDate(item.announcementDate, language)}
                    </time>
                  </td>

                  <td className="py-4 px-4 text-xs tabular-nums">
                    {item.expiryDate ? (
                      <>
                        <div className="text-[#202A25] whitespace-nowrap">
                          <time dateTime={item.expiryDate}>
                            {formatDisplayDate(item.expiryDate, language)}
                          </time>
                        </div>
                        <div
                          className={`text-[11px] font-medium mt-1 ${
                            expired ? 'text-[#52606D]' : 'text-[#14532D]'
                          }`}
                        >
                          {expired ? t.announcements.statusExpired : t.announcements.statusActive}
                        </div>
                      </>
                    ) : (
                      <span className="text-[#14532D] font-medium">
                        {t.announcements.statusStanding}
                      </span>
                    )}
                  </td>

                  <td className="py-4 ps-4 pe-5 text-end">
                    <div className="inline-flex flex-col items-end gap-2">
                      {primaryAttachment && (
                        <button
                          type="button"
                          onClick={() => handleDownloadPdf(item)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#FAF8F3] border border-[#E4DFD3] text-[#202A25] hover:border-[#14532D] hover:text-[#14532D] transition-colors cursor-pointer whitespace-nowrap rounded-xs"
                        >
                          <Download className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>PDF</span>
                        </button>
                      )}
                      <Link
                        to={`/announcements/${item.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-medium text-[#14532D] hover:text-[#0B3B2E] transition-colors whitespace-nowrap"
                      >
                        <span>{t.announcements.viewDetails}</span>
                        <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                      </Link>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile & Tablet Stacked Notice Cards */}
      <div className="lg:hidden space-y-4">
        {items.map((item) => {
          const resolved = resolvePublishedTranslation(item, language);
          if (!resolved) return null;

          const expired = isExpiredDate(item.expiryDate);
          const primaryAttachment = item.attachments[0];
          const noticeDir = resolved.resolvedLanguage === 'ur' ? 'rtl' : 'ltr';
          const noticeScriptClass =
            resolved.resolvedLanguage === 'ur' ? 'urdu-script' : 'latin-script';

          return (
            <article
              key={item.id}
              className="bg-[#FFFFFF] border border-[#E4DFD3] p-5 space-y-3.5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  {item.isPinned && (
                    <>
                      <span className="font-semibold text-[#8A6B38]">
                        {t.announcements.pinnedLabel}
                      </span>
                      <span aria-hidden="true" className="text-[#52606D]">
                        ·
                      </span>
                    </>
                  )}
                  <span className="font-medium text-[#14532D]">
                    {getLocalizedText(item.category.name, language)}
                  </span>
                </div>

                <BiDiText dir="ltr" className="font-semibold text-[#202A25] tabular-nums">
                  {item.referenceNumber}
                </BiDiText>
              </div>

              <h3
                lang={resolved.resolvedLanguage}
                dir={noticeDir}
                className={`text-base font-semibold text-[#202A25] text-start ${noticeScriptClass}`}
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

              {resolved.isFallback && (
                <p className="text-xs text-[#8A6B38]">
                  {resolved.resolvedLanguage === 'en'
                    ? t.language.fallbackToEnglish
                    : t.language.fallbackToUrdu}
                </p>
              )}

              <div className="pt-3 border-t border-[#E4DFD3] flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#52606D] tabular-nums">
                <span>
                  {t.table.date}:{' '}
                  <time dateTime={item.announcementDate} className="text-[#202A25] font-medium">
                    {formatDisplayDate(item.announcementDate, language)}
                  </time>
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  {t.table.expiry}:{' '}
                  <span className="text-[#202A25] font-medium">
                    {item.expiryDate
                      ? formatDisplayDate(item.expiryDate, language)
                      : t.announcements.statusStanding}
                  </span>
                </span>
                {item.expiryDate && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className={expired ? 'text-[#52606D]' : 'text-[#14532D] font-medium'}>
                      {expired ? t.announcements.statusExpired : t.announcements.statusActive}
                    </span>
                  </>
                )}
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                <Link
                  to={`/announcements/${item.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#14532D] hover:text-[#0B3B2E]"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.announcements.viewDetails}</span>
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                </Link>

                {primaryAttachment && (
                  <button
                    type="button"
                    onClick={() => handleDownloadPdf(item)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-[#FAF8F3] border border-[#E4DFD3] text-[#202A25] hover:border-[#14532D] hover:text-[#14532D] transition-colors cursor-pointer rounded-xs"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.announcements.downloadSamplePdf}</span>
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
