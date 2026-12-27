import { useEffect, useRef, type MouseEvent } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import type { LanguageCode, ProjectConfig } from '../config/portfolioConfig';
import {
  HOW_TO_USE_UI_LABELS,
  getHowToUseGuideBySlug,
} from '../data/howToUseGuides';
import type { TranslationDictionary } from '../i18n/translations';
import { ProjectCoverImage } from './ProjectCoverImage';

interface ProjectModalProps {
  project: ProjectConfig | null;
  t: TranslationDictionary;
  language?: LanguageCode;
  onClose: () => void;
  onNavigate?: (path: string) => void;
}

export function ProjectModal({
  project,
  t,
  language = 'en',
  onClose,
  onNavigate,
}: ProjectModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const copy = t.projects.items[project.id];
  const showLiveWebsite = Boolean(project.liveUrl && project.liveUrlConfirmed);
  const guide = getHowToUseGuideBySlug(project.id);
  const guideLocale = guide?.locales[language];
  const ui = HOW_TO_USE_UI_LABELS[language];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="animate-hero-scale relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-[#0A0A0A] shadow-2xl">
        {/* Top Modal Header Bar */}
        <div className="flex items-center justify-between gap-4 border-b border-[#E5E5E5] dark:border-[#262626] px-6 py-4">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#525252] dark:text-[#A3A3A3]">
            <span className="font-mono font-semibold tabular-nums text-black dark:text-white">
              {project.index}
            </span>
            <span aria-hidden="true">·</span>
            <span>{copy.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-black dark:text-white">{copy.status}</span>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={t.projects.closeModal}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-black text-black dark:text-white hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors shrink-0 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-7">
          <div className="overflow-hidden rounded-lg border border-[#E5E5E5] dark:border-[#262626] bg-black aspect-[16/10]">
            <ProjectCoverImage
              src={project.coverImage}
              alt={`${copy.name} — ${copy.coverNote}`}
              index={project.index}
              title={copy.name}
            />
          </div>

          {project.isConceptualCover && (
            <p className="-mt-4 text-xs text-[#737373] dark:text-[#A3A3A3]">
              {t.projects.conceptualPreviewLabel}
            </p>
          )}

          <div>
            <h3
              id="project-modal-title"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-black dark:text-white"
            >
              {copy.name}
            </h3>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
              {copy.fullDescription}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-[#E5E5E5] dark:border-[#262626] pt-6 sm:grid-cols-2">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-[#737373] dark:text-[#A3A3A3]">
                {t.projects.featuresHeading}
              </h4>
              <ul className="mt-3.5 space-y-2.5">
                {copy.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2.5 text-sm text-[#262626] dark:text-[#E5E5E5]"
                  >
                    <Check
                      className="mt-0.5 h-4 w-4 shrink-0 text-black dark:text-white"
                      aria-hidden="true"
                    />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-5">
              <div>
                <h4 className="text-xs font-semibold uppercase tracking-wide text-[#737373] dark:text-[#A3A3A3]">
                  {t.projects.techHeading}
                </h4>
                <p className="mt-3 text-sm leading-relaxed text-[#262626] dark:text-[#E5E5E5]">
                  {project.technologies.join(' · ')}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-[#E5E5E5] dark:border-[#262626] pt-4">
                <div>
                  <p className="text-xs text-[#737373] dark:text-[#A3A3A3]">
                    {t.projects.categoryLabel}
                  </p>
                  <p className="mt-1 text-sm font-medium text-black dark:text-white">
                    {copy.category}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#737373] dark:text-[#A3A3A3]">
                    {t.projects.statusLabel}
                  </p>
                  <p className="mt-1 text-sm font-medium text-black dark:text-white">
                    {copy.status}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {guide && guideLocale && (
            <div className="border-t border-[#E5E5E5] dark:border-[#262626] pt-6">
              <h4 className="text-xs font-semibold uppercase tracking-wide text-[#737373] dark:text-[#A3A3A3]">
                {ui.quickStepsLabel}
              </h4>
              <ol className="mt-3.5 space-y-2.5">
                {guideLocale.steps.map((step, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm text-[#262626] dark:text-[#E5E5E5]"
                  >
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#737373] dark:text-[#A3A3A3] shrink-0 pt-0.5">
                      0{idx + 1}
                    </span>
                    <div>
                      <span className="font-semibold text-black dark:text-white">
                        {step.title.replace(/^\d+\.\s*/, '')}
                      </span>
                      <span className="text-[#525252] dark:text-[#A3A3A3]">
                        {' '}
                        — {step.description}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E5E5E5] dark:border-[#262626] pt-6">
            <div className="flex flex-wrap items-center gap-3">
              {guide && (
                <a
                  href={guide.path}
                  onClick={(event: MouseEvent<HTMLAnchorElement>) => {
                    if (
                      !onNavigate ||
                      event.metaKey ||
                      event.ctrlKey ||
                      event.shiftKey ||
                      event.altKey ||
                      event.button !== 0
                    ) {
                      return;
                    }
                    event.preventDefault();
                    onClose();
                    onNavigate(guide.path);
                  }}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-black text-white dark:bg-white dark:text-black px-5 py-2.5 text-sm font-semibold hover:opacity-85 transition-opacity whitespace-nowrap"
                >
                  <span>{ui.fullGuideButton}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}

              <a
                href={`/${project.id}-legal`}
                onClick={(event: MouseEvent<HTMLAnchorElement>) => {
                  if (
                    !onNavigate ||
                    event.metaKey ||
                    event.ctrlKey ||
                    event.shiftKey ||
                    event.altKey ||
                    event.button !== 0
                  ) {
                    return;
                  }
                  event.preventDefault();
                  onClose();
                  onNavigate(`/${project.id}-legal`);
                }}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#D4D4D4] dark:border-[#2E2E2E] px-4 py-2.5 text-xs font-semibold text-black dark:text-white hover:border-black dark:hover:border-white transition-colors whitespace-nowrap"
              >
                <span>{project.id === 'mevvi' ? 'Mevvi Legal & Details' : 'Legal & Policies'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              {showLiveWebsite ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#D4D4D4] dark:border-[#2E2E2E] px-4 py-2.5 text-xs font-semibold text-black dark:text-white hover:border-black dark:hover:border-white transition-colors whitespace-nowrap"
                >
                  <span>{t.projects.visitWebsite}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center justify-center rounded-md border border-[#D4D4D4] dark:border-[#2E2E2E] px-5 py-2.5 text-sm font-medium text-black dark:text-white hover:border-black dark:hover:border-white transition-colors cursor-pointer"
            >
              {t.projects.closeModal}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
