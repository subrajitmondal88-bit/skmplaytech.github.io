import type { TranslationDictionary } from '../i18n/translations';
import { Reveal } from './Reveal';

interface FocusAreasSectionProps {
  t: TranslationDictionary;
}

export function FocusAreasSection({ t }: FocusAreasSectionProps) {
  return (
    <section
      id="focus-areas"
      className="border-b border-[#E5E5E5] dark:border-[#222222] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <Reveal className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#525252] dark:text-[#A3A3A3]">
              <span aria-hidden="true" className="h-2 w-2 rounded-xs bg-black dark:bg-white shrink-0" />
              <span>{t.focusAreas.eyebrow}</span>
            </div>
            <h2 className="mt-3 max-w-2xl font-condensed text-4xl font-bold uppercase tracking-[-0.01em] text-black dark:text-white sm:text-5xl [text-wrap:balance]">
              {t.focusAreas.heading}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
            {t.focusAreas.subtitle}
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-xl border border-[#E5E5E5] dark:border-[#222222] bg-[#E5E5E5] dark:bg-[#222222] gap-px md:grid-cols-2">
          {t.focusAreas.items.map((item, idx) => (
            <Reveal key={item.index} delay={idx * 0.06} className="h-full">
              <article className="group flex h-full flex-col justify-between bg-white dark:bg-[#0A0A0A] p-7 sm:p-9 transition-all duration-300 hover:bg-[#FAFAFA] dark:hover:bg-[#111111]">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold tabular-nums text-black dark:text-white">
                    {item.index}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-px w-8 bg-black/30 dark:bg-white/30 transition-all duration-300 group-hover:w-12 group-hover:bg-black dark:group-hover:bg-white"
                  />
                </div>
                <div className="mt-6">
                  <h3 className="font-display text-xl font-semibold tracking-tight text-black dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 max-w-[44ch] text-sm sm:text-[15px] leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
                    {item.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.12}>
          <p className="mt-6 text-xs text-[#737373] dark:text-[#A3A3A3]">
            {t.focusAreas.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
