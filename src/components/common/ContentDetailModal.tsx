import { useEffect, useState } from 'react';
import { X, FileText, Calendar, MapPin, BookOpen } from 'lucide-react';
import type { AttachmentDocument, LanguageCode } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedText } from '../../i18n/formatters';
import { SafeImage } from './SafeImage';

export interface DetailModalPayload {
  kicker: string;
  title: string;
  summary: string;
  body: string;
  metadataLine: string[];
  imageUrl?: string;
  imageAlt?: string;
  resolvedLanguage: LanguageCode;
  isFallback: boolean;
  venue?: string;
  schedule?: string;
  referenceLabel?: string;
  referenceNumber?: string;
  coupletUrdu?: string[];
  coupletEnglish?: string[];
  attachments?: AttachmentDocument[];
}

interface ContentDetailModalProps {
  item: DetailModalPayload | null;
  onClose: () => void;
}

export function ContentDetailModal({ item, onClose }: ContentDetailModalProps) {
  const { language, t } = useLanguage();
  const [pdfNotice, setPdfNotice] = useState<string | null>(null);

  useEffect(() => {
    setPdfNotice(null);
  }, [item]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [item, onClose]);

  if (!item) return null;

  const paragraphs = item.body.split('\n\n').filter(Boolean);
  const contentIsUrdu = item.resolvedLanguage === 'ur';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#0B3B2E]/70 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-[#FAF8F3] border border-[#E4DFD3] text-[#202A25]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#FAF8F3] border-b border-[#E4DFD3]">
          <span className="text-xs font-medium text-[#8A6B38] truncate">{item.kicker}</span>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.modal.close}
            className="inline-flex items-center justify-center h-9 w-9 text-[#202A25] hover:bg-[#F2EEE4] rounded-sm transition-colors cursor-pointer shrink-0"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {item.isFallback && (
            <div className="px-4 py-3 bg-[#F2EEE4] border border-[#E4DFD3] text-xs text-[#202A25]">
              {item.resolvedLanguage === 'en'
                ? t.language.fallbackToEnglish
                : t.language.fallbackToUrdu}
            </div>
          )}

          <div className="space-y-3">
            <h2
              id="detail-modal-title"
              dir={contentIsUrdu ? 'rtl' : 'ltr'}
              lang={item.resolvedLanguage}
              className={`text-2xl sm:text-3xl font-semibold text-[#202A25] text-start ${
                contentIsUrdu ? 'urdu-script' : 'latin-script'
              }`}
            >
              {item.title}
            </h2>

            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#52606D] tabular-nums">
              {item.metadataLine.map((meta, idx) => (
                <span key={`${meta}-${idx}`} className="inline-flex items-center gap-2.5">
                  {idx > 0 && <span aria-hidden="true">·</span>}
                  <span>{meta}</span>
                </span>
              ))}
              {item.referenceNumber && (
                <span className="inline-flex items-center gap-2">
                  <span aria-hidden="true">·</span>
                  {item.referenceLabel && <span>{item.referenceLabel}</span>}
                  <bdi dir="ltr" className="latin-script">
                    {item.referenceNumber}
                  </bdi>
                </span>
              )}
            </div>
          </div>

          {item.imageUrl && (
            <div className="aspect-[16/9] w-full overflow-hidden border border-[#E4DFD3] bg-[#F2EEE4]">
              <SafeImage
                src={item.imageUrl}
                alt={item.imageAlt ?? item.title}
                fallbackTitle={item.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}

          {(item.venue || item.schedule) && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 bg-white border border-[#E4DFD3] text-sm">
              {item.schedule && (
                <div className="flex items-start gap-3">
                  <Calendar className="h-4 w-4 text-[#14532D] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-[#52606D]">{t.home.timeLabel}</div>
                    <div className="font-medium text-[#202A25]">{item.schedule}</div>
                  </div>
                </div>
              )}
              {item.venue && (
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#14532D] mt-1 shrink-0" aria-hidden="true" />
                  <div>
                    <div className="text-xs text-[#52606D]">{t.home.venueLabel}</div>
                    <div className="font-medium text-[#202A25]">{item.venue}</div>
                  </div>
                </div>
              )}
            </div>
          )}

          {item.coupletUrdu && item.coupletUrdu.length > 0 && (
            <div className="py-6 px-5 border-y border-[#E4DFD3] bg-white text-center space-y-3">
              <div className="urdu-script text-xl sm:text-2xl text-[#0B3B2E] space-y-2" dir="rtl">
                {item.coupletUrdu.map((line, i) => (
                  <p key={i}>{line}</p>
                ))}
              </div>
              {item.coupletEnglish && (
                <div className="latin-script text-sm italic text-[#52606D] space-y-1 pt-2" dir="ltr">
                  {item.coupletEnglish.map((line, i) => (
                    <p key={i}>{line}</p>
                  ))}
                </div>
              )}
            </div>
          )}

          <div
            className={`space-y-4 text-[15px] text-[#202A25]/90 max-w-prose ${
              contentIsUrdu ? 'urdu-script' : 'leading-[1.8]'
            }`}
            dir={contentIsUrdu ? 'rtl' : 'ltr'}
          >
            <p className="font-medium text-[#202A25]">{item.summary}</p>
            {paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {item.attachments && item.attachments.length > 0 && (
            <div className="pt-4 border-t border-[#E4DFD3] space-y-3">
              <h3 className="text-sm font-semibold text-[#202A25] flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-[#14532D]" aria-hidden="true" />
                <span>{t.home.downloadPdf}</span>
              </h3>
              <div className="space-y-2">
                {item.attachments.map((att) => (
                  <div
                    key={att.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 bg-white border border-[#E4DFD3]"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <FileText className="h-5 w-5 text-[#14532D] mt-0.5 shrink-0" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#202A25]">
                          {getLocalizedText(att.label, language)}
                        </p>
                        <p className="text-xs text-[#52606D] tabular-nums truncate">
                          <bdi dir="ltr" className="latin-script">
                            {att.fileName} · {att.fileSizeLabel}
                          </bdi>
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setPdfNotice(att.fileName)}
                      className="px-4 py-2 text-xs font-medium bg-[#14532D] text-[#FAF8F3] hover:bg-[#0B3B2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer rounded-xs"
                    >
                      {t.modal.downloadAttachment}
                    </button>
                  </div>
                ))}
              </div>
              {pdfNotice && (
                <p className="text-xs text-[#52606D] bg-[#F2EEE4] border border-[#E4DFD3] p-3">
                  <bdi dir="ltr" className="font-medium text-[#202A25]">
                    {pdfNotice}
                  </bdi>{' '}
                  — {t.modal.simulatedPdfNote}
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
