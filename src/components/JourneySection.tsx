import type { TranslationDictionary } from '../i18n/translations';
import { Reveal } from './Reveal';

interface JourneySectionProps {
  t: TranslationDictionary;
}

export function JourneySection({ t }: JourneySectionProps) {
  return (
    <section
      id="experience"
      className="border-b border-[#E5E5E5] dark:border-[#222222] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-[1240px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <div className="flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#525252] dark:text-[#A3A3A3]">
              <span aria-hidden="true" className="h-2 w-2 rounded-xs bg-black dark:bg-white shrink-0" />
              <span>{t.journey.eyebrow}</span>
            </div>
            <h2 className="mt-3 font-condensed text-4xl font-bold uppercase tracking-[-0.01em] text-black dark:text-white sm:text-5xl [text-wrap:balance]">
              {t.journey.heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
              {t.journey.subtitle}
            </p>
          </Reveal>

          <div className="lg:col-span-8">
            <ol className="relative border-l border-[#D4D4D4] dark:border-[#262626] pl-7 sm:pl-10 space-y-10">
              {t.journey.entries.map((entry, idx) => (
                <li key={entry.step} className="relative group">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[33px] sm:-left-[45px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full bg-black dark:bg-white ring-4 ring-white dark:ring-black transition-transform duration-300 group-hover:scale-125"
                  />
                  <Reveal delay={idx * 0.05}>
                    <span className="font-mono text-xs font-semibold tabular-nums text-[#737373] dark:text-[#A3A3A3]">
                      {entry.step}
                    </span>
                    <h3 className="mt-1.5 font-display text-lg sm:text-xl font-semibold tracking-tight text-black dark:text-white">
                      {entry.title}
                    </h3>
                    <p className="mt-2 max-w-[58ch] text-sm sm:text-[15px] leading-relaxed text-[#525252] dark:text-[#A3A3A3]">
                      {entry.detail}
                    </p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
