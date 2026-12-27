import { useState, type MouseEvent } from 'react';
import { ArrowLeft, ArrowRight, BookOpen, Check, Menu, Moon, Shield, Sun, X } from 'lucide-react';
import type { AppLegalHubConfig } from '../../config/legalSuiteConfig';
import { COMPANY_LEGAL_CONFIG } from '../../config/legalSuiteConfig';
import type { ThemeMode } from '../../config/portfolioConfig';
import { APP_OVERVIEW_DATA } from '../../data/legal/appLegalSuites';
import type { TranslationDictionary } from '../../i18n/translations';
import { BackToTop } from '../BackToTop';
import { Footer } from '../Footer';
import { ProjectCoverImage } from '../ProjectCoverImage';

interface AppLegalHubPageProps {
  hub: AppLegalHubConfig;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (path: string) => void;
  t: TranslationDictionary;
}

export function AppLegalHubPage({
  hub,
  theme,
  onToggleTheme,
  onNavigate,
  t,
}: AppLegalHubPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleRouteClick = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  const data = APP_OVERVIEW_DATA[hub.appId];
  const privacyPath = hub.routes[0].routePath;

  return (
    <div className="relative z-10 min-h-screen bg-white text-[#111111] dark:bg-transparent dark:text-white transition-colors duration-200">
      {/* Unified App Legal Header */}
      <header className="sticky top-0 z-40 border-b border-[#E5E5E5] dark:border-[#222222] bg-white/95 dark:bg-black/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <a
              href={hub.hubPath}
              onClick={(e) => handleRouteClick(e, hub.hubPath)}
              aria-current="page"
              className="inline-flex items-center gap-2.5 text-black dark:text-white hover:opacity-75 transition-opacity shrink-0"
            >
              <span className="flex h-8 min-w-8 px-1.5 items-center justify-center rounded-md border border-black dark:border-white bg-black dark:bg-white font-condensed text-xs font-extrabold tracking-tight text-white dark:text-black">
                SKM
              </span>
              <span className="font-display text-sm font-bold tracking-tight whitespace-nowrap">
                {hub.appName}
                <span className="ml-1.5 font-semibold text-[#737373] dark:text-[#A3A3A3]">Legal</span>
              </span>
            </a>
          </div>

          <nav aria-label="Legal documents navigation" className="hidden lg:flex items-center gap-6">
            {hub.routes.map((route) => (
              <a
                key={route.slug}
                href={route.routePath}
                onClick={(e) => handleRouteClick(e, route.routePath)}
                className="py-5 text-xs font-medium whitespace-nowrap text-[#525252] dark:text-[#A3A3A3] hover:text-black dark:hover:text-white transition-colors"
              >
                {route.shortLabel}
              </a>
            ))}
          </nav>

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

        {mobileMenuOpen && (
          <nav
            aria-label="Mobile legal navigation"
            className="border-t border-[#E5E5E5] dark:border-[#222222] bg-white dark:bg-black px-5 py-4 lg:hidden"
          >
            <ul className="space-y-1">
              <li>
                <a
                  href={hub.hubPath}
                  onClick={(e) => handleRouteClick(e, hub.hubPath)}
                  aria-current="page"
                  className="block rounded-md bg-[#F5F5F5] dark:bg-[#141414] px-3 py-2 text-sm font-semibold text-black dark:text-white"
                >
                  {hub.appName} Legal Center
                </a>
              </li>
              {hub.routes.map((route) => (
                <li key={route.slug}>
                  <a
                    href={route.routePath}
                    onClick={(e) => handleRouteClick(e, route.routePath)}
                    className="block rounded-md px-3 py-2 text-sm text-[#525252] dark:text-[#A3A3A3] hover:text-black dark:hover:text-white transition-colors"
                  >
                    {route.navLabel}
                  </a>
                </li>
              ))}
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
        {/* Hero Overview Band */}
        <section className="border-b border-[#E5E5E5] dark:border-[#222222] pb-12">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-[#737373] dark:text-[#A3A3A3]"
          >
            <a
              href="/"
              onClick={(e) => handleRouteClick(e, '/')}
              className="hover:text-black dark:hover:text-white transition-colors"
            >
              {COMPANY_LEGAL_CONFIG.entityName}
            </a>
            <span aria-hidden="true">/</span>
            <span className="font-medium text-black dark:text-white">{hub.appName} Legal</span>
          </nav>

          <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#525252] dark:text-[#A3A3A3]">
                {data.eyebrow}
              </p>
              <h1 className="mt-3 font-display text-3xl sm:text-4xl lg:text-[44px] font-bold tracking-[-0.025em] leading-[1.1] text-black dark:text-white">
                {data.title}
              </h1>
              <p className="mt-4 max-w-[62ch] text-base sm:text-[17px] leading-[1.72] text-[#404040] dark:text-[#C7C7C7]">
                {data.tagline}
              </p>

              <div className="mt-6 space-y-4 max-w-[64ch]">
                {data.summaryParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-[15px] leading-[1.75] text-[#525252] dark:text-[#A3A3A3]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#legal-documents"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-black dark:bg-white px-5 py-2.5 text-sm font-semibold text-white dark:text-black hover:opacity-85 transition-opacity"
                >
                  <span>Browse Legal &amp; Policies</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={privacyPath}
                  onClick={(e) => handleRouteClick(e, privacyPath)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#D4D4D4] dark:border-[#333333] px-5 py-2.5 text-sm font-medium text-black dark:text-white hover:border-black dark:hover:border-white transition-colors"
                >
                  <span>Read Privacy Policy</span>
                </a>
                <a
                  href={hub.howToUsePath}
                  onClick={(e) => handleRouteClick(e, hub.howToUsePath)}
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-2 py-2.5 text-sm font-medium text-[#525252] dark:text-[#A3A3A3] hover:text-black dark:hover:text-white transition-colors"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>How to Use</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-[#E5E5E5] dark:border-[#262626] bg-black aspect-[4/3]">
                <ProjectCoverImage
                  src={hub.coverImage}
                  alt={hub.coverAlt}
                  index={hub.index}
                  title={hub.displayTitle}
                />
              </div>
              <p className="mt-2.5 text-xs text-[#737373] dark:text-[#8A8A8A]">{hub.coverNote}</p>
            </div>
          </div>

          <dl className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-[#E5E5E5] dark:border-[#242424] bg-[#E5E5E5] dark:bg-[#242424] sm:grid-cols-2 lg:grid-cols-3">
            {data.quickFacts.map((fact) => (
              <div key={fact.label} className="bg-white dark:bg-[#0A0A0A] px-5 py-4">
                <dt className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#737373] dark:text-[#8A8A8A]">
                  {fact.label}
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-black dark:text-white">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Core Features */}
        <section className="border-b border-[#E5E5E5] dark:border-[#222222] py-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#737373] dark:text-[#8A8A8A]">
              About {hub.appName}
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-black dark:text-white">
              Core Platform Features
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {data.coreFeatures.map((feature) => (
              <div
                key={feature.index}
                className="rounded-xl border border-[#E5E5E5] dark:border-[#242424] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-6"
              >
                <span className="font-mono text-xs font-semibold tabular-nums text-[#737373] dark:text-[#8A8A8A]">
                  {feature.index}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-black dark:text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* How It Works + Safety Commitments */}
        <section className="border-b border-[#E5E5E5] dark:border-[#222222] py-14">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#737373] dark:text-[#8A8A8A]">
                Experience Flow
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-black dark:text-white">
                How {hub.appName} Works
              </h2>

              <ol className="mt-7 space-y-4">
                {data.howItWorks.map((item) => (
                  <li
                    key={item.step}
                    className="flex items-start gap-4 rounded-xl border border-[#E5E5E5] dark:border-[#242424] bg-white dark:bg-[#0A0A0A] p-5"
                  >
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#D4D4D4] dark:border-[#333333] font-mono text-xs font-bold tabular-nums text-black dark:text-white">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold text-black dark:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
                        {item.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-xl border border-[#E5E5E5] dark:border-[#262626] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-6 sm:p-7">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-black text-black dark:text-white">
                  <Shield className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-display text-xl font-bold text-black dark:text-white">
                  Safety, Privacy &amp; Transparency
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
                  Every policy for {hub.appName} is written clearly so users know their rights,
                  safety rules, and account deletion options.
                </p>

                <ul className="mt-5 space-y-3">
                  {data.safetyCommitments.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#262626] dark:text-[#D4D4D4]"
                    >
                      <Check
                        className="mt-1 h-4 w-4 shrink-0 text-black dark:text-white"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* All 5 Dedicated Legal & Policy Pages */}
        <section id="legal-documents" className="scroll-mt-24 pt-14">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#737373] dark:text-[#8A8A8A]">
              {hub.appName} Legal Center
            </p>
            <h2 className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-black dark:text-white">
              Official Legal &amp; Policy Documents
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
              Select any document below to read the full {hub.appName} policy or submit an account
              deletion inquiry.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {data.legalDirectory.map((entry, idx) => (
              <a
                key={entry.slug}
                href={entry.path}
                onClick={(e) => handleRouteClick(e, entry.path)}
                className="group flex flex-col justify-between rounded-xl border border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-[#0A0A0A] p-6 hover:border-black dark:hover:border-white transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-[#737373] dark:text-[#8A8A8A]">
                    <span className="font-mono font-semibold tabular-nums text-black dark:text-white">
                      0{idx + 1}
                    </span>
                    <span>{entry.sectionsCount}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold text-black dark:text-white">
                    {entry.navLabel}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
                    {entry.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#EDEDED] dark:border-[#1E1E1E] pt-4 text-xs font-semibold text-black dark:text-white">
                  <span className="font-mono text-[#737373] dark:text-[#8A8A8A] font-normal truncate pr-2">
                    {entry.path}
                  </span>
                  <span className="inline-flex items-center gap-1 shrink-0 group-hover:translate-x-0.5 transition-transform">
                    Read policy
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>

      <div className="border-t border-[#E5E5E5] dark:border-[#222222]">
        <Footer t={t} onNavigate={onNavigate} isLegalSurface />
      </div>
      <BackToTop label={t.footer.backToTop} />
    </div>
  );
}
