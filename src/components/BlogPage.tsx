import { useMemo, useState, type MouseEvent } from 'react';
import { ArrowLeft, ArrowRight, Search, X } from 'lucide-react';
import { PORTFOLIO_CONFIG, type LanguageCode, type ThemeMode } from '../config/portfolioConfig';
import { BLOG_META, BLOG_POSTS, type BlogPost } from '../data/blogPosts';
import type { TranslationDictionary } from '../i18n/translations';
import {
  filterBlogPosts,
  getAdjacentBlogPosts,
  type BlogCategoryFilter,
} from '../utils/blogLogic';
import { BackToTop } from './BackToTop';
import { CustomCursor } from './CustomCursor';
import { Footer } from './Footer';
import { Navbar } from './Navbar';

interface BlogPageProps {
  t: TranslationDictionary;
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  onNavigate: (path: string) => void;
  activePost?: BlogPost;
}

const CATEGORY_OPTIONS: readonly BlogCategoryFilter[] = [
  'all',
  'Studio & Apps',
  'Product Guide',
  'Social & Safety',
  'Business & Utility',
];

const INTERNAL_DOC_REGEX =
  /(\/privacy-policy|\/terms-and-conditions|\/community-guidelines|\/refund-and-cancellation|\/account-deletion|\/mevvi-legal)/g;

