import type { PublicationItem } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedText, resolvePublishedTranslation } from '../../i18n/formatters';
import { SafeImage } from './SafeImage';

interface BookCoverArtProps {
  publication: PublicationItem;
}

const TONE_MAP: Record<PublicationItem['coverTone'], { bg: string; accent: string; spine: string }> = {
  emerald: { bg: 'bg-[#14532D]', accent: 'border-[#C5A46D]/60', spine: 'bg-[#0B3B2E]' },
  'dark-green': { bg: 'bg-[#0B3B2E]', accent: 'border-[#C5A46D]/55', spine: 'bg-[#07271E]' },
  charcoal: { bg: 'bg-[#202A25]', accent: 'border-[#C5A46D]/50', spine: 'bg-[#141B17]' },
  bronze: { bg: 'bg-[#4A3B28]', accent: 'border-[#E6D3B3]/50', spine: 'bg-[#362A1B]' },
};

/**
 * Renders either the photographic cover or a museum-grade linen-bound archival
 * typographic book cover so every catalogue edition looks authentically bound.
 */
export function BookCoverArt({ publication }: BookCoverArtProps) {
  const { language } = useLanguage();
  const resolved = resolvePublishedTranslation(publication, language);
  const title = resolved?.translation.title ?? '';
  const author = getLocalizedText(publication.author, language);
  const tone = TONE_MAP[publication.coverTone];

  if (publication.featuredImage) {
    return (
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F2EEE4] border border-[#E4DFD3]">
        <SafeImage
          src={publication.featuredImage.url}
          alt={getLocalizedText(publication.featuredImage.alt, language)}
          fallbackTitle={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-[3/4] w-full overflow-hidden ${tone.bg} text-[#FAF8F3] border border-[#E4DFD3] flex`}
    >
      {/* Archival book spine edge */}
      <div className={`w-3 shrink-0 ${tone.spine} border-e border-[#C5A46D]/25`} aria-hidden="true" />
      {/* Framed linen cover */}
      <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between">
        <div className={`flex-1 border ${tone.accent} p-4 flex flex-col justify-between`}>
          <div className="flex items-center justify-between gap-2 text-[11px] text-[#C5A46D] tabular-nums">
            <span className="truncate">{getLocalizedText(publication.category.name, language)}</span>
            <bdi dir="ltr">{publication.publicationYear}</bdi>
          </div>

          <div className="my-auto py-3">
            <p
              className={`font-display text-base sm:text-lg font-medium text-[#FAF8F3] line-clamp-4 ${
                resolved?.resolvedLanguage === 'ur' ? 'urdu-script text-start' : 'leading-snug'
              }`}
            >
              {title}
            </p>
          </div>

          <div className="pt-3 border-t border-[#C5A46D]/30 space-y-1">
            <p className="text-xs text-[#FAF8F3]/80 line-clamp-2">{author}</p>
            <p className="text-[11px] text-[#C5A46D]/90 tabular-nums">
              <bdi dir="ltr" className="latin-script">
                {publication.isbnOrCatalogNo}
              </bdi>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
