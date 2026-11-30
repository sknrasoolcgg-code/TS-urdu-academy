import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, FileText, Info, Link2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  formatDisplayDate,
  getLocalizedText,
  getPublishedLanguages,
  resolvePublishedTranslation,
} from '../i18n/formatters';
import { portalService } from '../services/portalService';
import type { NewsDetailPayload } from '../types';
import { BiDiText } from '../components/common/BiDiText';
import { Breadcrumbs } from '../components/common/Breadcrumbs';
import { LanguageSwitcher } from '../components/common/LanguageSwitcher';
import { SafeImage } from '../components/common/SafeImage';
import { RelatedNewsSection } from '../components/news/RelatedNewsSection';

export function NewsDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { language, t } = useLanguage();

  const [payload, setPayload] = useState<NewsDetailPayload | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);
  const [error, setError] = useState(false);
  const [copied, setCopied] = useState(false);
  const [activeAttachmentId, setActiveAttachmentId] = useState<string | null>(null);

  const loadArticle = useCallback(async () => {
    if (!slug) {
      setNotFound(true);
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(false);
    setNotFound(false);
    setActiveAttachmentId(null);
    try {
      const result = await portalService.getNewsBySlug(slug);
      if (!result) {
        setNotFound(true);
        setPayload(null);
      } else {
        setPayload(result);
      }
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  }, [slug]);

  useEffect(() => {
    void loadArticle();
  }, [loadArticle]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div className="inline-block h-8 w-8 border-2 border-[#14532D] border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-sm text-[#52606D]">{t.states.loading}</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-4">
        <p className="text-lg font-semibold text-[#202A25]">{t.states.errorTitle}</p>
        <button
          type="button"
          onClick={() => void loadArticle()}
          className="px-5 py-2.5 bg-[#14532D] text-[#FAF8F3] text-sm font-medium hover:bg-[#0B3B2E] transition-colors cursor-pointer"
        >
          {t.states.retry}
        </button>
      </div>
    );
  }

  if (notFound || !payload) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center space-y-5">
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#202A25]">
          {t.news.notFoundTitle}
        </h1>
        <p className="text-sm sm:text-base text-[#52606D]">{t.news.notFoundDesc}</p>
        <Link
          to="/news"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#14532D] text-[#FAF8F3] text-sm font-medium hover:bg-[#0B3B2E] transition-colors"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          <span>{t.news.backToNews}</span>
        </Link>
      </div>
    );
  }

  const { article, relatedNews } = payload;
  const resolved = resolvePublishedTranslation(article, language);
  if (!resolved) {
    return (
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-24 text-center space-y-5">
        <h1 className="text-2xl sm:text-3xl font-semibold text-[#202A25]">
          {t.news.notFoundTitle}
        </h1>
        <Link
          to="/news"
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#14532D] text-[#FAF8F3] text-sm font-medium hover:bg-[#0B3B2E] transition-colors"
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
          <span>{t.news.backToNews}</span>
        </Link>
      </div>
    );
  }

  const articleDir = resolved.resolvedLanguage === 'ur' ? 'rtl' : 'ltr';
  const articleScriptClass =
    resolved.resolvedLanguage === 'ur' ? 'urdu-script' : 'latin-script';
  const publishedLangs = getPublishedLanguages(article);
  const editionsSummary =
    publishedLangs.length === 2
      ? t.news.bilingualAvailable
      : publishedLangs[0] === 'ur'
      ? t.news.urduEditionOnly
      : t.news.englishEditionOnly;

  const paragraphs = resolved.translation.body
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <article className="bg-[#FFFFFF]">
      {/* Dark Institutional Article Masthead */}
      <header className="bg-[#0B3B2E] text-[#FAF8F3] border-b border-[#C5A46D]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-10 pb-10 sm:pb-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Breadcrumbs
              ariaLabel={t.news.breadcrumbLabel}
              variant="dark"
              items={[
                { label: t.nav.home, to: '/' },
                { label: t.nav.news, to: '/news' },
                {
                  label: resolved.translation.title,
                  lang: resolved.resolvedLanguage,
                  dir: articleDir,
                },
              ]}
            />
            <div className="mb-5">
              <LanguageSwitcher surface="dark" />
            </div>
          </div>

          <div className="max-w-4xl space-y-4">
            {/* Inline editorial metadata */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-[#FAF8F3]/80 tabular-nums">
              <Link
                to={`/news?category=${encodeURIComponent(article.category.slug)}`}
                className="font-medium text-[#C5A46D] hover:underline"
              >
                {getLocalizedText(article.category.name, language)}
              </Link>
              <span aria-hidden="true">·</span>
              <time dateTime={article.publishedDate}>
                {formatDisplayDate(article.publishedDate, language)}
              </time>
              <span aria-hidden="true">·</span>
              <span>
                <BiDiText dir="ltr">{article.readTimeMinutes}</BiDiText> {t.home.minRead}
              </span>
              <span aria-hidden="true">·</span>
              <span>{getLocalizedText(article.authorLabel, language)}</span>
            </div>

            <h1
              lang={resolved.resolvedLanguage}
              dir={articleDir}
              className={`text-2xl sm:text-4xl lg:text-[2.5rem] font-semibold text-[#FAF8F3] text-start ${articleScriptClass}`}
            >
              {resolved.translation.title}
            </h1>

            <p
              lang={resolved.resolvedLanguage}
              dir={articleDir}
              className={`text-sm sm:text-base lg:text-lg text-[#FAF8F3]/85 max-w-[66ch] text-start ${articleScriptClass}`}
            >
              {resolved.translation.summary}
            </p>
          </div>
        </div>
      </header>

      {/* Main Article Body + Dispatch Metadata Rail */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Primary Reading Column */}
          <div className="lg:col-span-8 space-y-8">
            {resolved.isFallback && (
              <div
                role="note"
                className="bg-[#FAF8F3] border border-[#E4DFD3] p-4 sm:p-5 flex items-start gap-3"
              >
                <Info
                  className="h-5 w-5 text-[#8A6B38] shrink-0 mt-0.5"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
                <p className="text-xs sm:text-sm text-[#52606D]">
                  {resolved.resolvedLanguage === 'en'
                    ? t.language.fallbackToEnglish
                    : t.language.fallbackToUrdu}
                </p>
              </div>
            )}

            {/* Featured Photograph */}
            {article.featuredImage && (
              <figure className="bg-[#FAF8F3] border border-[#E4DFD3] p-2.5 sm:p-3">
                <div className="aspect-[16/9] overflow-hidden bg-[#0B3B2E]">
                  <SafeImage
                    src={article.featuredImage.url}
                    alt={getLocalizedText(article.featuredImage.alt, language)}
                    fallbackTitle={resolved.translation.title}
                    priority
                  />
                </div>
                {article.featuredImage.caption && (
                  <figcaption className="pt-3 px-2 pb-1 text-xs sm:text-sm text-[#52606D] border-t border-[#E4DFD3] mt-3">
                    {getLocalizedText(article.featuredImage.caption, language)}
                  </figcaption>
                )}
              </figure>
            )}

            {/* Article Prose */}
            <div
              lang={resolved.resolvedLanguage}
              dir={articleDir}
              className={`space-y-6 text-base sm:text-[1.0625rem] text-[#202A25] max-w-[66ch] text-start ${articleScriptClass}`}
            >
              {paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Official Attachments */}
            {article.attachments && article.attachments.length > 0 && (
              <section
                aria-labelledby="news-attachments-heading"
                className="pt-8 border-t border-[#E4DFD3] space-y-4"
              >
                <h2
                  id="news-attachments-heading"
                  className="text-lg font-semibold text-[#202A25]"
                >
                  {t.news.attachmentsHeading}
                </h2>

                <ul className="space-y-3">
                  {article.attachments.map((att) => (
                    <li
                      key={att.id}
                      className="bg-[#FAF8F3] border border-[#E4DFD3] p-4 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-start gap-3 min-w-0">
                          <FileText
                            className="h-5 w-5 text-[#14532D] shrink-0 mt-0.5"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-[#202A25]">
                              {getLocalizedText(att.label, language)}
                            </p>
                            <p className="text-xs text-[#52606D] mt-0.5">
                              <BiDiText dir="ltr">{att.fileName}</BiDiText> ·{' '}
                              <BiDiText dir="ltr">{att.fileSizeLabel}</BiDiText>
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() =>
                            setActiveAttachmentId(
                              activeAttachmentId === att.id ? null : att.id
                            )
                          }
                          className="px-4 py-2 text-xs font-medium bg-[#14532D] text-[#FAF8F3] hover:bg-[#0B3B2E] transition-colors cursor-pointer whitespace-nowrap shrink-0 rounded-xs"
                        >
                          {t.modal.downloadAttachment}
                        </button>
                      </div>

                      {activeAttachmentId === att.id && (
                        <p className="text-xs text-[#52606D] pt-2.5 border-t border-[#E4DFD3]">
                          {t.modal.simulatedPdfNote}
                        </p>
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* Institutional Dispatch Metadata Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="bg-[#FAF8F3] border border-[#E4DFD3]">
              <div className="px-5 py-4 border-b border-[#E4DFD3] bg-[#F2EEE4]/70">
                <h2 className="text-base font-semibold text-[#202A25]">
                  {t.news.articleInfoHeading}
                </h2>
              </div>

              <dl className="divide-y divide-[#E4DFD3] text-sm">
                <div className="px-5 py-3.5 space-y-1">
                  <dt className="text-xs text-[#52606D]">{t.news.publishedDateLabel}</dt>
                  <dd className="font-medium text-[#202A25] tabular-nums">
                    <time dateTime={article.publishedDate}>
                      {formatDisplayDate(article.publishedDate, language)}
                    </time>
                  </dd>
                </div>

                <div className="px-5 py-3.5 space-y-1">
                  <dt className="text-xs text-[#52606D]">{t.news.categoryMetaLabel}</dt>
                  <dd className="font-medium text-[#14532D]">
                    <Link
                      to={`/news?category=${encodeURIComponent(article.category.slug)}`}
                      className="hover:underline"
                    >
                      {getLocalizedText(article.category.name, language)}
                    </Link>
                  </dd>
                </div>

                <div className="px-5 py-3.5 space-y-1">
                  <dt className="text-xs text-[#52606D]">{t.news.deskLabel}</dt>
                  <dd className="font-medium text-[#202A25]">
                    {getLocalizedText(article.authorLabel, language)}
                  </dd>
                </div>

                <div className="px-5 py-3.5 space-y-1">
                  <dt className="text-xs text-[#52606D]">{t.news.readTimeLabel}</dt>
                  <dd className="font-medium text-[#202A25] tabular-nums">
                    <BiDiText dir="ltr">{article.readTimeMinutes}</BiDiText>{' '}
                    {t.home.minRead}
                  </dd>
                </div>

                <div className="px-5 py-3.5 space-y-1">
                  <dt className="text-xs text-[#52606D]">{t.news.editionsLabel}</dt>
                  <dd className="font-medium text-[#202A25]">{editionsSummary}</dd>
                </div>

                <div className="px-5 py-3.5 space-y-1">
                  <dt className="text-xs text-[#52606D]">{t.news.statusLabel}</dt>
                  <dd className="font-medium text-[#14532D]">{t.news.statusPublished}</dd>
                </div>
              </dl>
            </div>

            {/* Utility Actions */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => void handleCopyLink()}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#FFFFFF] border border-[#E4DFD3] text-[#202A25] hover:border-[#14532D] hover:text-[#14532D] transition-colors cursor-pointer rounded-xs"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[#14532D]" aria-hidden="true" />
                    <span>{t.news.linkCopied}</span>
                  </>
                ) : (
                  <>
                    <Link2 className="h-4 w-4" aria-hidden="true" />
                    <span>{t.news.copyLink}</span>
                  </>
                )}
              </button>

              <Link
                to="/news"
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium bg-[#14532D] text-[#FAF8F3] hover:bg-[#0B3B2E] transition-colors rounded-xs"
              >
                <ArrowLeft className="h-4 w-4 rtl:rotate-180" aria-hidden="true" />
                <span>{t.news.backToNews}</span>
              </Link>
            </div>
          </aside>
        </div>
      </div>

      {/* Related News Section */}
      <RelatedNewsSection items={relatedNews} />
    </article>
  );
}
