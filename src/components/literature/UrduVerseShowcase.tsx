import { useLanguage } from '../../context/LanguageContext';

interface UrduVerseShowcaseProps {
  stanzasUrdu?: string[][];
  stanzasEnglish?: string[][];
  featuredCoupletUrdu?: string[];
  featuredCoupletEnglish?: string[];
  literaryForm?: string;
}

/**
 * Urdu-first Nastaliq verse presentation panel for poetry and poet pages.
 * Renders original Urdu couplets/stanzas first in generous RTL Nastaliq script,
 * paired with an optional English literary gloss beneath.
 */
export function UrduVerseShowcase({
  stanzasUrdu,
  stanzasEnglish,
  featuredCoupletUrdu,
  featuredCoupletEnglish,
  literaryForm,
}: UrduVerseShowcaseProps) {
  const { t } = useLanguage();

  const resolvedUrduStanzas =
    stanzasUrdu && stanzasUrdu.length > 0
      ? stanzasUrdu
      : featuredCoupletUrdu && featuredCoupletUrdu.length > 0
      ? [featuredCoupletUrdu]
      : [];

  const resolvedEnglishStanzas =
    stanzasEnglish && stanzasEnglish.length > 0
      ? stanzasEnglish
      : featuredCoupletEnglish && featuredCoupletEnglish.length > 0
      ? [featuredCoupletEnglish]
      : [];

  if (resolvedUrduStanzas.length === 0) return null;

  return (
    <section
      aria-label={t.literature.urduVerseLabel}
      className="bg-[#FAF8F3] border-y-2 border-[#C5A46D]/60 px-5 sm:px-10 py-8 sm:py-10 space-y-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#8A6B38] pb-3 border-b border-[#E4DFD3]">
        <span className="font-semibold">{t.literature.urduVerseLabel}</span>
        {literaryForm && <span className="text-[#52606D]">{literaryForm}</span>}
      </div>

      {/* Urdu-First Nastaliq Couplets */}
      <div
        lang="ur"
        dir="rtl"
        className="urdu-script text-center text-xl sm:text-2xl lg:text-[1.75rem] text-[#0B3B2E] space-y-7"
      >
        {resolvedUrduStanzas.map((stanza, stanzaIdx) => (
          <blockquote key={stanzaIdx} className="space-y-2.5">
            {stanza.map((line, lineIdx) => (
              <p key={lineIdx}>{line}</p>
            ))}
          </blockquote>
        ))}
      </div>

      {/* Optional English Literary Gloss */}
      {resolvedEnglishStanzas.length > 0 && (
        <div
          lang="en"
          dir="ltr"
          className="pt-6 border-t border-[#E4DFD3] space-y-4 text-center"
        >
          <p className="latin-script text-[11px] font-medium uppercase tracking-wider text-[#8A6B38]">
            {t.literature.englishGlossLabel}
          </p>
          <div className="latin-script italic text-sm sm:text-[15px] text-[#52606D] space-y-4">
            {resolvedEnglishStanzas.map((stanza, stanzaIdx) => (
              <div key={stanzaIdx} className="space-y-1">
                {stanza.map((line, lineIdx) => (
                  <p key={lineIdx}>{line}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
