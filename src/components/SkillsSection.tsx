import { PORTFOLIO_CONFIG } from '../config/portfolioConfig';
import type { TranslationDictionary } from '../i18n/translations';
import { Reveal } from './Reveal';

interface SkillsSectionProps {
  t: TranslationDictionary;
}

export function SkillsSection({ t }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      className="border-b border-[#E5E5E5] dark:border-[#222222] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <Reveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#525252] dark:text-[#A3A3A3]">
              <span aria-hidden="true" className="h-2 w-2 rounded-xs bg-black dark:bg-white shrink-0" />
              <span>{t.skills.eyebrow}</span>
            </div>
            <h2 className="mt-3 max-w-2xl font-condensed text-4xl font-bold uppercase tracking-[-0.01em] text-black dark:text-white sm:text-5xl [text-wrap:balance]">
              {t.skills.heading}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
            {t.skills.subtitle}
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PORTFOLIO_CONFIG.skills.map((category, idx) => {
            const copy = t.skills.categories[category.id];
            return (
              <Reveal key={category.id} delay={idx * 0.06}>
                <article className="group flex h-full flex-col justify-between rounded-xl border border-[#E5E5E5] dark:border-[#262626] bg-white dark:bg-[#0A0A0A] p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 hover:border-black dark:hover:border-white">
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-display text-xl font-semibold tracking-tight text-black dark:text-white">
                        <span className="text-[#737373] dark:text-[#A3A3A3]">{category.index}.</span> {copy.title}
                      </h3>
                      <span className="font-mono text-xs tabular-nums text-[#737373] dark:text-[#A3A3A3]">
                        {String(category.items.length).padStart(2, '0')}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
                      {copy.summary}
                    </p>
                  </div>

                  <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-6 border-t border-[#E5E5E5] dark:border-[#222222] pt-2">
                    {category.items.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center justify-between border-b border-[#F0F0F0] dark:border-[#1A1A1A] py-3 text-sm font-medium text-[#171717] dark:text-[#F5F5F5] transition-colors group-hover:border-[#E5E5E5] dark:group-hover:border-[#262626]"
                      >
                        <span>{skill}</span>
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-black dark:bg-white shrink-0"
                        />
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.12}>
          <p className="mt-8 text-xs text-[#737373] dark:text-[#A3A3A3]">
            {t.skills.honestyNote}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
