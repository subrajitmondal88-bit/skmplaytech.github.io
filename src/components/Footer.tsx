import type { MouseEvent } from 'react';
import { Mail, MapPin, MessageCircle } from 'lucide-react';
import { COMPANY_LEGAL_ROUTES } from '../config/legalSuiteConfig';
import type { LegalPageSlug } from '../config/mevviLegalConfig';
import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import type { TranslationDictionary } from '../i18n/translations';

interface FooterProps {
  t: TranslationDictionary;
  onNavigate?: (path: string) => void;
  activeLegalSlug?: LegalPageSlug;
  isLegalSurface?: boolean;
}

const FOOTER_LINKS = ['home', 'projects', 'skills', 'experience', 'about', 'blog', 'contact'] as const;

export function Footer({ t, onNavigate, activeLegalSlug, isLegalSurface = false }: FooterProps) {
  const currentYear = new Date().getFullYear();
  const isOnLegalArea = Boolean(activeLegalSlug) || isLegalSurface;

  const handleLinkClick = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (!onNavigate) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-white dark:bg-black/65 dark:backdrop-blur-[2px] py-14 sm:py-16">
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        {/* Top Row: SKM PLAY TECH Identity, Site Navigation, Direct Contact */}
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3.5">
            <a
              href={isOnLegalArea ? '/' : '#home'}
              onClick={(e) => (isOnLegalArea ? handleLinkClick(e, '/') : undefined)}
              aria-label={PORTFOLIO_CONFIG.company.name}
              className="flex h-10 w-10 items-center justify-center rounded-md border border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-[#0A0A0A] font-condensed text-base font-extrabold tracking-tight text-black dark:text-white shrink-0 hover:scale-105 transition-transform"
            >
              {PORTFOLIO_CONFIG.site.monogram}
            </a>
            <div>
              <p className="font-display text-sm font-bold tracking-wide text-black dark:text-white">
                {PORTFOLIO_CONFIG.company.name}
              </p>
              <a
                href={`mailto:${PORTFOLIO_CONFIG.contact.email}`}
                className="text-xs text-[#525252] dark:text-[#A3A3A3] hover:text-black dark:hover:text-white transition-colors"
              >
                {PORTFOLIO_CONFIG.contact.email}
              </a>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {FOOTER_LINKS.map((id) => {
              const isBlog = id === 'blog';
              const targetHref = isBlog ? '/blog' : isOnLegalArea ? `/#${id}` : `#${id}`;
              return (
                <a
                  key={id}
                  href={targetHref}
                  onClick={(e) => (isBlog || isOnLegalArea ? handleLinkClick(e, targetHref) : undefined)}
                  className="text-xs font-medium text-[#525252] dark:text-[#A3A3A3] hover:text-black dark:hover:text-white transition-colors whitespace-nowrap"
                >
                  {t.nav[id]}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${PORTFOLIO_CONFIG.contact.email}`}
              aria-label="Email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E5E5E5] dark:border-[#262626] text-[#525252] dark:text-[#A3A3A3] hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white hover:-translate-y-0.5 transition-all"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={PORTFOLIO_CONFIG.contact.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E5E5E5] dark:border-[#262626] text-[#525252] dark:text-[#A3A3A3] hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white hover:-translate-y-0.5 transition-all"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Location Row (Followed by Legal & Policies — Company-Only) */}
        <div className="mt-10 border-t border-[#E5E5E5] dark:border-[#222222] pt-8 space-y-5">
          {/* Location */}
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#525252] dark:text-[#A3A3A3]">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-black dark:text-white" aria-hidden="true" />
            <span className="font-semibold uppercase tracking-[0.1em] text-black dark:text-white">
              {t.footer.locationLabel}:
            </span>
            <span>{t.footer.locationValue}</span>
          </div>

          {/* Company-Only Legal & Policy Page Routes */}
          <nav
            aria-label={t.footer.legalHeading}
            className="flex flex-wrap items-center gap-x-5 gap-y-2.5"
          >
            {COMPANY_LEGAL_ROUTES.map((route, idx) => {
              const isCurrent = activeLegalSlug === route.slug;
              return (
                <div key={route.slug} className="inline-flex items-center gap-5">
                  <a
                    href={route.path}
                    onClick={(e) => handleLinkClick(e, route.path)}
                    aria-current={isCurrent ? 'page' : undefined}
                    className={`text-xs transition-colors underline-offset-4 hover:underline ${
                      isCurrent
                        ? 'font-semibold text-black dark:text-white underline'
                        : 'font-medium text-[#525252] dark:text-[#A3A3A3] hover:text-black dark:hover:text-white'
                    }`}
                  >
                    {route.navLabel}
                  </a>
                  {idx < COMPANY_LEGAL_ROUTES.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="text-[#D4D4D4] dark:text-[#333333] select-none"
                    >
                      ·
                    </span>
                  )}
                </div>
              );
            })}
          </nav>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-8 flex flex-col gap-3 border-t border-[#E5E5E5] dark:border-[#222222] pt-6 text-xs text-[#737373] dark:text-[#8A8A8A] sm:flex-row sm:items-center sm:justify-between">
          <p>{t.footer.tagline}</p>
          <p className="tabular-nums">
            © {currentYear} {PORTFOLIO_CONFIG.company.name}. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
