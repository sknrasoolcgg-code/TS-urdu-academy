import { Link } from 'react-router-dom';
import { ArrowRight, Expand } from 'lucide-react';
import type { GalleryAlbum, SiteSettings } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { formatDisplayDate, getLocalizedText } from '../../i18n/formatters';
import { SectionHeader } from '../common/SectionHeader';
import { SafeImage } from '../common/SafeImage';

interface GalleryPreviewSectionProps {
  albums: GalleryAlbum[];
  importantLinks: SiteSettings['importantLinks'];
  onOpenAlbumLightbox: (album: GalleryAlbum) => void;
}

export function GalleryPreviewSection({
  albums,
  importantLinks,
  onOpenAlbumLightbox,
}: GalleryPreviewSectionProps) {
  const { language, t } = useLanguage();

  return (
    <section className="py-14 sm:py-16 lg:py-20 bg-[#FAF8F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Visual Gallery Strip */}
        <div className="space-y-8">
          <SectionHeader
            kicker={t.home.galleryKicker}
            title={t.home.galleryTitle}
            actionLabel={t.home.galleryAction}
            actionTo="/gallery"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            {albums.map((album) => (
              <article key={album.id} className="bg-white border border-[#E4DFD3] flex flex-col group">
                <button
                  type="button"
                  onClick={() => onOpenAlbumLightbox(album)}
                  aria-label={`${t.home.openLightbox}: ${getLocalizedText(album.title, language)}`}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#0B3B2E] cursor-pointer text-start"
                >
                  <SafeImage
                    src={album.coverImage.url}
                    alt={getLocalizedText(album.coverImage.alt, language)}
                    fallbackTitle={getLocalizedText(album.title, language)}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0B3B2E]/65 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
                  <div className="absolute bottom-3 inset-x-4 flex items-center justify-between text-xs text-[#FAF8F3]">
                    <span className="tabular-nums">
                      {album.images.length} {t.home.photosCount}
                    </span>
                    <Expand className="h-4 w-4 text-[#C5A46D]" aria-hidden="true" />
                  </div>
                </button>

                <div className="p-5 space-y-2 flex-1 flex flex-col justify-between">
                  <div className="space-y-1.5">
                    <p className="text-xs text-[#52606D] tabular-nums">
                      {formatDisplayDate(album.eventDate, language)}
                    </p>
                    <h3 className="text-base font-semibold text-[#202A25]">
                      <button
                        type="button"
                        onClick={() => onOpenAlbumLightbox(album)}
                        className="text-start hover:text-[#14532D] transition-colors cursor-pointer"
                      >
                        {getLocalizedText(album.title, language)}
                      </button>
                    </h3>
                    <p className="text-xs sm:text-sm text-[#52606D] line-clamp-2">
                      {getLocalizedText(album.description, language)}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Important Institutional Links Strip */}
        <div className="pt-10 border-t border-[#E4DFD3] space-y-6">
          <h2 className="text-xl sm:text-2xl font-semibold text-[#0B3B2E]">
            {t.home.importantLinksTitle}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {importantLinks.map((item) => (
              <Link
                key={item.id}
                to={item.path}
                className="p-5 bg-white border border-[#E4DFD3] hover:border-[#14532D] transition-colors group flex flex-col justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <p className="text-sm font-semibold text-[#202A25] group-hover:text-[#14532D] transition-colors">
                    {getLocalizedText(item.label, language)}
                  </p>
                  <p className="text-xs text-[#52606D] leading-relaxed">
                    {getLocalizedText(item.description, language)}
                  </p>
                </div>
                <div className="flex items-center justify-end">
                  <ArrowRight
                    className="h-4 w-4 text-[#14532D] transition-transform duration-150 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
