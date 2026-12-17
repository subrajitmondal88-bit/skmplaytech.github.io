export interface MeteorSparkSeed {
  ejectDelayNorm: number;
  spreadAngle: number;
  speedPxPerSec: number;
  size: number;
  lifeSpanNorm: number;
}

export interface ClickMeteor {
  id: number;
  originX: number;
  originY: number;
  createdAtMs: number;
  durationMs: number;
  vx: number;
  vy: number;
  gravity: number;
  maxTailLength: number;
  headRadius: number;
  warmth: number; // 0 = cool silver-white, 1 = warm champagne gold
  sparks: MeteorSparkSeed[];
}

export interface EvaluatedMeteorSpark {
  x: number;
  y: number;
  size: number;
  alpha: number;
}

export interface EvaluatedMeteorFrame {
  isAlive: boolean;
  progress: number;
  headX: number;
  headY: number;
  tailX: number;
  tailY: number;
  innerTailX: number;
  innerTailY: number;
  headRadius: number;
  headAlpha: number;
  tailAlpha: number;
  burstRadius: number;
  burstAlpha: number;
  warmth: number;
  sparks: EvaluatedMeteorSpark[];
}

export const METEOR_DEFAULT_DURATION_MS = 1050;
export const MAX_ACTIVE_METEORS = 16;

function clamp01(value: number): number {
  if (value <= 0) return 0;
  if (value >= 1) return 1;
  return value;
}

