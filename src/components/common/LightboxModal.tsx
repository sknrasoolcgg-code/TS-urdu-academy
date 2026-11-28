import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import type { MediaAsset } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedText } from '../../i18n/formatters';
import { SafeImage } from './SafeImage';

interface LightboxModalProps {
  images: MediaAsset[];
  currentIndex: number | null;
  albumTitle?: string;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

export function LightboxModal({
  images,
  currentIndex,
  albumTitle,
  onClose,
  onNavigate,
}: LightboxModalProps) {
  const { language, isRTL, t } = useLanguage();

  useEffect(() => {
    if (currentIndex === null) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        const delta = isRTL ? -1 : 1;
        onNavigate((currentIndex + delta + images.length) % images.length);
      } else if (event.key === 'ArrowLeft') {
        const delta = isRTL ? 1 : -1;
        onNavigate((currentIndex + delta + images.length) % images.length);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [currentIndex, images.length, isRTL, onClose, onNavigate]);

  if (currentIndex === null || !images[currentIndex]) return null;

  const currentMedia = images[currentIndex];
  const handlePrev = () => onNavigate((currentIndex - 1 + images.length) % images.length);
  const handleNext = () => onNavigate((currentIndex + 1) % images.length);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B3B2E]/95 flex flex-col justify-between p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={albumTitle ?? t.home.galleryTitle}
      onClick={onClose}
    >
      <div
        className="flex items-center justify-between gap-4 text-[#FAF8F3] max-w-6xl w-full mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="min-w-0">
          {albumTitle && <p className="text-sm font-medium truncate">{albumTitle}</p>}
          <p className="text-xs text-[#C5A46D] tabular-nums">
            <bdi dir="ltr">
              {currentIndex + 1} / {images.length}
            </bdi>
          </p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label={t.modal.close}
          className="inline-flex items-center justify-center h-10 w-10 text-[#FAF8F3] hover:bg-[#FAF8F3]/10 rounded-xs transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div
        className="relative flex-1 flex items-center justify-center max-w-5xl w-full mx-auto my-4"
        onClick={(e) => e.stopPropagation()}
      >
        {images.length > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            aria-label={t.modal.previousPhoto}
            className="absolute start-0 z-10 h-11 w-11 inline-flex items-center justify-center bg-[#0B3B2E]/80 border border-[#FAF8F3]/20 text-[#FAF8F3] hover:bg-[#14532D] transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5 rtl:rotate-180" />
          </button>
        )}

        <div className="max-h-[72vh] w-full flex items-center justify-center px-14">
          <SafeImage
            src={currentMedia.url}
            alt={getLocalizedText(currentMedia.alt, language)}
            className="max-h-[72vh] max-w-full object-contain border border-[#FAF8F3]/15"
          />
        </div>

        {images.length > 1 && (
          <button
            type="button"
            onClick={handleNext}
            aria-label={t.modal.nextPhoto}
            className="absolute end-0 z-10 h-11 w-11 inline-flex items-center justify-center bg-[#0B3B2E]/80 border border-[#FAF8F3]/20 text-[#FAF8F3] hover:bg-[#14532D] transition-colors cursor-pointer"
          >
            <ChevronRight className="h-5 w-5 rtl:rotate-180" />
          </button>
        )}
      </div>

      <div
        className="max-w-3xl w-full mx-auto text-center text-sm text-[#FAF8F3]/85"
        onClick={(e) => e.stopPropagation()}
      >
        {currentMedia.caption
          ? getLocalizedText(currentMedia.caption, language)
          : getLocalizedText(currentMedia.alt, language)}
      </div>
    </div>
  );
}
