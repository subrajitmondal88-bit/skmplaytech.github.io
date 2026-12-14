export type TypewriterPhase = 'typing' | 'pausingFull' | 'deleting' | 'pausingEmpty';

export interface TypewriterState {
  visibleLength: number;
  phase: TypewriterPhase;
}

export interface TypewriterTimings {
  typeMs: number;
  deleteMs: number;
  pauseFullMs: number;
  pauseEmptyMs: number;
}

export const DEFAULT_TYPEWRITER_TIMINGS: TypewriterTimings = {
  typeMs: 115,
  deleteMs: 65,
  pauseFullMs: 2100,
  pauseEmptyMs: 420,
};

/**
 * Pure state transition for a looping typewriter effect.
 */
export function stepTypewriterState(
  state: TypewriterState,
  targetLength: number
): TypewriterState {
  if (targetLength <= 0) {
    return { visibleLength: 0, phase: 'pausingEmpty' };
  }

  switch (state.phase) {
    case 'typing': {
      const nextLen = Math.min(state.visibleLength + 1, targetLength);
      if (nextLen >= targetLength) {
        return { visibleLength: targetLength, phase: 'pausingFull' };
      }
      return { visibleLength: nextLen, phase: 'typing' };
    }
    case 'pausingFull':
      return { visibleLength: targetLength, phase: 'deleting' };
    case 'deleting': {
      const nextLen = Math.max(state.visibleLength - 1, 0);
      if (nextLen <= 0) {
        return { visibleLength: 0, phase: 'pausingEmpty' };
      }
      return { visibleLength: nextLen, phase: 'deleting' };
    }
    case 'pausingEmpty':
      return { visibleLength: 1, phase: 'typing' };
  }
}

/**
 * Returns the delay in milliseconds before the next transition.
 */
export function getTypewriterDelay(
  phase: TypewriterPhase,
  timings: TypewriterTimings = DEFAULT_TYPEWRITER_TIMINGS
): number {
  switch (phase) {
    case 'typing':
      return timings.typeMs;
    case 'pausingFull':
      return timings.pauseFullMs;
    case 'deleting':
      return timings.deleteMs;
    case 'pausingEmpty':
      return timings.pauseEmptyMs;
  }
}

/**
 * Splits the currently typed prefix into a base lead segment and an accented gradient segment.
 * For "SMPLAYTECH" with accentStartIndex = 2: "SM" (lead) + "PLAYTECH" (accent).
 */
export function splitTypedBrand(
  text: string,
  visibleLength: number,
  accentStartIndex = 2
): { lead: string; accent: string } {
  const clamped = Math.max(0, Math.min(visibleLength, text.length));
  const slice = text.slice(0, clamped);
  return {
    lead: slice.slice(0, accentStartIndex),
    accent: slice.slice(accentStartIndex),
  };
}
