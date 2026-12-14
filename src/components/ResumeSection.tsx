import { useEffect, useState } from 'react';
import { CheckCircle2, FileDown, FileText, X } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import type { TranslationDictionary } from '../i18n/translations';
import { downloadPortfolioResumePdf } from '../utils/resumePdf';
import { Reveal } from './Reveal';

interface ResumeSectionProps {
  t: TranslationDictionary;
}

export function ResumeSection({ t }: ResumeSectionProps) {
  const [downloaded, setDownloaded] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(false);

  useEffect(() => {
    if (!summaryOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSummaryOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [summaryOpen]);

  const handleDownloadPdf = () => {
    downloadPortfolioResumePdf();
    setDownloaded(true);
  };

  return (
    <section
      id="resume"
      className="border-b border-[#E5E5E5] dark:border-[#222222] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-xl border border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-[#0A0A0A] p-8 sm:p-12">
            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#525252] dark:text-[#A3A3A3]">
                  <span aria-hidden="true" className="h-2 w-2 rounded-xs bg-black dark:bg-white shrink-0" />
                  <span>{t.resume.eyebrow}</span>
                </div>
                <h2 className="mt-3 font-condensed text-3xl font-bold uppercase tracking-[-0.01em] text-black dark:text-white sm:text-5xl [text-wrap:balance]">
                  {t.resume.heading}
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
                  {t.resume.description}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md bg-black text-white dark:bg-white dark:text-black px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.06em] hover:opacity-85 hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileDown className="h-4 w-4" aria-hidden="true" />
                  <span>{t.resume.downloadButton}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSummaryOpen(true)}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-md border border-[#D4D4D4] dark:border-[#2E2E2E] bg-transparent px-5 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.06em] text-black dark:text-white hover:border-black dark:hover:border-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>{t.resume.previewSummaryButton}</span>
                </button>
              </div>
            </div>

            {downloaded && (
              <div
                role="status"
                className="mt-6 flex items-center gap-2.5 rounded-lg border border-black/25 dark:border-white/25 bg-[#F5F5F5] dark:bg-[#141414] px-4 py-3 text-xs sm:text-sm font-medium text-black dark:text-white"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{t.resume.downloadedNotice}</span>
              </div>
            )}
          </div>
        </Reveal>
      </div>

      {/* Preview Summary Modal */}
      {summaryOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-summary-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSummaryOpen(false);
          }}
        >
          <div className="animate-hero-scale flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-[#0A0A0A] shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#E5E5E5] dark:border-[#262626] px-6 py-4">
              <h3
                id="resume-summary-title"
                className="font-display text-base font-semibold text-black dark:text-white"
              >
                {t.resume.summaryModalTitle}
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  className="inline-flex h-9 items-center gap-1.5 rounded-md bg-black text-white dark:bg-white dark:text-black px-3.5 text-xs font-semibold hover:opacity-85 transition-opacity cursor-pointer"
                >
                  <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.resume.printSummary}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSummaryOpen(false)}
                  aria-label={t.resume.closeSummary}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E5E5E5] dark:border-[#262626] text-black dark:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="overflow-y-auto p-6 sm:p-8 space-y-6 text-sm text-[#262626] dark:text-[#E5E5E5]">
              <div>
                <p className="font-display text-2xl font-bold text-black dark:text-white">
                  {PORTFOLIO_CONFIG.company.name}
                </p>
                <p className="mt-1 text-xs text-[#525252] dark:text-[#A3A3A3]">
                  {t.hero.identities.slice(1).join(' · ')}
                </p>
                <p className="mt-1 text-xs text-[#525252] dark:text-[#A3A3A3]">
                  {PORTFOLIO_CONFIG.site.location} · {PORTFOLIO_CONFIG.contact.email} · {PORTFOLIO_CONFIG.contact.whatsappNumber}
                </p>
              </div>

              <div className="border-t border-[#E5E5E5] dark:border-[#262626] pt-5">
                <h4 className="text-xs font-semibold uppercase tracking-wide text-black dark:text-white">
                  {t.projects.eyebrow}
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {PORTFOLIO_CONFIG.projects.map((p) => {
                    const pCopy = t.projects.items[p.id];
                    return (
                      <li key={p.id}>
                        <span className="font-semibold text-black dark:text-white">
                          {pCopy.name}
                        </span>
                        <span className="text-xs text-[#737373] dark:text-[#A3A3A3]">
                          {' '}
                          — {pCopy.category} ({pCopy.status})
                        </span>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="border-t border-[#E5E5E5] dark:border-[#262626] pt-5">
                <h4 className="text-xs font-semibold uppercase tracking-wide text-black dark:text-white">
                  {t.skills.eyebrow}
                </h4>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {PORTFOLIO_CONFIG.skills.map((cat) => (
                    <div key={cat.id}>
                      <p className="font-semibold text-black dark:text-white">
                        {t.skills.categories[cat.id].title}
                      </p>
                      <p className="mt-0.5 text-xs text-[#525252] dark:text-[#A3A3A3]">
                        {cat.items.join(' · ')}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
