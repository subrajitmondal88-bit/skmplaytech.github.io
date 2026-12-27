/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BackToTop } from './components/BackToTop';
import { BlogPage } from './components/BlogPage';
import { ContactSection } from './components/ContactSection';
import { CustomCursor } from './components/CustomCursor';
import { FocusAreasSection } from './components/FocusAreasSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { HowToUsePage } from './components/HowToUsePage';
import { JourneySection } from './components/JourneySection';
import { AppLegalHubPage } from './components/legal/AppLegalHubPage';
import { LegalPageLayout } from './components/legal/LegalPageLayout';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeSection } from './components/ResumeSection';
import { ScrollProgress } from './components/ScrollProgress';
import { SkillsSection } from './components/SkillsSection';
import { UniverseBackground } from './components/UniverseBackground';
import { COMPANY_LEGAL_CONFIG, COMPANY_LEGAL_ROUTES } from './config/legalSuiteConfig';
import { PORTFOLIO_CONFIG, type LanguageCode, type ThemeMode } from './config/portfolioConfig';
import { BLOG_META, BLOG_POSTS } from './data/blogPosts';
import {
  HOW_TO_USE_BASE_PATH,
  HOW_TO_USE_UI_LABELS,
} from './data/howToUseGuides';
import { APP_LEGAL_DOCUMENTS } from './data/legal/appLegalSuites';
import { COMPANY_LEGAL_DOCUMENTS } from './data/legal/companyLegal';
import { TRANSLATIONS } from './i18n/translations';
import { normalizeBasePath, resolveAppRoute, withBasePath } from './utils/legalLogic';
import { resolveInitialLanguage, resolveInitialTheme } from './utils/portfolioLogic';

const HOME_THEME_STORAGE_KEY = 'sm_portfolio_theme';
const LEGAL_THEME_STORAGE_KEY = 'mevvi_legal_theme';
const LANGUAGE_STORAGE_KEY = 'sm_portfolio_lang';
const APP_BASE_PATH = normalizeBasePath(import.meta.env.BASE_URL);
const SECTION_IDS = ['home', 'projects', 'focus-areas', 'skills', 'experience', 'about', 'contact'];

