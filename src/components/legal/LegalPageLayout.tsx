import { useEffect, useState, type MouseEvent, type ReactNode } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import {
  COMPANY_LEGAL_CONFIG,
  COMPANY_LEGAL_ROUTES,
  getAdjacentScopedLegalRoutes,
  type ScopedLegalRouteMeta,
} from '../../config/legalSuiteConfig';
import type { LegalPageDocument, LegalRouteMeta } from '../../config/mevviLegalConfig';
import type { ThemeMode } from '../../config/portfolioConfig';
import type { TranslationDictionary } from '../../i18n/translations';
import { BackToTop } from '../BackToTop';
import { Footer } from '../Footer';
import { AccountDeletionForm } from './AccountDeletionForm';

type NavRouteItem = LegalRouteMeta | ScopedLegalRouteMeta;

function getRouteHref(route: NavRouteItem): string {
  return 'routePath' in route ? route.routePath : route.path;
}

interface LegalPageLayoutProps {
  document: LegalPageDocument;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (path: string) => void;
  t: TranslationDictionary;
  /** Optional scope overrides; defaults to SKM PLAY TECH company-only legal scope */
  isCompanyScope?: boolean;
  entityName?: string;
  applicationLabel?: string;
  platformsLabel?: string;
  hubPath?: string;
  hubLabel?: string;
  routes?: readonly NavRouteItem[];
  supportEmail?: string;
  deletionEndpoint?: string;
  usernameLabel?: string;
  usernamePlaceholder?: string;
}

const INTERNAL_ROUTE_REGEX =
  /(\/(?:epaisa|mevvi|stitchbook|qrstudio|parentstat)-legal\/(?:privacy-policy|terms-and-conditions|community-guidelines|refund-and-cancellation|account-deletion)|\/privacy-policy|\/terms-and-conditions|\/community-guidelines|\/refund-and-cancellation|\/account-deletion)/g;

function renderTextWithLegalLinks(
  text: string,
  onNavigate: (path: string) => void,
  routes: readonly NavRouteItem[]
): ReactNode {
  const parts = text.split(INTERNAL_ROUTE_REGEX);
  if (parts.length === 1) return text;

  return parts.map((part, idx) => {
    const matched = routes.find((r) => getRouteHref(r) === part || r.path === part);
    const targetHref = matched ? getRouteHref(matched) : part.startsWith('/') ? part : '';
    if (!targetHref) {
      return <span key={idx}>{part}</span>;
    }

    return (
      <a
        key={idx}
        href={targetHref}
        onClick={(e) => {
          if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
          e.preventDefault();
          onNavigate(targetHref);
        }}
        className="font-medium text-black dark:text-white underline underline-offset-4 hover:opacity-75 transition-opacity"
      >
        {part}
      </a>
    );
  });
}

