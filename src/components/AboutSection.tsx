import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import type { TranslationDictionary } from '../i18n/translations';
import { Reveal } from './Reveal';

interface AboutSectionProps {
  t: TranslationDictionary;
}

export function AboutSection({ t }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="border-b border-[#E5E5E5] dark:border-[#222222] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <Reveal>
          <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#525252] dark:text-[#A3A3A3]">
            <span aria-hidden="true" className="h-2 w-2 rounded-xs bg-black dark:bg-white shrink-0" />
            <span>{t.about.eyebrow}</span>
          </div>
          <h2 className="mt-3 max-w-2xl font-condensed text-4xl font-bold uppercase tracking-[-0.01em] text-black dark:text-white sm:text-5xl [text-wrap:balance]">
            {t.about.heading}
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14 lg:items-start">
          {/* Left: SKM PLAY TECH Company Overview */}
          <Reveal delay={0.06} className="lg:col-span-7 space-y-5">
            {t.about.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`leading-[1.78] ${
                  index === 0
                    ? 'text-lg sm:text-xl font-medium text-black dark:text-white'
                    : 'text-[15px] sm:text-base text-[#525252] dark:text-[#A3A3A3]'
                }`}
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          {/* Right: Clean Company & Product Facts (Emblem Frame Removed) */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <dl className="divide-y divide-[#E5E5E5] dark:divide-[#222222] border-t border-b border-[#E5E5E5] dark:border-[#222222]">
              <div className="py-4">
                <dt className="text-xs font-medium uppercase tracking-[0.08em] text-[#737373] dark:text-[#A3A3A3]">
                  {t.about.productsLabel}
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-black dark:text-white leading-relaxed">
                  {t.about.productsValue}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-medium uppercase tracking-[0.08em] text-[#737373] dark:text-[#A3A3A3]">
                  {t.about.interestsLabel}
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-black dark:text-white leading-relaxed">
                  {t.about.interestsValue}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-medium uppercase tracking-[0.08em] text-[#737373] dark:text-[#A3A3A3]">
                  {t.about.domainLabel}
                </dt>
                <dd className="mt-1.5 font-mono text-sm font-semibold text-black dark:text-white">
                  {PORTFOLIO_CONFIG.site.brandName}
                </dd>
              </div>
              <div className="py-4">
                <dt className="text-xs font-medium uppercase tracking-[0.08em] text-[#737373] dark:text-[#A3A3A3]">
                  {t.about.emailLabel}
                </dt>
                <dd className="mt-1.5 text-sm font-medium">
                  <a
                    href={`mailto:${PORTFOLIO_CONFIG.contact.email}`}
                    className="text-black dark:text-white underline underline-offset-4 hover:opacity-75 transition-opacity"
                  >
                    {PORTFOLIO_CONFIG.contact.email}
                  </a>
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