export function BlogPage({
  t,
  language,
  onLanguageChange,
  theme,
  onToggleTheme,
  onNavigate,
  activePost,
}: BlogPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<BlogCategoryFilter>('all');

  const filteredPosts = useMemo(
    () => filterBlogPosts(BLOG_POSTS, searchQuery, selectedCategory),
    [searchQuery, selectedCategory]
  );

  const adjacent = activePost
    ? getAdjacentBlogPosts(BLOG_POSTS, activePost.slug)
    : { previous: null, next: null };

  const handleRouteClick = (event: MouseEvent<HTMLAnchorElement>, path: string) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
      return;
    }
    event.preventDefault();
    onNavigate(path);
  };

  const renderBulletWithLinks = (text: string) => {
    const parts = text.split(INTERNAL_DOC_REGEX);
    if (parts.length === 1) return text;

    return parts.map((part, idx) => {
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
        activeSection="blog"
        onNavigate={onNavigate}
        isHomePage={false}
      />

      <main id="main-content" className="mx-auto max-w-[1240px] px-5 sm:px-8 pt-10 pb-20 sm:pt-14">
        {activePost ? (
          /* Single Article SEO Reader View (/blog/:slug) */
          <article className="mx-auto max-w-[820px]">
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
                href={BLOG_META.path}
                onClick={(e) => handleRouteClick(e, BLOG_META.path)}
                className="hover:text-black dark:hover:text-white transition-colors"
              >
                {t.nav.blog}
              </a>
              <span aria-hidden="true">/</span>
              <span className="truncate font-medium text-black dark:text-white">
                {activePost.category}
              </span>
            </nav>

            <header className="mt-6 border-b border-[#E5E5E5] dark:border-[#222222] pb-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#525252] dark:text-[#A3A3A3]">
                <span className="font-semibold text-black dark:text-white">
                  {activePost.category}
                </span>
                <span aria-hidden="true">·</span>
                <time dateTime={activePost.publishedIso}>
                  {t.blog.publishedLabel} {activePost.publishedDate}
                </time>
                <span aria-hidden="true">·</span>
                <span>{activePost.readTime}</span>
              </div>

              <h1 className="mt-4 font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-[-0.025em] leading-[1.12] text-black dark:text-white [text-wrap:balance]">
                {activePost.title}
              </h1>

              <p className="mt-4 text-base sm:text-[17px] leading-[1.7] text-[#404040] dark:text-[#C7C7C7]">
                {activePost.excerpt}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-4">
                <a
                  href={BLOG_META.path}
                  onClick={(e) => handleRouteClick(e, BLOG_META.path)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-black dark:text-white underline underline-offset-4 hover:opacity-75 transition-opacity"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{t.blog.backToBlog}</span>
                </a>
                {activePost.relatedPath && activePost.relatedLabel && (
                  <a
                    href={activePost.relatedPath}
                    onClick={(e) => handleRouteClick(e, activePost.relatedPath!)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#525252] dark:text-[#A3A3A3] hover:text-black dark:hover:text-white transition-colors"
                  >
                    <span>{activePost.relatedLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            </header>

            <div className="divide-y divide-[#EDEDED] dark:divide-[#1E1E1E]">
              {activePost.sections.map((section) => (
                <section key={section.heading} className="py-8">
                  <h2 className="font-display text-xl sm:text-2xl font-bold tracking-[-0.015em] text-black dark:text-white">
                    {section.heading}
                  </h2>
                  <div className="mt-4 space-y-4">
                    {section.paragraphs.map((paragraph, idx) => (
                      <p
                        key={idx}
                        className="text-[15.5px] leading-[1.78] text-[#262626] dark:text-[#D4D4D4]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-4 list-disc space-y-2.5 pl-5 text-[15px] leading-[1.72] text-[#262626] dark:text-[#D4D4D4]">
                      {section.bullets.map((bullet, idx) => (
                        <li key={idx} className="pl-1">
                          {renderBulletWithLinks(bullet)}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>

            {/* Clean unboxed Search Keywords metadata row */}
            <div className="border-t border-[#E5E5E5] dark:border-[#222222] pt-6 pb-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#737373] dark:text-[#8A8A8A]">
                {t.blog.keywordsHeading}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
                {activePost.keywords.join(' · ')}
              </p>
            </div>

            {/* Previous / Next Article Navigation */}
            <nav
              aria-label="Adjacent blog articles"
              className="grid grid-cols-1 gap-4 border-t border-[#E5E5E5] dark:border-[#222222] pt-8 sm:grid-cols-2"
            >
              {adjacent.previous ? (
                <a
                  href={`${BLOG_META.path}/${adjacent.previous.slug}`}
                  onClick={(e) =>
                    handleRouteClick(e, `${BLOG_META.path}/${adjacent.previous!.slug}`)
                  }
                  className="group flex flex-col justify-between rounded-xl border border-[#E5E5E5] dark:border-[#262626] p-4 hover:border-black dark:hover:border-white transition-colors"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#737373] dark:text-[#8A8A8A]">
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    {t.blog.previousPost}
                  </span>
                  <span className="mt-1.5 font-display text-sm font-semibold text-black dark:text-white">
                    {adjacent.previous.title}
                  </span>
                </a>
              ) : (
                <div className="hidden sm:block" />
              )}

              {adjacent.next && (
                <a
                  href={`${BLOG_META.path}/${adjacent.next.slug}`}
                  onClick={(e) => handleRouteClick(e, `${BLOG_META.path}/${adjacent.next!.slug}`)}
                  className="group flex flex-col items-start sm:items-end justify-between rounded-xl border border-[#E5E5E5] dark:border-[#262626] p-4 hover:border-black dark:hover:border-white transition-colors"
                >
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#737373] dark:text-[#8A8A8A]">
                    {t.blog.nextPost}
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="mt-1.5 font-display text-sm font-semibold text-black dark:text-white sm:text-right">
                    {adjacent.next.title}
                  </span>
                </a>
              )}
            </nav>
          </article>
        ) : (
          /* Blog Index View (/blog) */
          <>
            <header className="border-b border-[#E5E5E5] dark:border-[#222222] pb-10">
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
                <span className="font-medium text-black dark:text-white">{t.nav.blog}</span>
              </nav>

              <div className="mt-5 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#525252] dark:text-[#A3A3A3]">
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-xs bg-black dark:bg-white shrink-0"
                    />
                    <span>{t.blog.eyebrow}</span>
                  </div>
                  <h1 className="mt-3 font-condensed text-4xl font-bold uppercase tracking-[-0.01em] text-black dark:text-white sm:text-5xl [text-wrap:balance]">
                    {t.blog.heading}
                  </h1>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
                    {t.blog.subtitle}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <a
                    href="/#projects"
                    onClick={(e) => handleRouteClick(e, '/#projects')}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#E5E5E5] dark:border-[#262626] px-4 py-2 text-xs font-semibold uppercase tracking-[0.06em] text-black dark:text-white hover:border-black dark:hover:border-white transition-colors whitespace-nowrap"
                  >
                    <span>{t.blog.relatedProductCta}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Search & Category Filter Toolbar */}
              <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="relative w-full lg:max-w-md">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#737373]"
                    aria-hidden="true"
                  />
                  <input
                    type="text"
                    role="searchbox"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.blog.searchPlaceholder}
                    aria-label={t.blog.searchAriaLabel}
                    className="block w-full min-h-[44px] rounded-lg border border-[#E5E5E5] dark:border-[#262626] bg-[#FAFAFA] dark:bg-[#0A0A0A] pr-10 pl-10 text-sm text-black dark:text-white placeholder:text-[#737373] focus:border-black dark:focus:border-white focus:outline-none transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label={t.blog.resetFilters}
                      className="absolute top-1/2 right-2.5 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-md text-[#525252] dark:text-[#A3A3A3] hover:text-black dark:hover:text-white cursor-pointer"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>

                <div
                  role="group"
                  aria-label="Filter articles by category"
                  className="flex flex-wrap items-center gap-1.5"
                >
                  {CATEGORY_OPTIONS.map((category) => {
                    const active = selectedCategory === category;
                    const label = category === 'all' ? t.blog.allCategories : category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setSelectedCategory(category)}
                        aria-pressed={active}
                        className={`min-h-[38px] rounded-md border px-3.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          active
                            ? 'border-black bg-black text-white dark:border-white dark:bg-white dark:text-black'
                            : 'border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-[#0A0A0A] text-[#525252] dark:text-[#A3A3A3] hover:border-black dark:hover:border-white hover:text-black dark:hover:text-white'
                        }`}
                      >
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </header>

            <section aria-label="Blog articles" className="pt-10">
              <p className="text-xs font-mono tabular-nums text-[#737373] dark:text-[#8A8A8A]">
                {filteredPosts.length} {t.blog.articlesCountSuffix}
              </p>

              {filteredPosts.length === 0 ? (
                <div className="mt-6 rounded-xl border border-[#E5E5E5] dark:border-[#262626] bg-[#FAFAFA] dark:bg-[#0A0A0A] p-8 text-center">
                  <p className="text-sm text-[#525252] dark:text-[#A3A3A3]">{t.blog.noResults}</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('all');
                    }}
                    className="mt-4 inline-flex min-h-[40px] items-center justify-center rounded-md bg-black text-white dark:bg-white dark:text-black px-4 py-2 text-xs font-semibold cursor-pointer"
                  >
                    {t.blog.resetFilters}
                  </button>
                </div>
              ) : (
                <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
                  {filteredPosts.map((post, index) => {
                    const postUrl = `${BLOG_META.path}/${post.slug}`;
                    return (
                      <article
                        key={post.slug}
                        className="group flex flex-col justify-between rounded-xl border border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-[#0A0A0A] p-6 sm:p-7 hover:border-black dark:hover:border-white transition-colors"
                      >
                        <div>
                          <div className="flex flex-wrap items-center gap-2 text-xs text-[#525252] dark:text-[#A3A3A3]">
                            <span className="font-mono font-semibold tabular-nums text-black dark:text-white">
                              0{index + 1}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{post.category}</span>
                            <span aria-hidden="true">·</span>
                            <time dateTime={post.publishedIso}>{post.publishedDate}</time>
                            <span aria-hidden="true">·</span>
                            <span>{post.readTime}</span>
                          </div>

                          <h2 className="mt-3 font-display text-xl font-bold leading-snug text-black dark:text-white">
                            <a
                              href={postUrl}
                              onClick={(e) => handleRouteClick(e, postUrl)}
                              className="hover:underline underline-offset-4"
                            >
                              {post.title}
                            </a>
                          </h2>

                          <p className="mt-3 text-sm leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
                            {post.excerpt}
                          </p>
                        </div>

                        <div className="mt-6 border-t border-[#EDEDED] dark:border-[#1E1E1E] pt-4">
                          <p className="text-[11px] leading-relaxed text-[#737373] dark:text-[#8A8A8A]">
                            {post.keywords.slice(0, 4).join(' · ')}
                          </p>
                          <div className="mt-3 flex items-center justify-between gap-3">
                            <a
                              href={postUrl}
                              onClick={(e) => handleRouteClick(e, postUrl)}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-black dark:text-white group-hover:translate-x-0.5 transition-transform"
                            >
                              <span>{t.blog.readArticle}</span>
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                            <span className="font-mono text-[11px] text-[#737373] dark:text-[#737373] truncate">
                              {postUrl}
                            </span>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          </>
        )}
      </main>

      <div className="border-t border-[#E5E5E5] dark:border-[#222222]">
        <Footer t={t} onNavigate={onNavigate} isLegalSurface />
      </div>
      <BackToTop label={t.footer.backToTop} />
    </div>
  );
}