function resolveInitialLegalTheme(stored: string | null): ThemeMode {
  if (stored === 'dark' || stored === 'light') {
    return stored;
  }
  return 'light';
}

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname || '/');

  const [homeTheme, setHomeTheme] = useState<ThemeMode>(() => {
    try {
      return resolveInitialTheme(window.localStorage.getItem(HOME_THEME_STORAGE_KEY));
    } catch {
      return 'dark';
    }
  });

  const [legalTheme, setLegalTheme] = useState<ThemeMode>(() => {
    try {
      return resolveInitialLegalTheme(window.localStorage.getItem(LEGAL_THEME_STORAGE_KEY));
    } catch {
      return 'light';
    }
  });

  const [language, setLanguage] = useState<LanguageCode>(() => {
    try {
      return resolveInitialLanguage(window.localStorage.getItem(LANGUAGE_STORAGE_KEY));
    } catch {
      return 'en';
    }
  });

  const [activeSection, setActiveSection] = useState<string>('home');

  const route = resolveAppRoute(pathname, APP_BASE_PATH);
  const isLegalRoute =
    route.type === 'legal' ||
    route.type === 'app-legal-hub' ||
    route.type === 'app-legal-doc';
  const activeTheme: ThemeMode = isLegalRoute ? legalTheme : homeTheme;
  const t = TRANSLATIONS[language];

  const navigate = useCallback((path: string) => {
    const [targetPathname, hash] = path.split('#');
    const normalizedPath = withBasePath(targetPathname || '/', APP_BASE_PATH);

    if (window.location.pathname !== normalizedPath || (hash && window.location.hash !== `#${hash}`)) {
      window.history.pushState({}, '', hash ? `${normalizedPath}#${hash}` : normalizedPath);
    }
    setPathname(normalizedPath);

    if (hash) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'auto' });
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  // Listen for browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Sync theme class on <html> & persist active theme preference
  useEffect(() => {
    const root = document.documentElement;
    if (activeTheme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', activeTheme === 'dark' ? '#000000' : '#FFFFFF');
    }

    try {
      window.localStorage.setItem(HOME_THEME_STORAGE_KEY, homeTheme);
      window.localStorage.setItem(LEGAL_THEME_STORAGE_KEY, legalTheme);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [activeTheme, homeTheme, legalTheme]);

  // Sync language & route-specific document metadata + Blog JSON-LD
  useEffect(() => {
    const isBlogRoute = route.type === 'blog-index' || route.type === 'blog-post';
    document.documentElement.lang = isLegalRoute ? 'en' : language;

    const descMeta = document.querySelector('meta[name="description"]');
    const canonicalLink = document.querySelector('link[rel="canonical"]');
    const ogTitleMeta = document.querySelector('meta[property="og:title"]');
    const ogDescMeta = document.querySelector('meta[property="og:description"]');
    const ogUrlMeta = document.querySelector('meta[property="og:url"]');
    let canonicalUrl = `${PORTFOLIO_CONFIG.site.websiteUrl}/`;
    let activeTitle = t.meta.title;
    let activeDescription = t.meta.description;

    if (route.type === 'blog-index') {
      activeTitle = BLOG_META.seoTitle;
      activeDescription = BLOG_META.seoDescription;
      canonicalUrl = `${PORTFOLIO_CONFIG.site.websiteUrl}${BLOG_META.path}`;
    } else if (route.type === 'blog-post') {
      activeTitle = route.post.seoTitle;
      activeDescription = route.post.seoDescription;
      canonicalUrl = `${PORTFOLIO_CONFIG.site.websiteUrl}${BLOG_META.path}/${route.post.slug}`;
    } else if (route.type === 'how-to-use-index') {
      activeTitle = HOW_TO_USE_UI_LABELS[language].indexSeoTitle;
      activeDescription = HOW_TO_USE_UI_LABELS[language].indexSeoDescription;
      canonicalUrl = `${PORTFOLIO_CONFIG.site.websiteUrl}${HOW_TO_USE_BASE_PATH}`;
    } else if (route.type === 'how-to-use') {
      activeTitle = route.guide.locales[language].seoTitle;
      activeDescription = route.guide.locales[language].seoDescription;
      canonicalUrl = `${PORTFOLIO_CONFIG.site.websiteUrl}${route.guide.path}`;
    } else if (route.type === 'app-legal-hub') {
      activeTitle = route.hub.seoTitle;
      activeDescription = route.hub.seoDescription;
      canonicalUrl = `${PORTFOLIO_CONFIG.site.websiteUrl}${route.hub.hubPath}`;
    } else if (route.type === 'app-legal-doc') {
      activeTitle = route.meta.seoTitle;
      activeDescription = route.meta.seoDescription;
      canonicalUrl = `${PORTFOLIO_CONFIG.site.websiteUrl}${route.meta.routePath}`;
    } else if (route.type === 'legal') {
      activeTitle = route.meta.seoTitle;
      activeDescription = route.meta.seoDescription;
      canonicalUrl = `${PORTFOLIO_CONFIG.site.websiteUrl}${route.meta.path}`;
    }

    document.title = activeTitle;
    if (descMeta) descMeta.setAttribute('content', activeDescription);
    if (ogTitleMeta) ogTitleMeta.setAttribute('content', activeTitle);
    if (ogDescMeta) ogDescMeta.setAttribute('content', activeDescription);
    if (canonicalLink) canonicalLink.setAttribute('href', canonicalUrl);
    if (ogUrlMeta) ogUrlMeta.setAttribute('content', canonicalUrl);

    const existingJsonLd = document.getElementById('route-blog-jsonld');
    if (isBlogRoute) {
      const script = existingJsonLd ?? document.createElement('script');
      script.id = 'route-blog-jsonld';
      script.setAttribute('type', 'application/ld+json');
      const payload =
        route.type === 'blog-post'
          ? {
              '@context': 'https://schema.org',
              '@type': 'BlogPosting',
              headline: route.post.title,
              description: route.post.seoDescription,
              datePublished: route.post.publishedIso,
              dateModified: route.post.publishedIso,
              keywords: route.post.keywords.join(', '),
              url: canonicalUrl,
              author: {
                '@type': 'Organization',
                name: PORTFOLIO_CONFIG.company.name,
                url: PORTFOLIO_CONFIG.site.websiteUrl,
              },
              publisher: {
                '@type': 'Organization',
                name: PORTFOLIO_CONFIG.company.name,
                url: PORTFOLIO_CONFIG.site.websiteUrl,
              },
            }
          : {
              '@context': 'https://schema.org',
              '@type': 'Blog',
              name: BLOG_META.seoTitle,
              description: BLOG_META.seoDescription,
              url: canonicalUrl,
              publisher: {
                '@type': 'Organization',
                name: PORTFOLIO_CONFIG.company.name,
                url: PORTFOLIO_CONFIG.site.websiteUrl,
              },
              blogPost: BLOG_POSTS.map((post) => ({
                '@type': 'BlogPosting',
                headline: post.title,
                url: `${PORTFOLIO_CONFIG.site.websiteUrl}${BLOG_META.path}/${post.slug}`,
                datePublished: post.publishedIso,
                keywords: post.keywords.join(', '),
              })),
            };
      script.textContent = JSON.stringify(payload);
      if (!existingJsonLd) {
        document.head.appendChild(script);
      }
    } else if (route.type === 'how-to-use') {
      const script = existingJsonLd ?? document.createElement('script');
      script.id = 'route-blog-jsonld';
      script.setAttribute('type', 'application/ld+json');
      const guideLocale = route.guide.locales[language];
      script.textContent = JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'HowTo',
        name: guideLocale.title,
        description: guideLocale.seoDescription,
        url: canonicalUrl,
        step: guideLocale.steps.map((s, idx) => ({
          '@type': 'HowToStep',
          position: idx + 1,
          name: s.title,
          text: s.description,
        })),
      });
      if (!existingJsonLd) {
        document.head.appendChild(script);
      }
    } else if (existingJsonLd) {
      existingJsonLd.remove();
    }

    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [isLegalRoute, language, route, t.meta.description, t.meta.title]);

  // Track active navigation section on scroll when on homepage
  useEffect(() => {
    if (route.type !== 'home') return;

    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [route.type]);

  const toggleHomeTheme = () => {
    setHomeTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleLegalTheme = () => {
    setLegalTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const universeLayer = activeTheme === 'dark' ? <UniverseBackground /> : null;

  if (route.type === 'how-to-use-index' || route.type === 'how-to-use') {
    return (
      <>
        {universeLayer}
        <HowToUsePage
          t={t}
          language={language}
          onLanguageChange={setLanguage}
          theme={homeTheme}
          onToggleTheme={toggleHomeTheme}
          onNavigate={navigate}
          activeGuide={route.type === 'how-to-use' ? route.guide : undefined}
        />
      </>
    );
  }

  if (route.type === 'blog-index' || route.type === 'blog-post') {
    return (
      <>
        {universeLayer}
        <BlogPage
          t={t}
          language={language}
          onLanguageChange={setLanguage}
          theme={homeTheme}
          onToggleTheme={toggleHomeTheme}
          onNavigate={navigate}
          activePost={route.type === 'blog-post' ? route.post : undefined}
        />
      </>
    );
  }

  if (route.type === 'app-legal-hub') {
    return (
      <>
        {universeLayer}
        <AppLegalHubPage
          hub={route.hub}
          theme={legalTheme}
          onToggleTheme={toggleLegalTheme}
          onNavigate={navigate}
          t={t}
        />
      </>
    );
  }

  if (route.type === 'app-legal-doc') {
    const appDoc = APP_LEGAL_DOCUMENTS[route.appId][route.slug];
    return (
      <>
        {universeLayer}
        <LegalPageLayout
          document={appDoc}
          theme={legalTheme}
          onToggleTheme={toggleLegalTheme}
          onNavigate={navigate}
          t={t}
          isCompanyScope={false}
          entityName={route.hub.appName}
          applicationLabel={`${route.hub.appName} (${route.hub.category})`}
          platformsLabel={route.hub.platforms}
          hubPath={route.hub.hubPath}
          hubLabel={`${route.hub.appName} Legal`}
          routes={route.hub.routes}
          supportEmail={COMPANY_LEGAL_CONFIG.supportEmail}
          deletionEndpoint={COMPANY_LEGAL_CONFIG.deletionRequestEndpoint}
          usernameLabel={route.hub.usernameLabel}
          usernamePlaceholder={route.hub.usernamePlaceholder}
        />
      </>
    );
  }

  if (route.type === 'legal') {
    const companyDoc = COMPANY_LEGAL_DOCUMENTS[route.slug];
    return (
      <>
        {universeLayer}
        <LegalPageLayout
          document={companyDoc}
          theme={legalTheme}
          onToggleTheme={toggleLegalTheme}
          onNavigate={navigate}
          t={t}
          isCompanyScope
          entityName={COMPANY_LEGAL_CONFIG.entityName}
          applicationLabel={`${COMPANY_LEGAL_CONFIG.entityName} (${COMPANY_LEGAL_CONFIG.category})`}
          platformsLabel={COMPANY_LEGAL_CONFIG.platforms}
          hubPath="/privacy-policy"
          hubLabel="Company Legal"
          routes={COMPANY_LEGAL_ROUTES}
          supportEmail={COMPANY_LEGAL_CONFIG.supportEmail}
          deletionEndpoint={COMPANY_LEGAL_CONFIG.deletionRequestEndpoint}
          usernameLabel="Full name or inquiry reference"
          usernamePlaceholder="Your name or email subject"
        />
      </>
    );
  }

  return (
    <>
      {universeLayer}
      <div className="relative z-10 min-h-screen bg-white text-black dark:bg-transparent dark:text-white transition-colors duration-300">
      <ScrollProgress />
      <CustomCursor />

      <Navbar
        t={t}
        language={language}
        onLanguageChange={setLanguage}
        theme={homeTheme}
        onToggleTheme={toggleHomeTheme}
        activeSection={activeSection}
        onNavigate={navigate}
        isHomePage
      />

      <main id="main-content">
        <HeroSection t={t} onNavigate={navigate} />
        <ProjectsSection t={t} language={language} onNavigate={navigate} />
        <FocusAreasSection t={t} />
        <SkillsSection t={t} />
        <JourneySection t={t} />
        <AboutSection t={t} />
        <ResumeSection t={t} />
        <ContactSection t={t} />
      </main>

      <Footer t={t} onNavigate={navigate} />
      <BackToTop label={t.footer.backToTop} />
    </div>
    </>
  );
}
