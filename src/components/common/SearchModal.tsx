import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, X, ArrowRight } from 'lucide-react';
import type { LanguageCode, SearchResultItem } from '../../types';
import { useLanguage } from '../../context/LanguageContext';
import { portalService } from '../../services/portalService';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type ModuleFilter = 'all' | 'news' | 'announcements' | 'events' | 'publications' | 'literature';

export function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const { language, t } = useLanguage();
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState('');
  const [moduleFilter, setModuleFilter] = useState<ModuleFilter>('all');
  const [languageFilter, setLanguageFilter] = useState<'all' | LanguageCode>('all');
  const [results, setResults] = useState<SearchResultItem[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const timer = window.setTimeout(() => inputRef.current?.focus(), 60);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    setLoading(true);
    portalService
      .searchPortal({
        query,
        module: moduleFilter,
        languageFilter,
        activeLanguage: language,
      })
      .then((data) => {
        if (!cancelled) {
          setResults(data);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [isOpen, query, moduleFilter, languageFilter, language]);

  if (!isOpen) return null;

  const moduleTabs: Array<{ id: ModuleFilter; label: string }> = [
    { id: 'all', label: t.search.allCategories },
    { id: 'announcements', label: t.search.moduleLabels.announcements },
    { id: 'news', label: t.search.moduleLabels.news },
    { id: 'events', label: t.search.moduleLabels.events },
    { id: 'publications', label: t.search.moduleLabels.publications },
    { id: 'literature', label: t.search.moduleLabels.literature },
  ];

  const handleSelect = (route: string) => {
    onClose();
    navigate(route);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0B3B2E]/70 backdrop-blur-[2px] flex items-start justify-center pt-12 sm:pt-20 px-4"
      role="dialog"
      aria-modal="true"
      aria-label={t.search.modalTitle}
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl bg-[#FAF8F3] border border-[#E4DFD3] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 px-5 py-4 bg-white border-b border-[#E4DFD3]">
          <Search className="h-5 w-5 text-[#14532D] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            dir="auto"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.search.placeholder}
            aria-label={t.search.modalTitle}
            className="flex-1 bg-transparent text-sm sm:text-base text-[#202A25] placeholder:text-[#52606D] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={t.search.close}
            className="inline-flex items-center justify-center h-9 w-9 text-[#52606D] hover:text-[#202A25] hover:bg-[#F2EEE4] rounded-xs transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Section & Language Filter Controls */}
        <div className="px-5 py-3 bg-[#FAF8F3] border-b border-[#E4DFD3] flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label={t.directory.filterByCategory}>
            {moduleTabs.map((tab) => {
              const active = moduleFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setModuleFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#14532D] text-[#FAF8F3]'
                      : 'text-[#202A25]/80 hover:bg-[#F2EEE4]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1 text-xs">
            {(['all', 'en', 'ur'] as const).map((langOpt) => {
              const active = languageFilter === langOpt;
              const label =
                langOpt === 'all'
                  ? t.search.allLanguages
                  : langOpt === 'en'
                  ? t.language.english
                  : t.language.urdu;
              return (
                <button
                  key={langOpt}
                  type="button"
                  onClick={() => setLanguageFilter(langOpt)}
                  className={`px-2.5 py-1 rounded-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0B3B2E] text-[#FAF8F3] font-medium'
                      : 'text-[#52606D] hover:text-[#202A25] hover:bg-[#F2EEE4]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Results */}
        <div className="max-h-[55vh] overflow-y-auto divide-y divide-[#E4DFD3]">
          {loading ? (
            <div className="p-8 text-center text-sm text-[#52606D]">{t.states.loading}</div>
          ) : results.length === 0 ? (
            <div className="p-10 text-center space-y-2">
              <p className="text-sm font-medium text-[#202A25]">{t.search.noResults}</p>
              <p className="text-xs text-[#52606D]">{t.search.quickPrompt}</p>
            </div>
          ) : (
            <>
              <div className="px-5 py-2.5 text-xs text-[#52606D] bg-[#F2EEE4]/60 tabular-nums">
                {results.length} {t.search.resultsFound}
              </div>
              {results.map((item) => (
                <button
                  key={`${item.module}-${item.id}`}
                  type="button"
                  onClick={() => handleSelect(item.route)}
                  className="w-full text-start px-5 py-4 bg-white hover:bg-[#FAF8F3] transition-colors flex items-start justify-between gap-4 cursor-pointer group"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-x-2 text-xs text-[#8A6B38] tabular-nums">
                      <span className="font-medium">{t.search.moduleLabels[item.module]}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#52606D]">{item.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#52606D]">{item.dateLabel}</span>
                      {item.referenceNumber && (
                        <>
                          <span aria-hidden="true">·</span>
                          <bdi dir="ltr" className="text-[#52606D] latin-script">
                            {item.referenceNumber}
                          </bdi>
                        </>
                      )}
                    </div>
                    <p
                      dir="auto"
                      className="text-sm sm:text-base font-medium text-[#202A25] group-hover:text-[#14532D] transition-colors"
                    >
                      {item.title}
                    </p>
                    <p dir="auto" className="text-xs text-[#52606D] line-clamp-2">
                      {item.summary}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 text-[#52606D] group-hover:text-[#14532D] mt-1 shrink-0 rtl:rotate-180"
                    aria-hidden="true"
                  />
                </button>
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