export function LegalPageLayout({
  document: doc,
  theme,
  onToggleTheme,
  onNavigate,
  t,
  isCompanyScope = true,
  entityName = COMPANY_LEGAL_CONFIG.entityName,
  applicationLabel = `${COMPANY_LEGAL_CONFIG.entityName} (${COMPANY_LEGAL_CONFIG.category})`,
  platformsLabel = COMPANY_LEGAL_CONFIG.platforms,
  hubPath = '/privacy-policy',
  hubLabel = 'Company Legal',
  routes = COMPANY_LEGAL_ROUTES,
  supportEmail = COMPANY_LEGAL_CONFIG.supportEmail,
  deletionEndpoint = COMPANY_LEGAL_CONFIG.deletionRequestEndpoint,
  usernameLabel = 'Full name or inquiry reference',
  usernamePlaceholder,
}: LegalPageLayoutProps) {
  const [activeSectionId, setActiveSectionId] = useState<string>(doc.sections[0]?.id ?? '');
  const [mobileTocOpen, setMobileTocOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const adjacent = getAdjacentScopedLegalRoutes(routes, doc.meta.slug);

  // Reset active section & collapsible drawers when switching legal documents
  useEffect(() => {
    setActiveSectionId(doc.sections[0]?.id ?? '');
    setMobileTocOpen(false);
    setMobileMenuOpen(false);
  }, [doc.meta.slug, doc.sections, entityName]);

  // Scrollspy for sticky desktop Table of Contents
  useEffect(() => {
    const ids = doc.sections.map((s) => s.id);
    const elements = ids
      .map((id) => window.document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-96px 0px -65% 0px',
        threshold: [0, 0.2],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [doc.meta.slug, doc.sections]);

  const handleRouteClick = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  const handleSectionJump = (sectionId: string) => {
    setActiveSectionId(sectionId);
    setMobileTocOpen(false);
    const target = window.document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="relative z-10 min-h-screen bg-white text-[#111111] dark:bg-transparent dark:text-white transition-colors duration-200">
      {/* Minimalist Legal Header */}
      <header className="sticky top-0 z-40 border-b border-[#E5E5E5] dark:border-[#222222] bg-white/95 dark:bg-black/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <a
              href={hubPath}
              onClick={(e) => handleRouteClick(e, hubPath)}
              className="inline-flex items-center gap-2.5 text-black dark:text-white hover:opacity-75 transition-opacity shrink-0"
              aria-label={`Open ${entityName} Legal`}
            >
              <span className="flex h-8 min-w-8 px-1.5 items-center justify-center rounded-md border border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-[#0A0A0A] font-condensed text-xs font-extrabold tracking-tight">
                SKM
              </span>
              <span className="font-display text-sm font-bold tracking-tight whitespace-nowrap">
                {entityName}
                <span className="ml-1.5 font-normal text-[#737373] dark:text-[#A3A3A3]">Legal</span>
              </span>
            </a>
          </div>

          {/* Desktop single-line legal navigation */}
          <nav aria-label="Legal documents navigation" className="hidden lg:flex items-center gap-6">
            {routes.map((route) => {
              const href = getRouteHref(route);
              const isActive = route.slug === doc.meta.slug;
              return (
                <a
                  key={route.slug}
                  href={href}
                  onClick={(e) => handleRouteClick(e, href)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-5 text-xs font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? 'text-black dark:text-white font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-black dark:after:bg-white'
                      : 'text-[#525252] dark:text-[#A3A3A3] hover:text-black dark:hover:text-white'
                  }`}
                >
                  {route.shortLabel}
                </a>
              );
            })}
          </nav>

          {/* Actions: Back to site, Theme Toggle, Mobile Menu */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href="/"
              onClick={(e) => handleRouteClick(e, '/')}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-[#E5E5E5] dark:border-[#262626] px-3 py-1.5 text-xs font-medium text-[#404040] dark:text-[#C7C7C7] hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              {COMPANY_LEGAL_CONFIG.entityName}
            </a>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E5E5E5] dark:border-[#262626] text-[#404040] dark:text-[#C7C7C7] hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white transition-colors cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close legal menu' : 'Open legal menu'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[#E5E5E5] dark:border-[#262626] text-black dark:text-white lg:hidden cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Legal Page Switcher */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile legal navigation"
            className="border-t border-[#E5E5E5] dark:border-[#222222] bg-white dark:bg-black px-5 py-4 lg:hidden"
          >
            <ul className="space-y-1">
              {routes.map((route) => {
                const href = getRouteHref(route);
                const isActive = route.slug === doc.meta.slug;
                return (
                  <li key={route.slug}>
                    <a
                      href={href}
                      onClick={(e) => handleRouteClick(e, href)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`block rounded-md px-3 py-2 text-sm transition-colors ${
                        isActive
                          ? 'bg-[#F5F5F5] dark:bg-[#141414] font-semibold text-black dark:text-white'
                          : 'text-[#525252] dark:text-[#A3A3A3] hover:text-black dark:hover:text-white'
                      }`}
                    >
                      {route.navLabel}
                    </a>
                  </li>
                );
              })}
              <li className="pt-2 mt-2 border-t border-[#E5E5E5] dark:border-[#222222]">
                <a
                  href="/"
                  onClick={(e) => handleRouteClick(e, '/')}
                  className="flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-[#404040] dark:text-[#C7C7C7]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Back to {COMPANY_LEGAL_CONFIG.entityName}
                </a>
              </li>
            </ul>
          </nav>
        )}
      </header>

      <main id="main-content" className="mx-auto max-w-[1240px] px-5 sm:px-8 pt-10 pb-20 sm:pt-14">
        {/* Document Header */}
        <div className="border-b border-[#E5E5E5] dark:border-[#222222] pb-8 sm:pb-10">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#737373] dark:text-[#A3A3A3]">
            <a
              href="/"
              onClick={(e) => handleRouteClick(e, '/')}
              className="hover:text-black dark:hover:text-white transition-colors"
            >
              {COMPANY_LEGAL_CONFIG.entityName}
            </a>
            <span aria-hidden="true">/</span>
            <a
              href={hubPath}
              onClick={(e) => handleRouteClick(e, hubPath)}
              className="hover:text-black dark:hover:text-white transition-colors"
            >
              {hubLabel}
            </a>
            <span aria-hidden="true">/</span>
            <span className="text-black dark:text-white font-medium">{doc.title}</span>
          </nav>

          <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] leading-[1.12] text-black dark:text-white">
            {doc.title}
          </h1>

          <p className="mt-4 max-w-[70ch] text-base sm:text-[17px] leading-[1.7] text-[#404040] dark:text-[#C7C7C7]">
            {doc.introduction}
          </p>

          {/* Clean unboxed metadata strip */}
          <dl className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#525252] dark:text-[#A3A3A3]">
            <div className="inline-flex items-center gap-1.5">
              <dt className="font-semibold text-black dark:text-white">
                {isCompanyScope ? 'Entity:' : 'Application:'}
              </dt>
              <dd>{applicationLabel}</dd>
            </div>
            <span aria-hidden="true" className="text-[#D4D4D4] dark:text-[#333333]">·</span>
            <div className="inline-flex items-center gap-1.5">
              <dt className="font-semibold text-black dark:text-white">
                {isCompanyScope ? 'Scope:' : 'Platforms:'}
              </dt>
              <dd>{platformsLabel}</dd>
            </div>
            <span aria-hidden="true" className="text-[#D4D4D4] dark:text-[#333333]">·</span>
            <div className="inline-flex items-center gap-1.5">
              <dt className="font-semibold text-black dark:text-white">Effective Date:</dt>
              <dd>{COMPANY_LEGAL_CONFIG.effectiveDate}</dd>
            </div>
            <span aria-hidden="true" className="text-[#D4D4D4] dark:text-[#333333]">·</span>
            <div className="inline-flex items-center gap-1.5">
              <dt className="font-semibold text-black dark:text-white">Last Updated:</dt>
              <dd>{COMPANY_LEGAL_CONFIG.lastUpdatedDate}</dd>
            </div>
          </dl>
        </div>

        {/* Collapsible Mobile Table of Contents */}
        <div className="mt-6 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileTocOpen((prev) => !prev)}
            aria-expanded={mobileTocOpen}
            aria-controls="mobile-toc-panel"
            className="flex w-full items-center justify-between rounded-lg border border-[#E5E5E5] dark:border-[#262626] bg-[#FAFAFA] dark:bg-[#0A0A0A] px-4 py-3 text-left text-sm font-semibold text-black dark:text-white cursor-pointer"
          >
            <span>On this page ({doc.sections.length} sections)</span>
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-200 ${
                mobileTocOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </button>

          {mobileTocOpen && (
            <nav
              id="mobile-toc-panel"
              aria-label="Table of contents"
              className="mt-2 rounded-lg border border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-[#0A0A0A] p-3"
            >
              <ol className="space-y-1">
                {doc.sections.map((section) => (
                  <li key={section.id}>
                    <button
                      type="button"
                      onClick={() => handleSectionJump(section.id)}
                      className={`w-full rounded-md px-2.5 py-1.5 text-left text-sm transition-colors cursor-pointer ${
                        activeSectionId === section.id
                          ? 'bg-[#F5F5F5] dark:bg-[#171717] font-semibold text-black dark:text-white'
                          : 'text-[#525252] dark:text-[#A3A3A3] hover:text-black dark:hover:text-white'
                      }`}
                    >
                      <span className="mr-2 tabular-nums text-[#737373]">{section.number}.</span>
                      {section.title}
                    </button>
                  </li>
                ))}
              </ol>
            </nav>
          )}
        </div>

        {/* Main Content Grid: Sticky Desktop TOC + Reading Column */}
        <div className="mt-10 lg:mt-12 lg:grid lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14">
          {/* Desktop Sticky Sidebar TOC */}
          <aside className="hidden lg:block" aria-label="Document outline">
            <div className="sticky top-24 max-h-[calc(100vh-7.5rem)] overflow-y-auto pr-3">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#737373] dark:text-[#8A8A8A]">
                On this page
              </p>
              <nav aria-label="Table of contents" className="mt-3">
                <ol className="space-y-1 border-l border-[#E5E5E5] dark:border-[#222222]">
                  {doc.sections.map((section) => {
                    const isActive = activeSectionId === section.id;
                    return (
                      <li key={section.id}>
                        <button
                          type="button"
                          onClick={() => handleSectionJump(section.id)}
                          className={`-ml-px block w-full border-l-2 py-1.5 pl-3.5 text-left text-[13px] leading-snug transition-colors cursor-pointer ${
                            isActive
                              ? 'border-black dark:border-white font-semibold text-black dark:text-white'
                              : 'border-transparent text-[#525252] dark:text-[#999999] hover:border-[#A3A3A3] hover:text-black dark:hover:text-white'
                          }`}
                        >
                          <span className="mr-1.5 tabular-nums text-[#737373] dark:text-[#737373]">
                            {section.number}.
                          </span>
                          {section.title}
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </nav>

              <div className="mt-8 border-t border-[#E5E5E5] dark:border-[#222222] pt-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#737373] dark:text-[#8A8A8A]">
                  All Legal Pages
                </p>
                <ul className="mt-2.5 space-y-1.5">
                  {routes.map((route) => {
                    const href = getRouteHref(route);
                    const isCurrent = route.slug === doc.meta.slug;
                    return (
                      <li key={route.slug}>
                        <a
                          href={href}
                          onClick={(e) => handleRouteClick(e, href)}
                          className={`block text-[13px] transition-colors ${
                            isCurrent
                              ? 'font-semibold text-black dark:text-white'
                              : 'text-[#525252] dark:text-[#999999] hover:text-black dark:hover:text-white'
                          }`}
                        >
                          {route.navLabel}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </aside>

          {/* Document Body */}
          <article className="min-w-0 max-w-[74ch]">
            {doc.sections.map((section) => (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-24 border-b border-[#EDEDED] dark:border-[#1E1E1E] py-8 first:pt-0 last:border-b-0"
              >
                <h2 className="font-display text-xl sm:text-[22px] font-bold tracking-[-0.015em] text-black dark:text-white">
                  <span className="mr-2 tabular-nums text-[#737373] dark:text-[#8A8A8A]">
                    {section.number}.
                  </span>
                  {section.title}
                </h2>

                <div className="mt-4 space-y-4">
                  {section.paragraphs.map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-[15.5px] leading-[1.78] text-[#262626] dark:text-[#D4D4D4]"
                    >
                      {renderTextWithLegalLinks(paragraph, onNavigate, routes)}
                    </p>
                  ))}
                </div>

                {section.steps && section.steps.length > 0 && (
                  <ol className="mt-5 space-y-3">
                    {section.steps.map((step) => (
                      <li
                        key={step.stepNumber}
                        className="flex items-start gap-4 rounded-lg border border-[#E5E5E5] dark:border-[#242424] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-4"
                      >
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#D4D4D4] dark:border-[#333333] bg-white dark:bg-black text-xs font-bold tabular-nums text-black dark:text-white">
                          {step.stepNumber}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-black dark:text-white">
                            Step {step.stepNumber}: {step.label}
                          </p>
                          <p className="mt-1 text-sm leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
                            {step.detail}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ol>
                )}

                {section.bullets && section.bullets.length > 0 && (
                  <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[15px] leading-[1.72] text-[#262626] dark:text-[#D4D4D4]">
                    {section.bullets.map((bullet, index) => (
                      <li key={index} className="pl-1">
                        {renderTextWithLegalLinks(bullet, onNavigate, routes)}
                      </li>
                    ))}
                  </ul>
                )}

                {section.callout && (
                  <div className="mt-5 rounded-lg border border-[#E5E5E5] dark:border-[#262626] bg-[#FAFAFA] dark:bg-[#0C0C0C] p-4 sm:p-5">
                    <p className="text-sm font-semibold text-black dark:text-white">
                      {section.callout.title}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#404040] dark:text-[#C7C7C7]">
                      {renderTextWithLegalLinks(section.callout.body, onNavigate, routes)}
                    </p>
                  </div>
                )}

                {section.includeDeletionForm && (
                  <AccountDeletionForm
                    entityName={entityName}
                    supportEmail={supportEmail}
                    endpoint={deletionEndpoint}
                    usernameLabel={usernameLabel}
                    usernamePlaceholder={usernamePlaceholder}
                  />
                )}
              </section>
            ))}

            {/* Previous / Next Policy Navigation */}
            <nav
              aria-label="Adjacent legal documents"
              className="mt-12 grid grid-cols-1 gap-4 border-t border-[#E5E5E5] dark:border-[#222222] pt-8 sm:grid-cols-2"
            >
              {adjacent.previous ? (
                <a
                  href={getRouteHref(adjacent.previous)}
                  onClick={(e) => handleRouteClick(e, getRouteHref(adjacent.previous!))}
                  className="group flex flex-col justify-between rounded-xl border border-[#E5E5E5] dark:border-[#262626] p-4 hover:border-black dark:hover:border-white transition-colors"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#737373] dark:text-[#8A8A8A]">
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    Previous Policy
                  </span>
                  <span className="mt-1.5 font-display text-sm font-semibold text-black dark:text-white">
                    {adjacent.previous.navLabel}
                  </span>
                </a>
              ) : (
                <div className="hidden sm:block" />
              )}

              {adjacent.next && (
                <a
                  href={getRouteHref(adjacent.next)}
                  onClick={(e) => handleRouteClick(e, getRouteHref(adjacent.next!))}
                  className="group flex flex-col items-start sm:items-end justify-between rounded-xl border border-[#E5E5E5] dark:border-[#262626] p-4 hover:border-black dark:hover:border-white transition-colors"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#737373] dark:text-[#8A8A8A]">
                    Next Policy
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="mt-1.5 font-display text-sm font-semibold text-black dark:text-white">
                    {adjacent.next.navLabel}
                  </span>
                </a>
              )}
            </nav>
          </article>
        </div>
      </main>

      <div className="border-t border-[#E5E5E5] dark:border-[#222222]">
        <Footer
          t={t}
          onNavigate={onNavigate}
          activeLegalSlug={isCompanyScope ? doc.meta.slug : undefined}
          isLegalSurface
        />
      </div>
      <BackToTop label={t.footer.backToTop} />
    </div>
  );
}
