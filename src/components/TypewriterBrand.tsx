import { useEffect, useState } from 'react';
import {
  DEFAULT_TYPEWRITER_TIMINGS,
  getTypewriterDelay,
  splitTypedBrand,
  stepTypewriterState,
  type TypewriterState,
  type TypewriterTimings,
} from '../utils/typewriterLogic';

interface TypewriterBrandProps {
  text?: string;
  accentStartIndex?: number;
  startDelayMs?: number;
  timings?: TypewriterTimings;
  cursorClassName?: string;
  className?: string;
}

export function TypewriterBrand({
  text = 'SKM PLAY TECH',
  accentStartIndex = 4,
  startDelayMs = 0,
  timings = DEFAULT_TYPEWRITER_TIMINGS,
  cursorClassName = 'h-[0.82em] w-[0.08em]',
  className = '',
}: TypewriterBrandProps) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [started, setStarted] = useState(startDelayMs <= 0);
  const [state, setState] = useState<TypewriterState>({
    visibleLength: 0,
    phase: 'typing',
  });

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReducedMotion(mq.matches);
    sync();
    mq.addEventListener?.('change', sync);
    return () => mq.removeEventListener?.('change', sync);
  }, []);

  useEffect(() => {
    if (reducedMotion || started) return;
    const timer = window.setTimeout(() => setStarted(true), startDelayMs);
    return () => window.clearTimeout(timer);
  }, [reducedMotion, started, startDelayMs]);

  useEffect(() => {
    if (reducedMotion || !started) return;
    const delay = getTypewriterDelay(state.phase, timings);
    const timer = window.setTimeout(() => {
      setState((prev) => stepTypewriterState(prev, text.length));
    }, delay);
    return () => window.clearTimeout(timer);
  }, [reducedMotion, started, state, text.length, timings]);

  const effectiveLength = reducedMotion ? text.length : state.visibleLength;
  const { lead, accent } = splitTypedBrand(text, effectiveLength, accentStartIndex);

  return (
    <span className={`relative inline-grid align-baseline ${className}`}>
      {/* Invisible full-width reservation prevents layout shift while typing/deleting */}
      <span aria-hidden="true" className="col-start-1 row-start-1 invisible select-none pr-[0.16em]">
        {text}
      </span>

      {/* Live typed SKM PLAY TECH output + monochrome blinking caret */}
      <span
        aria-hidden="true"
        className="col-start-1 row-start-1 inline-flex items-baseline whitespace-pre"
      >
        <span className="whitespace-pre">{lead}</span>
        {accent && <span className="whitespace-pre text-[#525252] dark:text-[#A3A3A3]">{accent}</span>}
        {!reducedMotion && (
          <span
            className={`inline-block shrink-0 self-center ml-[0.05em] rounded-[1px] bg-black dark:bg-white animate-caret-blink ${cursorClassName}`}
          />
        )}
      </span>

      <span className="sr-only">{text}</span>
    </span>
  );
}
