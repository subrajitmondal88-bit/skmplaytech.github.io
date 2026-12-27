import type { MouseEvent } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { MEVVI_HUB_META } from '../config/mevviLegalConfig';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import type { TranslationDictionary } from '../i18n/translations';
import { TypewriterBrand } from './TypewriterBrand';

interface HeroSectionProps {
  t: TranslationDictionary;
  onNavigate?: (path: string) => void;
}

export function HeroSection({ t, onNavigate }: HeroSectionProps) {
  const handleInternalClick = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (!onNavigate) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#E5E5E5] dark:border-[#222222]"
    >
      {/* Pure Monochrome Ambient Depth (Zero Color) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 h-80 w-80 rounded-full bg-black/[0.03] dark:bg-white/[0.04] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-black/[0.03] dark:bg-white/[0.035] blur-3xl"
      />

      <div className="relative mx-auto flex min-h-[calc(100vh-4rem)] max-w-[1240px] flex-col justify-between px-5 pt-10 pb-6 sm:px-8 sm:pt-14">
        {/* Main Editorial Product-First Stage (Emblem Removed) */}
        <div className="relative z-20 my-auto max-w-4xl py-6">
          <div
            className="animate-hero-up flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#525252] dark:text-[#A3A3A3]"
            style={{ animationDelay: '40ms' }}
          >
            <span aria-hidden="true" className="h-2 w-2 rounded-xs bg-black dark:bg-white shrink-0" />
            <span>{t.hero.roleKicker}</span>
          </div>

          <h1
            className="animate-hero-up mt-4 font-condensed text-[clamp(3.3rem,7.2vw,6.25rem)] font-bold uppercase leading-[0.92] tracking-[-0.01em] [text-wrap:balance]"
            style={{ animationDelay: '120ms' }}
          >
            <span className="text-black dark:text-white">{t.hero.headlineLead} </span>
            <span className="text-[#737373] dark:text-[#8A8A8A]">{t.hero.headlineRest}</span>
          </h1>

          <p
            className="animate-hero-up mt-5 max-w-[54ch] text-sm sm:text-base leading-relaxed text-[#525252] dark:text-[#A3A3A3]"
            style={{ animationDelay: '200ms' }}
          >
            {t.hero.description}
          </p>

          {/* Primary CTA + Secondary Contact Action + SKM PLAY TECH Brand Label */}
          <div
            className="animate-hero-up mt-7 flex flex-wrap items-center gap-4"
            style={{ animationDelay: '260ms' }}
          >
            <a
              href="#projects"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md bg-black text-white dark:bg-white dark:text-black px-6 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.06em] transition-all duration-200 hover:-translate-y-0.5 hover:opacity-90 whitespace-nowrap shrink-0 group"
            >
              <span>{t.hero.ctaWork}</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
            </a>
            <a
              href="#contact"
              className="inline-flex min-h-[48px] items-center justify-center rounded-md border border-[#D4D4D4] dark:border-[#333333] px-5 py-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.06em] text-black dark:text-white hover:border-black dark:hover:border-white transition-colors whitespace-nowrap shrink-0"
            >
              {t.hero.circleCta}
            </a>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#737373] dark:text-[#A3A3A3] px-1">
              {PORTFOLIO_CONFIG.site.brandName}
            </span>
          </div>

          {/* Product Spotlight Quick-Links */}
          <div
            className="animate-hero-up mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#E5E5E5] dark:border-[#222222] pt-5 text-xs"
            style={{ animationDelay: '320ms' }}
          >
            <span className="font-semibold uppercase tracking-[0.1em] text-[#737373] dark:text-[#A3A3A3]">
              {t.hero.featuredLabel}:
            </span>
            <a
              href="/blog/parentstat-android-parental-monitoring-app"
              onClick={(e) => handleInternalClick(e, '/blog/parentstat-android-parental-monitoring-app')}
              className="inline-flex items-center gap-1 font-semibold text-black dark:text-white hover:underline transition-colors"
            >
              <span>ParentStat</span>
              <span className="text-[#737373] dark:text-[#8A8A8A] font-normal">· Native Android</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#525252] dark:text-[#A3A3A3]" aria-hidden="true" />
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-1 font-semibold text-black dark:text-white hover:underline transition-colors"
            >
              <span>Epaisa Task App</span>
              <span className="text-[#737373] dark:text-[#8A8A8A] font-normal">· Coming Soon</span>
            </a>
            <a
              href={MEVVI_HUB_META.path}
              onClick={(e) => handleInternalClick(e, MEVVI_HUB_META.path)}
              className="inline-flex items-center gap-1 font-semibold text-black dark:text-white hover:underline transition-colors"
            >
              <span>Mevvi — Make Friend Online</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#525252] dark:text-[#A3A3A3]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Monumental Typewriter Brand Lockup: SKM PLAY TECH */}
        <div
          className="animate-hero-up relative z-20 mt-6 border-t border-[#E5E5E5] dark:border-[#222222] pt-4"
          style={{ animationDelay: '340ms' }}
        >
          <div className="flex items-end justify-between gap-4">
            <p
              aria-label="SKM PLAY TECH"
              className="font-condensed whitespace-nowrap text-[clamp(2.4rem,8.4vw,6.8rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.015em] text-black dark:text-white select-none"
            >
              <TypewriterBrand
                text="SKM PLAY TECH"
                accentStartIndex={4}
                startDelayMs={280}
                cursorClassName="h-[0.78em] w-[0.07em]"
              />
            </p>

            <a
              href="#projects"
              aria-label={t.hero.scrollDown}
              className="hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#D4D4D4] dark:border-[#2E2E2E] text-[#525252] dark:text-[#A3A3A3] hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white hover:translate-y-0.5 transition-all shrink-0 mb-1"
            >
              <ArrowDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
