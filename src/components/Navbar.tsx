import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent } from 'react';
import { ArrowRight, Globe, Menu, Moon, Sun, X } from 'lucide-react';
import type { LanguageCode, ThemeMode } from '../config/portfolioConfig';
import { LANGUAGE_OPTIONS, type TranslationDictionary } from '../i18n/translations';
import { TypewriterBrand } from './TypewriterBrand';

interface NavbarProps {
  t: TranslationDictionary;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  activeSection: string;
  onNavigate?: (path: string) => void;
  isHomePage?: boolean;
}

const NAV_IDS = ['projects', 'skills', 'experience', 'about', 'blog', 'contact'] as const;

export function Navbar({
  t,
  language,
  onLanguageChange,
  theme,
  onToggleTheme,
  activeSection,
  onNavigate,
  isHomePage = true,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
        setLangMenuOpen(false);
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const currentLang = LANGUAGE_OPTIONS.find((item) => item.code === language) ?? LANGUAGE_OPTIONS[0];

  const resolveNavHref = (id: 'home' | (typeof NAV_IDS)[number]) => {
    if (id === 'blog') return '/blog';
    if (id === 'home') return isHomePage ? '#home' : '/';
    return isHomePage ? `#${id}` : `/#${id}`;
  };

  const handleNavClick = (event: ReactMouseEvent<HTMLAnchorElement>, targetPath: string, isPageRoute: boolean) => {
    if (!onNavigate) return;
    if (!isPageRoute && isHomePage) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(targetPath);
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-black focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white dark:focus:bg-white dark:focus:text-black"
      >
        {t.nav.skipToContent}
      </a>

      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#E5E5E5] dark:border-[#222222] bg-white/90 dark:bg-black/90 backdrop-blur-md'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1240px] items-center justify-between gap-3 px-4 sm:px-8">
          {/* Animated SKM PLAY TECH Condensed Wordmark */}
          <a
            href={resolveNavHref('home')}
            onClick={(e) => handleNavClick(e, '/', !isHomePage)}
            aria-label="SKM PLAY TECH"
            className="inline-flex items-center gap-2 font-condensed text-[19px] sm:text-2xl font-extrabold uppercase tracking-[0.04em] text-black dark:text-white whitespace-nowrap shrink-0 group"
          >
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 rounded-xs bg-black dark:bg-white shrink-0 transition-transform duration-300 group-hover:rotate-45"
            />
            <TypewriterBrand
              text="SKM PLAY TECH"
              accentStartIndex={4}
              cursorClassName="h-[0.82em] w-[0.09em]"
            />
          </a>

          {/* Primary Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-6">
            {NAV_IDS.map((id) => {
              const isActive = activeSection === id;
              const isBlog = id === 'blog';
              const href = resolveNavHref(id);
              return (
                <a
                  key={id}
                  href={href}
                  onClick={(e) => handleNavClick(e, href, isBlog || !isHomePage)}
                  className={`relative py-1 text-xs font-semibold uppercase tracking-[0.1em] transition-colors duration-200 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-black dark:text-white'
                      : 'text-[#737373] dark:text-[#A3A3A3] hover:text-black dark:hover:text-white'
                  }`}
                >
                  {t.nav[id]}
                  <span
                    aria-hidden="true"
                    className={`absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-black dark:bg-white transition-transform duration-300 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Language, Theme, Monochrome Split CTA, Mobile Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Language Selector */}
            <div ref={langDropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setLangMenuOpen((prev) => !prev)}
                aria-expanded={langMenuOpen}
                aria-haspopup="listbox"
                aria-label={t.nav.languageLabel}
                className="inline-flex h-10 items-center gap-1.5 rounded-md border border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-[#0A0A0A] px-2.5 text-xs font-medium text-black dark:text-white hover:border-black dark:hover:border-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Globe className="h-3.5 w-3.5 text-[#525252] dark:text-[#A3A3A3]" aria-hidden="true" />
                <span>{currentLang.shortLabel}</span>
              </button>

              {langMenuOpen && (
                <div
                  role="listbox"
                  aria-label={t.nav.languageLabel}
                  className="absolute right-0 mt-2 w-36 overflow-hidden rounded-lg border border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-[#0A0A0A] p-1 shadow-xl"
                >
                  {LANGUAGE_OPTIONS.map((opt) => {
                    const selected = opt.code === language;
                    return (
                      <button
                        key={opt.code}
                        type="button"
                        role="option"
                        aria-selected={selected}
                        onClick={() => {
                          onLanguageChange(opt.code);
                          setLangMenuOpen(false);
                        }}
                        className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                          selected
                            ? 'bg-black text-white dark:bg-white dark:text-black'
                            : 'text-[#404040] dark:text-[#D4D4D4] hover:bg-[#F5F5F5] dark:hover:bg-[#171717]'
                        }`}
                      >
                        <span>{opt.nativeLabel}</span>
                        <span className="font-mono text-[11px] opacity-70">{opt.code.toUpperCase()}</span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Theme Toggle (Pure Black <-> Monochrome White) */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? t.nav.toggleThemeLight : t.nav.toggleThemeDark}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-[#0A0A0A] text-black dark:text-white hover:border-black dark:hover:border-white transition-all duration-200 hover:scale-105 shrink-0 cursor-pointer"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4 text-white" aria-hidden="true" />
              ) : (
                <Moon className="h-4 w-4 text-black" aria-hidden="true" />
              )}
            </button>

            {/* Split Monochrome CTA Button: [→] LET'S TALK */}
            <a
              href={resolveNavHref('contact')}
              onClick={(e) => handleNavClick(e, '/#contact', !isHomePage)}
              className="hidden sm:inline-flex h-10 items-stretch overflow-hidden rounded-md border border-[#D4D4D4] dark:border-[#2E2E2E] bg-white dark:bg-[#0A0A0A] text-xs font-semibold uppercase tracking-[0.08em] text-black dark:text-white hover:border-black dark:hover:border-white transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 group"
            >
              <span className="flex w-9 items-center justify-center bg-black text-white dark:bg-white dark:text-black">
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
              <span className="flex items-center px-3.5">{t.nav.letsTalk}</span>
            </a>

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation-drawer"
              aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-md border border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-[#0A0A0A] text-black dark:text-white hover:border-black dark:hover:border-white transition-colors shrink-0 cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 lg:hidden bg-white dark:bg-black flex flex-col"
        >
          <div className="flex h-16 items-center justify-between border-b border-[#E5E5E5] dark:border-[#222222] px-5">
            <a
              href={resolveNavHref('home')}
              onClick={(e) => {
                if (!isHomePage && onNavigate) {
                  handleNavClick(e, '/', true);
                } else {
                  setMobileMenuOpen(false);
                }
              }}
              className="font-condensed text-lg font-extrabold uppercase tracking-[0.04em] text-black dark:text-white"
            >
              SKM <span className="text-[#525252] dark:text-[#A3A3A3]">PLAY TECH</span>
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              aria-label={t.nav.closeMenu}
              className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-[#0A0A0A] text-black dark:text-white cursor-pointer"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-5 py-6">
            <ul className="space-y-1">
              {(['home', ...NAV_IDS] as const).map((id) => {
                const isActive = activeSection === id;
                const isBlog = id === 'blog';
                const href = resolveNavHref(id);
                return (
                  <li key={id}>
                    <a
                      href={href}
                      onClick={(e) => {
                        if ((isBlog || !isHomePage) && onNavigate) {
                          handleNavClick(e, href, true);
                        } else {
                          setMobileMenuOpen(false);
                        }
                      }}
                      className={`flex min-h-[48px] items-center justify-between rounded-lg px-4 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-black text-white dark:bg-white dark:text-black'
                          : 'text-black dark:text-white hover:bg-[#F5F5F5] dark:hover:bg-[#141414]'
                      }`}
                    >
                      <span>{t.nav[id]}</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 border-t border-[#E5E5E5] dark:border-[#222222] pt-6 space-y-4">
              <div className="flex items-center gap-2">
                {LANGUAGE_OPTIONS.map((opt) => (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => onLanguageChange(opt.code)}
                    className={`min-h-[44px] flex-1 rounded-md border text-xs font-medium transition-colors cursor-pointer ${
                      language === opt.code
                        ? 'border-black bg-black text-white dark:border-white dark:bg-white dark:text-black'
                        : 'border-[#E5E5E5] dark:border-[#262626] text-[#525252] dark:text-[#A3A3A3]'
                    }`}
                  >
                    {opt.nativeLabel}
                  </button>
                ))}
              </div>

              <a
                href={resolveNavHref('contact')}
                onClick={(e) => {
                  if (!isHomePage && onNavigate) {
                    handleNavClick(e, '/#contact', true);
                  } else {
                    setMobileMenuOpen(false);
                  }
                }}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-black text-white dark:bg-white dark:text-black px-4 text-sm font-semibold uppercase tracking-[0.06em] transition-transform active:scale-[0.98]"
              >
                <span>{t.nav.letsTalk}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
