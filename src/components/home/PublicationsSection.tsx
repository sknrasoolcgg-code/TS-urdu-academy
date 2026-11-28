import { FileText } from 'lucide-react';
import type { PublicationItem } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedText, resolvePublishedTranslation } from '../../i18n/formatters';
import { SectionHeader } from '../common/SectionHeader';
import { BookCoverArt } from '../common/BookCoverArt';

interface PublicationsSectionProps {
  publications: PublicationItem[];
  onSelectPublication: (pub: PublicationItem) => void;
}

export function PublicationsSection({
  publications,
  onSelectPublication,
}: PublicationsSectionProps) {
  const { language, t } = useLanguage();

  return (
    <section className="py-14 sm:py-16 lg:py-20 bg-[#FAF8F3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <SectionHeader
          kicker={t.home.publicationsKicker}
          title={t.home.publicationsTitle}
          actionLabel={t.home.publicationsAction}
          actionTo="/publications"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {publications.map((pub) => {
            const resolved = resolvePublishedTranslation(pub, language);
            if (!resolved) return null;

            return (
              <article key={pub.id} className="flex flex-col group">
                <button
                  type="button"
                  onClick={() => onSelectPublication(pub)}
                  className="block w-full text-start cursor-pointer"
                >
                  <BookCoverArt publication={pub} />
                </button>

                <div className="pt-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs text-[#52606D] tabular-nums">
                      <span className="text-[#8A6B38] font-medium">
                        {getLocalizedText(pub.category.name, language)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <bdi dir="ltr">{pub.publicationYear}</bdi>
                    </div>

                    <h3 className="text-base font-semibold text-[#202A25]">
                      <button
                        type="button"
                        onClick={() => onSelectPublication(pub)}
                        className="text-start hover:text-[#14532D] transition-colors cursor-pointer"
                      >
                        {resolved.translation.title}
                      </button>
                    </h3>

                    <p className="text-xs text-[#52606D]">
                      {getLocalizedText(pub.author, language)}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-[#E4DFD3] flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#52606D] truncate">
                      {getLocalizedText(pub.bookLanguage, language)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectPublication(pub)}
                      className="inline-flex items-center gap-1 font-medium text-[#14532D] hover:text-[#0B3B2E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {pub.pdfAttachment && <FileText className="h-3.5 w-3.5" aria-hidden="true" />}
                      <span>{t.home.viewPublication}</span>
                    </button>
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
