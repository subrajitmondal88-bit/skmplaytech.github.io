import { useState, type MouseEvent } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { MEVVI_HUB_META } from '../config/mevviLegalConfig';
import {
  PORTFOLIO_CONFIG,
  type LanguageCode,
  type ProjectConfig,
  type ProjectFilterGroup,
} from '../config/portfolioConfig';
import { HOW_TO_USE_BASE_PATH, HOW_TO_USE_UI_LABELS } from '../data/howToUseGuides';
import type { TranslationDictionary } from '../i18n/translations';
import { filterProjects } from '../utils/portfolioLogic';
import { ProjectCoverImage } from './ProjectCoverImage';
import { ProjectModal } from './ProjectModal';
import { Reveal } from './Reveal';

interface ProjectsSectionProps {
  t: TranslationDictionary;
  language?: LanguageCode;
  onNavigate?: (path: string) => void;
}

const ALL_FILTER_OPTIONS: ProjectFilterGroup[] = ['all', 'mobile', 'web-digital', 'concept'];
const FILTER_OPTIONS: ProjectFilterGroup[] = ALL_FILTER_OPTIONS.filter(
  (group) => group === 'all' || PORTFOLIO_CONFIG.projects.some((p) => p.filterGroup === group)
);

export function ProjectsSection({ t, language = 'en', onNavigate }: ProjectsSectionProps) {
  const ui = HOW_TO_USE_UI_LABELS[language];
  const [activeFilter, setActiveFilter] = useState<ProjectFilterGroup>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectConfig | null>(null);

  const handleInternalClick = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (!onNavigate) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  const visibleProjects = filterProjects(PORTFOLIO_CONFIG.projects, activeFilter);

  return (
    <section
      id="projects"
      className="border-b border-[#E5E5E5] dark:border-[#222222] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Section Header + Filter Tabs */}
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#525252] dark:text-[#A3A3A3]">
              <span aria-hidden="true" className="h-2 w-2 rounded-xs bg-black dark:bg-white shrink-0" />
              <span>{t.projects.eyebrow}</span>
            </div>
            <h2 className="mt-3 max-w-2xl font-condensed text-4xl font-bold uppercase tracking-[-0.01em] text-black dark:text-white sm:text-5xl [text-wrap:balance]">
              {t.projects.heading}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
              {t.projects.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.projects.eyebrow}
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-[#0A0A0A] p-1 self-start lg:self-auto"
          >
            {FILTER_OPTIONS.map((group) => {
              const isSelected = activeFilter === group;
              return (
                <button
                  key={group}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(group)}
                  className={`min-h-[38px] rounded-md px-3.5 py-2 text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-black text-white dark:bg-white dark:text-black shadow-sm'
                      : 'text-[#525252] dark:text-[#A3A3A3] hover:text-black dark:hover:text-white'
                  }`}
                >
                  {t.projects.filters[group]}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Centerpiece 2x2 Product Grid */}
        {visibleProjects.length === 0 ? (
          <p className="mt-12 text-sm text-[#737373] dark:text-[#A3A3A3]">
            {t.projects.emptyFilter}
          </p>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
            {visibleProjects.map((project, idx) => {
              const copy = t.projects.items[project.id];
              const showLiveLink = Boolean(project.liveUrl && project.liveUrlConfirmed);
              const isWideFeatured =
                project.id === 'parentstat' && visibleProjects.length % 2 === 1;

              return (
                <Reveal
                  key={project.id}
                  delay={idx * 0.06}
                  className={`h-full ${isWideFeatured ? 'md:col-span-2' : ''}`}
                >
                  <article
                    className={`group flex h-full flex-col overflow-hidden rounded-xl border border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-[#0A0A0A] transition-all duration-300 hover:-translate-y-1.5 hover:border-black dark:hover:border-white ${
                      isWideFeatured ? 'md:flex-row' : ''
                    }`}
                  >
                    {/* Cover Artwork (Monochrome Treatment) */}
                    <div
                      className={`relative overflow-hidden bg-black ${
                        isWideFeatured
                          ? 'aspect-[4/3] w-full md:aspect-auto md:w-[46%] md:shrink-0'
                          : 'aspect-[4/3] w-full'
                      }`}
                    >
                      <ProjectCoverImage
                        src={project.coverImage}
                        alt={`${copy.name} — ${copy.coverNote}`}
                        index={project.index}
                        title={copy.name}
                        className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                      <div>
                        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#737373] dark:text-[#A3A3A3]">
                          <span className="font-mono font-semibold tabular-nums text-black dark:text-white">
                            {project.index}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{copy.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-semibold text-black dark:text-white">
                            {copy.status}
                          </span>
                        </div>

                        <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-black dark:text-white">
                          {copy.name}
                        </h3>

                        <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
                          {copy.shortDescription}
                        </p>

                        {/* Top Product Highlights inline */}
                        <ul className="mt-4 space-y-1.5">
                          {copy.features.slice(0, isWideFeatured ? 4 : 3).map((feature) => (
                            <li
                              key={feature}
                              className="flex items-start gap-2 text-xs sm:text-[13px] text-[#262626] dark:text-[#D4D4D4]"
                            >
                              <Check
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-black dark:text-white"
                                aria-hidden="true"
                              />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 border-t border-[#E5E5E5] dark:border-[#222222] pt-5">
                        <p className="text-xs font-medium text-[#737373] dark:text-[#A3A3A3]">
                          {project.technologies.join(' · ')}
                        </p>

                        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                          {project.id === 'mevvi' ? (
                            <>
                              <a
                                href={MEVVI_HUB_META.path}
                                onClick={(e) => handleInternalClick(e, MEVVI_HUB_META.path)}
                                aria-label="Open Mevvi Legal & Product Overview"
                                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md bg-black text-white dark:bg-white dark:text-black px-4 py-2 text-xs font-semibold hover:opacity-85 hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0"
                              >
                                <span>Mevvi Legal &amp; Details</span>
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                              <button
                                type="button"
                                onClick={() => setSelectedProject(project)}
                                className="inline-flex min-h-[42px] items-center gap-1 text-xs font-semibold text-black dark:text-white hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                              >
                                <span>{t.projects.viewProject}</span>
                              </button>
                            </>
                          ) : project.id === 'parentstat' ? (
                            <>
                              <a
                                href="/blog/parentstat-android-parental-monitoring-app"
                                onClick={(e) =>
                                  handleInternalClick(
                                    e,
                                    '/blog/parentstat-android-parental-monitoring-app'
                                  )
                                }
                                aria-label="Read full ParentStat overview article"
                                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md bg-black text-white dark:bg-white dark:text-black px-4 py-2 text-xs font-semibold hover:opacity-85 hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0"
                              >
                                <span>Read Full Guide</span>
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                              <button
                                type="button"
                                onClick={() => setSelectedProject(project)}
                                aria-label={`${t.projects.viewProject} — ${copy.name}`}
                                className="inline-flex min-h-[42px] items-center gap-1 text-xs font-semibold text-black dark:text-white hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                              >
                                <span>{t.projects.viewProject}</span>
                              </button>
                            </>
                          ) : (
                            <>
                              <a
                                href={`${HOW_TO_USE_BASE_PATH}/${project.id}`}
                                onClick={(e) =>
                                  handleInternalClick(e, `${HOW_TO_USE_BASE_PATH}/${project.id}`)
                                }
                                aria-label={`${ui.cardButtonLabel} — ${copy.name}`}
                                className="inline-flex min-h-[42px] items-center gap-1.5 rounded-md bg-black text-white dark:bg-white dark:text-black px-4 py-2 text-xs font-semibold hover:opacity-85 hover:-translate-y-0.5 transition-all whitespace-nowrap shrink-0"
                              >
                                <span>{ui.cardButtonLabel}</span>
                                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </a>
                              <button
                                type="button"
                                onClick={() => setSelectedProject(project)}
                                aria-label={`${t.projects.viewProject} — ${copy.name}`}
                                className="inline-flex min-h-[42px] items-center gap-1 text-xs font-semibold text-black dark:text-white hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                              >
                                <span>{t.projects.viewProject}</span>
                              </button>
                            </>
                          )}

                          {project.id === 'mevvi' && (
                            <a
                              href={`${HOW_TO_USE_BASE_PATH}/mevvi`}
                              onClick={(e) =>
                                handleInternalClick(e, `${HOW_TO_USE_BASE_PATH}/mevvi`)
                              }
                              aria-label={`${ui.cardButtonLabel} — ${copy.name}`}
                              className="inline-flex min-h-[42px] items-center gap-1 text-xs font-semibold text-[#525252] dark:text-[#A3A3A3] hover:text-black dark:hover:text-white hover:underline whitespace-nowrap shrink-0"
                            >
                              <span>{ui.cardButtonLabel}</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}

                          {project.id === 'parentstat' && (
                            <a
                              href={`${HOW_TO_USE_BASE_PATH}/parentstat`}
                              onClick={(e) =>
                                handleInternalClick(e, `${HOW_TO_USE_BASE_PATH}/parentstat`)
                              }
                              aria-label={`${ui.cardButtonLabel} — ${copy.name}`}
                              className="inline-flex min-h-[42px] items-center gap-1 text-xs font-semibold text-[#525252] dark:text-[#A3A3A3] hover:text-black dark:hover:text-white hover:underline whitespace-nowrap shrink-0"
                            >
                              <span>{ui.cardButtonLabel}</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}

                          {project.id !== 'mevvi' && (
                            <a
                              href={`/${project.id}-legal`}
                              onClick={(e) => handleInternalClick(e, `/${project.id}-legal`)}
                              aria-label={`Legal & Policies — ${copy.name}`}
                              className="inline-flex min-h-[42px] items-center gap-1 text-xs font-semibold text-[#525252] dark:text-[#A3A3A3] hover:text-black dark:hover:text-white hover:underline whitespace-nowrap shrink-0"
                            >
                              <span>Legal &amp; Policies</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}

                          {showLiveLink && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex min-h-[42px] items-center gap-1 text-xs font-semibold text-black dark:text-white hover:underline whitespace-nowrap shrink-0"
                            >
                              <span>{t.projects.visitWebsite}</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        t={t}
        language={language}
        onClose={() => setSelectedProject(null)}
        onNavigate={onNavigate}
      />
    </section>
  );
}
