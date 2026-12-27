import type { MouseEvent } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, CheckCircle2, HelpCircle, Mail } from 'lucide-react';
import { PORTFOLIO_CONFIG, type LanguageCode, type ThemeMode } from '../config/portfolioConfig';
import {
  APP_HOW_TO_USE_GUIDES,
  HOW_TO_USE_BASE_PATH,
  HOW_TO_USE_UI_LABELS,
  getAdjacentHowToUseGuides,
  type AppHowToUseGuide,
} from '../data/howToUseGuides';
import type { TranslationDictionary } from '../i18n/translations';
import { BackToTop } from './BackToTop';
import { CustomCursor } from './CustomCursor';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

interface HowToUsePageProps {
  t: TranslationDictionary;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (path: string) => void;
  activeGuide?: AppHowToUseGuide;
}

export function HowToUsePage({
  t,
  language,
  onLanguageChange,
  theme,
  onToggleTheme,
  onNavigate,
  activeGuide,
}: HowToUsePageProps) {
  const ui = HOW_TO_USE_UI_LABELS[language];

  const handleRouteClick = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  const localized = activeGuide ? activeGuide.locales[language] : null;
  const adjacent = activeGuide
    ? getAdjacentHowToUseGuides(activeGuide.slug)
    : { previous: null, next: null };

  const renderInlineLinks = (text: string) => {
    const regex =
      /(\/(?:epaisa|mevvi|stitchbook|qrstudio|parentstat)-legal(?:\/(?:privacy-policy|terms-and-conditions|community-guidelines|refund-and-cancellation|account-deletion))?|\/privacy-policy|\/community-guidelines|\/account-deletion|skmplaytech@gmail\.com)/g;
    const parts = text.split(regex);
    if (parts.length === 1) return text;
    return parts.map((part, idx) => {
      if (part === 'skmplaytech@gmail.com') {
        return (
          <a
            key={idx}
            href={`mailto:${PORTFOLIO_CONFIG.contact.email}`}
            className="font-medium text-black dark:text-white underline underline-offset-4 hover:opacity-75 transition-opacity"
          >
            {part}
          </a>
        );
      }
      if (part.startsWith('/')) {
        return (
          <a
            key={idx}
            href={part}
            onClick={(e) => handleRouteClick(e, part)}
            className="font-medium text-black dark:text-white underline underline-offset-4 hover:opacity-75 transition-opacity"
          >
            {part}
          </a>
        );
      }
      return <span key={idx}>{part}</span>;
    });
  };

  return (
    <div className="relative z-10 min-h-screen bg-white text-black dark:bg-transparent dark:text-white transition-colors duration-300">
      <CustomCursor />

      <Navbar
        t={t}
        language={language}
        onLanguageChange={onLanguageChange}
        theme={theme}
        onToggleTheme={onToggleTheme}
        activeSection="projects"
        onNavigate={onNavigate}
        isHomePage={false}
      />

      <main id="main-content" className="mx-auto max-w-[1240px] px-5 sm:px-8 pt-10 pb-20 sm:pt-14">
        {/* Top App Switcher Bar */}
        <div className="border-b border-[#E5E5E5] dark:border-[#222222] pb-6">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-[#737373] dark:text-[#A3A3A3]"
          >
            <a
              href="/"
              onClick={(e) => handleRouteClick(e, '/')}
              className="hover:text-black dark:hover:text-white transition-colors"
            >
              {PORTFOLIO_CONFIG.company.name}
            </a>
            <span aria-hidden="true">/</span>
            <a
              href={HOW_TO_USE_BASE_PATH}
              onClick={(e) => handleRouteClick(e, HOW_TO_USE_BASE_PATH)}
              className={
                activeGuide
                  ? 'hover:text-black dark:hover:text-white transition-colors'
                  : 'font-medium text-black dark:text-white'
              }
            >
              {ui.eyebrow}
            </a>
            {activeGuide && (
              <>
                <span aria-hidden="true">/</span>
                <span className="font-medium text-black dark:text-white">
                  {t.projects.items[activeGuide.appId].name}
                </span>
              </>
            )}
          </nav>

          <div
            role="navigation"
            aria-label="Switch app guide"
            className="mt-5 flex flex-wrap items-center gap-1.5"
          >
            <a
              href={HOW_TO_USE_BASE_PATH}
              onClick={(e) => handleRouteClick(e, HOW_TO_USE_BASE_PATH)}
              className={`min-h-[38px] inline-flex items-center rounded-md border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                !activeGuide
                  ? 'border-black bg-black text-white dark:border-white dark:bg-white dark:text-black'
                  : 'border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-[#0A0A0A] text-[#525252] dark:text-[#A3A3A3] hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white'
              }`}
            >
              {ui.allGuides}
            </a>
            {APP_HOW_TO_USE_GUIDES.map((guide) => {
              const selected = activeGuide?.slug === guide.slug;
              return (
                <a
                  key={guide.slug}
                  href={guide.path}
                  onClick={(e) => handleRouteClick(e, guide.path)}
                  className={`min-h-[38px] inline-flex items-center rounded-md border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    selected
                      ? 'border-black bg-black text-white dark:border-white dark:bg-white dark:text-black'
                      : 'border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-[#0A0A0A] text-[#525252] dark:text-[#A3A3A3] hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white'
                  }`}
                >
                  {t.projects.items[guide.appId].name}
                </a>
              );
            })}
          </div>
        </div>

        {activeGuide && localized ? (
          /* Single App How-to-Use Guide (/how-to-use/:appId) */
          <article className="mx-auto max-w-[840px] pt-10">
            <header className="border-b border-[#E5E5E5] dark:border-[#222222] pb-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#525252] dark:text-[#A3A3A3]">
                <span className="font-semibold text-black dark:text-white">
                  {t.projects.items[activeGuide.appId].name}
                </span>
                <span aria-hidden="true">·</span>
                <span>{t.projects.items[activeGuide.appId].category}</span>
                <span aria-hidden="true">·</span>
                <span>{t.projects.items[activeGuide.appId].status}</span>
              </div>

              <h1 className="mt-4 font-condensed text-4xl sm:text-5xl font-bold uppercase tracking-[-0.01em] text-black dark:text-white [text-wrap:balance]">
                {localized.title}
              </h1>

              <p className="mt-4 text-base leading-[1.7] text-[#404040] dark:text-[#D4D4D4]">
                {localized.intro}
              </p>

              <p className="mt-3 text-xs font-medium text-[#737373] dark:text-[#A3A3A3]">
                {localized.statusNote}
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  href="/#projects"
                  onClick={(e) => handleRouteClick(e, '/#projects')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-black dark:text-white underline underline-offset-4 hover:opacity-75 transition-opacity"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{ui.backToProducts}</span>
                </a>
                <a
                  href={activeGuide.relatedBlogPath}
                  onClick={(e) => handleRouteClick(e, activeGuide.relatedBlogPath)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#525252] dark:text-[#A3A3A3] hover:text-black dark:hover:text-white transition-colors"
                >
                  <span>{ui.readArticle}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href={`/${activeGuide.appId}-legal`}
                  onClick={(e) => handleRouteClick(e, `/${activeGuide.appId}-legal`)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#525252] dark:text-[#A3A3A3] hover:text-black dark:hover:text-white transition-colors"
                >
                  <span>Legal &amp; Policies</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </header>

            {/* Before You Start */}
            <section className="border-b border-[#EDEDED] dark:border-[#1E1E1E] py-8">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-black dark:text-white">
                {localized.beforeYouStartHeading}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {localized.beforeYouStart.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm sm:text-[15px] leading-relaxed text-[#262626] dark:text-[#D4D4D4]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-black dark:text-white"
                      aria-hidden="true"
                    />
                    <span>{renderInlineLinks(item)}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Step-by-Step Instructions */}
            <section className="border-b border-[#EDEDED] dark:border-[#1E1E1E] py-8">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-black dark:text-white">
                {localized.stepsHeading}
              </h2>

              <ol className="mt-6 space-y-5">
                {localized.steps.map((step, idx) => (
                  <li
                    key={idx}
                    className="rounded-xl border border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-[#0A0A0A] p-5 sm:p-6"
                  >
                    <div className="flex items-baseline gap-3">
                      <span className="font-mono text-xs font-semibold tabular-nums text-[#737373] dark:text-[#A3A3A3] shrink-0">
                        {ui.stepPrefix} {idx + 1}
                      </span>
                      <h3 className="font-display text-base sm:text-lg font-bold text-black dark:text-white">
                        {step.title.replace(/^\d+\.\s*/, '')}
                      </h3>
                    </div>
                    <p className="mt-2.5 text-sm sm:text-[15px] leading-[1.72] text-[#404040] dark:text-[#D4D4D4]">
                      {renderInlineLinks(step.description)}
                    </p>
                    {step.tip && (
                      <p className="mt-3 border-t border-[#EDEDED] dark:border-[#1E1E1E] pt-2.5 text-xs sm:text-[13px] text-[#525252] dark:text-[#A3A3A3]">
                        <span className="font-semibold text-black dark:text-white">
                          {ui.tipLabel}:{' '}
                        </span>
                        {renderInlineLinks(step.tip)}
                      </p>
                    )}
                  </li>
                ))}
              </ol>
            </section>

            {/* Tips & Notes */}
            <section className="border-b border-[#EDEDED] dark:border-[#1E1E1E] py-8">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-black dark:text-white">
                {localized.tipsHeading}
              </h2>
              <ul className="mt-4 list-disc space-y-2.5 pl-5 text-sm sm:text-[15px] leading-relaxed text-[#262626] dark:text-[#D4D4D4]">
                {localized.tips.map((tip, idx) => (
                  <li key={idx}>{renderInlineLinks(tip)}</li>
                ))}
              </ul>
            </section>

            {/* FAQ */}
            <section className="border-b border-[#EDEDED] dark:border-[#1E1E1E] py-8">
              <h2 className="font-display text-xl sm:text-2xl font-bold text-black dark:text-white">
                {localized.faqHeading}
              </h2>
              <div className="mt-5 divide-y divide-[#EDEDED] dark:divide-[#1E1E1E]">
                {localized.faqs.map((faq, idx) => (
                  <div key={idx} className="py-4 first:pt-0 last:pb-0">
                    <h3 className="flex items-start gap-2 font-display text-base font-semibold text-black dark:text-white">
                      <HelpCircle
                        className="mt-1 h-4 w-4 shrink-0 text-[#525252] dark:text-[#A3A3A3]"
                        aria-hidden="true"
                      />
                      <span>{faq.question}</span>
                    </h3>
                    <p className="mt-2 pl-6 text-sm leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
                      {renderInlineLinks(faq.answer)}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Support Row */}
            <section className="py-8">
              <div className="flex flex-col gap-4 rounded-xl border border-[#E5E5E5] dark:border-[#262626] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="font-display text-base font-bold text-black dark:text-white">
                    {ui.supportHeading}
                  </h2>
                  <p className="mt-1 text-sm text-[#525252] dark:text-[#A3A3A3]">
                    {renderInlineLinks(localized.supportNote)}
                  </p>
                </div>
                <a
                  href={`mailto:${PORTFOLIO_CONFIG.contact.email}`}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md bg-black text-white dark:bg-white dark:text-black px-4 py-2 text-xs font-semibold hover:opacity-85 transition-opacity whitespace-nowrap shrink-0"
                >
                  <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{ui.supportEmailLabel}</span>
                </a>
              </div>
            </section>

            {/* Adjacent App Guides */}
            <nav
              aria-label="Adjacent app guides"
              className="grid grid-cols-1 gap-4 border-t border-[#E5E5E5] dark:border-[#222222] pt-8 sm:grid-cols-2"
            >
              {adjacent.previous ? (
                <a
                  href={adjacent.previous.path}
                  onClick={(e) => handleRouteClick(e, adjacent.previous!.path)}
                  className="group flex flex-col justify-between rounded-xl border border-[#E5E5E5] dark:border-[#262626] p-4 hover:border-black dark:hover:border-white transition-colors"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#737373] dark:text-[#8A8A8A]">
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    {ui.previousGuide}
                  </span>
                  <span className="mt-1.5 font-display text-sm font-semibold text-black dark:text-white">
                    {t.projects.items[adjacent.previous.appId].name}
                  </span>
                </a>
              ) : (
                <div className="hidden sm:block" />
              )}

              {adjacent.next && (
                <a
                  href={adjacent.next.path}
                  onClick={(e) => handleRouteClick(e, adjacent.next!.path)}
                  className="group flex flex-col items-start sm:items-end justify-between rounded-xl border border-[#E5E5E5] dark:border-[#262626] p-4 hover:border-black dark:hover:border-white transition-colors"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#737373] dark:text-[#8A8A8A]">
                    {ui.nextGuide}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="mt-1.5 font-display text-sm font-semibold text-black dark:text-white sm:text-right">
                    {t.projects.items[adjacent.next.appId].name}
                  </span>
                </a>
              )}
            </nav>
          </article>
        ) : (
          /* How to Use Directory Index (/how-to-use) */
          <section className="pt-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#525252] dark:text-[#A3A3A3]">
                <span
                  aria-hidden="true"
                  className="h-2 w-2 rounded-xs bg-black dark:bg-white shrink-0"
                />
                <span>{ui.eyebrow}</span>
              </div>
              <h1 className="mt-3 font-condensed text-4xl font-bold uppercase tracking-[-0.01em] text-black dark:text-white sm:text-5xl [text-wrap:balance]">
                {ui.indexHeading}
              </h1>
              <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
                {ui.indexSubtitle}
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
              {APP_HOW_TO_USE_GUIDES.map((guide, index) => {
                const guideCopy = guide.locales[language];
                const projectCopy = t.projects.items[guide.appId];
                const isWide =
                  guide.appId === 'parentstat' && APP_HOW_TO_USE_GUIDES.length % 2 === 1;
                return (
                  <article
                    key={guide.slug}
                    className={`group flex flex-col justify-between rounded-xl border border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-[#0A0A0A] p-6 sm:p-7 hover:border-black dark:hover:border-white transition-colors ${
                      isWide ? 'md:col-span-2' : ''
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#525252] dark:text-[#A3A3A3]">
                        <span className="font-mono font-semibold tabular-nums text-black dark:text-white">
                          0{index + 1}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{projectCopy.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{projectCopy.status}</span>
                      </div>

                      <h2 className="mt-3 font-display text-xl sm:text-2xl font-bold text-black dark:text-white">
                        <a
                          href={guide.path}
                          onClick={(e) => handleRouteClick(e, guide.path)}
                          className="hover:underline underline-offset-4"
                        >
                          {guideCopy.title}
                        </a>
                      </h2>

                      <p className="mt-3 text-sm leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
                        {guideCopy.intro}
                      </p>

                      <p className="mt-4 font-mono text-xs text-[#737373] dark:text-[#8A8A8A]">
                        {guideCopy.steps.length} {ui.stepsPlural}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#EDEDED] dark:border-[#1E1E1E] pt-4">
                      <a
                        href={guide.path}
                        onClick={(e) => handleRouteClick(e, guide.path)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-black dark:text-white group-hover:translate-x-0.5 transition-transform"
                      >
                        <span>{ui.openGuide}</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                      <span className="font-mono text-[11px] text-[#737373] truncate">
                        {guide.path}
                      </span>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}
      </main>

      <div className="border-t border-[#E5E5E5] dark:border-[#222222]">
        <Footer t={t} onNavigate={onNavigate} isLegalSurface />
      </div>
      <BackToTop label={t.footer.backToTop} />
    </div>
  );
}
