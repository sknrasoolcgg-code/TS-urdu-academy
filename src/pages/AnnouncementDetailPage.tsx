import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Copy,
  Download,
  FileText,
  Info,
  Pin,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  formatDisplayDate,
  getLocalizedText,
  getPublishedLanguages,
  resolvePublishedTranslation,
} from '../i18n/formatters';
import { portalService } from '../services/portalService';
import type { AnnouncementDetailPayload, AttachmentDocument } from '../types';
import { triggerPrototypePdfDownload } from '../utils/prototypePdf';
import { BiDiText } from '../components/common/BiDiText';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { LanguageSwitcher } from '../components/common/LanguageSwitcher';
import { SectionHeader } from '../components/common/SectionHeader';

function isExpiredDate(expiryDate?: string): boolean {
  if (!expiryDate) return false;
  const todayIso = new Date().toISOString().slice(0, 10);
  return expiryDate < todayIso;
}

export function AnnouncementDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { language, t } = useLanguage();

  const [payload, setPayload] = useState<AnnouncementDetailPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState(false);
  const [copiedRef, setCopiedRef] = useState(false);
  const [expandedAttachmentId, setExpandedAttachmentId] = useState<string | null>(null);
  const [downloadedAttachmentId, setDownloadedAttachmentId] = useState<string | null>(null);

  const loadDetail = useCallback(async () => {
    if (!slug) {
      setNotFound(true);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(false);
    setNotFound(false);
    setExpandedAttachmentId(null);
    setDownloadedAttachmentId(null);
    try {
      const result = await portalService.getAnnouncementBySlug(slug);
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
    void loadDetail();
  }, [loadDetail]);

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
          onClick={() => void loadDetail()}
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
          {t.announcements.notFoundTitle}
        </h1>
        <p className="text-sm sm:text-base text-[#52606D]">{t.announcements.notFoundDesc}</p>
        <Link
          to="/announcements"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#14532D] text-[#FAF8F3] text-sm font-medium hover:bg-[#0B3B2E] transition-colors"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          <span>{t.announcements.backToBoard}</span>
        </Link>
      </div>
    );
  }

  const { announcement, relatedAnnouncements } = payload;
  const resolved = resolvePublishedTranslation(announcement, language);
  if (!resolved) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center space-y-5">
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#202A25]">
          {t.announcements.notFoundTitle}
        </h1>
        <Link
          to="/announcements"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#14532D] text-[#FAF8F3] text-sm font-medium hover:bg-[#0B3B2E] transition-colors"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          <span>{t.announcements.backToBoard}</span>
        </Link>
      </div>
    );
  }

  const noticeDir = resolved.resolvedLanguage === 'ur' ? 'rtl' : 'ltr';
  const noticeScriptClass =
    resolved.resolvedLanguage === 'ur' ? 'urdu-script' : 'latin-script';
  const expired = isExpiredDate(announcement.expiryDate);
  const validityLabel = !announcement.expiryDate
    ? t.announcements.statusStanding
    : expired
    ? t.announcements.statusExpired
    : t.announcements.statusActive;

  const publishedLangs = getPublishedLanguages(announcement);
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

  const handleCopyReference = async () => {
    try {
      await navigator.clipboard.writeText(announcement.referenceNumber);
      setCopiedRef(true);
      window.setTimeout(() => setCopiedRef(false), 2500);
    } catch {
      setCopiedRef(false);
    }
  };

  const handleDownloadAttachment = (att: AttachmentDocument) => {
    const enTranslation = announcement.translations.en;
    triggerPrototypePdfDownload({
      fileName: att.fileName,
      referenceNumber: announcement.referenceNumber,
      title: enTranslation?.title ?? resolved.translation.title,
      category: announcement.category.name.en,
      announcementDate: announcement.announcementDate,
      expiryDate: announcement.expiryDate,
      issuingOffice: announcement.issuingOffice.en,
      summary: enTranslation?.summary ?? resolved.translation.summary,
    });
    setDownloadedAttachmentId(att.id);
    window.setTimeout(
      () => setDownloadedAttachmentId((prev) => (prev === att.id ? null : prev)),
      4500
    );
  };

  return (
    <article className="bg-[#FFFFFF]">
      {/* Dark Institutional Notice Masthead */}
      <header className="bg-[#0B3B2E] text-[#FAF8F3] border-b border-[#C5A46D]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-10 sm:pb-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Breadcrumbs
              ariaLabel={t.news.breadcrumbLabel}
              variant="dark"
              items={[
                { label: t.nav.home, to: '/' },
                { label: t.nav.announcements, to: '/announcements' },
                { label: announcement.referenceNumber, lang: 'en', dir: 'ltr' },
              ]}
            />
            <div className="mb-5">
              <LanguageSwitcher surface="dark" />
            </div>
          </div>

          <div className="max-w-4xl space-y-4">
            {/* Inline official notice metadata */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#FAF8F3]/85 tabular-nums">
              {announcement.isPinned && (
                <>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#C5A46D]">
                    <Pin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{t.announcements.pinnedLabel}</span>
                  </span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              <Link
                to={`/announcements?category=${encodeURIComponent(announcement.category.slug)}`}
                className="font-medium text-[#C5A46D] hover:underline"
              >
                {getLocalizedText(announcement.category.name, language)}
              </Link>
              <span aria-hidden="true">·</span>
              <span>
                {t.home.refPrefix}:{' '}
                <BiDiText dir="ltr" className="font-semibold text-[#FAF8F3]">
                  {announcement.referenceNumber}
                </BiDiText>
              </span>
              <span aria-hidden="true">·</span>
              <span>{validityLabel}</span>
            </div>

            <h1
              lang={resolved.resolvedLanguage}
              dir={noticeDir}
              className={`text-2xl sm:text-4xl lg:text-[2.45rem] font-semibold text-[#FAF8F3] text-start ${noticeScriptClass}`}
            >
              {resolved.translation.title}
            </h1>

            <p
              lang={resolved.resolvedLanguage}
              dir={noticeDir}
              className={`text-sm sm:text-base lg:text-lg text-[#FAF8F3]/85 max-w-[66ch] text-start ${noticeScriptClass}`}
            >
              {resolved.translation.summary}
            </p>
          </div>
        </div>
      </header>

      {/* Main Notice Body & Official Record Sidebar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Primary Notice Description & PDF Attachments */}
          <div className="lg:col-span-8 space-y-8">
            {/* Prototype Notice Banner */}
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
                {t.announcements.prototypeBanner}
              </p>
            </div>

            {resolved.isFallback && (
              <div
                role="note"
                className="bg-[#FAF8F3] border border-[#E4DFD3] p-4 flex items-start gap-3"
              >
                <Info
                  className="h-4 w-4 text-[#8A6B38] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <p className="text-xs sm:text-sm text-[#52606D]">
                  {resolved.resolvedLanguage === 'en'
                    ? t.language.fallbackToEnglish
                    : t.language.fallbackToUrdu}
                </p>
              </div>
            )}

            {/* Full Notice Description */}
            <div
              lang={resolved.resolvedLanguage}
              dir={noticeDir}
              className={`space-y-6 text-base sm:text-[1.0625rem] text-[#202A25] max-w-[66ch] text-start ${noticeScriptClass}`}
            >
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* PDF Attachments Panel */}
            {announcement.attachments.length > 0 && (
              <section
                aria-labelledby="announcement-attachments-heading"
                className="pt-8 border-t border-[#E4DFD3] space-y-4"
              >
                <div className="space-y-1">
                  <p className="text-xs font-medium text-[#8A6B38]">
                    {t.announcements.prototypePdfBadge}
                  </p>
                  <h2
                    id="announcement-attachments-heading"
                    className="text-lg sm:text-xl font-semibold text-[#202A25]"
                  >
                    {t.announcements.attachmentsHeading}
                  </h2>
                </div>

                <ul className="space-y-4">
                  {announcement.attachments.map((att) => {
                    const isExpanded = expandedAttachmentId === att.id;
                    const wasDownloaded = downloadedAttachmentId === att.id;

                    return (
                      <li
                        key={att.id}
                        className="bg-[#FAF8F3] border border-[#E4DFD3] p-5 space-y-4"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-4">
                          <div className="flex items-start gap-3.5 min-w-0">
                            <FileText
                              className="h-5 w-5 text-[#14532D] shrink-0 mt-0.5"
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                            <div className="min-w-0 space-y-1">
                              <p className="text-sm sm:text-base font-semibold text-[#202A25]">
                                {getLocalizedText(att.label, language)}
                              </p>
                              <p className="text-xs text-[#52606D] break-all">
                                <BiDiText dir="ltr">{att.fileName}</BiDiText> ·{' '}
                                <BiDiText dir="ltr">{att.fileSizeLabel}</BiDiText> ·{' '}
                                <BiDiText dir="ltr">PDF</BiDiText>
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-2 shrink-0">
                            <button
                              type="button"
                              onClick={() => handleDownloadAttachment(att)}
                              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium bg-[#14532D] text-[#FAF8F3] hover:bg-[#0B3B2E] transition-colors cursor-pointer rounded-xs whitespace-nowrap"
                            >
                              <Download className="h-4 w-4" aria-hidden="true" />
                              <span>{t.announcements.downloadSamplePdf}</span>
                            </button>

                            <button
                              type="button"
                              onClick={() =>
                                setExpandedAttachmentId(isExpanded ? null : att.id)
                              }
                              aria-expanded={isExpanded}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-medium bg-[#FFFFFF] border border-[#E4DFD3] text-[#202A25] hover:border-[#14532D] transition-colors cursor-pointer rounded-xs whitespace-nowrap"
                            >
                              <span>
                                {isExpanded
                                  ? t.announcements.hidePreview
                                  : t.announcements.previewSummary}
                              </span>
                            </button>
                          </div>
                        </div>

                        {wasDownloaded && (
                          <p
                            role="status"
                            className="text-xs text-[#14532D] pt-3 border-t border-[#E4DFD3]"
                          >
                            {t.announcements.pdfDownloadedNote}
                          </p>
                        )}

                        {isExpanded && (
                          <div className="bg-[#FFFFFF] border border-[#E4DFD3] p-4 space-y-2 text-xs text-[#52606D]">
                            <p className="font-semibold text-[#202A25]">
                              {t.announcements.prototypePdfBadge}
                            </p>
                            <p>
                              {t.home.refPrefix}:{' '}
                              <BiDiText dir="ltr" className="text-[#202A25] font-medium">
                                {announcement.referenceNumber}
                              </BiDiText>{' '}
                              · {t.announcements.announcementDateLabel}:{' '}
                              <span className="text-[#202A25]">
                                {formatDisplayDate(announcement.announcementDate, language)}
                              </span>
                            </p>
                            <p>{t.modal.simulatedPdfNote}</p>
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </section>
            )}
          </div>

          {/* Official Notice Record Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#FAF8F3] border border-[#E4DFD3]">
              <div className="px-5 py-4 border-b border-[#E4DFD3] bg-[#F2EEE4]/75">
                <h2 className="text-base font-semibold text-[#202A25]">
                  {t.announcements.recordHeading}
                </h2>
              </div>

              <dl className="divide-y divide-[#E4DFD3] text-sm">
                <div className="px-5 py-3.5 space-y-1">
                  <dt className="text-xs text-[#52606D]">{t.table.referenceNo}</dt>
                  <dd className="font-semibold text-[#202A25] tabular-nums">
                    <BiDiText dir="ltr">{announcement.referenceNumber}</BiDiText>
                  </dd>
                </div>

                <div className="px-5 py-3.5 space-y-1">
                  <dt className="text-xs text-[#52606D]">{t.table.category}</dt>
                  <dd className="font-medium text-[#14532D]">
                    <Link
                      to={`/announcements?category=${encodeURIComponent(
                        announcement.category.slug
                      )}`}
                      className="hover:underline"
                    >
                      {getLocalizedText(announcement.category.name, language)}
                    </Link>
                  </dd>
                </div>

                <div className="px-5 py-3.5 space-y-1">
                  <dt className="text-xs text-[#52606D]">{t.announcements.issuingOfficeLabel}</dt>
                  <dd className="font-medium text-[#202A25]">
                    {getLocalizedText(announcement.issuingOffice, language)}
                  </dd>
                </div>

                <div className="px-5 py-3.5 space-y-1">
                  <dt className="text-xs text-[#52606D]">
                    {t.announcements.announcementDateLabel}
                  </dt>
                  <dd className="font-medium text-[#202A25] tabular-nums">
                    <time dateTime={announcement.announcementDate}>
                      {formatDisplayDate(announcement.announcementDate, language)}
                    </time>
                  </dd>
                </div>

                <div className="px-5 py-3.5 space-y-1">
                  <dt className="text-xs text-[#52606D]">{t.announcements.expiryDateLabel}</dt>
                  <dd className="font-medium text-[#202A25] tabular-nums">
                    {announcement.expiryDate ? (
                      <time dateTime={announcement.expiryDate}>
                        {formatDisplayDate(announcement.expiryDate, language)}
                      </time>
                    ) : (
                      t.announcements.statusStanding
                    )}
                  </dd>
                </div>

                <div className="px-5 py-3.5 space-y-1">
                  <dt className="text-xs text-[#52606D]">{t.announcements.validityStatusLabel}</dt>
                  <dd
                    className={`font-medium ${
                      expired ? 'text-[#52606D]' : 'text-[#14532D]'
                    }`}
                  >
                    {validityLabel}
                  </dd>
                </div>

                <div className="px-5 py-3.5 space-y-1">
                  <dt className="text-xs text-[#52606D]">{t.news.editionsLabel}</dt>
                  <dd className="font-medium text-[#202A25]">{editionsSummary}</dd>
                </div>
              </dl>
            </div>

            <div className="space-y-3">
              <button
                type="button"
                onClick={() => void handleCopyReference()}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#FFFFFF] border border-[#E4DFD3] text-[#202A25] hover:border-[#14532D] hover:text-[#14532D] transition-colors cursor-pointer rounded-xs"
              >
                {copiedRef ? (
                  <>
                    <Check className="h-4 w-4 text-[#14532D]" aria-hidden="true" />
                    <span>{t.announcements.referenceCopied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>{t.announcements.copyReference}</span>
                  </>
                )}
              </button>

              <Link
                to="/announcements"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#14532D] text-[#FAF8F3] hover:bg-[#0B3B2E] transition-colors rounded-xs"
              >
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                <span>{t.announcements.backToBoard}</span>
              </Link>
            </div>
          </aside>
        </div>
      </div>

      {/* Other Published Notices */}
      {relatedAnnouncements.length > 0 && (
        <section
          aria-labelledby="announcements-related-heading"
          className="bg-[#FAF8F3] border-t border-[#E4DFD3] py-14 sm:py-16"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <SectionHeader
              kicker={t.announcements.relatedKicker}
              title={t.announcements.relatedHeading}
              actionLabel={t.announcements.backToBoard}
              actionTo="/announcements"
              headingId="announcements-related-heading"
            />

            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedAnnouncements.map((item) => {
                const relResolved = resolvePublishedTranslation(item, language);
                if (!relResolved) return null;
                const relDir = relResolved.resolvedLanguage === 'ur' ? 'rtl' : 'ltr';
                const relScript =
                  relResolved.resolvedLanguage === 'ur' ? 'urdu-script' : 'latin-script';

                return (
                  <article
                    key={item.id}
                    className="bg-[#FFFFFF] border border-[#E4DFD3] p-5 sm:p-6 flex flex-col justify-between gap-4 hover:border-[#14532D]/60 transition-colors"
                  >
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#52606D]">
                        <span className="font-medium text-[#8A6B38]">
                          {getLocalizedText(item.category.name, language)}
                        </span>
                        <BiDiText dir="ltr" className="tabular-nums font-medium">
                          {item.referenceNumber}
                        </BiDiText>
                      </div>

                      <h3
                        lang={relResolved.resolvedLanguage}
                        dir={relDir}
                        className={`text-base font-semibold text-[#202A25] text-start ${relScript}`}
                      >
                        <Link
                          to={`/announcements/${item.slug}`}
                          className="hover:text-[#14532D] transition-colors"
                        >
                          {relResolved.translation.title}
                        </Link>
                      </h3>

                      <p
                        lang={relResolved.resolvedLanguage}
                        dir={relDir}
                        className={`text-xs sm:text-sm text-[#52606D] line-clamp-2 text-start ${relScript}`}
                      >
                        {relResolved.translation.summary}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-[#E4DFD3] flex items-center justify-between gap-2 text-xs">
                      <time dateTime={item.announcementDate} className="text-[#52606D] tabular-nums">
                        {formatDisplayDate(item.announcementDate, language)}
                      </time>

                      <Link
                        to={`/announcements/${item.slug}`}
                        className="inline-flex items-center gap-1 font-medium text-[#14532D] hover:text-[#0B3B2E]"
                      >
                        <span>{t.announcements.viewDetails}</span>
                        <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" aria-hidden="true" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </article>
  );
}
