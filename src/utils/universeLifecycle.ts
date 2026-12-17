export type UniversePhase = 'creation' | 'expansion' | 'destruction' | 'void';

export interface UniverseParticleSeed {
  id: number;
  armIndex: number;
  baseAngle: number;
  maxRadiusNorm: number;
  size: number;
  brightness: number;
  speedFactor: number;
  twinklePhase: number;
  hueWarmth: number; // 0 = cool silver-white, 1 = warm champagne starlight
}

export interface UniverseFrameState {
  progress: number;
  phase: UniversePhase;
  coreIntensity: number;
  coreRadiusNorm: number;
  shockwaveRadiusNorm: number;
  shockwaveAlpha: number;
  secondaryWaveRadiusNorm: number;
  secondaryWaveAlpha: number;
  expansionFactor: number;
  collapsePull: number;
  rotationOffset: number;
  streakIntensity: number;
  blackHoleAlpha: number;
  ambientStarAlpha: number;
}

export interface ComputedParticlePoint {
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  size: number;
  alpha: number;
  hueWarmth: number;
}

export const UNIVERSE_CYCLE_DURATION_MS = 28000;

function clamp01(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

function easeOutCubic(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

function easeOutExpo(t: number): number {
  const x = clamp01(t);
  return x === 1 ? 1 : 1 - Math.pow(2, -10 * x);
}

function easeInCubic(t: number): number {
  const x = clamp01(t);
  return x * x * x;
}

function easeInOutQuad(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2;
}

/**
 * Deterministic PRNG (Mulberry32) for reproducible cosmic particle fields.
 */
function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createUniverseParticles(
  count = 260,
  seed = 20261217
): UniverseParticleSeed[] {
  const rand = createSeededRng(seed);
  const particles: UniverseParticleSeed[] = [];
  const arms = 3;

  for (let i = 0; i < count; i += 1) {
    const armIndex = i % arms;
    const armBase = (armIndex / arms) * Math.PI * 2;
    const spread = (rand() - 0.5) * 1.15;
    const radialBias = Math.pow(rand(), 0.72);

    particles.push({
      id: i,
      armIndex,
      baseAngle: armBase + spread,
      maxRadiusNorm: 0.08 + radialBias * 0.92,
      size: 0.7 + rand() * 2.1,
      brightness: 0.35 + rand() * 0.65,
      speedFactor: 0.7 + rand() * 0.6,
      twinklePhase: rand() * Math.PI * 2,
      hueWarmth: rand(),
    });
  }

  return particles;
}

/**
 * Maps elapsed animation time (ms) onto a continuous [0, 1) cycle coordinate.
 */
export function normalizeCycleProgress(
  elapsedMs: number,
  durationMs = UNIVERSE_CYCLE_DURATION_MS
): number {
  if (!Number.isFinite(elapsedMs) || durationMs <= 0) return 0;
  const mod = elapsedMs % durationMs;
  return mod < 0 ? (mod + durationMs) / durationMs : mod / durationMs;
}

/**
 * Computes global cosmic lifecycle parameters across all 4 phases:
 * 1. creation    [0.00 - 0.16]: Big Bang ignition & exponential inflation
 * 2. expansion   [0.16 - 0.54]: Spiral galaxy & starfield maturity
 * 3. destruction [0.54 - 0.92]: Supernova blast -> gravitational Big Crunch collapse
 * 4. void        [0.92 - 1.00]: Silent dark void right before next Big Bang
 */
export function evaluateUniverseFrame(rawProgress: number): UniverseFrameState {
  const progress = clamp01(rawProgress);

  let phase: UniversePhase = 'creation';
  if (progress < 0.16) {
    phase = 'creation';
  } else if (progress < 0.54) {
    phase = 'expansion';
  } else if (progress < 0.92) {
    phase = 'destruction';
  } else {
    phase = 'void';
  }

  // Expansion curve rises rapidly in creation, cruises in expansion, then collapses to 0 in destruction
  let expansionFactor = 0;
  if (progress < 0.16) {
    const t = progress / 0.16;
    expansionFactor = t < 0.18 ? 0.015 : 0.015 + 0.76 * easeOutExpo((t - 0.18) / 0.82);
  } else if (progress < 0.54) {
    const t = (progress - 0.16) / 0.38;
    expansionFactor = 0.775 + 0.225 * easeInOutQuad(t);
  } else if (progress < 0.72) {
    // Supernova surge expands slightly past peak before collapsing
    const t = (progress - 0.54) / 0.18;
    expansionFactor = 1.0 + 0.12 * Math.sin(t * Math.PI);
  } else if (progress < 0.92) {
    const t = (progress - 0.72) / 0.2;
    expansionFactor = Math.max(0, 1.0 * (1 - easeInOutQuad(t)));
  } else {
    expansionFactor = 0;
  }

  // Core intensity & radius: hot Big Bang core, calm galactic core, supernova flare, then collapse singularity
  let coreIntensity = 0.22;
  let coreRadiusNorm = 0.09;
  if (progress < 0.16) {
    const t = progress / 0.16;
    coreIntensity = t < 0.18 ? 0.45 + 0.5 * (t / 0.18) : 0.95 - 0.58 * easeOutCubic((t - 0.18) / 0.82);
    coreRadiusNorm = t < 0.18 ? 0.02 + 0.04 * (t / 0.18) : 0.06 + 0.18 * easeOutCubic((t - 0.18) / 0.82);
  } else if (progress < 0.54) {
    coreIntensity = 0.34;
    coreRadiusNorm = 0.13;
  } else if (progress < 0.72) {
    const t = (progress - 0.54) / 0.18;
    const peak = Math.sin(t * Math.PI);
    coreIntensity = 0.34 + 0.62 * peak;
    coreRadiusNorm = 0.13 + 0.19 * peak;
  } else if (progress < 0.92) {
    const t = (progress - 0.72) / 0.2;
    coreIntensity = 0.36 * (1 - easeInOutQuad(t));
    coreRadiusNorm = Math.max(0.012, 0.14 * (1 - t));
  } else {
    const t = (progress - 0.92) / 0.08;
    // Brief emptiness, then faint Planck spark awakening right before 1.0
    coreIntensity = t > 0.7 ? ((t - 0.7) / 0.3) * 0.3 : 0.02 * (1 - t);
    coreRadiusNorm = 0.012;
  }

  // Primary shockwave (Big Bang birth wave)
  let shockwaveRadiusNorm = 0;
  let shockwaveAlpha = 0;
  if (progress >= 0.028 && progress < 0.22) {
    const t = (progress - 0.028) / 0.192;
    shockwaveRadiusNorm = 0.02 + easeOutCubic(t) * 1.12;
    shockwaveAlpha = Math.sin(t * Math.PI) * 0.68;
  }

  // Secondary shockwave (Supernova destruction shockwave)
  let secondaryWaveRadiusNorm = 0;
  let secondaryWaveAlpha = 0;
  if (progress >= 0.56 && progress < 0.76) {
    const t = (progress - 0.56) / 0.2;
    secondaryWaveRadiusNorm = 0.05 + easeOutCubic(t) * 1.15;
    secondaryWaveAlpha = Math.sin(t * Math.PI) * 0.64;
  }

  // Gravitational pull during Big Crunch destruction
  const collapsePull =
    progress >= 0.72 && progress < 0.92
      ? easeInCubic((progress - 0.72) / 0.2)
      : progress >= 0.92
        ? 1
        : 0;

  // Motion streak factor (high during Big Bang inflation and Big Crunch implosion)
  let streakIntensity = 0;
  if (progress >= 0.03 && progress < 0.16) {
    streakIntensity = Math.sin(((progress - 0.03) / 0.13) * Math.PI) * 0.9;
  } else if (progress >= 0.56 && progress < 0.92) {
    streakIntensity = Math.sin(((progress - 0.56) / 0.36) * Math.PI);
  }

  // Event-horizon black hole ring visibility during gravitational collapse
  const blackHoleAlpha =
    progress >= 0.68 && progress < 0.93
      ? Math.sin(((progress - 0.68) / 0.25) * Math.PI) * 0.85
      : 0;

  // Background deep-space stars fade in smoothly after Big Bang and vanish during Big Crunch
  let ambientStarAlpha = 0;
  if (progress >= 0.08 && progress < 0.22) {
    ambientStarAlpha = (progress - 0.08) / 0.14;
  } else if (progress >= 0.22 && progress < 0.74) {
    ambientStarAlpha = 1;
  } else if (progress >= 0.74 && progress < 0.9) {
    ambientStarAlpha = 1 - (progress - 0.74) / 0.16;
  }

  // Accelerating vortex rotation during collapse
  const rotationOffset = progress * Math.PI * 1.65 + collapsePull * Math.PI * 2.2;

  return {
    progress,
    phase,
    coreIntensity,
    coreRadiusNorm,
    shockwaveRadiusNorm,
    shockwaveAlpha,
    secondaryWaveRadiusNorm,
    secondaryWaveAlpha,
    expansionFactor,
    collapsePull,
    rotationOffset,
    streakIntensity,
    blackHoleAlpha,
    ambientStarAlpha,
  };
}

/**
 * Projects a single seeded cosmos particle onto viewport coordinates (px) for the active frame.
 */
export function projectUniverseParticle(
  particle: UniverseParticleSeed,
  frame: UniverseFrameState,
  centerX: number,
  centerY: number,
  maxRadiusPx: number
): ComputedParticlePoint {
  const spiralTwist = particle.maxRadiusNorm * 2.8;
  const swirlBoost = frame.collapsePull * (1 - particle.maxRadiusNorm * 0.45) * 3.4;
  const angle =
    particle.baseAngle +
    spiralTwist +
    frame.rotationOffset * (0.65 + (1 - particle.maxRadiusNorm) * 0.55) +
    swirlBoost;

  const radius = Math.max(
    0,
    particle.maxRadiusNorm * maxRadiusPx * frame.expansionFactor
  );

  const x = centerX + Math.cos(angle) * radius;
  const y = centerY + Math.sin(angle) * radius;

  // Compute subtle motion trail vector depending on inflation vs implosion
  const streakLen = (4 + particle.maxRadiusNorm * 24) * frame.streakIntensity;
  const trailAngle = frame.collapsePull > 0.05 ? angle - 0.25 : angle;
  const radialDir = frame.collapsePull > 0.05 ? 1 : -1;
  const prevX = x + Math.cos(trailAngle) * streakLen * radialDir;
  const prevY = y + Math.sin(trailAngle) * streakLen * radialDir;

  const twinkle = 0.72 + 0.28 * Math.sin(frame.progress * Math.PI * 14 + particle.twinklePhase);
  let phaseFade = 1;
  if (frame.phase === 'void') {
    phaseFade = 0;
  } else if (frame.progress > 0.87) {
    phaseFade = Math.max(0, (0.92 - frame.progress) / 0.05);
  }

  return {
    x,
    y,
    prevX,
    prevY,
    size: particle.size * (0.8 + frame.expansionFactor * 0.35),
    alpha: clamp01(particle.brightness * twinkle * phaseFade),
    hueWarmth: particle.hueWarmth,
  };
}
