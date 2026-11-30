import { Maximize2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedText } from '../../i18n/formatters';
import type { MediaAsset } from '../../types';
import { SafeImage } from '../common/SafeImage';

interface EventPosterFrameProps {
  poster: MediaAsset;
  eventTitle: string;
  dateLabel: string;
  categoryLabel: string;
  onInspect: () => void;
}

/**
 * Framed institutional poster presentation used in the Featured Event spotlight
 * and on the Event Details sidebar, with full-screen Lightbox inspection.
 */
export function EventPosterFrame({
  poster,
  eventTitle,
  dateLabel,
  categoryLabel,
  onInspect,
}: EventPosterFrameProps) {
  const { language, t } = useLanguage();

  return (
    <figure className="bg-[#FAF8F3] border border-[#E4DFD3] border-t-2 border-t-[#C5A46D] p-3.5 sm:p-4 space-y-3">
      <div className="flex items-center justify-between gap-2 text-xs">
        <span className="font-semibold text-[#8A6B38]">{t.events.posterLabel}</span>
        <span className="text-[#52606D] truncate">{categoryLabel}</span>
      </div>

      <button
        type="button"
        onClick={onInspect}
        aria-label={`${t.events.inspectPoster}: ${eventTitle}`}
        className="block w-full text-start group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#14532D]"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#0B3B2E] border border-[#E4DFD3]">
          <SafeImage
            src={poster.url}
            alt={getLocalizedText(poster.alt, language)}
            fallbackTitle={eventTitle}
            priority
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
          />

          {/* Subtle institutional poster footer bar */}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B3B2E]/95 via-[#0B3B2E]/75 to-transparent p-4 pt-10 text-[#FAF8F3]">
            <p className="text-[11px] font-medium text-[#C5A46D] tabular-nums">
              {dateLabel}
            </p>
            <p className="text-sm font-semibold line-clamp-2 mt-0.5">{eventTitle}</p>
          </div>
        </div>
      </button>

      <figcaption className="flex items-center justify-between gap-3 pt-1 text-xs text-[#52606D]">
        <span className="line-clamp-1">
          {poster.caption
            ? getLocalizedText(poster.caption, language)
            : getLocalizedText(poster.alt, language)}
        </span>

        <button
          type="button"
          onClick={onInspect}
          className="inline-flex items-center gap-1.5 font-medium text-[#14532D] hover:text-[#0B3B2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{t.events.inspectPoster}</span>
        </button>
      </figcaption>
    </figure>
  );
}
