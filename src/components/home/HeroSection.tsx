import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { HomePagePayload } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { getLocalizedText } from '../../i18n/formatters';
import { SafeImage } from '../common/SafeImage';

interface HeroSectionProps {
  hero: HomePagePayload['heroFeature'];
}

export function HeroSection({ hero }: HeroSectionProps) {
  const { language } = useLanguage();

  return (
    <section className="bg-[#FAF8F3] border-b border-[#E4DFD3]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
        {/* Two-column editorial marquee hero with balanced stretch alignment */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Editorial Typography Column */}
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <div className="space-y-3">
              <p className="text-xs sm:text-sm font-medium text-[#8A6B38]">
                {getLocalizedText(hero.eyebrow, language)}
              </p>
              <h1
                className={`font-display font-semibold text-[#0B3B2E] ${
                  language === 'ur'
                    ? 'text-3xl sm:text-4xl lg:text-[2.6rem]'
                    : 'text-3xl sm:text-4xl lg:text-[2.85rem] leading-[1.15] tracking-tight'
                }`}
              >
                {getLocalizedText(hero.headline, language)}
              </h1>
              <p className="text-base text-[#202A25]/80 max-w-xl leading-relaxed">
                {getLocalizedText(hero.subheadline, language)}
              </p>
            </div>

            {/* Parallel Bilingual Inscription */}
            <div className="pt-1 pb-2 border-y border-[#E4DFD3]">
              <p
                className={
                  language === 'en'
                    ? 'urdu-script text-lg text-[#14532D]'
                    : 'latin-script text-sm font-medium text-[#14532D]'
                }
              >
                {language === 'en'
                  ? 'تلنگانہ اسٹیٹ اردو اکیڈمی — زبان، ادب اور دکنی تہذیب کا امین'
                  : 'Telangana State Urdu Academy — Preserving Urdu Letters & Deccani Heritage'}
              </p>
            </div>

            {/* Actions */}
            <div className="flex flex-wrap items-center gap-4 pt-1">
              <Link
                to={hero.primaryCta.path}
                className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#14532D] text-[#FAF8F3] text-sm font-medium hover:bg-[#0B3B2E] transition-colors duration-150 whitespace-nowrap shrink-0 rounded-xs"
              >
                <span>{getLocalizedText(hero.primaryCta.label, language)}</span>
                <ArrowRight className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
              </Link>
              <Link
                to={hero.secondaryCta.path}
                className="inline-flex items-center gap-2 px-6 py-3 bg-white text-[#0B3B2E] text-sm font-medium border border-[#0B3B2E]/30 hover:border-[#0B3B2E] hover:bg-[#F2EEE4] transition-colors duration-150 whitespace-nowrap shrink-0 rounded-xs"
              >
                <span>{getLocalizedText(hero.secondaryCta.label, language)}</span>
              </Link>
            </div>
          </div>

          {/* Archival Architectural Media Column */}
          <div className="lg:col-span-6 flex flex-col">
            <figure className="flex-1 flex flex-col bg-white border border-[#E4DFD3] p-2.5">
              <div className="relative flex-1 min-h-[280px] sm:min-h-[360px] lg:min-h-0 overflow-hidden bg-[#0B3B2E]">
                <SafeImage
                  src={hero.image.url}
                  alt={getLocalizedText(hero.image.alt, language)}
                  fallbackTitle={getLocalizedText(hero.eyebrow, language)}
                  priority
                  className="w-full h-full lg:absolute lg:inset-0 object-cover"
                />
              </div>
              {hero.image.caption && (
                <figcaption className="pt-2.5 px-1 text-xs text-[#52606D] italic">
                  {getLocalizedText(hero.image.caption, language)}
                </figcaption>
              )}
            </figure>
          </div>
        </div>

        {/* Full-Width 4-Column Institutional Highlights Strip Below Hero Split */}
        <div className="mt-10 sm:mt-12 pt-8 border-t border-[#E4DFD3] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {hero.institutionalHighlights.map((highlight) => (
            <div key={highlight.id} className="space-y-1">
              <p className="text-xs font-medium text-[#8A6B38]">
                {getLocalizedText(highlight.label, language)}
              </p>
              <p className="font-display text-lg font-semibold text-[#0B3B2E] tabular-nums">
                {getLocalizedText(highlight.value, language)}
              </p>
              <p className="text-xs text-[#52606D] leading-relaxed">
                {getLocalizedText(highlight.note, language)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