function easeOutCubic(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

function deterministicUnit(seed: number): number {
  let state = (seed ^ 0x9e3779b9) >>> 0;
  state = Math.imul(state ^ (state >>> 16), 0x85ebca6b) >>> 0;
  state = Math.imul(state ^ (state >>> 13), 0xc2b2ae35) >>> 0;
  return ((state ^ (state >>> 16)) >>> 0) / 4294967296;
}

/**
 * Creates a deterministic falling comet/meteor anchored at the user's click coordinate.
 */
export function createClickMeteor(
  originX: number,
  originY: number,
  createdAtMs: number,
  sequenceId: number
): ClickMeteor {
  const baseSeed =
    (Math.round(originX) * 73856093) ^
    (Math.round(originY) * 19349663) ^
    (sequenceId * 83492791);

  const r1 = deterministicUnit(baseSeed + 1);
  const r2 = deterministicUnit(baseSeed + 2);
  const r3 = deterministicUnit(baseSeed + 3);
  const r4 = deterministicUnit(baseSeed + 4);

  // Alternate/vary diagonal fall direction while always falling downward
  const horizontalSign = sequenceId % 2 === 0 ? 1 : -1;
  const horizontalSpeed = 120 + r1 * 155;
  const vx = horizontalSign * horizontalSpeed;
  const vy = 260 + r2 * 115;
  const gravity = 520 + r3 * 160;
  const durationMs = METEOR_DEFAULT_DURATION_MS + Math.round(r4 * 180);

  const sparks: MeteorSparkSeed[] = [];
  for (let i = 0; i < 6; i += 1) {
    const sr1 = deterministicUnit(baseSeed + 10 + i * 7);
    const sr2 = deterministicUnit(baseSeed + 11 + i * 7);
    const sr3 = deterministicUnit(baseSeed + 12 + i * 7);
    sparks.push({
      ejectDelayNorm: 0.04 + (i / 6) * 0.45,
      spreadAngle: (sr1 - 0.5) * 1.4,
      speedPxPerSec: 36 + sr2 * 78,
      size: 1.2 + sr3 * 1.8,
      lifeSpanNorm: 0.28 + sr2 * 0.22,
    });
  }

  return {
    id: sequenceId,
    originX,
    originY,
    createdAtMs,
    durationMs,
    vx,
    vy,
    gravity,
    maxTailLength: 108 + r1 * 48,
    headRadius: 2.6 + r3 * 1.4,
    warmth: r4,
    sparks,
  };
}

export function pruneExpiredMeteors(
  meteors: ClickMeteor[],
  nowMs: number,
  maxActive = MAX_ACTIVE_METEORS
): ClickMeteor[] {
  const active = meteors.filter(
    (meteor) => nowMs >= meteor.createdAtMs && nowMs - meteor.createdAtMs <= meteor.durationMs
  );
  if (active.length <= maxActive) {
    return active;
  }
  return active.slice(active.length - maxActive);
}

/**
 * Computes exact comet head position, curved falling trajectory, tail vector,
 * origin ignition ring, and trailing stardust sparks for a frame timestamp.
 */
export function evaluateClickMeteor(
  meteor: ClickMeteor,
  nowMs: number
): EvaluatedMeteorFrame {
  const elapsedMs = nowMs - meteor.createdAtMs;
  if (elapsedMs < 0 || elapsedMs > meteor.durationMs) {
    return {
      isAlive: false,
      progress: elapsedMs > meteor.durationMs ? 1 : 0,
      headX: meteor.originX,
      headY: meteor.originY,
      tailX: meteor.originX,
      tailY: meteor.originY,
      innerTailX: meteor.originX,
      innerTailY: meteor.originY,
      headRadius: 0,
      headAlpha: 0,
      tailAlpha: 0,
      burstRadius: 0,
      burstAlpha: 0,
      warmth: meteor.warmth,
      sparks: [],
    };
  }

  const progress = clamp01(elapsedMs / meteor.durationMs);
  const tSec = elapsedMs / 1000;

  // Parabolic downward fall originating directly from (originX, originY)
  const headX = meteor.originX + meteor.vx * tSec;
  const headY =
    meteor.originY + meteor.vy * tSec + 0.5 * meteor.gravity * tSec * tSec;

  // Instantaneous velocity tangent vector for realistic curved tail orientation
  const velX = meteor.vx;
  const velY = meteor.vy + meteor.gravity * tSec;
  const speed = Math.max(1, Math.hypot(velX, velY));
  const dirX = velX / speed;
  const dirY = velY / speed;

  // Tail grows swiftly right after click ignition, then tapers smoothly at end of life
  const growEnvelope = easeOutCubic(clamp01(progress / 0.14));
  const fadeEnvelope = progress < 0.62 ? 1 : Math.pow(1 - (progress - 0.62) / 0.38, 1.35);
  const tailLength = meteor.maxTailLength * growEnvelope * (0.35 + 0.65 * fadeEnvelope);

  const tailX = headX - dirX * tailLength;
  const tailY = headY - dirY * tailLength;
  const innerTailX = headX - dirX * tailLength * 0.46;
  const innerTailY = headY - dirY * tailLength * 0.46;

  // Click-point ignition ring expands quickly right where the user clicked
  const burstWindow = clamp01(progress / 0.34);
  const burstAlpha = progress < 0.34 ? (1 - burstWindow) * 0.85 : 0;
  const burstRadius = 4 + easeOutCubic(burstWindow) * 26;

  // Shedding stardust sparks trailing off the falling comet path
  const sparks: EvaluatedMeteorSpark[] = [];
  for (let i = 0; i < meteor.sparks.length; i += 1) {
    const spark = meteor.sparks[i];
    if (progress < spark.ejectDelayNorm) continue;
    const sparkLocalNorm = (progress - spark.ejectDelayNorm) / spark.lifeSpanNorm;
    if (sparkLocalNorm >= 1) continue;

    const ejectSec = (spark.ejectDelayNorm * meteor.durationMs) / 1000;
    const ejectX = meteor.originX + meteor.vx * ejectSec;
    const ejectY =
      meteor.originY + meteor.vy * ejectSec + 0.5 * meteor.gravity * ejectSec * ejectSec;

    const baseVelX = meteor.vx;
    const baseVelY = meteor.vy + meteor.gravity * ejectSec;
    const baseAngle = Math.atan2(-baseVelY, -baseVelX) + spark.spreadAngle;
    const sparkAgeSec = ((progress - spark.ejectDelayNorm) * meteor.durationMs) / 1000;

    const sx = ejectX + Math.cos(baseAngle) * spark.speedPxPerSec * sparkAgeSec;
    const sy =
      ejectY +
      Math.sin(baseAngle) * spark.speedPxPerSec * sparkAgeSec +
      0.5 * 140 * sparkAgeSec * sparkAgeSec;

    sparks.push({
      x: sx,
      y: sy,
      size: spark.size * (1 - sparkLocalNorm * 0.5),
      alpha: clamp01((1 - sparkLocalNorm) * 0.85),
    });
  }

  return {
    isAlive: true,
    progress,
    headX,
    headY,
    tailX,
    tailY,
    innerTailX,
    innerTailY,
    headRadius: meteor.headRadius * (0.75 + 0.25 * fadeEnvelope),
    headAlpha: clamp01(fadeEnvelope * 0.98),
    tailAlpha: clamp01(fadeEnvelope * 0.82),
    burstRadius,
    burstAlpha,
    warmth: meteor.warmth,
    sparks,
  };
}
