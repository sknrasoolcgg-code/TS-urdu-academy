import { useLanguage } from '../../context/LanguageContext';

interface LanguageSwitcherProps {
  surface?: 'dark' | 'light';
}

export function LanguageSwitcher({ surface = 'dark' }: LanguageSwitcherProps) {
  const { language, setLanguage, t } = useLanguage();

  const containerClasses =
    surface === 'dark'
      ? 'inline-flex items-center bg-[#072920] border border-[#FAF8F3]/20 p-0.5 rounded-sm'
      : 'inline-flex items-center bg-[#F2EEE4] border border-[#E4DFD3] p-0.5 rounded-sm';

  const getButtonClasses = (active: boolean) => {
    if (surface === 'dark') {
      return active
        ? 'bg-[#FAF8F3] text-[#0B3B2E] font-semibold'
        : 'text-[#FAF8F3]/80 hover:text-[#FAF8F3]';
    }
    return active
      ? 'bg-[#14532D] text-[#FAF8F3] font-semibold'
      : 'text-[#202A25]/80 hover:text-[#202A25]';
  };

  return (
    <div
      role="group"
      aria-label={t.language.switchLabel}
      className={`${containerClasses} shrink-0`}
    >
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-pressed={language === 'en'}
        lang="en"
        className={`h-7 inline-flex items-center justify-center px-2.5 text-xs rounded-xs transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer latin-script leading-none ${getButtonClasses(
          language === 'en'
        )}`}
      >
        English
      </button>
      <button
        type="button"
        onClick={() => setLanguage('ur')}
        aria-pressed={language === 'ur'}
        lang="ur"
        className={`h-7 inline-flex items-center justify-center px-2.5 text-xs rounded-xs transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer urdu-script leading-normal ${getButtonClasses(
          language === 'ur'
        )}`}
      >
        اردو
      </button>
    </div>
  );
}
